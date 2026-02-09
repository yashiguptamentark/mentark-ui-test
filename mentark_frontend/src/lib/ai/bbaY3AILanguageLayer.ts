/**
 * BBA YEAR-3 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for BBA Year-3 analytics.
 * Focus: Career clusters, access reality, MBA dependence, strengths-based recommendations.
 * 
 * IMPROVEMENTS:
 * - 5-section structured format
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with BBA Year-3 specific context
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BBAY3Analytics, BBAY3Signals } from '../analytics/bba-y3-analytics';
import { buildBBAY3AIContext, BBAY3AIContext } from './bbaAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectBusinessExample, addMarketDataInsights } from './bbaToneTransformer';
import { getBBAMarketData, getCareerPathMarketData } from './bbaPerplexityResearch';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BBAY3AIDescriptions {
  careerClusters: Array<{
    cluster_id: string;
    name: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  accessReality: {
    summary: string;
    structured: StructuredDescription;
  };
  mbaDependence: {
    summary: string;
    structured: StructuredDescription;
  };
  strengths: Array<{
    strength_name: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  primaryRisk: {
    summary: string;
    structured: StructuredDescription;
  };
  personalizedRecommendations: Array<{
    recommendation: string;
    summary: string;
    structured: StructuredDescription;
  }>;
  resourceSearches: Array<{
    query: string;
    description: string;
  }>;
}

// =====================================================
// VALIDATION LAYERS
// =====================================================

function validateStructuredDescription(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  const requiredFields = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(data[field]) || data[field].length === 0) {
      return false;
    }
    if (!data[field].every((item: any) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

function validateBBAY3AIDescriptions(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  if (!Array.isArray(data.careerClusters) || data.careerClusters.length === 0) {
    return false;
  }
  
  if (!data.accessReality || !validateStructuredDescription(data.accessReality.structured)) {
    return false;
  }
  
  if (!data.mbaDependence || !validateStructuredDescription(data.mbaDependence.structured)) {
    return false;
  }
  
  if (!Array.isArray(data.strengths) || data.strengths.length === 0) {
    return false;
  }
  
  if (!data.primaryRisk || !validateStructuredDescription(data.primaryRisk.structured)) {
    return false;
  }
  
  return true;
}

/** Max characters of raw AI output to log on JSON parse failure */
const MAX_JSON_LOG_SNIPPET = 600;

/**
 * Robustly parse JSON from AI responses. Handles markdown code blocks, trailing text,
 * and common malformed output. Logs parse failures with a snippet for debugging.
 * Returns parsed value or null; caller should use fallback when null.
 */
function safeParseBBAJson<T = unknown>(
  raw: string,
  logContext: string
): { parsed: T } | { parsed: null; error: Error } {
  let cleaned = raw.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/m, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/m, '');
  }
  cleaned = cleaned.trim();

  const tryParse = (candidate: string): { parsed: T } | { parsed: null; error: Error } => {
    try {
      const p = JSON.parse(candidate) as T;
      return { parsed: p };
    } catch (e) {
      const err = e instanceof Error ? e : new Error(String(e));
      const snippet = candidate.length > MAX_JSON_LOG_SNIPPET
        ? candidate.slice(0, MAX_JSON_LOG_SNIPPET) + '... [truncated]'
        : candidate;
      logger.error(`[BBA] JSON parse failed (${logContext})`, {
        error: err.message,
        position: (e as SyntaxError & { position?: number })?.position,
        snippet,
      });
      return { parsed: null, error: err };
    }
  };

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  const firstBracket = cleaned.indexOf('[');
  const lastBracket = cleaned.lastIndexOf(']');

  if (firstBrace >= 0 && lastBrace > firstBrace) {
    const extracted = cleaned.slice(firstBrace, lastBrace + 1);
    const result = tryParse(extracted);
    if (result.parsed !== null) return result;
  }
  if (firstBracket >= 0 && lastBracket > firstBracket && (firstBrace < 0 || firstBracket < firstBrace)) {
    const extracted = cleaned.slice(firstBracket, lastBracket + 1);
    const result = tryParse(extracted);
    if (result.parsed !== null) return result;
  }

  return tryParse(cleaned);
}

// =====================================================
// HELPER: Build profile context string for prompts
// =====================================================

function buildProfileContextString(profile?: BBAY3AIContext['profile']): string {
  if (!profile) return '';
  const parts: string[] = [];
  if (profile.full_name) parts.push(`- Name: ${profile.full_name}`);
  if (profile.gender) parts.push(`- Gender: ${profile.gender}`);
  if (profile.city_name && profile.city_state) {
    parts.push(`- Location: ${profile.city_name}, ${profile.city_state}`);
  }
  if (profile.college_name || profile.institution_name) {
    parts.push(`- College/University: ${profile.college_name || profile.institution_name}`);
  }
  return parts.length > 0 ? '\n' + parts.join('\n') : '';
}

