/**
 * COMMERCE YEAR-1 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for B.Com Year-1 analytics.
 * Focus: Orientation snapshot, identity grounding, early-stage patterns.
 * 
 * TONE: Reassuring + honest (no urgency, normalize uncertainty)
 * 
 * IMPROVEMENTS:
 * - 5-section structured format (inspired by NEET possibility discovery)
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with B.Com-specific context
 * - Year-1 specific: Reassuring tone, no urgency language
 */

import { AIGateway } from '../orchestration/aiGateway';
import { CommerceY1Analytics, CommerceY1Signals } from '../analytics/commerce-y1-analytics';
import { buildCommerceY1AIContext, CommerceY1AIContext } from './commerceAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { logger } from '../utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectCommerceExample, addMarketDataInsights } from './commerceToneTransformer';
import { getCommerceMarketData } from './commercePerplexityResearch';

// =====================================================
// TYPE DEFINITIONS (5-SECTION FORMAT)
// =====================================================

export interface CommerceY1AIDescriptions {
  orientationSnapshot: {
    summary: string;
    structured: StructuredDescription;
  };
  primaryInsight: {
    label: string;
    structured: StructuredDescription;
  };
  careerClusters: Array<{
    cluster_id: string;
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
    if (!candidate[field].every((item: unknown) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

interface CommerceY1AIDescriptionsCandidate {
  orientationSnapshot?: {
    summary?: unknown;
    structured?: unknown;
  };
  primaryInsight?: {
    label?: unknown;
    structured?: unknown;
  };
  careerClusters?: Array<{
    cluster_id?: unknown;
    structured?: unknown;
  }>;
}

function validateCommerceY1AIDescriptions(data: unknown): data is CommerceY1AIDescriptions {
  if (!data || typeof data !== 'object') return false;
  
  const candidate = data as CommerceY1AIDescriptionsCandidate;
  
  if (!candidate.orientationSnapshot || 
      typeof candidate.orientationSnapshot.summary !== 'string' ||
      !validateStructuredDescription(candidate.orientationSnapshot.structured)) {
    return false;
  }
  
  if (!candidate.primaryInsight ||
      typeof candidate.primaryInsight.label !== 'string' ||
      !validateStructuredDescription(candidate.primaryInsight.structured)) {
    return false;
  }
  
  if (!Array.isArray(candidate.careerClusters) || candidate.careerClusters.length === 0) {
    return false;
  }
  
  for (const cluster of candidate.careerClusters) {
    if (typeof cluster.cluster_id !== 'string' || !validateStructuredDescription(cluster.structured)) {
      return false;
    }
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
      logger.error(`[Commerce] JSON parse failed (${logContext})`, {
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
// POST-PROCESSING FILTERS
// =====================================================

function filterStructuredDescription(
  description: StructuredDescription,
  context: CommerceY1AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // Year-1 specific: Remove urgency language (always, regardless of confidence)
  const urgencyKeywords = [
    'you must',
    'you should',
    'you need to',
    'urgent',
    'immediately',
    'right now',
    'hurry',
    'quickly',
    'as soon as possible',
    'time is running out',
    'don\'t wait',
    'act now'
  ];

  filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
    let cleaned = item;
    urgencyKeywords.forEach(keyword => {
      cleaned = cleaned.replace(new RegExp(keyword, 'gi'), '');
    });
    return cleaned.trim();
  }).filter(item => item.length > 0);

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
      'desperate',
      'behind',
      'falling behind',
      'too late'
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
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
      return item
        .replace(/you must/g, 'students often find it helpful to')
        .replace(/you should/g, 'some students benefit from')
        .replace(/you need to/g, 'it can be useful to');
    });
  }

  // Year-1 specific: Remove comparison language (normalize uncertainty)
  const comparisonKeywords = ['better than', 'worse than', 'outperform', 'fall behind', 'ahead of', 'behind others'];
  filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
    item => !comparisonKeywords.some(keyword => item.toLowerCase().includes(keyword))
  );

  return filtered;
}

export function filterCommerceY1AIDescriptions(
  descriptions: CommerceY1AIDescriptions,
  context: CommerceY1AIContext
): CommerceY1AIDescriptions {
  return {
    orientationSnapshot: {
      summary: descriptions.orientationSnapshot.summary,
      structured: filterStructuredDescription(descriptions.orientationSnapshot.structured, context),
    },
    primaryInsight: {
      label: descriptions.primaryInsight.label,
      structured: filterStructuredDescription(descriptions.primaryInsight.structured, context),
    },
    careerClusters: descriptions.careerClusters.map(cluster => ({
      cluster_id: cluster.cluster_id,
      structured: filterStructuredDescription(cluster.structured, context),
    })),
    resourceSearches: descriptions.resourceSearches,
  };
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 1
 */
async function generateEnhancedDescriptionY1<T extends { summary?: string; structured: StructuredDescription }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: CommerceY1AIContext,
  analytics?: CommerceY1Analytics,
  category?: string
): Promise<T> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 1)
  const tasks: Array<ParallelTask<string>> = [
    {
      name: 'gpt-4o-mini',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt,
          provider: 'openai',
          model: 'gpt-4o-mini',
        } as any);
        return response.content || '';
      },
    },
    {
      name: 'gemini-2.5-flash',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt: geminiPrompt,
          provider: 'gemini',
          model: 'gemini-2.5-flash',
        } as any);
        return response.content || '';
      },
    },
  ];

  // Race strategy for Year 1 (non-critical)
  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[CommerceY1] Parallel execution failed, using fallback');
    return fallback;
  }

  // Parse JSON with robust error handling
  let parsed: any;
  try {
    // Clean up the response if it has markdown code blocks
    let cleanedData = parallelResult.data.trim();
    if (cleanedData.startsWith('```json')) {
      cleanedData = cleanedData.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedData.startsWith('```')) {
      cleanedData = cleanedData.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    parsed = JSON.parse(cleanedData);
  } catch (error) {
    logger.error('[CommerceY1] Failed to parse AI response, using fallback', error as Error);
    return fallback;
  }

  // Validate structure
  if (!parsed.structured || !validateStructuredDescription(parsed.structured)) {
    const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
    if (!normalized) {
      logger.warn('[CommerceY1] Invalid structured description, using fallback');
      return fallback;
    }
    parsed.structured = normalized;
  }

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getCommerceMarketData(undefined, 1).catch(err => {
    logger.warn('[CommerceY1] Perplexity market data failed', err);
    return null;
  });

  // Check if student might be considering CA path (based on commercial orientation and analytical fit)
  const caPathIndicator = analytics 
    ? (context.preparation_profile.commercial_band === 'high' && analytics.indices.analytical_operational_fit > 0.6)
    : context.preparation_profile.commercial_band === 'high';

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    parsed.structured,
    1,
    { 
      category, 
      confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low',
      ca_path: caPathIndicator
    }
  );

  // Inject commerce example into summary if available
  let summary = parsed.summary || fallback.summary || '';
  if (transformed.real_life_example) {
    summary = injectCommerceExample(summary, { story: transformed.real_life_example } as any);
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
// AI DESCRIPTION GENERATORS (5-SECTION FORMAT)
// =====================================================

/**
 * Generate orientation snapshot description with 5-section format
 */
async function generateOrientationSnapshotDescription(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals,
  context: CommerceY1AIContext,
  aiGateway: AIGateway
): Promise<CommerceY1AIDescriptions['orientationSnapshot']> {
  const prompt = `You are helping a B.Com Year-1 student understand their orientation and belonging patterns in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now", "time is running out")
- NO comparison language ("better than", "worse than", "behind others")
- NO shame language ("falling behind", "too late", "missed opportunity")
- Explain what this orientation pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-1 is about orientation, not urgency

STUDENT CONTEXT:
- Commercial Fit: ${analytics.orientation_snapshot.commercial_fit}
- Thinking Style: ${analytics.orientation_snapshot.thinking_style}
- Energy Pattern: ${analytics.orientation_snapshot.energy_pattern}
- Awareness Level: ${analytics.orientation_snapshot.awareness_level}
- Confidence Pattern: ${analytics.orientation_snapshot.confidence_pattern}
- Commercial Orientation Band: ${context.preparation_profile.commercial_band}
- Motivation Band: ${context.preparation_profile.motivation_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of B.Com - orientation and belonging phase)

CORE INDICES (0.0 - 1.0):
- Commercial Orientation: ${(analytics.indices.commercial_orientation * 100).toFixed(0)}%
- Motivation Source: ${(analytics.indices.motivation_source * 100).toFixed(0)}%
- Opportunity Awareness: ${(analytics.indices.opportunity_awareness * 100).toFixed(0)}%
- Confidence Stability: ${(analytics.indices.confidence_stability * 100).toFixed(0)}%
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%

YEAR-1 CONTEXT: First year is about orientation and belonging. This student is in an early stage of exploration. The core question is: "Am I drifting, or am I just early in the process?" Uncertainty is normal and expected at this stage.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this orientation snapshot means for a B.Com Year-1 student in India. Use reassuring, honest language that normalizes uncertainty.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary that normalizes uncertainty and reassures",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Com Year-1 student context in India. Normalize uncertainty.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for Year-1 orientation patterns
- Consider regional variations in college adjustment patterns
- Include broader perspective on first-year uncertainty in Indian context
- Ensure reassuring, non-urgent tone`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  const fallback: CommerceY1AIDescriptions['orientationSnapshot'] = {
    summary: 'Your orientation patterns are forming. This is normal in Year 1.',
    structured: {
      what_this_means: ['Orientation patterns are developing', 'Belonging is in progress', 'This is expected in Year 1'],
      who_typically_shows_this: ['First-year B.Com students', 'Students adjusting to college', 'Students building routines'],
      what_it_typically_indicates: ['Normal adjustment process', 'Foundation formation', 'Early stage development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on routine', 'Explore gradually'],
      how_it_can_evolve: ['Patterns will stabilize', 'Routines will form', 'Confidence will grow'],
    },
  };

  return await generateEnhancedDescriptionY1(
    prompt,
    geminiPrompt,
    fallback,
    context,
    analytics,
    'orientation'
  );
}

/**
 * Generate primary insight description with 5-section format
 */
async function generatePrimaryInsightDescription(
  analytics: CommerceY1Analytics,
  context: CommerceY1AIContext,
  aiGateway: AIGateway
): Promise<CommerceY1AIDescriptions['primaryInsight']> {
  const insightLabels: Record<CommerceY1Analytics['primary_insight'], string> = {
    orientation_gap: 'Orientation Gap',
    confidence_instability: 'Confidence Instability',
    motivation_fragility: 'Motivation Fragility',
    passive_drift: 'Passive Drift',
    healthy_early_stage: 'Healthy Early Stage',
  };

  const prompt = `You are helping a B.Com Year-1 student understand their primary insight pattern in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now")
- NO comparison language ("better than", "worse than", "behind")
- NO shame language ("falling behind", "too late")
- Explain what this pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Primary Insight: ${insightLabels[analytics.primary_insight]}
- Key Tension: ${analytics.key_tension}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Energy Pattern: ${analytics.orientation_snapshot.energy_pattern}
- Year: 1 (First year of B.Com - orientation and belonging phase)

YEAR-1 CONTEXT: First year often feels uncertain. This pattern reflects how the student handles orientation and belonging. The core question is: "Am I drifting, or am I just early in the process?" Uncertainty is normal and expected.

TASK:
Generate a clear label and a structured 5-section explanation of what this primary insight pattern means for a B.Com Year-1 student in India. Use reassuring, honest language.

Return ONLY valid JSON in this format:
{
  "label": "Clear label for this insight pattern",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Normalize uncertainty.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for Year-1 insight patterns
- Consider regional variations in first-year adjustment patterns
- Include broader perspective on early-stage patterns in Indian context
- Ensure reassuring, non-urgent tone`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  const fallback: CommerceY1AIDescriptions['primaryInsight'] = {
    label: insightLabels[analytics.primary_insight],
    structured: {
      what_this_means: ['This pattern shows your orientation style', 'It reflects how you adapt to B.Com', 'This is common in Year 1'],
      who_typically_shows_this: ['First-year B.Com students', 'Students adjusting to college', 'Students building foundations'],
      what_it_typically_indicates: ['Normal adjustment process', 'Foundation formation', 'Early stage development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on routine', 'Explore gradually'],
      how_it_can_evolve: ['Patterns will stabilize', 'Routines will form', 'Confidence will grow'],
    },
  };

  const result = await generateEnhancedDescriptionY1<{ label: string; structured: StructuredDescription }>(
    prompt,
    geminiPrompt,
    fallback,
    context,
    analytics,
    'insight'
  );

  return {
    label: result.label || fallback.label,
    structured: result.structured,
  };
}

/**
 * Generate career cluster descriptions with 5-section format
 */
async function generateCareerClusterDescriptions(
  analytics: CommerceY1Analytics,
  context: CommerceY1AIContext,
  aiGateway: AIGateway
): Promise<CommerceY1AIDescriptions['careerClusters']> {
  const topClusters = analytics.career_clusters.slice(0, 3);
  if (topClusters.length === 0) return [];

  const prompt = `You are helping a B.Com Year-1 student understand their career cluster alignment in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now")
- NO comparison language ("better than", "worse than")
- Explain what each cluster typically involves, who usually feels comfortable here, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Top 3 Career Clusters: ${topClusters.map((c, i) => `${i + 1}. ${c.cluster_id} (Score: ${(c.score * 100).toFixed(0)}%)`).join(', ')}
- Commercial Orientation: ${context.career_alignment.commercial_orientation}
- Analytical vs Operational: ${context.career_alignment.analytical_operational_balance}
- Year: 1 (First year of B.Com - about understanding direction, not making final choices)

YEAR-1 CONTEXT: First year is about understanding direction, not making final choices. These clusters reflect early alignment patterns based on current signals. Uncertainty is normal.

TASK:
For each of the top 3 career clusters, generate a structured 5-section explanation of what this cluster alignment means for a B.Com Year-1 student in India.

CLUSTER IDs:
${topClusters.map(c => `- ${c.cluster_id}`).join('\n')}

Return ONLY valid JSON array in this format:
[
  {
    "cluster_id": "finance_accounting",
    "structured": {
      "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
      "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
    }
  },
  ...
]

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Com Year-1 student context in India. Normalize uncertainty.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for Year-1 career clusters
- Consider regional variations in early career exploration patterns
- Include broader perspective on first-year career alignment in Indian context
- Ensure reassuring, non-urgent tone`;

  // Use enhanced generation pattern with parallel execution, Perplexity, and tone transformation
  // Generate each cluster using enhanced helper
  const clusterDescriptions = await Promise.all(
    topClusters.map(async (cluster) => {
      const clusterPrompt = `${prompt}

SPECIFIC CLUSTER:
- Cluster ID: ${cluster.cluster_id}
- Score: ${(cluster.score * 100).toFixed(0)}%

Generate ONLY the structured description for this specific cluster in JSON format:
{
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}`;

      const clusterGeminiPrompt = `${clusterPrompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this career cluster
- Consider regional variations in early career exploration patterns
- Include broader perspective on this cluster in Indian context
- Ensure reassuring, non-urgent tone`;

      const fallback: CommerceY1AIDescriptions['careerClusters'][0] = {
        cluster_id: cluster.cluster_id,
        structured: {
          what_this_means: [
            `This cluster (${cluster.cluster_id}) shows early alignment`,
            'It reflects your current interests and strengths',
          ],
          who_typically_shows_this: [
            'First-year B.Com students exploring directions',
            'Those with similar interests and strengths',
          ],
          what_it_typically_indicates: [
            'Early alignment pattern worth exploring',
            'Potential direction to learn more about',
          ],
          what_to_be_mindful_of: [
            'This is exploration, not commitment',
            'Explore multiple clusters before deciding',
          ],
          how_it_can_evolve: [
            'Learn more through internships or projects',
            'Talk to people in this field',
          ],
        },
      };

      try {
        const result = await generateEnhancedDescriptionY1<{ structured: StructuredDescription }>(
          clusterPrompt,
          clusterGeminiPrompt,
          fallback,
          context,
          analytics,
          'career_cluster'
        );

        return {
          cluster_id: cluster.cluster_id,
          structured: result.structured,
        };
      } catch (error) {
        logger.error(`[CommerceY1AI] Failed to generate cluster description for ${cluster.cluster_id}`, error);
        return fallback;
      }
    })
  );

  return clusterDescriptions.filter(c => c !== null);
}

/**
 * Generate resource searches
 */
async function generateResourceSearches(
  analytics: CommerceY1Analytics,
  context: CommerceY1AIContext,
  aiGateway: AIGateway
): Promise<CommerceY1AIDescriptions['resourceSearches']> {
  const prompt = `You are generating learning resource searches for a B.Com Year-1 student in India.

Context:
- Primary Insight: ${analytics.primary_insight}
- Key Tension: ${analytics.key_tension}
- Top Career Clusters: ${context.career_alignment.top_clusters.join(', ')}
- Year: 1 (First year of B.Com)

Year-1 Focus: Orientation, exploration, building awareness, normalizing uncertainty. No urgency.

Generate 3-4 resource search queries that would help this student explore their direction and build orientation awareness. Each query should be specific and actionable.

Rules:
- Queries should be specific and actionable
- Focus on exploration, not advice
- Include both career exploration and skill development
- Be neutral and informative
- NO urgency language
- Relevant to B.Com Year-1 students in India

Return JSON array: [{ "query": "...", "description": "..." }, ...]`;

  // Use enhanced generation pattern with parallel execution, Perplexity, and tone transformation
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 1)
  const tasks: Array<ParallelTask<string>> = [
    {
      name: 'gpt-4o-mini',
      execute: async () => {
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt,
          provider: 'openai',
          model: 'gpt-4o-mini',
        } as any);
        return response.content || '';
      },
    },
    {
      name: 'gemini-2.5-flash',
      execute: async () => {
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for resource searches
- Consider regional variations in learning resources
- Include broader perspective on Year-1 resource needs in Indian context`;
        const response = await aiGateway.callAI({
          role: 'explanation',
          prompt: geminiPrompt,
          provider: 'gemini',
          model: 'gemini-2.5-flash',
        } as any);
        return response.content || '';
      },
    },
  ];

  // Race strategy for Year 1 (non-critical)
  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[CommerceY1] Parallel execution failed for resource searches, using fallback');
    return [
      {
        query: 'B.Com first year career exploration resources India',
        description: 'Resources to explore career directions for B.Com Year-1 students',
      },
      {
        query: 'B.Com first year skill development courses free',
        description: 'Free courses to develop skills for B.Com students',
      },
    ];
  }

  // Parse JSON with robust error handling
  const fallbackSearches: CommerceY1AIDescriptions['resourceSearches'] = [
    {
      query: 'B.Com first year career exploration resources India',
      description: 'Resources to explore career directions for B.Com Year-1 students',
    },
    {
      query: 'B.Com first year skill development courses free',
      description: 'Free courses to develop skills for B.Com students',
    },
  ];

  try {
    // Clean up the response if it has markdown code blocks
    let cleanedData = parallelResult.data.trim();
    if (cleanedData.startsWith('```json')) {
      cleanedData = cleanedData.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedData.startsWith('```')) {
      cleanedData = cleanedData.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    const parsed = JSON.parse(cleanedData);
    if (Array.isArray(parsed)) {
      // Get market data from Perplexity (async, non-blocking) to enhance descriptions
      const marketDataPromise = getCommerceMarketData(undefined, 1).catch(err => {
        logger.warn('[CommerceY1] Perplexity market data failed for resource searches', err);
        return null;
      });

      const marketData = await marketDataPromise;
      
      // Enhance descriptions with market data if available
      const enhanced = parsed.slice(0, 4).map((item: CommerceY1AIDescriptions['resourceSearches'][0]) => {
        if (marketData && marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
          // Add market context to description if relevant
          const skillsInfo = `Current market demand: ${marketData.in_demand_skills.slice(0, 2).join(', ')}`;
          return {
            ...item,
            description: `${item.description} ${skillsInfo}`,
          };
        }
        return item;
      });

      const filtered = enhanced.filter((item: unknown): item is CommerceY1AIDescriptions['resourceSearches'][0] => {
        return typeof item === 'object' && 
               item !== null && 
               'query' in item && 
               'description' in item &&
               typeof (item as { query: unknown; description: unknown }).query === 'string' &&
               typeof (item as { query: unknown; description: unknown }).description === 'string';
      });

      return filtered.length > 0 ? filtered : fallbackSearches;
    }
  } catch (e) {
    logger.error('[CommerceY1AI] Failed to parse resource searches, using fallback', e);
    return fallbackSearches;
  }

  logger.warn('[CommerceY1] Resource searches returned non-array, using fallback');
  return fallbackSearches;
}

