/**
 * BBA YEAR-1 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for BBA Year-1 analytics.
 * Focus: Foundation signals, adjustment rhythm, healthy baseline formation.
 * 
 * TONE: Reassuring + honest (no urgency, normalize uncertainty)
 * 
 * IMPROVEMENTS:
 * - 5-section structured format
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with BBA-specific context
 * - Year-1 specific: Reassuring tone, no urgency language
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BBAY1Analytics, BBAY1Signals } from '../analytics/bba-y1-analytics';
import { buildBBAY1AIContext, BBAY1AIContext } from './bbaAIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '@/lib/utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectBusinessExample, addMarketDataInsights, TransformedDescription } from './bbaToneTransformer';
import { getBBAMarketData } from './bbaPerplexityResearch';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS (5-SECTION FORMAT)
// =====================================================

export interface BBAY1AIDescriptions {
  foundationSnapshot: {
    summary: string;
    structured: StructuredDescription;
  };
  primaryInsight: {
    label: string;
    structured: StructuredDescription;
  };
  focusAreas: {
    summary: string;
    areas: Array<{
      area: string;
      description: string;
      why_important: string;
    }>;
  };
  careerPathInsights: Array<{
    path_id: string;
    summary: string;
    structured: StructuredDescription;
    why_this_might_fit: string[];
    how_to_explore: string[];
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

function validateBBAY1AIDescriptions(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  if (!data.foundationSnapshot || 
      !data.foundationSnapshot.summary ||
      !validateStructuredDescription(data.foundationSnapshot.structured)) {
    return false;
  }
  
  if (!data.primaryInsight ||
      !data.primaryInsight.label ||
      !validateStructuredDescription(data.primaryInsight.structured)) {
    return false;
  }
  
  if (!data.focusAreas || !Array.isArray(data.focusAreas.areas) || data.focusAreas.areas.length === 0) {
    return false;
  }
  
  if (!Array.isArray(data.careerPathInsights) || data.careerPathInsights.length === 0) {
    return false;
  }
  
  for (const path of data.careerPathInsights) {
    if (!path.path_id || !validateStructuredDescription(path.structured)) {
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
// POST-PROCESSING FILTERS
// =====================================================

function filterStructuredDescription(
  description: StructuredDescription,
  context: BBAY1AIContext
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
  if (context.confidence_score < 0.4) {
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

  // If adjustment stress is high, make language more supportive
  if (context.foundation_profile.adjustment_stress === 'high') {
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

export function filterBBAY1AIDescriptions(
  descriptions: BBAY1AIDescriptions,
  context: BBAY1AIContext
): BBAY1AIDescriptions {
  return {
    foundationSnapshot: {
      summary: descriptions.foundationSnapshot.summary,
      structured: filterStructuredDescription(descriptions.foundationSnapshot.structured, context),
    },
    primaryInsight: {
      label: descriptions.primaryInsight.label,
      structured: filterStructuredDescription(descriptions.primaryInsight.structured, context),
    },
    focusAreas: descriptions.focusAreas,
    careerPathInsights: descriptions.careerPathInsights.map(path => ({
      ...path,
      structured: filterStructuredDescription(path.structured, context),
    })),
    resourceSearches: descriptions.resourceSearches,
  };
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY + TONE TRANSFORM
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation
 */