// =====================================================
// POST-PROCESSING FILTERS
// =====================================================

function filterStructuredDescription(
  description: StructuredDescription,
  context: BBAY3AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // If low confidence, remove pressure-heavy language
  if (context.positioning_profile.confidence_stability < 0.4) {
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !item.toLowerCase().includes('urgent') && 
              !item.toLowerCase().includes('must') &&
              !item.toLowerCase().includes('critical') &&
              !item.toLowerCase().includes('impossible')
    );
  }
  
  // If high constraint sensitivity, soften language
  if (context.positioning_profile.constraint_sensitivity > 0.6) {
    filtered.what_this_means = filtered.what_this_means.map(item =>
      item.replace(/can't/g, 'may find it challenging to')
          .replace(/won't/g, 'might not')
          .replace(/impossible/g, 'difficult')
    );
  }
  
  // If high MBA dependence risk, avoid discouraging language
  if (context.mba_profile.mba_dependence_risk > 0.7) {
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !item.toLowerCase().includes('wrong') &&
              !item.toLowerCase().includes('mistake')
    );
  }
  
  return filtered;
}

function filterBBAY3AIDescriptions(
  descriptions: BBAY3AIDescriptions,
  context: BBAY3AIContext
): BBAY3AIDescriptions {
  return {
    ...descriptions,
    careerClusters: descriptions.careerClusters.map(cluster => ({
      ...cluster,
      structured: filterStructuredDescription(cluster.structured, context),
    })),
    accessReality: {
      ...descriptions.accessReality,
      structured: filterStructuredDescription(descriptions.accessReality.structured, context),
    },
    mbaDependence: {
      ...descriptions.mbaDependence,
      structured: filterStructuredDescription(descriptions.mbaDependence.structured, context),
    },
    strengths: descriptions.strengths.map(strength => ({
      ...strength,
      structured: filterStructuredDescription(strength.structured, context),
    })),
    primaryRisk: {
      ...descriptions.primaryRisk,
      structured: filterStructuredDescription(descriptions.primaryRisk.structured, context),
    },
    personalizedRecommendations: descriptions.personalizedRecommendations.map(rec => ({
      ...rec,
      structured: filterStructuredDescription(rec.structured, context),
    })),
  };
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 3
 * Uses consensus strategy for critical decisions (career clusters, access reality, MBA dependence)
 */
async function generateEnhancedDescriptionY3<T extends { summary?: string; structured: StructuredDescription }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: BBAY3AIContext,
  isCritical: boolean = false,
  category?: string
): Promise<T> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o + gemini-2.5-pro (stronger models for Year 3)
  // Use consensus for critical decisions, race for others
  const tasks: Array<ParallelTask<string>> = [
    {
      name: 'gpt-4o',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt,
          provider: 'openai',
          model: 'gpt-4o',
        } as any);
        return response.content || '';
      },
    },
    {
      name: 'gemini-2.5-pro',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt: geminiPrompt,
          provider: 'gemini',
          model: 'gemini-2.5-pro',
        } as any);
        return response.content || '';
      },
    },
  ];

  // Consensus for critical, race for others
  const strategy = isCritical ? 'consensus' : 'race';
  const parallelResult = await executeParallel(tasks, strategy);
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[BBAY3] Parallel execution failed, using fallback');
    return fallback;
  }

  const parseResult = safeParseBBAJson<Record<string, unknown>>(
    parallelResult.data,
    'BBAY3.generateEnhancedDescription'
  );
  if (parseResult.parsed === null) {
    return fallback;
  }
  const parsed = parseResult.parsed;

  // Validate structure
  let structured: StructuredDescription = fallback.structured;
  if (parsed.structured && validateStructuredDescription(parsed.structured)) {
    structured = parsed.structured as StructuredDescription;
  } else if (parsed.structured) {
    const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
    if (normalized && validateStructuredDescription(normalized)) {
      structured = normalized;
    } else {
      logger.warn('[BBAY3] Invalid structured description, using fallback');
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getBBAMarketData(undefined, 3).catch(err => {
    logger.warn('[BBAY3] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    3,
    { category, confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low' }
  );

  // Inject business example into summary if available
  let summary: string = (typeof parsed.summary === 'string' ? parsed.summary : fallback.summary) || '';
  if (transformed.real_life_example) {
    summary = injectBusinessExample(summary, { story: transformed.real_life_example } as any);
  }

  // Add market data insights (when available)
  const marketData = await marketDataPromise;
  const finalStructured = marketData
    ? addMarketDataInsights(transformed, marketData)
    : transformed;

  // Return with all fields from parsed (label, summary, etc.) plus transformed structured
  const finalResult: any = {
    ...parsed,
    structured: finalStructured,
  };
  
  // Preserve summary if it exists
  if (summary) {
    finalResult.summary = summary;
  }

  return finalResult as T;
}

// =====================================================
// AI GENERATION FUNCTIONS
// =====================================================

/**
 * Generate career cluster descriptions
 */
async function generateCareerClusterDescriptions(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<Array<{ cluster_id: string; name: string; summary: string; structured: StructuredDescription }>> {
  const clusters = analytics.career_clusters;
  
  const descriptions = await Promise.all(
    clusters.map(async (cluster) => {
      const prompt = `You are an expert career advisor for BBA Year-3 students. Generate a structured description for a career cluster.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Cluster: ${cluster.name}
- Fit score: ${Math.round(cluster.fit_score * 100)}%
- Access friction: ${cluster.access_friction}
- Why fit: ${cluster.why_fit.join(', ')}
- Evidence: ${cluster.evidence.join(', ')}
- Subject interests: ${analytics.subject_interests.slice(0, 3).join(', ')}
- Strengths: ${analytics.strengths.slice(0, 3).map(s => s.name).join(', ')}
- Execution consistency: ${Math.round(context.positioning_profile.execution_consistency * 100)}%
- Confidence stability: ${Math.round(context.positioning_profile.confidence_stability * 100)}%
- Risk appetite: ${Math.round(context.positioning_profile.risk_appetite * 100)}%

CRITICAL RULES:
- Be realistic about access friction (${cluster.access_friction})
- Focus on fit, not promises
- No "guaranteed" or "definitely" language
- Explain why this cluster fits based on evidence
- Acknowledge friction honestly but without discouragement
- No ranking or comparison with other clusters
- College type affects access, not worth

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of why this cluster fits",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this cluster alignment means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about access friction and challenges"],
    "how_it_can_evolve": ["2-3 bullet points about how to pursue this path"]
  }
}

Tone: Realistic, honest, encouraging.`;

      try {
        // Gemini enrichment prompt
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this career cluster
- Consider regional variations in job markets and access patterns
- Include broader perspective on BBA career paths in Indian context`;

        // Use enhanced generation with consensus strategy (critical decision)
        const fallback: { cluster_id: string; name: string; summary: string; structured: StructuredDescription } = {
          cluster_id: cluster.cluster_id,
          name: cluster.name,
          summary: `${cluster.name} shows alignment with your profile`,
          structured: {
            what_this_means: [
              `This career path aligns with your interests and strengths`,
              `Your profile suggests potential fit in this area`,
            ],
            who_typically_shows_this: [
              'Students with similar interests and strengths',
              'Those with aligned subject interests',
            ],
            what_it_typically_indicates: [
              'Natural alignment between profile and career path',
              'Potential for growth in this direction',
            ],
            what_to_be_mindful_of: [
              `Access friction is ${cluster.access_friction} - plan accordingly`,
              'Continue building relevant skills and experience',
            ],
            how_it_can_evolve: [
              'Build skills specific to this cluster',
              'Seek internships or projects in this area',
            ],
          },
        };

        const result = await generateEnhancedDescriptionY3(
          prompt,
          geminiPrompt,
          fallback,
          context,
          true, // Critical decision - use consensus
          'career_cluster'
        );

        return {
          cluster_id: cluster.cluster_id,
          name: cluster.name,
          summary: result.summary || fallback.summary,
          structured: result.structured,
        };
      } catch (error) {
        logger.error(`Error generating description for cluster ${cluster.name}`, error);
        // Return fallback
        return {
          cluster_id: cluster.cluster_id,
          name: cluster.name,
          summary: `${cluster.name} shows alignment with your profile`,
          structured: {
            what_this_means: [
              `This career path aligns with your interests and strengths`,
              `Your profile suggests potential fit in this area`,
            ],
            who_typically_shows_this: [
              'Students with similar interests and strengths',
              'Those with aligned subject interests',
            ],
            what_it_typically_indicates: [
              'Natural alignment between profile and career path',
              'Potential for growth in this direction',
            ],
            what_to_be_mindful_of: [
              `Access friction is ${cluster.access_friction} - plan accordingly`,
              'Continue building relevant skills and experience',
            ],
            how_it_can_evolve: [
              'Build skills specific to this cluster',
              'Seek internships or projects in this area',
            ],
          },
        };
      }
    })
  );
  
  return descriptions;
}

/**
 * Generate access reality description
 */
async function generateAccessRealityDescription(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const access = analytics.access_reality;
  
  const prompt = `You are an expert career advisor for BBA Year-3 students. Generate a structured description for access reality.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Campus leverage: ${access.campus_leverage}
- Network density: ${access.network_density}
- Recruiter exposure: ${access.recruiter_exposure}
- Self-initiative dependency: ${access.self_initiative_dependency}
- Execution consistency: ${Math.round(context.positioning_profile.execution_consistency * 100)}%
- Opportunity awareness: ${Math.round(context.positioning_profile.opportunity_awareness * 100)}%

CRITICAL RULES:
- Be honest about access without discouraging
- Explain that access is about friction, not worth
- Same student, different college = different friction, not rejection
- Emphasize self-initiative when needed
- No "you can't" or "impossible" language
- Focus on realistic paths forward
- College type affects access, not capability

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their access reality",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this access level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about access challenges"],
    "how_it_can_evolve": ["2-3 bullet points about how to improve access"]
  }
}

Tone: Honest, realistic, empowering.`;

  try {
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on access patterns for BBA graduates
- Consider regional variations in job markets and network access
- Include broader perspective on access reality in Indian context`;

    // Use enhanced generation with consensus strategy (critical decision)
    const fallback: { summary: string; structured: StructuredDescription } = {
      summary: 'Your access reality depends on environment and self-initiative',
      structured: {
        what_this_means: [
          `Campus leverage is ${access.campus_leverage}, network density is ${access.network_density}`,
          `Recruiter exposure is ${access.recruiter_exposure}`,
          `Self-initiative dependency is ${access.self_initiative_dependency}`,
        ],
        who_typically_shows_this: [
          'Students with similar engagement patterns',
          'Those with comparable access environments',
        ],
        what_it_typically_indicates: [
          'Access is about friction, not worth',
          'Self-initiative can overcome access barriers',
        ],
        what_to_be_mindful_of: [
          'Access challenges are environmental, not personal',
          'Focus on what you can control',
        ],
        how_it_can_evolve: [
          'Build self-initiated access channels',
          'Network directly with professionals',
          'Create portfolio and showcase work',
        ],
      },
    };

    return await generateEnhancedDescriptionY3(
      prompt,
      geminiPrompt,
      fallback,
      context,
      true, // Critical decision - use consensus
      'access_reality'
    );
  } catch (error) {
    logger.error('Error generating access reality description', error);
    // Return fallback
    return {
      summary: 'Your access reality depends on environment and self-initiative',
      structured: {
        what_this_means: [
          `Campus leverage is ${access.campus_leverage}, network density is ${access.network_density}`,
          `Recruiter exposure is ${access.recruiter_exposure}`,
          `Self-initiative dependency is ${access.self_initiative_dependency}`,
        ],
        who_typically_shows_this: [
          'Students with similar engagement patterns',
          'Those with comparable access environments',
        ],
        what_it_typically_indicates: [
          'Access is about friction, not worth',
          'Self-initiative can overcome access barriers',
        ],
        what_to_be_mindful_of: [
          'Access challenges are environmental, not personal',
          'Focus on what you can control',
        ],
        how_it_can_evolve: [
          'Build self-initiated access channels',
          'Network directly with professionals',
          'Create portfolio and showcase work',
        ],
      },
    };
  }
}

/**
 * Generate MBA dependence description
 */
async function generateMBADependenceDescription(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const mbaRisk = analytics.mba_dependence_risk;
  
  const prompt = `You are an expert career advisor for BBA Year-3 students. Generate a structured description for MBA dependence risk.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- MBA dependence risk score: ${mbaRisk.score}/100 (${mbaRisk.band})
- Reason: ${mbaRisk.reason}
- Confidence stability: ${Math.round(context.positioning_profile.confidence_stability * 100)}%
- Directional clarity: ${Math.round(context.positioning_profile.directional_clarity * 100)}%
- Constraint sensitivity: ${Math.round(context.positioning_profile.constraint_sensitivity * 100)}%

CRITICAL RULES:
- Be honest about risk without panic
- Explain that MBA can be strategic OR escape
- No "wrong" or "mistake" language
- Focus on clarity of intent
- Acknowledge that MBA is valid path, but understand motivation
- No pressure to avoid MBA
- No pressure to pursue MBA

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their MBA dependence risk",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this risk level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about potential risks"],
    "how_it_can_evolve": ["2-3 bullet points about how to approach MBA decision"]
  }
}

Tone: Honest, non-judgmental, clarifying.`;

  try {
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on MBA decision-making for BBA graduates
- Consider regional variations in MBA value and access
- Include broader perspective on MBA dependence in Indian context`;

    // Use enhanced generation with consensus strategy (critical decision)
    const fallback: { summary: string; structured: StructuredDescription } = {
      summary: mbaRisk.reason,
      structured: {
        what_this_means: [
          `MBA dependence risk is ${mbaRisk.band} (${mbaRisk.score}/100)`,
          mbaRisk.reason,
        ],
        who_typically_shows_this: [
          'Students considering MBA for various reasons',
          'Those evaluating post-graduation options',
        ],
        what_it_typically_indicates: [
          'MBA can be strategic choice or escape mechanism',
          'Clarity of intent matters more than the choice itself',
        ],
        what_to_be_mindful_of: [
          'Understand your motivation for MBA',
          'Consider alternatives if MBA is mainly for access',
        ],
        how_it_can_evolve: [
          'Clarify your reasons for pursuing MBA',
          'Evaluate if MBA is necessary for your goals',
          'Consider work experience before MBA if unclear',
        ],
      },
    };

    return await generateEnhancedDescriptionY3(
      prompt,
      geminiPrompt,
      fallback,
      context,
      true, // Critical decision - use consensus
      'mba_dependence'
    );
  } catch (error) {
    logger.error('Error generating MBA dependence description', error);
    // Return fallback
    return {
      summary: mbaRisk.reason,
      structured: {
        what_this_means: [
          `MBA dependence risk is ${mbaRisk.band} (${mbaRisk.score}/100)`,
          mbaRisk.reason,
        ],
        who_typically_shows_this: [
          'Students considering MBA for various reasons',
          'Those evaluating post-graduation options',
        ],
        what_it_typically_indicates: [
          'MBA can be strategic choice or escape mechanism',
          'Clarity of intent matters more than the choice itself',
        ],
        what_to_be_mindful_of: [
          'Understand your motivation for MBA',
          'Consider alternatives if MBA is mainly for access',
        ],
        how_it_can_evolve: [
          'Clarify your reasons for pursuing MBA',
          'Evaluate if MBA is necessary for your goals',
          'Consider work experience before MBA if unclear',
        ],
      },
    };
  }
}

/**
 * Generate strengths descriptions
 */
async function generateStrengthsDescriptions(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<Array<{ strength_name: string; summary: string; structured: StructuredDescription }>> {
  const strengths = analytics.strengths.slice(0, 3); // Top 3
  
  const descriptions = await Promise.all(
    strengths.map(async (strength) => {
      const prompt = `You are an expert career advisor for BBA Year-3 students. Generate a structured description for a student strength.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Strength: ${strength.name}
- Evidence: ${strength.evidence.join(', ')}
- Career relevance: ${strength.career_relevance.join(', ')}
- Confidence: ${Math.round(strength.confidence * 100)}%
- Overall confidence stability: ${Math.round(context.positioning_profile.confidence_stability * 100)}%

CRITICAL RULES:
- Be encouraging and validating
- Connect strength to career paths
- Provide evidence-based validation
- No overpromising
- Focus on how to leverage this strength
- Build confidence without arrogance

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of this strength",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this strength means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about how to leverage this"],
    "how_it_can_evolve": ["2-3 bullet points about how to build on this strength"]
  }
}

Tone: Encouraging, validating, actionable.`;

      try {
        // Gemini enrichment prompt
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on leveraging strengths in BBA careers
- Consider how this strength translates to job market value
- Include broader perspective on strength development in Indian context`;

        // Use enhanced generation with race strategy (non-critical)
        const fallback: { strength_name: string; summary: string; structured: StructuredDescription } = {
          strength_name: strength.name,
          summary: `You show strength in ${strength.name}`,
          structured: {
            what_this_means: [
              `You demonstrate ${strength.name} through ${strength.evidence.join(', ')}`,
              `This strength is relevant for ${strength.career_relevance.join(', ')}`,
            ],
            who_typically_shows_this: [
              'Students with similar experiences and activities',
              'Those who have developed this through practice',
            ],
            what_it_typically_indicates: [
              'Natural alignment with certain career paths',
              'Potential for growth in related areas',
            ],
            what_to_be_mindful_of: [
              'Leverage this strength in applications and interviews',
              'Continue building on this foundation',
            ],
            how_it_can_evolve: [
              'Seek roles that value this strength',
              'Continue developing related skills',
            ],
          },
        };

        const result = await generateEnhancedDescriptionY3(
          prompt,
          geminiPrompt,
          fallback,
          context,
          false, // Non-critical - use race
          'strength'
        );

        return {
          strength_name: strength.name,
          summary: result.summary || fallback.summary,
          structured: result.structured,
        };
      } catch (error) {
        logger.error(`Error generating description for strength ${strength.name}`, error);
        // Return fallback
        return {
          strength_name: strength.name,
          summary: `You show strength in ${strength.name}`,
          structured: {
            what_this_means: [
              `You demonstrate ${strength.name} through ${strength.evidence.join(', ')}`,
              `This strength is relevant for ${strength.career_relevance.join(', ')}`,
            ],
            who_typically_shows_this: [
              'Students with similar experiences and activities',
              'Those who have developed this through practice',
            ],
            what_it_typically_indicates: [
              'Natural alignment with certain career paths',
              'Potential for growth in related areas',
            ],
            what_to_be_mindful_of: [
              'Leverage this strength in applications and interviews',
              'Continue building on this foundation',
            ],
            how_it_can_evolve: [
              'Seek roles that value this strength',
              'Continue developing related skills',
            ],
          },
        };
      }
    })
  );
  
  return descriptions;
}