/**
 * Main function: Generate all Year-1 AI descriptions
 */
export async function generateCommerceY1AIDescriptions(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): Promise<CommerceY1AIDescriptions> {
  const aiGateway = new AIGateway();
  
  // Build enriched context
  const context = buildCommerceY1AIContext(analytics, signals);

  // Generate all descriptions in parallel
  const [orientationSnapshot, primaryInsight, careerClusters, resourceSearches] = await Promise.all([
    generateOrientationSnapshotDescription(analytics, signals, context, aiGateway),
    generatePrimaryInsightDescription(analytics, context, aiGateway),
    generateCareerClusterDescriptions(analytics, context, aiGateway),
    generateResourceSearches(analytics, context, aiGateway),
  ]);

  const descriptions: CommerceY1AIDescriptions = {
    orientationSnapshot,
    primaryInsight,
    careerClusters,
    resourceSearches,
  };

  // Validate overall structure - use fallback if invalid
  if (!validateCommerceY1AIDescriptions(descriptions)) {
    logger.warn('[CommerceY1AI] Generated descriptions failed validation, using fallback');
    return getCompleteFallbackY1();
  }

  // Apply post-processing filters
  return filterCommerceY1AIDescriptions(descriptions, context);
}

/**
 * Get complete fallback descriptions when AI generation fails for Year 1
 */