async function generateEnhancedDescription<T extends { summary?: string; structured: StructuredDescription }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: BBAY1AIContext,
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
    logger.warn('[BBAY1] Parallel execution failed, using fallback');
    return fallback;
  }

  const parseResult = safeParseBBAJson<Record<string, unknown>>(
    parallelResult.data,
    'BBAY1.generateEnhancedDescription'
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
    if (normalized) {
      structured = normalized;
    } else {
      logger.warn('[BBAY1] Invalid structured description, using fallback');
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getBBAMarketData(undefined, 1).catch(err => {
    logger.warn('[BBAY1] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    1,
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
// HELPER: Build profile context string for prompts
// =====================================================

function buildProfileContextString(profile?: BBAY1AIContext['profile']): string {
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
// AI DESCRIPTION GENERATORS (5-SECTION FORMAT)
// =====================================================

/**
 * Generate foundation snapshot description with 5-section format
 */
async function generateFoundationSnapshotDescription(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals,
  context: BBAY1AIContext,
  aiGateway: AIGateway
): Promise<BBAY1AIDescriptions['foundationSnapshot']> {
  const prompt = `You are helping a BBA Year-1 student understand their foundation and adjustment patterns in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now", "time is running out")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- NO shame language (avoid phrases like "falling behind", "too late", "missed opportunity")
- Explain what this foundation pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-1 is about foundation formation, not career planning

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Adjustment Rhythm: ${analytics.adjustment_rhythm}
- Learning Orientation: ${analytics.learning_orientation}
- Habit Seeds: ${analytics.habit_seeds}
- Exploration Comfort: ${analytics.exploration_comfort}
- Confidence Formation: ${analytics.confidence_formation}
- Interest Diversity: ${analytics.interest_diversity}
- Engagement Readiness: ${analytics.engagement_readiness}
- Routine Formation Band: ${context.foundation_profile.routine_formation_band}
- Learning Engagement Band: ${context.foundation_profile.learning_engagement_band}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BBA - foundation and adjustment phase)

CORE INDICES (0.0 - 1.0):
- Routine Formation: ${(analytics.indices.routine_formation * 100).toFixed(0)}%
- Learning Engagement: ${(analytics.indices.learning_engagement * 100).toFixed(0)}%
- Consistency Seed: ${(analytics.indices.consistency_seed * 100).toFixed(0)}%
- Autonomy Comfort: ${(analytics.indices.autonomy_comfort * 100).toFixed(0)}%
- Confidence Formation: ${(analytics.indices.confidence_formation * 100).toFixed(0)}%
- Curiosity Openness: ${(analytics.indices.curiosity_openness * 100).toFixed(0)}%
- Exploration Readiness: ${(analytics.indices.exploration_readiness * 100).toFixed(0)}%

YEAR-1 CONTEXT: First year is about foundation formation and adjustment. This student is in an early stage of college life. The core question is: "Are healthy foundations forming?" Uncertainty is normal and expected at this stage. This is about orientation, not career planning.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this foundation snapshot means for a BBA Year-1 student in India. Use reassuring, honest language that normalizes uncertainty.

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

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on BBA Year-1 student context in India. Normalize uncertainty.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for Year-1 foundation patterns
- Consider regional variations in college adjustment patterns
- Include broader perspective on first-year foundation formation in Indian context
- Ensure reassuring, non-urgent tone`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  const fallback: BBAY1AIDescriptions['foundationSnapshot'] = {
    summary: 'Your foundation patterns are forming. This is normal in Year 1.',
    structured: {
      what_this_means: ['Foundation patterns are developing', 'Adjustment is in progress', 'This is expected in Year 1'],
      who_typically_shows_this: ['First-year BBA students', 'Students adjusting to college', 'Students building routines'],
      what_it_typically_indicates: ['Normal adjustment process', 'Foundation formation', 'Early stage development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on routine', 'Explore gradually'],
      how_it_can_evolve: ['Patterns will stabilize', 'Routines will form', 'Confidence will grow'],
    },
  };

  return await generateEnhancedDescription(
    prompt,
    geminiPrompt,
    fallback,
    context,
    'foundation'
  );
}

/**
 * Generate primary insight description with 5-section format
 */
async function generatePrimaryInsightDescription(
  analytics: BBAY1Analytics,
  context: BBAY1AIContext,
  aiGateway: AIGateway
): Promise<BBAY1AIDescriptions['primaryInsight']> {
  const insightLabels: Record<BBAY1Analytics['primary_insight'], string> = {
    smooth_settling: 'Smooth Settling Pattern',
    gradual_adjustment: 'Gradual Adjustment Pattern',
    drift_pattern: 'Drift Without Awareness Pattern',
    overwhelmed_transition: 'Overwhelmed Transition Pattern',
    healthy_foundation: 'Healthy Foundation Pattern',
  };

  const prompt = `You are helping a BBA Year-1 student understand their primary adjustment pattern in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what this pattern typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Avoid prescriptive language (do not use phrases like "should" or "must" in prescriptive ways)
- Focus on explaining patterns, not making predictions
- Use reassuring, honest tone appropriate for first-year undergraduate students
- NO urgency, NO comparison, NO shame language

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Primary Insight: ${insightLabels[analytics.primary_insight]}
- Adjustment Rhythm: ${analytics.adjustment_rhythm}
- Learning Orientation: ${analytics.learning_orientation}
- Habit Seeds: ${analytics.habit_seeds}
- Exploration Comfort: ${analytics.exploration_comfort}
- Confidence Formation: ${analytics.confidence_formation}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BBA - foundation formation phase)

CORE INDICES (0.0 - 1.0):
- Routine Formation: ${(analytics.indices.routine_formation * 100).toFixed(0)}%
- Learning Engagement: ${(analytics.indices.learning_engagement * 100).toFixed(0)}%
- Consistency Seed: ${(analytics.indices.consistency_seed * 100).toFixed(0)}%
- Confidence Formation: ${(analytics.indices.confidence_formation * 100).toFixed(0)}%
- Exploration Readiness: ${(analytics.indices.exploration_readiness * 100).toFixed(0)}%

YEAR-1 CONTEXT: First year is about foundation formation. This pattern shows how students typically adjust to college life. The core question is: "Are healthy foundations forming?" This is descriptive, not prescriptive.

TASK:
Generate a label and structured 5-section explanation of what this primary insight pattern means for a BBA Year-1 student in India.

Return ONLY valid JSON in this format:
{
  "label": "Human-readable label for this insight",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  }
}

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on BBA Year-1 student context in India. Normalize uncertainty.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for Year-1 insight patterns
- Consider regional variations in first-year adjustment patterns
- Include broader perspective on early-stage patterns in Indian context
- Ensure reassuring, non-urgent tone`;

  // Use enhanced generation with parallel execution, Perplexity, and tone transformation
  const fallback: BBAY1AIDescriptions['primaryInsight'] = {
    label: insightLabels[analytics.primary_insight],
    structured: {
      what_this_means: ['This pattern shows your adjustment style', 'It reflects how you adapt to college', 'This is common in Year 1'],
      who_typically_shows_this: ['First-year students', 'Students adjusting to college', 'Students building foundations'],
      what_it_typically_indicates: ['Normal adjustment process', 'Foundation formation', 'Early stage development'],
      what_to_be_mindful_of: ['Give yourself time', 'Focus on routine', 'Explore gradually'],
      how_it_can_evolve: ['Patterns will stabilize', 'Routines will form', 'Confidence will grow'],
    },
  };

  const result = await generateEnhancedDescription<{ label: string; structured: StructuredDescription }>(
    prompt,
    geminiPrompt,
    fallback,
    context,
    'insight'
  );

  return {
    label: result.label || fallback.label,
    structured: result.structured,
  };
}

/**
 * Generate focus areas description
 */
async function generateFocusAreasDescription(
  analytics: BBAY1Analytics,
  context: BBAY1AIContext,
  _aiGateway: AIGateway
): Promise<BBAY1AIDescriptions['focusAreas']> {
  const prompt = `You are helping a BBA Year-1 student understand what to focus on for next year in India.

CRITICAL RULES:
- Do NOT create urgency or pressure
- Focus areas are suggestions, not requirements
- Explain WHY each area matters, not just WHAT to do
- Use supportive, non-prescriptive language
- Remember: Year-1 is about foundation, not career planning

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Focus Areas: ${(analytics as any).focus_areas?.join(', ') || 'Not specified'}
- Adjustment Rhythm: ${analytics.adjustment_rhythm}
- Learning Orientation: ${analytics.learning_orientation}
- Habit Seeds: ${analytics.habit_seeds}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BBA)

TASK:
Generate a brief summary and detailed descriptions for each focus area. Explain what each area means, why it matters for foundation building, and how it can help.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary of focus areas",
  "areas": [
    {
      "area": "Focus area name",
      "description": "What this means and what it involves",
      "why_important": "Why this matters for foundation building"
    }
  ]
}

Be supportive, non-prescriptive, and reassuring. No urgency, no pressure. Focus on BBA Year-1 student context in India.`;

  // Gemini enrichment prompt
  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for focus areas
- Consider regional variations in foundation building
- Include broader perspective on Year-1 focus areas in Indian context
- Ensure supportive, non-urgent tone`;

  // Use enhanced generation pattern with parallel execution, Perplexity, and tone transformation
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
    logger.warn('[BBAY1] Parallel execution failed for focus areas, using fallback');
    const fallback: BBAY1AIDescriptions['focusAreas'] = {
      summary: 'Focus on building healthy foundations in Year 1',
      areas: [
        {
          area: 'Routine Formation',
          description: 'Build consistent study and activity routines',
          why_important: 'Routines create stability and reduce stress during adjustment',
        },
        {
          area: 'Exploration',
          description: 'Explore different subjects and activities',
          why_important: 'Exploration helps you discover interests and strengths',
        },
      ],
    };
    return fallback;
  }

  const parseResult = safeParseBBAJson<BBAY1AIDescriptions['focusAreas']>(
    parallelResult.data,
    'BBAY1.focusAreas'
  );
  if (parseResult.parsed === null) {
    // Return fallback instead of throwing
    const fallback: BBAY1AIDescriptions['focusAreas'] = {
      summary: 'Focus on building healthy foundations in Year 1. This is your exploration phase.',
      areas: [
        {
          area: 'Routine Formation',
          description: 'Build consistent study and activity routines',
          why_important: 'Routines create stability and reduce stress during adjustment',
        },
        {
          area: 'Exploration',
          description: 'Explore different subjects and activities',
          why_important: 'Exploration helps you discover interests and strengths',
        },
        {
          area: 'Networking Basics',
          description: 'Start building connections with peers and faculty',
          why_important: 'Early relationships can support your journey',
        },
      ],
    };
    return fallback;
  }

  const parsed = parseResult.parsed;
  if (!parsed.summary || !Array.isArray(parsed.areas) || parsed.areas.length === 0) {
    logger.warn('[BBAY1] Missing required fields in focus areas response, using fallback');
    const fallback: BBAY1AIDescriptions['focusAreas'] = {
      summary: parsed.summary || 'Focus on building healthy foundations in Year 1.',
      areas: [
        {
          area: 'Routine Formation',
          description: 'Build consistent study and activity routines',
          why_important: 'Routines create stability and reduce stress during adjustment',
        },
        {
          area: 'Exploration',
          description: 'Explore different subjects and activities',
          why_important: 'Exploration helps you discover interests and strengths',
        },
      ],
    };
    return fallback;
  }

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getBBAMarketData(undefined, 1).catch(err => {
    logger.warn('[BBAY1] Perplexity market data failed for focus areas', err);
    return null;
  });

  // Enhance summary with tone transformation and market data
  let enhancedSummary: string = typeof parsed.summary === 'string' ? parsed.summary : 'Focus on building healthy foundations in Year 1.';
  
  // Add market data insights to summary if available
  const marketData = await marketDataPromise;
  if (marketData && marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    const skillsInfo = `Right now, companies are hiring for: ${marketData.in_demand_skills.slice(0, 2).join(', ')}.`;
    enhancedSummary = `${enhancedSummary} ${skillsInfo}`;
  }

  // Transform summary to big-brother/sister tone (simplified for summary text)
  // Note: Full structured description transformation isn't needed here since we only have summary + areas
  // But we can still inject business examples if available
  const transformedSummary = transformToBigBrotherTone(
    {
      what_this_means: [enhancedSummary],
      who_typically_shows_this: [],
      what_it_typically_indicates: [],
      what_to_be_mindful_of: [],
      how_it_can_evolve: [],
    },
    1,
    { category: 'focus_areas', confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low' }
  );

  // Use the transformed summary if it has better content
  if (transformedSummary.what_this_means && transformedSummary.what_this_means.length > 0) {
    enhancedSummary = transformedSummary.what_this_means[0];
  }

  // Inject business example if available
  if (transformedSummary.real_life_example) {
    enhancedSummary = injectBusinessExample(enhancedSummary, { story: transformedSummary.real_life_example } as any);
  }

  return {
    summary: enhancedSummary,
    areas: parsed.areas,
  };
}

/**
 * Generate career path insights (for top 3 paths)
 */
async function generateCareerPathInsights(
  analytics: BBAY1Analytics,
  context: BBAY1AIContext,
  aiGateway: AIGateway
): Promise<BBAY1AIDescriptions['careerPathInsights']> {
  // Extract top career paths from career_path_signals
  const topPaths = Object.entries(analytics.career_path_signals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([pathId]) => pathId);
  
  const pathNames: Record<string, string> = {
    management_consulting: 'Management Consulting',
    operations_supply_chain: 'Operations & Supply Chain',
    human_resources: 'Human Resources',
    marketing_branding: 'Marketing & Branding',
    finance_analytics: 'Finance & Analytics',
    entrepreneurship: 'Entrepreneurship',
  };

  const prompts = topPaths.map(pathId => {
    const pathScore = analytics.career_path_signals[pathId as keyof typeof analytics.career_path_signals] || 0;
    
    return {
      pathId,
      prompt: `You are helping a BBA Year-1 student understand a potential career path direction in India.

CRITICAL RULES:
- Do NOT recommend this path or any path
- Do NOT predict success or outcomes
- Explain what this path typically involves, who it might fit, and how to explore it
- Use neutral, factual language
- NO urgency, NO pressure, NO recommendations
- Remember: Year-1 is about exploration, not commitment

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Career Path: ${pathNames[pathId] || pathId}
- Path Signal Score: ${(pathScore * 100).toFixed(0)}%
- Interest Diversity: ${analytics.interest_diversity}
- Engagement Readiness: ${analytics.engagement_readiness}
- Confidence Score (Reliability): ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of BBA - exploration phase)

CORE INDICES (0.0 - 1.0):
- Routine Formation: ${(analytics.indices.routine_formation * 100).toFixed(0)}%
- Learning Engagement: ${(analytics.indices.learning_engagement * 100).toFixed(0)}%
- Exploration Readiness: ${(analytics.indices.exploration_readiness * 100).toFixed(0)}%
- Autonomy Comfort: ${(analytics.indices.autonomy_comfort * 100).toFixed(0)}%

YEAR-1 CONTEXT: This is about exploration, not commitment. The student is in Year-1, which is about foundation building. This path signal is based on their current profile, but they should explore multiple paths.

TASK:
Generate a summary, structured explanation, why this might fit, and how to explore this path. This is informational, not prescriptive.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary of this career path",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
  },
  "why_this_might_fit": ["reason 1", "reason 2", "reason 3"],
  "how_to_explore": ["exploration step 1", "exploration step 2", "exploration step 3"]
}

Be factual, neutral, and respectful. No recommendations, no predictions, NO URGENCY. Focus on BBA Year-1 student context in India. This is about exploration, not commitment.`
    };
  });

  const insights = await Promise.all(
    prompts.map(async ({ pathId, prompt }) => {
      // Gemini enrichment prompt
      const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this career path
- Consider regional variations in career exploration
- Include broader perspective on this path in Indian context
- Ensure reassuring, non-urgent tone`;

      // Use enhanced generation with parallel execution, Perplexity, and tone transformation
      const fallback: { path_id: string; summary: string; structured: StructuredDescription; why_this_might_fit: string[]; how_to_explore: string[] } = {
        path_id: pathId,
        summary: `This path involves ${pathNames[pathId] || pathId} in the business world`,
        structured: {
          what_this_means: [
            'This career path is one option to explore',
            'It involves specific skills and interests',
          ],
          who_typically_shows_this: [
            'Students exploring different career directions',
            'Those with aligned interests and strengths',
          ],
          what_it_typically_indicates: [
            'Potential alignment with this path',
            'Worth exploring to learn more',
          ],
          what_to_be_mindful_of: [
            'This is exploration, not commitment',
            'Explore multiple paths before deciding',
          ],
          how_it_can_evolve: [
            'Learn more through internships or projects',
            'Talk to people in this field',
          ],
        },
        why_this_might_fit: ['Based on your current profile', 'Worth exploring'],
        how_to_explore: ['Research this path', 'Talk to professionals', 'Try related projects'],
      };

      try {
        const result = await generateEnhancedDescription<{ summary: string; structured: StructuredDescription; why_this_might_fit?: string[]; how_to_explore?: string[] }>(
          prompt,
          geminiPrompt,
          fallback,
          context,
          'career_path'
        );

        return {
          path_id: pathId,
          summary: result.summary || fallback.summary,
          structured: result.structured,
          why_this_might_fit: result.why_this_might_fit || fallback.why_this_might_fit,
          how_to_explore: result.how_to_explore || fallback.how_to_explore,
        };
      } catch (error) {
        logger.error(`[BBAY1AI] Failed to generate insight for path ${pathId}`, error);
        return fallback;
      }
    })
  );

  // Return fallback if all insights failed
  if (insights.length === 0) {
    logger.warn('[BBAY1] No career path insights generated, using fallback');
    return [{
      path_id: 'general_business',
      summary: 'Business careers offer diverse opportunities for BBA graduates',
      structured: {
        what_this_means: [
          'A BBA opens doors to various career paths',
          'Year 1 is the time to explore and understand options',
        ],
        who_typically_shows_this: [
          'Students interested in business and management',
          'Those who enjoy problem-solving and collaboration',
        ],
        what_it_typically_indicates: [
          'Broad foundation is forming',
          'Multiple paths are worth exploring',
        ],
        what_to_be_mindful_of: [
          'No need to decide now - this is exploration phase',
          'Keep an open mind about different paths',
        ],
        how_it_can_evolve: [
          'Explore through internships and projects',
          'Talk to professionals in different fields',
        ],
      },
      why_this_might_fit: ['Based on your BBA foundation', 'Worth exploring various options'],
      how_to_explore: ['Research different business careers', 'Connect with alumni', 'Try different electives'],
    }];
  }

  return insights;
}

