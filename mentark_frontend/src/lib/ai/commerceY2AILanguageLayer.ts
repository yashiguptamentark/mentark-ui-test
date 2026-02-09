/**
 * COMMERCE YEAR-2 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for B.Com Year-2 analytics.
 * Focus: Decision readiness, commitment patterns, avoidance insights.
 * 
 * IMPROVEMENTS:
 * - 5-section structured format (inspired by NEET possibility discovery)
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with B.Com-specific context
 */

import { AIGateway } from '../orchestration/aiGateway';
import { CommerceY2Analytics, CommerceY2Signals } from '../analytics/commerce-y2-analytics';
import { buildCommerceY2AIContext, CommerceY2AIContext } from './commerceAIContextBuilder';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { logger } from '../utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectCommerceExample, addMarketDataInsights } from './commerceToneTransformer';
import { getCommerceMarketData } from './commercePerplexityResearch';

// =====================================================
// TYPE DEFINITIONS (5-SECTION FORMAT)
// =====================================================

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface CommerceY2AIDescriptions {
  decisionReadiness: {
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
    // Validate that all items are strings
    if (!candidate[field].every((item: unknown) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

interface CommerceY2AIDescriptionsCandidate {
  decisionReadiness?: {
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

function validateCommerceY2AIDescriptions(data: unknown): data is CommerceY2AIDescriptions {
  if (!data || typeof data !== 'object') return false;
  
  const candidate = data as CommerceY2AIDescriptionsCandidate;
  
  // Validate decisionReadiness
  if (!candidate.decisionReadiness || 
      typeof candidate.decisionReadiness.summary !== 'string' ||
      !validateStructuredDescription(candidate.decisionReadiness.structured)) {
    return false;
  }
  
  // Validate primaryInsight
  if (!candidate.primaryInsight ||
      typeof candidate.primaryInsight.label !== 'string' ||
      !validateStructuredDescription(candidate.primaryInsight.structured)) {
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
  context: CommerceY2AIContext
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

  // If comparison pressure is high, remove competitive language
  if (context.constraint_profile.comparison_pressure === 'high') {
    const competitiveKeywords = ['better than', 'worse than', 'outperform', 'fall behind'];
    filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
      item => !competitiveKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  return filtered;
}

export function filterCommerceY2AIDescriptions(
  descriptions: CommerceY2AIDescriptions,
  context: CommerceY2AIContext
): CommerceY2AIDescriptions {
  return {
    decisionReadiness: {
      summary: descriptions.decisionReadiness.summary,
      structured: filterStructuredDescription(descriptions.decisionReadiness.structured, context),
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
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation for Year 2
 */
async function generateEnhancedDescriptionY2<T extends { summary?: string; structured: StructuredDescription }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: CommerceY2AIContext,
  analytics?: CommerceY2Analytics,
  category?: string
): Promise<T> {
  const aiGateway = new AIGateway();
  
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 2)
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

  // Race strategy for Year 2 (non-critical)
  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[CommerceY2] Parallel execution failed, using fallback');
    return fallback;
  }

  const parseResult = safeParseCommerceJson<Record<string, unknown>>(
    parallelResult.data,
    'CommerceY2.generateEnhancedDescription'
  );
  if (parseResult.parsed === null) {
    return fallback;
  }
  const parsed = parseResult.parsed;

  // Validate structure
  if (!parsed.structured || !validateStructuredDescription(parsed.structured)) {
    const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
    if (!normalized) {
      logger.warn('[CommerceY2] Invalid structured description, using fallback');
      return fallback;
    }
    parsed.structured = normalized;
  }

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getCommerceMarketData(undefined, 2).catch(err => {
    logger.warn('[CommerceY2] Perplexity market data failed', err);
    return null;
  });

  // Check if student might be considering CA path
  const caPathIndicator = analytics 
    ? (context.career_alignment.commercial_orientation === 'high' && analytics.indices.analytical_operational_fit > 0.6)
    : context.career_alignment.commercial_orientation === 'high';

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    parsed.structured as StructuredDescription,
    2,
    { 
      category, 
      confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low',
      ca_path: caPathIndicator
    }
  );

  // Inject commerce example into summary if available
  let summary = parsed.summary || fallback.summary || '';
  // Note: transformed.real_life_example is not used here, examples are injected via getCommerceExample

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
 * Generate decision readiness description with 5-section format
 */
async function generateDecisionReadinessDescription(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals,
  context: CommerceY2AIContext,
  aiGateway: AIGateway
): Promise<CommerceY2AIDescriptions['decisionReadiness']> {
  const prompt = `You are helping a B.Com Year-2 student understand their decision readiness patterns in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what this readiness pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should", "you must")
- Focus on explaining patterns, not making predictions
- Use calm, grounded tone appropriate for second-year undergraduate students

STUDENT CONTEXT:
- Decision Readiness Score: ${analytics.decision_readiness_score}/100 (${analytics.decision_readiness_band})
- Execution Band: ${context.preparation_profile.execution_band}
- Direction Band: ${context.preparation_profile.direction_band}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Risk Band: ${context.preparation_profile.risk_band}
- Commitment Readiness: ${context.decision_patterns.commitment_readiness}
- Clarity Level: ${context.decision_patterns.clarity_level}
- Financial Constraints: ${context.constraint_profile.financial_band}
- Family Influence: ${context.constraint_profile.family_influence}
- Comparison Pressure: ${context.constraint_profile.comparison_pressure}
- Year: 2 (Second year of B.Com - when decisions begin to matter)

CORE INDICES (0.0 - 1.0):
- Directional Clarity: ${(analytics.indices.directional_clarity * 100).toFixed(0)}%
- Execution Consistency: ${(analytics.indices.execution_consistency * 100).toFixed(0)}%
- Risk Appetite: ${(analytics.indices.risk_appetite * 100).toFixed(0)}%
- Confidence Stability: ${(analytics.indices.confidence_stability * 100).toFixed(0)}%
- Opportunity Awareness: ${(analytics.indices.opportunity_awareness * 100).toFixed(0)}%

YEAR-2 CONTEXT: Second year is when decisions begin to matter. This student is at a point where hesitation becomes expensive. The key question is: "Am I delaying decisions due to lack of clarity — or fear of commitment?"

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this decision readiness pattern means for a B.Com Year-2 student in India.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary of decision readiness state",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

Be factual, neutral, and respectful. No motivational language, no promises, no predictions. Focus on B.Com student context in India.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for decision readiness in B.Com Year-2
- Consider regional variations in decision patterns
- Include broader perspective on decision-making in Indian undergraduate context`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  const fallback: CommerceY2AIDescriptions['decisionReadiness'] = {
    summary: 'Your decision readiness is developing. This is normal in Year 2.',
    structured: {
      what_this_means: ['Decision patterns are forming', 'Readiness is in progress', 'This is expected in Year 2'],
      who_typically_shows_this: ['Second-year B.Com students', 'Students making decisions', 'Students building clarity'],
      what_it_typically_indicates: ['Normal decision process', 'Commitment formation', 'Clarity development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on clarity', 'Make informed decisions'],
      how_it_can_evolve: ['Decisions will become clearer', 'Commitment will strengthen', 'Confidence will grow'],
    },
  };

  return await generateEnhancedDescriptionY2(
    prompt,
    geminiPrompt,
    fallback,
    context,
    analytics,
    'decision'
  );
}

/**
 * Generate primary insight description with 5-section format
 */
async function generatePrimaryInsightDescription(
  analytics: CommerceY2Analytics,
  context: CommerceY2AIContext,
  aiGateway: AIGateway
): Promise<CommerceY2AIDescriptions['primaryInsight']> {
  const insightLabels: Record<CommerceY2Analytics['primary_insight'], string> = {
    decision_avoidance: 'Decision Avoidance',
    execution_gap: 'Execution Gap',
    over_generalization: 'Over-Generalization',
    comparison_paralysis: 'Comparison-Driven Paralysis',
    healthy_commitment: 'Healthy Commitment Readiness',
  };

  const prompt = `You are helping a B.Com Year-2 student understand their primary decision pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should", "you must")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Primary Insight: ${insightLabels[analytics.primary_insight]}
- Decision Readiness: ${analytics.decision_readiness_band}
- Execution Band: ${context.preparation_profile.execution_band}
- Confidence Band: ${context.preparation_profile.confidence_band}
- Comparison Pressure: ${context.constraint_profile.comparison_pressure}
- Year: 2 (Second year of B.Com - when choices begin to narrow)

YEAR-2 CONTEXT: Second year often feels heavier because choices begin to narrow. This pattern reflects how the student handles decision pressure. The key question is: "Am I delaying decisions due to lack of clarity — or fear of commitment?"

TASK:
Generate a clear label and a structured 5-section explanation of what this primary insight pattern means for a B.Com Year-2 student in India.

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

Be factual, neutral, and respectful. No motivational language, no promises, no predictions.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this decision pattern
- Consider regional variations in decision-making patterns
- Include broader perspective on decision patterns in Indian undergraduate context`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  const fallback: CommerceY2AIDescriptions['primaryInsight'] = {
    label: insightLabels[analytics.primary_insight],
    structured: {
      what_this_means: ['This pattern shows your decision style', 'It reflects how you handle choices', 'This is common in Year 2'],
      who_typically_shows_this: ['Second-year B.Com students', 'Students making decisions', 'Students building clarity'],
      what_it_typically_indicates: ['Normal decision process', 'Commitment formation', 'Clarity development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on clarity', 'Make informed decisions'],
      how_it_can_evolve: ['Decisions will become clearer', 'Commitment will strengthen', 'Confidence will grow'],
    },
  };

  const result = await generateEnhancedDescriptionY2<{ label: string; structured: StructuredDescription }>(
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
  analytics: CommerceY2Analytics,
  context: CommerceY2AIContext,
  aiGateway: AIGateway
): Promise<CommerceY2AIDescriptions['careerClusters']> {
  const topClusters = analytics.career_clusters.slice(0, 3);
  if (topClusters.length === 0) return [];

  const prompt = `You are helping a B.Com Year-2 student understand their career cluster alignment in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what each cluster typically involves, who usually feels comfortable here, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language ("you should", "you must")
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Top 3 Career Clusters: ${topClusters.map((c, i) => `${i + 1}. ${c.cluster_id} (Score: ${(c.score * 100).toFixed(0)}%)`).join(', ')}
- Commercial Orientation: ${context.career_alignment.commercial_orientation}
- Analytical vs Operational: ${context.career_alignment.analytical_operational_balance}
- Year: 2 (Second year of B.Com - about understanding direction, not making final choices)

YEAR-2 CONTEXT: Second year is about understanding direction, not making final choices. These clusters reflect alignment patterns based on current signals.

TASK:
For each of the top 3 career clusters, generate a structured 5-section explanation of what this cluster alignment means for a B.Com Year-2 student in India.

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

Be factual, neutral, and respectful. No motivational language, no promises, no predictions. Focus on B.Com student context in India.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for each career cluster
- Consider regional variations in job markets
- Include broader perspective on B.Com career paths in Indian context`;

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
- Consider regional variations in job markets
- Include broader perspective on this cluster in Indian context`;

      const fallback: CommerceY2AIDescriptions['careerClusters'][0] = {
        cluster_id: cluster.cluster_id,
        structured: {
          what_this_means: [
            `This cluster (${cluster.cluster_id}) shows alignment`,
            'It reflects your interests and strengths',
          ],
          who_typically_shows_this: [
            'Second-year B.Com students exploring directions',
            'Those with similar interests and strengths',
          ],
          what_it_typically_indicates: [
            'Alignment pattern worth exploring',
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
        const result = await generateEnhancedDescriptionY2<{ structured: StructuredDescription }>(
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
        logger.error(`[CommerceY2AI] Failed to generate cluster description for ${cluster.cluster_id}`, error);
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
  analytics: CommerceY2Analytics,
  context: CommerceY2AIContext,
  aiGateway: AIGateway
): Promise<CommerceY2AIDescriptions['resourceSearches']> {
  const prompt = `You are generating learning resource searches for a B.Com Year-2 student in India.

Context:
- Primary Insight: ${context.decision_patterns.primary_insight_type}
- Decision Readiness: ${analytics.decision_readiness_band}
- Top Career Clusters: ${context.career_alignment.top_clusters.join(', ')}
- Year: 2 (Second year of B.Com)

Year-2 Focus: Decision readiness, commitment clarity, avoiding delay patterns, career exploration.

Generate 3-4 resource search queries that would help this student explore their direction and build decision readiness. Each query should be specific and actionable.

Rules:
- Queries should be specific and actionable
- Focus on exploration, not advice
- Include both career exploration and skill development
- Be neutral and informative
- Relevant to B.Com students in India

Return JSON array: [{ "query": "...", "description": "..." }, ...]`;

  // Use enhanced generation pattern with parallel execution, Perplexity, and tone transformation
  // Parallel execution: gpt-4o-mini + gemini-2.5-flash (race strategy for Year 2)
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
- Include broader perspective on Year-2 resource needs in Indian context`;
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

  // Race strategy for Year 2 (non-critical)
  const parallelResult = await executeParallel(tasks, 'race');
  
  if (!parallelResult.success || !parallelResult.data) {
    logger.warn('[CommerceY2] Parallel execution failed for resource searches, using fallback');
    return [
      {
        query: 'B.Com second year career exploration resources India',
        description: 'Resources to explore career directions for B.Com Year-2 students',
      },
      {
        query: 'B.Com second year skill development courses free',
        description: 'Free courses to develop skills for B.Com students',
      },
    ];
  }

  // Parse JSON with robust error handling
  const fallbackSearches: CommerceY2AIDescriptions['resourceSearches'] = [
    {
      query: 'B.Com second year career exploration resources India',
      description: 'Resources to explore career directions for B.Com Year-2 students',
    },
    {
      query: 'B.Com second year skill development courses free',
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
      const marketDataPromise = getCommerceMarketData(undefined, 2).catch(err => {
        logger.warn('[CommerceY2] Perplexity market data failed for resource searches', err);
        return null;
      });

      const marketData = await marketDataPromise;
      
      // Enhance descriptions with market data if available
      const enhanced = parsed.slice(0, 4).map((item: CommerceY2AIDescriptions['resourceSearches'][0]) => {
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

      const filtered = enhanced.filter((item: unknown): item is CommerceY2AIDescriptions['resourceSearches'][0] => {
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
    logger.error('[CommerceY2AI] Failed to parse resource searches, using fallback', e);
    return fallbackSearches;
  }

  logger.warn('[CommerceY2] Resource searches returned non-array, using fallback');
  return fallbackSearches;
}

/**
 * Main function: Generate all Year-2 AI descriptions
 */
export async function generateCommerceY2AIDescriptions(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): Promise<CommerceY2AIDescriptions> {
  const aiGateway = new AIGateway();
  
  // Build enriched context
  const context = buildCommerceY2AIContext(analytics, signals);

  // Generate all descriptions in parallel
  const [decisionReadiness, primaryInsight, careerClusters, resourceSearches] = await Promise.all([
    generateDecisionReadinessDescription(analytics, signals, context, aiGateway),
    generatePrimaryInsightDescription(analytics, context, aiGateway),
    generateCareerClusterDescriptions(analytics, context, aiGateway),
    generateResourceSearches(analytics, context, aiGateway),
  ]);

  const descriptions: CommerceY2AIDescriptions = {
    decisionReadiness,
    primaryInsight,
    careerClusters,
    resourceSearches,
  };

  // Validate overall structure - use fallback if invalid
  if (!validateCommerceY2AIDescriptions(descriptions)) {
    logger.warn('[CommerceY2AI] Generated descriptions failed validation, using fallback');
    return getCompleteFallbackY2();
  }

  // Apply post-processing filters
  return filterCommerceY2AIDescriptions(descriptions, context);
}

/**
 * Get complete fallback descriptions when AI generation fails for Year 2
 */
function getCompleteFallbackY2(): CommerceY2AIDescriptions {
  return {
    decisionReadiness: {
      summary: 'Your decision readiness is developing. Year 2 is about building clarity.',
      structured: {
        what_this_means: [
          'You are building decision-making foundations',
          'Your clarity will grow with exploration',
        ],
        who_typically_shows_this: [
          'Second-year B.Com students',
          'Those building career awareness',
        ],
        what_it_typically_indicates: [
          'Natural progression in Year 2',
          'Growing understanding of options',
        ],
        what_to_be_mindful_of: [
          'Continue exploring different paths',
          'Build skills alongside academics',
        ],
        how_it_can_evolve: [
          'Through internships and projects',
          'By connecting with professionals',
        ],
      },
    },
    primaryInsight: {
      label: 'Growing Career Awareness',
      structured: {
        what_this_means: [
          'Your understanding of career options is expanding',
          'Year 2 is about building foundations',
        ],
        who_typically_shows_this: [
          'Second-year students exploring paths',
          'Those developing clarity',
        ],
        what_it_typically_indicates: [
          'Healthy progress in career thinking',
          'Building towards decisions',
        ],
        what_to_be_mindful_of: [
          'Balance exploration with skill building',
          'Start gaining practical experience',
        ],
        how_it_can_evolve: [
          'Clearer direction emerges',
          'Stronger preferences develop',
        ],
      },
    },
    careerClusters: [{
      cluster_id: 'general_commerce',
      structured: {
        what_this_means: [
          'Multiple career paths remain open',
          'Year 2 helps narrow focus',
        ],
        who_typically_shows_this: [
          'Students exploring commerce careers',
          'Those building foundations',
        ],
        what_it_typically_indicates: [
          'Broad interests are normal',
          'Focus will develop naturally',
        ],
        what_to_be_mindful_of: [
          'Start building relevant skills',
          'Explore through internships',
        ],
        how_it_can_evolve: [
          'Through practical experience',
          'By learning industry specifics',
        ],
      },
    }],
    resourceSearches: [
      {
        query: 'B.Com second year career planning India',
        description: 'Resources for career planning in Year 2',
      },
      {
        query: 'B.Com internship opportunities India',
        description: 'Finding internships for B.Com students',
      },
    ],
  };
}