/**
 * Generate primary risk description
 */
async function generatePrimaryRiskDescription(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const risk = analytics.primary_risk;
  
  const prompt = `You are an expert career advisor for BBA Year-3 students. Generate a structured description for primary risk.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Risk type: ${risk.risk_type}
- Description: ${risk.description}
- Severity: ${risk.severity}
- Confidence stability: ${Math.round(context.positioning_profile.confidence_stability * 100)}%
- Execution consistency: ${Math.round(context.positioning_profile.execution_consistency * 100)}%
- Directional clarity: ${Math.round(context.positioning_profile.directional_clarity * 100)}%

CRITICAL RULES:
- Be honest but not alarming
- Focus on awareness, not panic
- Provide context and perspective
- No "you will fail" language
- Emphasize that risks are manageable
- Focus on prevention, not consequences
- Normalize risks as part of the journey

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of the primary risk",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this risk means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about how to manage this risk"],
    "how_it_can_evolve": ["2-3 bullet points about how to mitigate or prevent this"]
  }
}

Tone: Honest, calm, preventive.`;

  try {
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on risk management for BBA Year-3 students
- Consider how risks manifest in Indian job market context
- Include broader perspective on risk mitigation in Indian context`;

    // Use enhanced generation with race strategy (non-critical)
    const fallback: { summary: string; structured: StructuredDescription } = {
      summary: risk.description,
      structured: {
        what_this_means: [
          risk.description,
          `This is a ${risk.severity} risk that requires attention`,
        ],
        who_typically_shows_this: [
          'Students with similar patterns and constraints',
          'Those facing comparable challenges',
        ],
        what_it_typically_indicates: [
          'Awareness of this risk is the first step to managing it',
          'Most risks are manageable with intentional action',
        ],
        what_to_be_mindful_of: [
          'Monitor this pattern and take preventive action',
          'Seek support if needed',
        ],
        how_it_can_evolve: [
          'Address underlying causes proactively',
          'Build systems to prevent this risk',
          'Seek guidance if risk persists',
        ],
      },
    };

    return await generateEnhancedDescriptionY3(
      prompt,
      geminiPrompt,
      fallback,
      context,
      false, // Non-critical - use race
      'risk'
    );
  } catch (error) {
    logger.error('Error generating primary risk description', error);
    // Return fallback
    return {
      summary: risk.description,
      structured: {
        what_this_means: [
          risk.description,
          `This is a ${risk.severity} risk that requires attention`,
        ],
        who_typically_shows_this: [
          'Students with similar patterns and constraints',
          'Those facing comparable challenges',
        ],
        what_it_typically_indicates: [
          'Awareness of this risk is the first step to managing it',
          'Most risks are manageable with intentional action',
        ],
        what_to_be_mindful_of: [
          'Monitor this pattern and take preventive action',
          'Seek support if needed',
        ],
        how_it_can_evolve: [
          'Address underlying causes proactively',
          'Build systems to prevent this risk',
          'Seek guidance if risk persists',
        ],
      },
    };
  }
}

/**
 * Generate personalized recommendations descriptions
 */
async function generatePersonalizedRecommendationsDescriptions(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<Array<{ recommendation: string; summary: string; structured: StructuredDescription }>> {
  const recommendations = analytics.personalized_recommendations.slice(0, 3); // Top 3
  
  const descriptions = await Promise.all(
    recommendations.map(async (rec) => {
      const prompt = `You are an expert career advisor for BBA Year-3 students. Generate a structured description for a personalized recommendation.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Recommendation: ${rec.recommendation}
- Priority: ${rec.priority}
- Evidence: ${rec.evidence.join(', ')}
- Action items: ${rec.action_items.join(', ')}
- Execution consistency: ${Math.round(context.positioning_profile.execution_consistency * 100)}%
- Confidence stability: ${Math.round(context.positioning_profile.confidence_stability * 100)}%

CRITICAL RULES:
- Be actionable and specific
- Connect recommendation to evidence
- Provide clear next steps
- No vague or generic advice
- Focus on what student can do now
- Make it feel personalized, not templated

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of this recommendation",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this recommendation means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about implementation considerations"],
    "how_it_can_evolve": ["2-3 bullet points about how to execute this recommendation"]
  }
}