/**
 * Generate resource searches using Perplexity
 */
async function generateResourceSearches(
  analytics: BBAY1Analytics,
  context: BBAY1AIContext,
  aiGateway: AIGateway
): Promise<BBAY1AIDescriptions['resourceSearches']> {
  const searches = [];
  
  // Generate searches based on career path signals (top 3)
  const topFocusAreas = Object.entries(analytics.career_path_signals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([pathId]) => pathId.replace(/_/g, ' '));
  
  for (const focusArea of topFocusAreas) {
    const searchQuery = `BBA first year students ${focusArea.toLowerCase()} resources India`;
    searches.push({
      query: searchQuery,
      description: `Resources to help with ${focusArea.toLowerCase()} for BBA Year-1 students`,
    });
  }
  
  // Generate searches based on top career paths
  const topCareerPaths = Object.entries(analytics.career_path_signals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([pathId]) => pathId);
  
  for (const pathId of topCareerPaths) {
    const pathNames: Record<string, string> = {
      management_consulting: 'management consulting',
      operations_supply_chain: 'operations and supply chain',
      human_resources: 'human resources',
      marketing_branding: 'marketing and branding',
      finance_analytics: 'finance and analytics',
      entrepreneurship: 'entrepreneurship',
    };
    
    const pathName = pathNames[pathId] || pathId;
    searches.push({
      query: `BBA first year explore ${pathName} career path resources India`,
      description: `Resources to explore ${pathName} as a potential career direction`,
    });
  }
  
  return searches;
}

