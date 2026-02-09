/**
 * COMMERCE AI LANGUAGE LAYER
 * 
 * Converts Commerce signals into user-facing insights and descriptions.
 * 
 * CRITICAL PRINCIPLES:
 * - AI ONLY receives: processed signals, computed indices, deterministic analytics
 * - AI NEVER receives: raw answers, scoring logic, final authority
 * - AI's role: Explain outcomes, provide context, generate resource searches
 * - AI NEVER decides: scores, logic, or meaning
 * 
 * SAFETY: All prompts enforce non-prescriptive, pattern-based language.
 * 
 * IMPROVEMENTS:
 * - 5-section structured format for key sections (inspired by NEET possibility discovery)
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with B.Com-specific context
 */

import { CommerceAnalytics, CommerceSignals, CommerceIndices } from '../analytics/commerce-analytics';
import { AIGateway } from '../orchestration/aiGateway';
import { buildCommerceAIContext, CommerceAIContext } from './commerceAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { logger } from '../utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectCommerceExample, addMarketDataInsights } from './commerceToneTransformer';
import { parseAIResponse } from './jsonParsingUtils';
import { getCommerceMarketData } from './commercePerplexityResearch';

// =====================================================
// VALIDATION LAYERS
// =====================================================

interface StructuredDescriptionCandidate {
  what_this_means?: unknown;
  who_typically_shows_this?: unknown;
  what_it_typically_indicates?: unknown;
  what_to_be_mindful_of?: unknown;
  how_it_can_evolve?: unknown;
}