function getCompleteFallbackY1(): CommerceY1AIDescriptions {
  return {
    orientationSnapshot: {
      summary: 'Your orientation patterns are forming. This is completely normal in Year 1 of B.Com.',
      structured: {
        what_this_means: [
          'You are in the early stages of understanding commerce fundamentals',
          'Your patterns will evolve as you explore more',
          'This is a time for discovery, not decisions',
        ],
        who_typically_shows_this: [
          'First-year B.Com students exploring their interests',
          'Those building their understanding of commerce',
        ],
        what_it_typically_indicates: [
          'Natural adjustment to college environment',
          'Foundation building is in progress',
        ],
        what_to_be_mindful_of: [
          'No pressure to have everything figured out',
          'Focus on learning and exploring',
        ],
        how_it_can_evolve: [
          'Through exposure to different subjects',
          'By trying different activities and projects',
        ],
      },
    },
    primaryInsight: {
      label: 'Healthy Foundation Building',
      structured: {
        what_this_means: [
          'Your Year 1 journey is progressing naturally',
          'Foundation building takes time and that is okay',
        ],
        who_typically_shows_this: [
          'First-year students in exploration mode',
          'Those who are open to learning',
        ],
        what_it_typically_indicates: [
          'Normal adjustment patterns',
          'Healthy approach to first year',
        ],
        what_to_be_mindful_of: [
          'Balance academics with exploration',
          'Stay curious and open',
        ],
        how_it_can_evolve: [
          'Clearer direction emerges with time',
          'Interests become more defined',
        ],
      },
    },
    careerClusters: [{
      cluster_id: 'general_commerce',
      structured: {
        what_this_means: [
          'Multiple career paths are available',
          'Year 1 is for exploration, not commitment',
        ],
        who_typically_shows_this: [
          'Students interested in commerce',
          'Those exploring different directions',
        ],
        what_it_typically_indicates: [
          'Broad foundation is forming',
          'Worth exploring different paths',
        ],
        what_to_be_mindful_of: [
          'No need to decide career now',
          'Keep options open',
        ],
        how_it_can_evolve: [
          'Through internships and projects',
          'By talking to professionals',
        ],
      },
    }],
    resourceSearches: [
      {
        query: 'B.Com first year tips India',
        description: 'Guides for succeeding in B.Com Year 1',
      },
      {
        query: 'Commerce career exploration for students',
        description: 'Resources for exploring commerce careers',
      },
    ],
  };
}