/**
 * Main function: Generate all BBA Year-1 AI descriptions
 */
export async function generateBBAY1AIDescriptions(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<BBAY1AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build enriched context with profile data
    const context = buildBBAY1AIContext(analytics, signals, profile);

    // Generate all descriptions in parallel (all required - use Promise.all)
    const [
      foundationSnapshot,
      primaryInsight,
      focusAreas,
      careerPathInsights,
      resourceSearches,
    ] = await Promise.all([
      generateFoundationSnapshotDescription(analytics, signals, context, aiGateway),
      generatePrimaryInsightDescription(analytics, context, aiGateway),
      generateFocusAreasDescription(analytics, context, aiGateway),
      generateCareerPathInsights(analytics, context, aiGateway),
      generateResourceSearches(analytics, context, aiGateway),
    ]);

    const descriptions: BBAY1AIDescriptions = {
      foundationSnapshot,
      primaryInsight,
      focusAreas,
      careerPathInsights,
      resourceSearches,
    };

    // Validate before filtering - use fallback if invalid
    if (!validateBBAY1AIDescriptions(descriptions)) {
      logger.warn('[BBAY1AI] Generated descriptions failed validation, using fallback structure');
      // Return a complete fallback instead of throwing
      return getCompleteFallback();
    }

    // Apply post-processing filters
    const result = filterBBAY1AIDescriptions(descriptions, context);
    
    return result;
  } catch (error) {
    logger.error('[BBAY1AI] Error generating descriptions, using fallback', error);
    // Return fallback instead of throwing
    return getCompleteFallback();
  }
}