Tone: Actionable, specific, encouraging.`;

      try {
        // Gemini enrichment prompt
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on implementing this recommendation
- Consider practical steps for BBA Year-3 students in India
- Include broader perspective on recommendation execution in Indian context`;

        // Use enhanced generation with race strategy (non-critical)
        const fallback: { recommendation: string; summary: string; structured: StructuredDescription } = {
          recommendation: rec.recommendation,
          summary: rec.recommendation,
          structured: {
            what_this_means: [
              rec.recommendation,
              `Based on: ${rec.evidence.join(', ')}`,
            ],
            who_typically_shows_this: [
              'Students with similar profiles and goals',
              'Those facing comparable challenges',
            ],
            what_it_typically_indicates: [
              'This recommendation is tailored to your specific situation',
              'Action items are designed for your profile',
            ],
            what_to_be_mindful_of: [
              'Start with high-priority action items',
              'Track progress and adjust as needed',
            ],
            how_it_can_evolve: [
              ...rec.action_items.slice(0, 3),
            ],
          },
        };

        const result = await generateEnhancedDescriptionY3(
          prompt,
          geminiPrompt,
          fallback,
          context,
          false, // Non-critical - use race
          'recommendation'
        );

        return {
          recommendation: rec.recommendation,
          summary: result.summary || fallback.summary,
          structured: result.structured,
        };
      } catch (error) {
        logger.error(`Error generating description for recommendation ${rec.recommendation}`, error);
        // Return fallback
        return {
          recommendation: rec.recommendation,
          summary: rec.recommendation,
          structured: {
            what_this_means: [
              rec.recommendation,
              `Based on: ${rec.evidence.join(', ')}`,
            ],
            who_typically_shows_this: [
              'Students with similar profiles and goals',
              'Those facing comparable challenges',
            ],
            what_it_typically_indicates: [
              'This recommendation is tailored to your specific situation',
              'Action items are designed for your profile',
            ],
            what_to_be_mindful_of: [
              'Start with high-priority action items',
              'Track progress and adjust as needed',
            ],
            how_it_can_evolve: [
              ...rec.action_items.slice(0, 3),
            ],
          },
        };
      }
    })
  );
  
  return descriptions;
}