function validateStructuredDescription(data: unknown): data is StructuredDescription {
  if (!data || typeof data !== 'object') return false;

  const candidate = data as StructuredDescriptionCandidate;
  const requiredFields: (keyof StructuredDescription)[] = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(candidate[field]) || candidate[field].length === 0) {
      return false;
    }
    // Validate that all items are strings
    if (!candidate[field].every((item: unknown) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

interface CommerceAIDescriptionsCandidate {
  transitionReadiness?: {
    summary?: unknown;
    structured?: unknown;
  };
  careerClusters?: Array<{
    cluster_id?: unknown;
    structured?: unknown;
  }>;
  specialisationReadiness?: {
    explanation?: unknown;
    context?: unknown;
  };
  mastersVsJob?: {
    explanation?: unknown;
    context?: unknown;
  };
  geographicLeverage?: {
    explanation?: unknown;
    context?: unknown;
  };
}

function validateCommerceAIDescriptions(data: unknown): data is CommerceAIDescriptions {
  if (!data || typeof data !== 'object') return false;

  const candidate = data as CommerceAIDescriptionsCandidate;

  // Validate transitionReadiness
  if (!candidate.transitionReadiness ||
    typeof candidate.transitionReadiness.summary !== 'string' ||
    !validateStructuredDescription(candidate.transitionReadiness.structured)) {
    return false;
  }

  // Validate careerClusters
  if (!Array.isArray(candidate.careerClusters) || candidate.careerClusters.length === 0) {
    return false;
  }

  for (const cluster of candidate.careerClusters) {
    if (typeof cluster.cluster_id !== 'string' || !validateStructuredDescription(cluster.structured)) {
      return false;
    }
  }

  // Validate specialisationReadiness
  if (!candidate.specialisationReadiness ||
    typeof candidate.specialisationReadiness.explanation !== 'string' ||
    typeof candidate.specialisationReadiness.context !== 'string') {
    return false;
  }

  // Validate mastersVsJob
  if (!candidate.mastersVsJob ||
    typeof candidate.mastersVsJob.explanation !== 'string' ||
    typeof candidate.mastersVsJob.context !== 'string') {
    return false;
  }

  // Validate geographicLeverage
  if (!candidate.geographicLeverage ||
    typeof candidate.geographicLeverage.explanation !== 'string' ||
    typeof candidate.geographicLeverage.context !== 'string') {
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
function safeParseCommerceJson<T = unknown>(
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
      logger.error(`[CommerceAI] JSON parse failed (${logContext})`, {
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

/**
 * AI-generated descriptions for Commerce analytics (Year 3)
 * Now uses 5-section structured format for key sections
 */
export interface CommerceAIDescriptions {
  transitionReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  careerClusters: Array<{
    cluster_id: string;
    structured: StructuredDescription;
    typical_roles: string[];
    learning_resources?: string[];
  }>;
  specialisationReadiness: {
    explanation: string;
    context: string;
  };
  mastersVsJob: {
    explanation: string;
    context: string;
  };
  geographicLeverage: {
    explanation: string;
    city_examples: string[];
  };
  primaryRisk: {
    explanation: string;
    structured: StructuredDescription;
    mitigation_context: string;
  };
  resourceSearches?: {
    career_clusters: Array<{
      cluster_id: string;
      resources: Array<{
        title: string;
        description: string;
        type: 'course' | 'article' | 'certification' | 'skill' | 'network';
        relevance: string;
      }>;
    }>;
  };
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM (YEAR 3)
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 3
 * Uses consensus strategy for critical decisions, race strategy for non-critical
 */
async function generateEnhancedDescriptionY3<T extends { summary?: string; structured?: StructuredDescription; explanation?: string; context?: string }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: CommerceAIContext,
  analytics?: CommerceAnalytics,
  isCritical: boolean = false,
  category?: string
): Promise<T> {
  const aiGateway = new AIGateway();

  // Parallel execution: gpt-4o + gemini-2.5-pro for Year 3 (stronger models)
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

  // Consensus for critical, race for non-critical
  const strategy = isCritical ? 'consensus' : 'race';
  const parallelResult = await executeParallel(tasks, strategy);

  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[CommerceY3] Parallel execution failed, using fallback');
    return fallback;
  }

  const parseResult = safeParseCommerceJson<Record<string, unknown>>(
    parallelResult.data,
    'generateEnhancedDescriptionY3'
  );
  if (parseResult.parsed === null) {
    return fallback;
  }
  const parsed = parseResult.parsed;

  // For structured descriptions, validate and transform
  if (parsed.structured && validateStructuredDescription(parsed.structured)) {
    // Get market data from Perplexity (async, non-blocking)
    const marketDataPromise = getCommerceMarketData(undefined, 3).catch(err => {
      logger.warn('[CommerceY3] Perplexity market data failed', err);
      return null;
    });

    // Check if student might be considering CA path
    const caPathIndicator = analytics
      ? (context.career_alignment.commercial_orientation === 'high' && analytics.indices.analytical_operational_fit > 0.6)
      : context.career_alignment.commercial_orientation === 'high';

    // Transform to big-brother/sister tone
    const transformed = transformToBigBrotherTone(
      parsed.structured,
      3,
      {
        category,
        confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low',
        ca_path: caPathIndicator
      }
    );

    // Inject commerce example into summary if available
    let summary: string = (typeof parsed.summary === 'string' ? parsed.summary : fallback.summary) || '';
    if (transformed.real_life_example) {
      summary = injectCommerceExample(summary, { story: transformed.real_life_example } as any);
    }

    // Add market data insights (when available)
    const marketData = await marketDataPromise;
    const finalStructured = marketData
      ? addMarketDataInsights(transformed, marketData)
      : transformed;

    parsed.structured = finalStructured;
    if (summary) {
      parsed.summary = summary;
    }
  }

  // Return with all fields from parsed
  return { ...fallback, ...parsed } as T;
}

/**
 * Generate AI descriptions for Commerce analytics
 */
export async function generateCommerceAIDescriptions(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): Promise<CommerceAIDescriptions> {
  try {
    const aiGateway = new AIGateway();

    // Build enriched context
    const context = buildCommerceAIContext(analytics, signals);

    // Generate all descriptions in parallel (all required - use Promise.all)
    const [
      transitionReadiness,
      careerClusters,
      specialisationReadiness,
      mastersVsJob,
      geographicLeverage,
      primaryRisk,
    ] = await Promise.all([
      generateTransitionReadinessDescription(analytics, signals, context, aiGateway),
      generateCareerClusterDescriptions(analytics, signals, context, aiGateway),
      generateSpecialisationReadinessDescription(analytics, signals, context, aiGateway),
      generateMastersVsJobDescription(analytics, signals, context, aiGateway),
      generateGeographicLeverageDescription(analytics, signals, context, aiGateway),
      generatePrimaryRiskDescription(analytics, signals, context, aiGateway),
    ]);

    // Generate resource searches (optional, can fail gracefully)
    let resourceSearches;
    try {
      resourceSearches = await generateResourceSearches(analytics, context, aiGateway);
    } catch (error) {
      logger.warn('[CommerceAI] Resource search generation failed', { error });
      // Continue without resource searches
    }

    const descriptions = {
      transitionReadiness,
      careerClusters,
      specialisationReadiness,
      mastersVsJob,
      geographicLeverage,
      primaryRisk,
      resourceSearches,
    };

    // Validate overall structure - use fallback if invalid
    if (!validateCommerceAIDescriptions(descriptions)) {
      logger.warn('[CommerceAI] Generated descriptions failed validation, using fallback');
      return getCompleteFallbackY3();
    }

    // Apply post-processing filters
    return filterCommerceAIDescriptions(descriptions, context);
  } catch (error) {
    logger.error('[CommerceAI] Error generating descriptions, using fallback', error);
    return getCompleteFallbackY3();
  }
}

/**
 * Generate transition readiness description with 5-section format
 */
async function generateTransitionReadinessDescription(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<{ summary: string; structured: StructuredDescription }> {
  const basePrompt = `You are helping a B.Com Year-3 student understand their transition readiness patterns in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what this readiness pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should", "you must")
- Focus on explaining patterns, not making predictions
- Use calm, grounded tone appropriate for final-year undergraduate students

STUDENT CONTEXT:
- Transition Readiness Score: ${analytics.transition_readiness_score}/100 (${analytics.transition_readiness_band})
- Execution Band: ${context.preparation_profile.execution_band}
- Direction Band: ${context.preparation_profile.direction_band}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Risk Band: ${context.preparation_profile.risk_band}
- Commitment Readiness: ${context.decision_patterns.commitment_readiness}
- Clarity Level: ${context.decision_patterns.clarity_level}
- Financial Constraints: ${context.constraint_profile.financial_band}
- Family Influence: ${context.constraint_profile.family_influence}
- Location Flexibility: ${context.constraint_profile.location_flexibility}
- Year: 3 (Final year of B.Com - transition from degree to career or further studies)

CORE INDICES (0.0 - 1.0):
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%
- Directional Clarity: ${(analytics.indices.directional_clarity * 100).toFixed(0)}%
- Confidence Stability: ${(analytics.indices.confidence_stability * 100).toFixed(0)}%
- Opportunity Awareness: ${(analytics.indices.opportunity_awareness * 100).toFixed(0)}%

YEAR-3 CONTEXT: Final year is when transition decisions become concrete. This student is at a point where positioning and readiness patterns matter. The key question is: "How ready am I for the transition from B.Com to career or further studies?"

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this transition readiness pattern means for a B.Com Year-3 student in India.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary of transition readiness state",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

Be factual, neutral, and respectful. No motivational language, no promises, no predictions. Focus on B.Com student context in India.`;

  // Gemini enrichment prompt (adds cultural context and broader perspective)
  const geminiPrompt = `${basePrompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context where relevant
- Consider regional variations in job markets and opportunities
- Include broader perspective on B.Com transition patterns in Indian context
- Validate that the description is culturally appropriate and sensitive`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  // Transition readiness is CRITICAL - use consensus strategy
  const fallback: { summary: string; structured: StructuredDescription } = {
    summary: 'Your transition readiness is developing. This is normal in Year 3.',
    structured: {
      what_this_means: ['Transition patterns are forming', 'Readiness is in progress', 'This is expected in Year 3'],
      who_typically_shows_this: ['Final-year B.Com students', 'Students preparing for transition', 'Students building readiness'],
      what_it_typically_indicates: ['Normal transition process', 'Readiness formation', 'Preparation development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on preparation', 'Make informed decisions'],
      how_it_can_evolve: ['Readiness will strengthen', 'Preparation will improve', 'Confidence will grow'],
    },
  };

  return await generateEnhancedDescriptionY3(
    basePrompt,
    geminiPrompt,
    fallback,
    context,
    analytics,
    true, // isCritical = true for transition readiness
    'transition'
  );
}

/**
 * Generate career cluster descriptions with 5-section structured format
 */
async function generateCareerClusterDescriptions(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<Array<{ cluster_id: string; structured: StructuredDescription; typical_roles: string[] }>> {
  const clusterIds = analytics.top_clusters;
  if (clusterIds.length === 0) return [];

  const prompt = `You are helping a B.Com Year-3 student understand their career cluster alignment in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what each cluster typically involves and typical role examples
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should", "you must")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Top Career Clusters: ${clusterIds.join(', ')}
- Commercial Orientation: ${context.career_alignment.commercial_orientation}
- Analytical vs Operational: ${context.career_alignment.analytical_operational_balance}
- Risk Tolerance: ${context.decision_patterns.risk_tolerance}
- Year: 3 (Final year of B.Com - transition and positioning phase)

CORE INDICES (0.0 - 1.0):
- Commercial Orientation: ${(analytics.indices.commercial_orientation * 100).toFixed(0)}%
- Analytical vs Operational Fit: ${(analytics.indices.analytical_operational_fit * 100).toFixed(0)}%
- Risk Appetite: ${(analytics.indices.risk_appetite * 100).toFixed(0)}%
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%

YEAR-3 CONTEXT: Final year is about positioning and transition. These clusters reflect alignment patterns based on current signals.

TASK:
For each cluster ID, provide a structured 5-section explanation and typical role examples.

CLUSTER IDs:
${clusterIds.map(id => `- ${id}`).join('\n')}

REQUIREMENTS:
- Use structured 5-section format for each cluster
- List 3-5 typical role titles per cluster (relevant to B.Com graduates in India)
- NO prescriptive language ("you should", "recommended")
- NO rankings ("best", "top", "ideal")
- NO predictions ("will succeed")
- Focus on what these clusters represent, not what to choose

Return JSON array:
[
  {
    "cluster_id": "finance_accounting",
    "structured": {
      "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
    },
    "typical_roles": ["Role 1", "Role 2", "Role 3"]
  },
  ...
]

Be factual, neutral, and respectful. No motivational language, no promises, no predictions. Focus on B.Com student context in India.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for each career cluster
- Consider regional variations in job markets
- Include broader perspective on B.Com career paths in Indian context
- Validate cultural appropriateness`;

  // Use ensemble pattern: OpenAI (primary) + Gemini (enrichment) with correct models from plan
  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite

  const [openaiResponse, geminiResponse] = await Promise.allSettled([
    aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'openai',
      model: openaiModel.model,
    } as any),
    aiGateway.callAI({
      role: 'explanation',
      prompt: geminiPrompt,
      provider: 'gemini',
      model: geminiModel.model,
    } as any),
  ]);

  const openai = openaiResponse.status === 'fulfilled' ? openaiResponse.value : null;
  const gemini = geminiResponse.status === 'fulfilled' ? geminiResponse.value : null;

  // Fallback career clusters
  const careerClustersFallback: CommerceAIDescriptions['careerClusters'] = [{
    cluster_id: 'general_commerce',
    structured: {
      what_this_means: ['Multiple career paths are available', 'Year 3 is about finalizing direction'],
      who_typically_shows_this: ['Final year students exploring options'],
      what_it_typically_indicates: ['Broad foundation is formed', 'Ready for specialization'],
      what_to_be_mindful_of: ['Start focusing on specific paths', 'Build specialized skills'],
      how_it_can_evolve: ['Through final year internships', 'By engaging with industry'],
    },
    typical_roles: [],
    learning_resources: [],
  }];

  // Use OpenAI as primary
  let finalResponse = openai;
  if (!finalResponse || !finalResponse.success) {
    if (gemini && gemini.success) {
      logger.warn('[CommerceAI] Using Gemini as fallback for career clusters');
      finalResponse = gemini;
    } else {
      logger.error('[CommerceAI] Both OpenAI and Gemini failed for career clusters, using fallback');
      return careerClustersFallback;
    }
  }

  if (finalResponse && finalResponse.success && finalResponse.content) {
    const parseResult = safeParseCommerceJson<CommerceAIDescriptions['careerClusters']>(
      finalResponse.content,
      'careerClusters'
    );
    if (parseResult.parsed === null) {
      return careerClustersFallback;
    }
    let parsed = parseResult.parsed;
    if (!Array.isArray(parsed)) {
      logger.warn('[CommerceAI] Career clusters response is not an array, using fallback');
      return careerClustersFallback;
    }

    // If Gemini enrichment available, merge insights
    if (gemini && gemini.success && gemini.content && openai?.success && openai.content) {
      const geminiResult = safeParseCommerceJson<CommerceAIDescriptions['careerClusters']>(
        gemini.content,
        'careerClusters.gemini_merge'
      );
      if (geminiResult.parsed !== null && Array.isArray(geminiResult.parsed)) {
        const geminiParsed = geminiResult.parsed;
        try {
          parsed = parsed.map((cluster: CommerceAIDescriptions['careerClusters'][0], idx: number) => {
            const geminiCluster = geminiParsed[idx] as { structured?: unknown } | undefined;
            if (geminiCluster && geminiCluster.structured) {
              const normalized = validateAndNormalizeGeminiOutput(geminiCluster.structured);
              if (normalized && cluster.structured) {
                Object.keys(cluster.structured).forEach((key: string) => {
                  const primary = cluster.structured[key as keyof StructuredDescription] || [];
                  const enrichment = normalized[key as keyof StructuredDescription] || [];
                  const merged = [...primary];
                  const primaryLower = primary.map((p: string) => p.toLowerCase());
                  enrichment.forEach((item: string) => {
                    if (merged.length < 3 && !primaryLower.includes(item.toLowerCase())) {
                      merged.push(item);
                    }
                  });
                  cluster.structured[key as keyof StructuredDescription] = merged.slice(0, 3) as string[];
                });
              }
            }
            return cluster;
          });
        } catch (e) {
          logger.warn('[CommerceAI] Failed to merge Gemini enrichment for career clusters', { error: e });
        }
      }
    }

    const validated = parsed.filter((item: CommerceAIDescriptions['careerClusters'][0]) => {
      return item.cluster_id && validateStructuredDescription(item.structured);
    });
    if (validated.length === 0) {
      logger.warn('[CommerceAI] No valid cluster descriptions found, using fallback');
      return careerClustersFallback;
    }
    return validated;
  }

  logger.warn('[CommerceAI] Career clusters AI call returned empty response, using fallback');
  return careerClustersFallback;
}

/**
 * Generate specialisation readiness description
 */
async function generateSpecialisationReadinessDescription(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<{ explanation: string; context: string }> {
  const prompt = `You are helping a B.Com Year-3 student understand their specialisation readiness in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this readiness pattern typically means
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should specialise now")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Specialisation Readiness: ${analytics.specialisation_readiness}
- Execution Band: ${context.preparation_profile.execution_band}
- Direction Band: ${context.preparation_profile.direction_band}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Year: 3 (Final year of B.Com)

CORE INDICES (0.0 - 1.0):
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%
- Directional Clarity: ${(analytics.indices.directional_clarity * 100).toFixed(0)}%
- Confidence Stability: ${(analytics.indices.confidence_stability * 100).toFixed(0)}%

TASK:
Explain what this specialisation readiness state means in neutral, pattern-based language for a B.Com Year-3 student in India.

REQUIREMENTS:
- Explain what this readiness pattern typically indicates
- Provide context about when specialisation timing matters in B.Com context
- NO prescriptive language ("you should specialise now")
- NO predictions ("will succeed if you specialise")
- Use pattern language ("People with similar patterns often...")

Return JSON:
{
  "explanation": "What this readiness state means (3-4 sentences)",
  "context": "Context about specialisation timing in B.Com (2-3 sentences)"
}`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on specialisation timing for B.Com graduates
- Consider regional variations in specialisation patterns
- Include broader perspective on when specialisation matters in Indian job market`;

  // Use ensemble pattern with correct models from plan
  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite

  const [openaiResponse, geminiResponse] = await Promise.allSettled([
    aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
  ]);

  const openai = openaiResponse.status === 'fulfilled' ? openaiResponse.value : null;
  const gemini = geminiResponse.status === 'fulfilled' ? geminiResponse.value : null;

  // Fallback for specialisation readiness
  const specialisationFallback = {
    explanation: 'Your specialisation readiness is developing. Final year is often when students clarify their specific career direction.',
    context: 'Many B.Com graduates find their specialisation path through internships and industry exposure during final year.',
  };

  let finalResponse = openai;
  if (!finalResponse || !finalResponse.success) {
    if (gemini && gemini.success) {
      logger.warn('[CommerceAI] Using Gemini as fallback for specialisation readiness');
      finalResponse = gemini;
    } else {
      logger.error('[CommerceAI] Both OpenAI and Gemini failed for specialisation readiness, using fallback');
      return specialisationFallback;
    }
  }

  if (finalResponse && finalResponse.success && finalResponse.content) {
    const parseResult = safeParseCommerceJson<{ explanation?: string; context?: string }>(
      finalResponse.content,
      'specialisationReadiness'
    );
    if (parseResult.parsed === null) {
      return specialisationFallback;
    }
    const parsed = parseResult.parsed;

    if (gemini && gemini.success && gemini.content && openai?.success) {
      const geminiResult = safeParseCommerceJson<{ context?: string }>(gemini.content, 'specialisationReadiness.gemini_merge');
      if (geminiResult.parsed !== null && geminiResult.parsed.context && parsed.context) {
        parsed.context = `${parsed.context} ${geminiResult.parsed.context}`.trim();
      }
    }

    return {
      explanation: parsed.explanation || specialisationFallback.explanation,
      context: parsed.context || specialisationFallback.context,
    };
  }

  logger.warn('[CommerceAI] Specialisation readiness AI call returned empty response, using fallback');
  return specialisationFallback;
}

/**
 * Generate Masters vs Job description
 */
async function generateMastersVsJobDescription(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<{ explanation: string; context: string }> {
  const prompt = `You are helping a B.Com Year-3 student understand their Masters vs Job pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this pattern typically means
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should do masters", "you should get a job")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Masters vs Job State: ${analytics.masters_vs_job}
- Direction Band: ${context.preparation_profile.direction_band}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Risk Tolerance: ${context.decision_patterns.risk_tolerance}
- Financial Constraints: ${context.constraint_profile.financial_band}
- Year: 3 (Final year of B.Com)

CORE INDICES (0.0 - 1.0):
- Directional Clarity: ${(analytics.indices.directional_clarity * 100).toFixed(0)}%
- Confidence Stability: ${(analytics.indices.confidence_stability * 100).toFixed(0)}%
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%
- Risk Appetite: ${(analytics.indices.risk_appetite * 100).toFixed(0)}%

TASK:
Explain what this Masters vs Job state means in neutral, pattern-based language for a B.Com Year-3 student in India.

REQUIREMENTS:
- Explain what this pattern typically indicates
- Provide context about common patterns in B.Com transitions in India
- NO prescriptive language ("you should do masters", "you should get a job")
- NO predictions ("will succeed with masters")
- Use pattern language ("People with similar patterns often...")

Return JSON:
{
  "explanation": "What this state means (4-5 sentences)",
  "context": "Context about Masters vs Job patterns in B.Com (2-3 sentences)"
}`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on Masters vs Job patterns for B.Com graduates
- Consider regional variations in job markets and higher education patterns
- Include broader perspective on Masters vs Job decisions in Indian context`;

  // Use ensemble pattern with correct models from plan
  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite

  const [openaiResponse, geminiResponse] = await Promise.allSettled([
    aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
  ]);

  const openai = openaiResponse.status === 'fulfilled' ? openaiResponse.value : null;
  const gemini = geminiResponse.status === 'fulfilled' ? geminiResponse.value : null;

  // Fallback for masters vs job
  const mastersVsJobFallback = {
    explanation: 'Your Masters vs Job pattern is developing. This is a common decision point for final year B.Com students.',
    context: 'Many B.Com graduates consider both options and find that the right choice depends on their specific career goals and circumstances.',
  };

  let finalResponse = openai;
  if (!finalResponse || !finalResponse.success) {
    if (gemini && gemini.success) {
      logger.warn('[CommerceAI] Using Gemini as fallback for masters vs job');
      finalResponse = gemini;
    } else {
      logger.error('[CommerceAI] Both OpenAI and Gemini failed for masters vs job, using fallback');
      return mastersVsJobFallback;
    }
  }

  if (finalResponse && finalResponse.success && finalResponse.content) {
    const parseResult = safeParseCommerceJson<{ explanation?: string; context?: string }>(
      finalResponse.content,
      'mastersVsJob'
    );
    if (parseResult.parsed === null) {
      return mastersVsJobFallback;
    }
    const parsed = parseResult.parsed;

    if (gemini && gemini.success && gemini.content && openai?.success) {
      const geminiResult = safeParseCommerceJson<{ context?: string }>(gemini.content, 'mastersVsJob.gemini_merge');
      if (geminiResult.parsed !== null && geminiResult.parsed.context && parsed.context) {
        parsed.context = `${parsed.context} ${geminiResult.parsed.context}`.trim();
      }
    }

    return {
      explanation: parsed.explanation || mastersVsJobFallback.explanation,
      context: parsed.context || mastersVsJobFallback.context,
    };
  }

  logger.warn('[CommerceAI] Masters vs Job AI call returned empty response, using fallback');
  return mastersVsJobFallback;
}

/**
 * Generate geographic leverage description
 */
async function generateGeographicLeverageDescription(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<{ explanation: string; city_examples: string[] }> {
  const prompt = `You are helping a B.Com Year-3 student understand their geographic leverage in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this geographic pattern typically means
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should move to...")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Geographic Leverage: ${analytics.geographic_leverage}
- Risk Tolerance: ${context.decision_patterns.risk_tolerance}
- Location Flexibility: ${context.constraint_profile.location_flexibility}
- Financial Constraints: ${context.constraint_profile.financial_band}
- Year: 3 (Final year of B.Com)

CORE INDICES (0.0 - 1.0):
- Risk Appetite: ${(analytics.indices.risk_appetite * 100).toFixed(0)}%
- Constraint Sensitivity: ${(analytics.indices.constraint_sensitivity * 100).toFixed(0)}%
- Opportunity Awareness: ${(analytics.indices.opportunity_awareness * 100).toFixed(0)}%

TASK:
Explain what this geographic leverage category means and provide relevant city examples for a B.Com Year-3 student in India.

REQUIREMENTS:
- Explain what this geographic pattern typically indicates
- List 3-5 relevant city examples (Indian cities relevant for B.Com graduates)
- NO prescriptive language ("you should move to...")
- NO rankings ("best city", "top location")
- Use descriptive language ("Cities in this category typically...")

Return JSON:
{
  "explanation": "What this geographic leverage means (3-4 sentences)",
  "city_examples": ["City 1", "City 2", "City 3", "City 4"]
}`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific city context and regional job market insights
- Consider cost of living and opportunity variations across Indian cities
- Include broader perspective on geographic leverage for B.Com graduates in India`;

  // Use ensemble pattern with correct models from plan
  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); // Use gpt-5.2 (mapped to gpt-4o)
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); // Use gemini-2.5-flash-lite

  const [openaiResponse, geminiResponse] = await Promise.allSettled([
    aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
  ]);

  const openai = openaiResponse.status === 'fulfilled' ? openaiResponse.value : null;
  const gemini = geminiResponse.status === 'fulfilled' ? geminiResponse.value : null;

  // Fallback for geographic leverage
  const geographicFallback = {
    explanation: 'Your geographic leverage patterns are developing. Many B.Com graduates find opportunities across different city tiers in India.',
    city_examples: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'],
  };

  let finalResponse = openai;
  if (!finalResponse || !finalResponse.success) {
    if (gemini && gemini.success) {
      logger.warn('[CommerceAI] Using Gemini as fallback for geographic leverage');
      finalResponse = gemini;
    } else {
      logger.error('[CommerceAI] Both OpenAI and Gemini failed for geographic leverage, using fallback');
      return geographicFallback;
    }
  }

  if (finalResponse && finalResponse.success && finalResponse.content) {
    const parseResult = safeParseCommerceJson<{ explanation?: string; city_examples?: string[] }>(
      finalResponse.content,
      'geographicLeverage'
    );
    if (parseResult.parsed === null) {
      return geographicFallback;
    }
    const parsed = parseResult.parsed;

    if (gemini && gemini.success && gemini.content && openai?.success) {
      const geminiResult = safeParseCommerceJson<{ city_examples?: string[] }>(gemini.content, 'geographicLeverage.gemini_merge');
      if (geminiResult.parsed !== null && geminiResult.parsed.city_examples && Array.isArray(geminiResult.parsed.city_examples)) {
        const merged = [...(parsed.city_examples || [])];
        const existing = merged.map(c => c.toLowerCase());
        geminiResult.parsed.city_examples.forEach((city: string) => {
          if (merged.length < 5 && !existing.includes(city.toLowerCase())) {
            merged.push(city);
          }
        });
        parsed.city_examples = merged.slice(0, 5);
      }
    }

    return {
      explanation: parsed.explanation || geographicFallback.explanation,
      city_examples: Array.isArray(parsed.city_examples) && parsed.city_examples.length > 0 ? parsed.city_examples : geographicFallback.city_examples,
    };
  }

  logger.warn('[CommerceAI] Geographic leverage AI call returned empty response, using fallback');
  return geographicFallback;
}

/**
 * Generate primary risk description with 5-section structured format
 */
async function generatePrimaryRiskDescription(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<{ explanation: string; structured: StructuredDescription; mitigation_context: string }> {
  const prompt = `You are helping a B.Com Year-3 student understand their primary risk pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this risk pattern typically means
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should avoid...", "you must...")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Primary Risk: ${analytics.primary_risk}
- Execution Band: ${context.preparation_profile.execution_band}
- Direction Band: ${context.preparation_profile.direction_band}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Financial Constraints: ${context.constraint_profile.financial_band}
- Year: 3 (Final year of B.Com)
- Time Horizon: Next 12-18 months

CORE INDICES (0.0 - 1.0):
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%
- Directional Clarity: ${(analytics.indices.directional_clarity * 100).toFixed(0)}%
- Confidence Stability: ${(analytics.indices.confidence_stability * 100).toFixed(0)}%
- Constraint Sensitivity: ${(analytics.indices.constraint_sensitivity * 100).toFixed(0)}%
- Opportunity Awareness: ${(analytics.indices.opportunity_awareness * 100).toFixed(0)}%

TASK:
Explain what this primary risk means in neutral, pattern-based language for a B.Com Year-3 student in India. Provide both a brief explanation and a structured 5-section breakdown.

REQUIREMENTS:
- Explain what this risk pattern typically indicates
- Provide structured 5-section format
- Provide context about common mitigation patterns (not advice, just patterns)
- NO prescriptive language ("you should avoid...", "you must...")
- NO predictions ("will fail", "will struggle")
- Use pattern language ("People with similar patterns often experience...")

Return JSON:
{
  "explanation": "What this risk pattern means (4-5 sentences)",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  },
  "mitigation_context": "Context about common patterns people use (not advice, just patterns) (2-3 sentences)"
}`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific risk context and cultural considerations
- Consider regional variations in risk patterns for B.Com graduates
- Include broader perspective on risk mitigation patterns in Indian context`;

  // Use enhanced generation with consensus strategy (non-critical - use race)
  const fallback: { explanation: string; structured: StructuredDescription; mitigation_context: string } = {
    explanation: `This risk pattern (${analytics.primary_risk}) indicates potential challenges in the transition phase.`,
    structured: {
      what_this_means: [
        `This risk pattern suggests ${analytics.primary_risk}`,
        'It reflects patterns seen in final-year students',
      ],
      who_typically_shows_this: [
        'Students with similar preparation profiles',
        'Those facing similar constraints',
      ],
      what_it_typically_indicates: [
        'Common pattern in transition phase',
        'Worth understanding and planning for',
      ],
      what_to_be_mindful_of: [
        'Awareness helps in planning',
        'Many students navigate similar patterns',
      ],
      how_it_can_evolve: [
        'Patterns can be addressed with awareness',
        'Planning and preparation help mitigate risks',
      ],
    },
    mitigation_context: 'People with similar patterns often use various strategies to navigate transitions.',
  };

  try {
    const result = await generateEnhancedDescriptionY3<{ explanation: string; structured: StructuredDescription; mitigation_context: string }>(
      prompt,
      geminiPrompt,
      fallback,
      context,
      analytics, // Pass analytics for CA path detection
      false, // Non-critical - use race
      'primary_risk'
    );

    // Ensure all required fields are present
    return {
      explanation: result.explanation || fallback.explanation,
      structured: result.structured || fallback.structured,
      mitigation_context: result.mitigation_context || fallback.mitigation_context,
    };
  } catch (error) {
    logger.error('[CommerceAI] Error generating primary risk description', error);
    return fallback;
  }
}

/**
 * Generate resource searches using Gemini (alternative to Perplexity for research)
 */
async function generateResourceSearches(
  analytics: CommerceAnalytics,
  context: CommerceAIContext,
  aiGateway: AIGateway
): Promise<CommerceAIDescriptions['resourceSearches']> {
  const clusterIds = analytics.top_clusters;
  if (clusterIds.length === 0) return undefined;

  // Build prompt for resource search
  const prompt = `You are a research assistant for B.Com Year-3 career resources in India. Your role is to find relevant learning resources, NOT to recommend careers.

CRITICAL RULES:
- Do NOT recommend careers or predict outcomes
- Find factual, current resources (2024-2025)
- Focus on learning and skill development
- NO fit assessments or rankings

STUDENT CONTEXT:
- Career Clusters: ${clusterIds.join(', ')}
- Commercial Orientation: ${context.career_alignment.commercial_orientation}
- Year: 3 (Final year of B.Com)
- Focus: Transition and positioning resources

TASK:
For each cluster, find relevant learning resources (courses, certifications, skills, networks) that are commonly used by people exploring these career paths.

REQUIREMENTS:
- Provide factual, current resources (2024-2025)
- Focus on learning and skill development
- NO career recommendations
- NO fit assessments
- List resources that are commonly used, not "best" or "recommended"

For each cluster, provide:
- Courses (online/offline learning programs)
- Certifications (industry-recognized credentials)
- Skills (technical/soft skills commonly needed)
- Networks (professional communities, forums)

Return JSON:
{
  "career_clusters": [
    {
      "cluster_id": "finance_accounting",
      "resources": [
        {
          "title": "Resource name",
          "description": "What this resource provides",
          "type": "course" | "certification" | "skill" | "network",
          "relevance": "Why this is relevant to this cluster"
        }
      ]
    }
  ]
}`;

  // Use Gemini for research (alternative to Perplexity due to rate limits)
  const researchModel = selectAIModel(AITaskType.CAREER_DEEP_RESEARCH); // Use gemini-3-flash-preview

  const fallback: CommerceAIDescriptions['resourceSearches'] = {
    career_clusters: clusterIds.map(id => ({
      cluster_id: id,
      resources: [
        {
          title: `${id} Career Resources`,
          description: `General learning resources for ${id} careers.`,
          type: 'article',
          relevance: `Introductory resources for ${id} cluster.`,
        },
      ],
    })),
  };

  try {
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      provider: researchModel.provider,
      model: researchModel.model,
    } as any);

    if (!response.success || !response.content) {
      logger.warn('[CommerceAI] AI call failed for resource searches, using fallback');
      return fallback;
    }

    const result = parseAIResponse<CommerceAIDescriptions['resourceSearches']>(
      response.content,
      {
        logContext: 'resourceSearches',
        expectedFormat: 'nested',
        fallback
      }
    );

    return result || fallback;
  } catch (error) {
    logger.error('[CommerceAI] Error generating resource searches', error);
    return fallback;
  }
}

// =====================================================
// POST-PROCESSING FILTERS
// =====================================================

/**
 * Filter structured description based on context sensitivity
 */
function filterStructuredDescription(
  description: StructuredDescription,
  context: CommerceAIContext
): StructuredDescription {
  const filtered = { ...description };

  // Remove pressure-heavy language if confidence is low
  if (context.confidence_score < 0.4 || context.preparation_profile.confidence_band === 'low') {
    const pressureKeywords = [
      'intense pressure',
      'high stress',
      'extreme pressure',
      'overwhelming',
      'crushing',
      'unbearable',
      'breakdown',
      'collapse',
      'failure',
      'hopeless',
      'desperate'
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );

    filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  // If constraint sensitivity is high, make language more supportive
  if (context.constraint_profile.financial_band === 'high' ||
    context.constraint_profile.family_influence === 'high') {
    // Ensure language is supportive, not judgmental
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
      // Replace judgmental language with supportive language
      return item
        .replace(/you must/g, 'students often find it helpful to')
        .replace(/you should/g, 'some students benefit from')
        .replace(/you need to/g, 'it can be useful to');
    });
  }

  // If location flexibility is low (high constraints), remove competitive language
  if (context.constraint_profile.location_flexibility === 'low') {
    const competitiveKeywords = ['better than', 'worse than', 'outperform', 'fall behind'];
    filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
      item => !competitiveKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  return filtered;
}

/**
 * Filter Commerce AI descriptions based on context sensitivity
 */
function filterCommerceAIDescriptions(
  descriptions: CommerceAIDescriptions,
  context: CommerceAIContext
): CommerceAIDescriptions {
  return {
    transitionReadiness: {
      summary: descriptions.transitionReadiness.summary,
      structured: filterStructuredDescription(descriptions.transitionReadiness.structured, context),
    },
    careerClusters: descriptions.careerClusters.map(cluster => ({
      cluster_id: cluster.cluster_id,
      structured: filterStructuredDescription(cluster.structured, context),
      typical_roles: cluster.typical_roles,
      learning_resources: cluster.learning_resources,
    })),
    specialisationReadiness: descriptions.specialisationReadiness,
    mastersVsJob: descriptions.mastersVsJob,
    geographicLeverage: descriptions.geographicLeverage,
    primaryRisk: {
      explanation: descriptions.primaryRisk.explanation,
      structured: filterStructuredDescription(descriptions.primaryRisk.structured, context),
      mitigation_context: descriptions.primaryRisk.mitigation_context,
    },
    resourceSearches: descriptions.resourceSearches,
  };
}

/**
 * Get complete fallback descriptions when AI generation fails for Year 3
 */
function getCompleteFallbackY3(): CommerceAIDescriptions {
  return {
    transitionReadiness: {
      summary: 'Your transition readiness is developing. Final year is about clarifying your next steps.',
      structured: {
        what_this_means: ['You are approaching career transition', 'Final year focus is building'],
        who_typically_shows_this: ['Final-year B.Com students'],
        what_it_typically_indicates: ['Normal progression pattern', 'Building towards decisions'],
        what_to_be_mindful_of: ['Start focusing on specific paths', 'Build relevant connections'],
        how_it_can_evolve: ['Through final year internships', 'By engaging with industry'],
      },
    },
    careerClusters: [{
      cluster_id: 'general_commerce',
      structured: {
        what_this_means: ['Multiple career paths remain open', 'Final year helps narrow focus'],
        who_typically_shows_this: ['B.Com students exploring options'],
        what_it_typically_indicates: ['Broad foundation formed', 'Ready for specialization'],
        what_to_be_mindful_of: ['Time to make focused choices', 'Build specialized skills'],
        how_it_can_evolve: ['Through targeted internships', 'By industry engagement'],
      },
      typical_roles: [],
      learning_resources: [],
    }],
    specialisationReadiness: {
      explanation: 'Your specialisation readiness is developing. Final year is often when students clarify their specific direction.',
      context: 'Many B.Com graduates find their path through internships and industry exposure.',
    },
    mastersVsJob: {
      explanation: 'Your Masters vs Job pattern is developing. This is a common decision point for final year students.',
      context: 'Many graduates consider both options and find the right choice depends on their goals.',
    },
    geographicLeverage: {
      explanation: 'Your geographic patterns are developing. B.Com graduates find opportunities across city tiers.',
      city_examples: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'],
    },
    primaryRisk: {
      explanation: 'Your risk patterns are within normal range for final-year students.',
      structured: {
        what_this_means: ['Some uncertainty is normal', 'Patterns are still developing'],
        who_typically_shows_this: ['Final-year students making decisions'],
        what_it_typically_indicates: ['Normal decision-making phase', 'Worth monitoring but not concerning'],
        what_to_be_mindful_of: ['Continue building clarity', 'Stay open to opportunities'],
        how_it_can_evolve: ['Through focused effort', 'With more information'],
      },
      mitigation_context: 'Many students navigate this phase successfully with active exploration.',
    },
    resourceSearches: {
      career_clusters: [{
        cluster_id: 'general_commerce',
        resources: [
          {
            title: 'B.Com Final Year Career Planning Guide',
            description: 'Resources for career planning in final year',
            type: 'article' as const,
            relevance: 'Helps with understanding career options',
          },
        ],
      }],
    },
  };
}