/**
 * Get complete fallback descriptions when AI generation fails
 */
function getCompleteFallback(): BBAY1AIDescriptions {
  return {
    foundationSnapshot: {
      summary: 'Your foundation patterns are forming. This is completely normal in Year 1 of BBA.',
      structured: {
        what_this_means: [
          'You are in the early stages of understanding business fundamentals',
          'Your patterns will evolve as you explore more',
          'This is a time for discovery, not decisions',
        ],
        who_typically_shows_this: [
          'First-year BBA students exploring their interests',
          'Those building their understanding of business',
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
    focusAreas: {
      summary: 'Focus on building healthy foundations and exploring your interests.',
      areas: [
        {
          area: 'Routine Formation',
          description: 'Build consistent study and activity routines',
          why_important: 'Routines create stability during adjustment',
        },
        {
          area: 'Exploration',
          description: 'Try different subjects and activities',
          why_important: 'Helps discover interests and strengths',
        },
      ],
    },
    careerPathInsights: [{
      path_id: 'general_business',
      summary: 'BBA opens doors to various business career paths',
      structured: {
        what_this_means: [
          'Multiple career options are available',
          'Year 1 is for exploration, not commitment',
        ],
        who_typically_shows_this: [
          'Students interested in business',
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
      why_this_might_fit: ['Based on your BBA foundation'],
      how_to_explore: ['Research careers', 'Talk to alumni'],
    }],
    resourceSearches: [
      {
        query: 'BBA first year tips India',
        description: 'Guides for succeeding in BBA Year 1',
      },
      {
        query: 'Business career exploration for students',
        description: 'Resources for exploring business careers',
      },
    ],
  };
}