/**
 * Generate resource searches
 */
async function generateResourceSearches(
  analytics: BBAY3Analytics,
  context: BBAY3AIContext
): Promise<Array<{ query: string; description: string }>> {
  const topCluster = analytics.career_clusters[0];
  const topStrength = analytics.strengths[0];
  
  const searches = [
    {
      query: `${topCluster?.name || 'BBA career paths'} job opportunities entry level`,
      description: `Resources for ${topCluster?.name || 'career paths'} entry-level positions`,
    },
    {
      query: `BBA Year 3 ${topStrength?.name || 'skills'} development resources`,
      description: `Resources to develop ${topStrength?.name || 'key skills'}`,
    },
    {
      query: `${analytics.subject_interests[0] || 'BBA'} career preparation guide`,
      description: `Career preparation resources for ${analytics.subject_interests[0] || 'your interests'}`,
    },
  ];
  
  return searches;
}

/**
 * Main function to generate all BBA Year-3 AI descriptions
 */
export async function generateBBAY3AIDescriptions(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<BBAY3AIDescriptions> {
  const context = buildBBAY3AIContext(analytics, signals, profile);
  
  try {
    const [
      careerClusters,
      accessReality,
      mbaDependence,
      strengths,
      primaryRisk,
      personalizedRecommendations,
      resourceSearches,
    ] = await Promise.all([
      generateCareerClusterDescriptions(analytics, context),
      generateAccessRealityDescription(analytics, context),
      generateMBADependenceDescription(analytics, context),
      generateStrengthsDescriptions(analytics, context),
      generatePrimaryRiskDescription(analytics, context),
      generatePersonalizedRecommendationsDescriptions(analytics, context),
      generateResourceSearches(analytics, context),
    ]);
    
    const descriptions: BBAY3AIDescriptions = {
      careerClusters,
      accessReality,
      mbaDependence,
      strengths,
      primaryRisk,
      personalizedRecommendations,
      resourceSearches,
    };
    
    // Validate - use fallback if invalid
    if (!validateBBAY3AIDescriptions(descriptions)) {
      logger.warn('[BBAY3AI] Generated descriptions failed validation, using fallback');
      return getCompleteFallbackY3();
    }
    
    // Post-process
    const filtered = filterBBAY3AIDescriptions(descriptions, context);
    
    return filtered;
  } catch (error) {
    logger.error('[BBAY3AI] Error generating descriptions, using fallback', error);
    return getCompleteFallbackY3();
  }
}

/**
 * Get complete fallback descriptions when AI generation fails for Year 3
 */
function getCompleteFallbackY3(): BBAY3AIDescriptions {
  return {
    careerClusters: [{
      cluster_id: 'general_management',
      name: 'General Management',
      summary: 'Multiple career paths are available to you in general management.',
      structured: {
        what_this_means: [
          'Multiple career paths are available to you',
          'Year 3 is about strategic positioning',
        ],
        who_typically_shows_this: [
          'Final year BBA students',
          'Those preparing for placement or higher studies',
        ],
        what_it_typically_indicates: [
          'Ready for career transition',
          'Foundation is established',
        ],
        what_to_be_mindful_of: [
          'Focus on specific skills for target roles',
          'Build relevant experience',
        ],
        how_it_can_evolve: [
          'Through internships and projects',
          'By networking with professionals',
        ],
      },
    }],
    accessReality: {
      summary: 'Your access to career opportunities depends on multiple factors.',
      structured: {
        what_this_means: [
          'Different paths have different requirements',
          'Preparation can open doors',
        ],
        who_typically_shows_this: [
          'Students assessing their options',
          'Those planning strategically',
        ],
        what_it_typically_indicates: [
          'Awareness of market realities',
          'Strategic thinking developing',
        ],
        what_to_be_mindful_of: [
          'Requirements vary by industry',
          'Preparation takes time',
        ],
        how_it_can_evolve: [
          'Through targeted skill building',
          'By gaining relevant experience',
        ],
      },
    },
    mbaDependence: {
      summary: 'MBA can enhance your career but is not the only path to success.',
      structured: {
        what_this_means: [
          'MBA is one option among many',
          'Direct employment is also viable',
        ],
        who_typically_shows_this: [
          'Students evaluating higher education',
          'Those considering work experience first',
        ],
        what_it_typically_indicates: [
          'Multiple paths to success exist',
          'Decision depends on goals',
        ],
        what_to_be_mindful_of: [
          'MBA requires investment',
          'Work experience has value',
        ],
        how_it_can_evolve: [
          'Through career clarity',
          'By understanding industry needs',
        ],
      },
    },
    strengths: [{
      strength_name: 'Foundation',
      summary: 'You have completed 3 years of business education',
      structured: {
        what_this_means: [
          'You have a solid business foundation',
          'Ready to apply learnings',
        ],
        who_typically_shows_this: [
          'Final year BBA students',
          'Those with consistent academics',
        ],
        what_it_typically_indicates: [
          'Good preparation for career',
          'Broad business understanding',
        ],
        what_to_be_mindful_of: [
          'Translate theory to practice',
          'Build specific skills',
        ],
        how_it_can_evolve: [
          'Through real projects',
          'By gaining work experience',
        ],
      },
    }],
    primaryRisk: {
      summary: 'Job market can be competitive, but preparation helps.',
      structured: {
        what_this_means: [
          'Competition exists in all fields',
          'Differentiation matters',
        ],
        who_typically_shows_this: [
          'Students entering job market',
          'Those aware of realities',
        ],
        what_it_typically_indicates: [
          'Realistic outlook',
          'Awareness of challenges',
        ],
        what_to_be_mindful_of: [
          'Prepare thoroughly',
          'Build unique skills',
        ],
        how_it_can_evolve: [
          'Through focused preparation',
          'By building strong profile',
        ],
      },
    },
    personalizedRecommendations: [{
      recommendation: 'Focus on building relevant skills and experience',
      summary: 'Career preparation is key for successful placement',
      structured: {
        what_this_means: [
          'Skill building is essential',
          'Experience matters to employers',
        ],
        who_typically_shows_this: [
          'Proactive students',
          'Those planning ahead',
        ],
        what_it_typically_indicates: [
          'Good career awareness',
          'Strategic thinking',
        ],
        what_to_be_mindful_of: [
          'Start preparation early',
          'Be consistent',
        ],
        how_it_can_evolve: [
          'Through internships',
          'By building portfolio',
        ],
      },
    }],
    resourceSearches: [
      {
        query: 'BBA final year placement preparation India',
        description: 'Resources for placement preparation',
      },
      {
        query: 'BBA career paths India 2024',
        description: 'Career options for BBA graduates',
      },
    ],
  };
}
