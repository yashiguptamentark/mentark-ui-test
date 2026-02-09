/**
 * Engineering Year 1 AI Language Layer
 * 
 * Generates AI-powered descriptions for Engineering Year 1 analytics.
 * Focus: Foundation building, exploration, adjustment, learning habits
 * 
 * TONE: Reassuring + honest (no urgency, normalize uncertainty)
 * 
 * Uses ensemble pattern: OpenAI (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { EngineeringY1Analytics, EngineeringY1Signals } from '../analytics/engineering-y1-analytics';
import { buildEngineeringY1AIContext, EngineeringY1AIContext } from './engineeringY1AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectEngineeringExample, addMarketDataInsights, TransformedDescription } from './engineeringToneTransformer';
import { getEngineeringMarketData } from './engineeringPerplexityResearch';
import { getRelevantEngineeringExample } from './engineeringExamples';
import { EngineeringBranch } from '../engineering/engineeringBranchConfig';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';
import { StructuredDescriptionSchema } from './schemas/analytics-schemas';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface EngineeringY1AIDescriptions {
  foundation_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  learning_adaptation: {
    summary: string;
    structured: StructuredDescription;
  };
  exploration_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  adjustment_status: {
    summary: string;
    structured: StructuredDescription;
  };
  primary_insight: {
    summary: string;
    structured: StructuredDescription;
  };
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

function validateEngineeringY1AIDescriptions(data: unknown): data is EngineeringY1AIDescriptions {
  if (!data || typeof data !== 'object') return false;
  const desc = data as any;
  return (
    desc.foundation_readiness &&
    desc.learning_adaptation &&
    desc.exploration_readiness &&
    desc.adjustment_status &&
    desc.primary_insight &&
    validateStructuredDescription(desc.foundation_readiness.structured) &&
    validateStructuredDescription(desc.learning_adaptation.structured) &&
    validateStructuredDescription(desc.exploration_readiness.structured) &&
    validateStructuredDescription(desc.adjustment_status.structured) &&
    validateStructuredDescription(desc.primary_insight.structured)
  );
}

/**
 * Robust JSON parsing with error handling
 */
function safeParseEngineeringJson<T = unknown>(raw: string, logContext: string): { parsed: T } | { parsed: null; error: Error } {
  try {
    // Try direct parse first
    const parsed = JSON.parse(raw);
    return { parsed: parsed as T };
  } catch (error) {
    try {
      // Try to extract JSON from markdown code blocks
      let cleaned = raw.trim();
      if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
      }
      const parsed = JSON.parse(cleaned);
      return { parsed: parsed as T };
    } catch (secondError) {
      logger.warn(`[EngineeringY1AI] JSON parse failed in ${logContext}`, { error: secondError, raw: raw.substring(0, 200) });
      return { parsed: null, error: secondError instanceof Error ? secondError : new Error(String(secondError)) };
    }
  }
}

// =====================================================
// AI DESCRIPTION GENERATORS
// =====================================================

/**
 * Enhanced generation helper with parallel execution, Perplexity, and tone transformation
 */
async function generateEnhancedDescription<T extends { summary?: string; structured: StructuredDescription }>(
  prompt: string,
  geminiPrompt: string,
  fallback: T,
  context: EngineeringY1AIContext,
  category?: string,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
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
    logger.warn('[EngineeringY1AI] Parallel execution failed, using fallback');
    return fallback;
  }

  // Parse and validate JSON with repair capability
  let parsed: any;
  try {
    const parseResult = safeParseEngineeringJson<Record<string, unknown>>(
      parallelResult.data,
      'EngineeringY1.generateEnhancedDescription'
    );
    if (parseResult.parsed === null) {
      throw new Error('Failed to parse JSON');
    }
    parsed = parseResult.parsed;
  } catch (parseError) {
    // Try repair using AI
    logger.warn('[EngineeringY1AI] JSON parse failed, attempting repair', { error: parseError });
    const repairResult = await validateAndRepair(
      parallelResult.data,
      z.object({
        summary: z.string().optional(),
        structured: StructuredDescriptionSchema,
      })
    );
    
    if (repairResult.success && repairResult.data) {
      parsed = repairResult.data;
    } else {
      logger.warn('[EngineeringY1AI] JSON repair failed, using fallback', { error: repairResult.error });
      return fallback;
    }
  }

  // Validate structure
  let structured: StructuredDescription = fallback.structured;
  if (parsed.structured) {
    const structuredValidation = StructuredDescriptionSchema.safeParse(parsed.structured);
    if (structuredValidation.success) {
      structured = structuredValidation.data;
    } else {
      // Try repair structured part
      const repairResult = await validateAndRepair(
        JSON.stringify(parsed.structured),
        StructuredDescriptionSchema
      );
      
      if (repairResult.success && repairResult.data) {
        structured = repairResult.data;
      } else {
        // Fallback to normalization
        const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
        if (normalized) {
          structured = normalized;
        } else {
          logger.warn('[EngineeringY1AI] Invalid structured description, using fallback');
        }
      }
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const location = context.profile?.city_name ? 
    (context.profile.city_name.toLowerCase().includes('mumbai') ? 'mumbai' :
     context.profile.city_name.toLowerCase().includes('delhi') ? 'delhi' :
     context.profile.city_name.toLowerCase().includes('bangalore') ? 'bangalore' : 'tier2') : undefined;
  
  const marketDataPromise = getEngineeringMarketData(location, 1, branch).catch(err => {
    logger.warn('[EngineeringY1AI] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    1,
    { 
      category, 
      confidence_band: context.confidence_score > 0.7 ? 'high' : context.confidence_score > 0.4 ? 'moderate' : 'low',
      location,
      branch
    }
  );

  // Inject engineering example into summary if available
  let summary: string = (typeof parsed.summary === 'string' ? parsed.summary : fallback.summary) || '';
  if (transformed.real_life_example) {
    summary = injectEngineeringExample(summary, { story: transformed.real_life_example } as any);
  }

  // Add market data insights (when available)
  const marketData = await marketDataPromise;
  const finalStructured = marketData
    ? addMarketDataInsights(transformed, marketData)
    : transformed;

  // Return with all fields from parsed plus transformed structured
  const finalResult: any = {
    ...parsed,
    structured: finalStructured,
  };
  
  if (summary) {
    finalResult.summary = summary;
  }

  return finalResult as T;
}


/**
 * Build profile context string for prompts
 */
function buildProfileContextString(profile?: EngineeringY1AIContext['profile']): string {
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

/**
 * Build context string from EngineeringY1AIContext object for prompts
 */
function buildContextString(context: EngineeringY1AIContext, branch: 'CSE' | 'ME' | 'ECE' | 'EE'): string {
  const branchName = branch === 'CSE' ? 'Computer Science' : branch === 'ME' ? 'Mechanical' : branch === 'ECE' ? 'Electronics' : 'Electrical';
  
  return `Engineering Year 1 Student - ${branchName} Engineering

Foundation Profile:
- Foundation Readiness Band: ${context.foundation_profile.foundation_readiness_band}
- Learning Adaptation Band: ${context.foundation_profile.learning_adaptation_band}
- Exploration Readiness Band: ${context.foundation_profile.exploration_readiness_band}
- Adjustment Stress: ${context.foundation_profile.adjustment_stress}

Adjustment Patterns:
- Adjustment Rhythm: ${context.adjustment_patterns.adjustment_rhythm}
- Learning Style: ${context.adjustment_patterns.learning_style}
- Confidence Level: ${context.adjustment_patterns.confidence_level}
- Stress Management: ${context.adjustment_patterns.stress_management}

Career Alignment:
- Top Career Signals: ${context.career_alignment.top_career_signals.map(s => s.signal_id).join(', ')}
- Signal Diversity: ${context.career_alignment.signal_diversity}

Year Context:
- Emphasis: ${context.year_context.emphasis}
- Key Question: ${context.year_context.key_question}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%`;
}

/**
 * Generate all AI descriptions for Engineering Year 1
 */
export async function generateAllEngineeringY1AIDescriptions(
  analytics: EngineeringY1Analytics,
  signals: EngineeringY1Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<EngineeringY1AIDescriptions> {
  const aiGateway = new AIGateway();
  
  // Build enriched context with profile data
  const context = buildEngineeringY1AIContext(analytics, signals, branch, profile);
  const contextString = buildContextString(context, branch);
  const profileContext = buildProfileContextString(context.profile);

  // Foundation Readiness
  const foundationPrompt = `You are helping a ${branch} Engineering Year-1 student understand their foundation readiness in India.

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

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their foundation readiness. Focus on:
- What their foundation readiness score and band mean
- Who typically shows this pattern (first-year engineering students)
- What it typically indicates about their academic foundation
- What they should be mindful of during foundation building
- How foundation readiness can evolve over time

TONE: Reassuring, supportive, no urgency. Normalize that foundation building takes time.`;

  const foundationGeminiPrompt = `Enrich the description with specific examples relevant to ${branch} Engineering foundation building.`;

  // Learning Adaptation
  const learningPrompt = `You are analyzing a first-year ${branch} Engineering student's learning adaptation.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their learning adaptation. Focus on:
- What their learning style and adaptation score mean
- Who typically shows this learning pattern
- What it typically indicates about their learning approach
- What they should be mindful of in their learning journey
- How learning adaptation can evolve

TONE: Encouraging, practical, supportive.`;

  const learningGeminiPrompt = `Enrich with specific learning strategies relevant to ${branch} Engineering.`;

  // Exploration Readiness
  const explorationPrompt = `You are analyzing a first-year ${branch} Engineering student's exploration readiness.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their exploration readiness. Focus on:
- What their exploration readiness means for a first-year student
- Who typically shows this level of exploration readiness
- What it typically indicates about their curiosity and openness
- What they should be mindful of when exploring
- How exploration readiness can evolve

TONE: Encouraging exploration, normalize uncertainty.`;

  const explorationGeminiPrompt = `Enrich with exploration opportunities specific to ${branch} Engineering.`;

  // Adjustment Status
  const adjustmentPrompt = `You are analyzing a first-year ${branch} Engineering student's adjustment status.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their adjustment status. Focus on:
- What their adjustment rhythm means (settling in, still adjusting, or overwhelmed)
- Who typically shows this adjustment pattern
- What it typically indicates about their transition to engineering
- What they should be mindful of during adjustment
- How adjustment status can evolve

TONE: Reassuring, normalize adjustment challenges, supportive.`;

  const adjustmentGeminiPrompt = `Enrich with adjustment strategies for ${branch} Engineering students.`;

  // Primary Insight
  const insightPrompt = `You are analyzing a first-year ${branch} Engineering student's primary insight.

STUDENT CONTEXT:${profileContext}
${contextString}

Generate a structured description of their primary insight. Focus on:
- What this primary insight means for their journey
- Who typically receives this type of insight
- What it typically indicates about their current stage
- What they should be mindful of regarding this insight
- How this insight can guide their development

TONE: Supportive, actionable, reassuring.`;

  const insightGeminiPrompt = `Enrich with actionable guidance specific to ${branch} Engineering.`;

  // Generate all descriptions in parallel using enhanced generation
  const [
    foundationReadiness,
    learningAdaptation,
    explorationReadiness,
    adjustmentStatus,
    primaryInsight,
  ] = await Promise.all([
    generateEnhancedDescription(
      foundationPrompt,
      foundationGeminiPrompt,
      getFallbackFoundationReadiness(),
      context,
      'foundation',
      branch
    ),
    generateEnhancedDescription(
      learningPrompt,
      learningGeminiPrompt,
      getFallbackLearningAdaptation(),
      context,
      'learning',
      branch
    ),
    generateEnhancedDescription(
      explorationPrompt,
      explorationGeminiPrompt,
      getFallbackExplorationReadiness(),
      context,
      'exploration',
      branch
    ),
    generateEnhancedDescription(
      adjustmentPrompt,
      adjustmentGeminiPrompt,
      getFallbackAdjustmentStatus(),
      context,
      'adjustment',
      branch
    ),
    generateEnhancedDescription(
      insightPrompt,
      insightGeminiPrompt,
      getFallbackPrimaryInsight(),
      context,
      'insight',
      branch
    ),
  ]);

  const descriptions: EngineeringY1AIDescriptions = {
    foundation_readiness: foundationReadiness,
    learning_adaptation: learningAdaptation,
    exploration_readiness: explorationReadiness,
    adjustment_status: adjustmentStatus,
    primary_insight: primaryInsight,
  };

  // Validate before filtering
  if (!validateEngineeringY1AIDescriptions(descriptions)) {
    logger.warn('[EngineeringY1AI] Generated descriptions failed validation, using fallback structure');
    return getCompleteFallback();
  }

  // Apply post-processing filters for Year 1 sensitivity
  const result = filterEngineeringY1AIDescriptions(descriptions, context);
  return result;
}

/**
 * Filter Year 1 descriptions to remove urgency and comparison language
 */
function filterStructuredDescription(description: StructuredDescription, context: EngineeringY1AIContext): StructuredDescription {
  const filtered = { ...description };

  // Remove urgency language for Year 1
  if (context.foundation_profile.adjustment_stress === 'high' || context.confidence_score < 0.4) {
    const urgencyKeywords = ['must', 'should', 'act now', 'time is running out', 'urgent', 'immediately', 'as soon as possible'];
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !urgencyKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item =>
      item
        .replace(/you must/g, 'it can be useful to')
        .replace(/you should/g, 'you could consider')
        .replace(/you need to/g, 'it can be helpful to')
    );
  }

  // Remove comparison language
  const comparisonKeywords = ['better than', 'worse than', 'outperform', 'fall behind', 'ahead of', 'behind others'];
  filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
    item => !comparisonKeywords.some(keyword => item.toLowerCase().includes(keyword))
  );

  return filtered;
}

export function filterEngineeringY1AIDescriptions(
  descriptions: EngineeringY1AIDescriptions,
  context: EngineeringY1AIContext
): EngineeringY1AIDescriptions {
  return {
    foundation_readiness: {
      summary: descriptions.foundation_readiness.summary,
      structured: filterStructuredDescription(descriptions.foundation_readiness.structured, context),
    },
    learning_adaptation: {
      summary: descriptions.learning_adaptation.summary,
      structured: filterStructuredDescription(descriptions.learning_adaptation.structured, context),
    },
    exploration_readiness: {
      summary: descriptions.exploration_readiness.summary,
      structured: filterStructuredDescription(descriptions.exploration_readiness.structured, context),
    },
    adjustment_status: {
      summary: descriptions.adjustment_status.summary,
      structured: filterStructuredDescription(descriptions.adjustment_status.structured, context),
    },
    primary_insight: {
      summary: descriptions.primary_insight.summary,
      structured: filterStructuredDescription(descriptions.primary_insight.structured, context),
    },
  };
}

/**
 * Complete fallback function
 */
function getCompleteFallback(): EngineeringY1AIDescriptions {
  return {
    foundation_readiness: getFallbackFoundationReadiness(),
    learning_adaptation: getFallbackLearningAdaptation(),
    exploration_readiness: getFallbackExplorationReadiness(),
    adjustment_status: getFallbackAdjustmentStatus(),
    primary_insight: getFallbackPrimaryInsight(),
  };
}

function getFallbackFoundationReadiness(): EngineeringY1AIDescriptions['foundation_readiness'] {
  return {
    summary: 'Your foundation patterns are forming. This is completely normal in Year 1 of Engineering.',
    structured: {
      what_this_means: [
        'You are in the early stages of understanding engineering fundamentals',
        'Your patterns will evolve as you explore more',
        'This is a time for discovery, not decisions',
      ],
      who_typically_shows_this: [
        'First-year engineering students exploring their interests',
        'Those building their understanding of engineering',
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
  };
}

function getFallbackLearningAdaptation(): EngineeringY1AIDescriptions['learning_adaptation'] {
  return {
    summary: 'Your learning approach is developing. This takes time and practice.',
    structured: {
      what_this_means: [
        'You are discovering how you learn best',
        'Learning styles evolve with experience',
      ],
      who_typically_shows_this: [
        'First-year students adapting to college',
        'Those exploring different learning methods',
      ],
      what_it_typically_indicates: [
        'Normal learning journey',
        'Adaptation is a process',
      ],
      what_to_be_mindful_of: [
        'Be patient with yourself',
        'Try different approaches',
      ],
      how_it_can_evolve: [
        'Through practice and reflection',
        'By finding what works for you',
      ],
    },
  };
}

function getFallbackExplorationReadiness(): EngineeringY1AIDescriptions['exploration_readiness'] {
  return {
    summary: 'Exploration is healthy in Year 1. Take your time to discover what interests you.',
    structured: {
      what_this_means: [
        'You are exploring different areas of engineering',
        'This exploration helps you find your interests',
      ],
      who_typically_shows_this: [
        'First-year students in discovery mode',
        'Those open to trying new things',
      ],
      what_it_typically_indicates: [
        'Healthy curiosity',
        'Normal exploration phase',
      ],
      what_to_be_mindful_of: [
        'No need to commit to one area yet',
        'Enjoy the exploration process',
      ],
      how_it_can_evolve: [
        'Interests become clearer with time',
        "You'll find areas that excite you",
      ],
    },
  };
}

function getFallbackAdjustmentStatus(): EngineeringY1AIDescriptions['adjustment_status'] {
  return {
    summary: "Adjustment takes time. What you're experiencing is normal for first-year students.",
    structured: {
      what_this_means: [
        'You are adjusting to college life',
        'This adjustment is a gradual process',
      ],
      who_typically_shows_this: [
        'First-year students transitioning to college',
        'Those adapting to new routines',
      ],
      what_it_typically_indicates: [
        'Normal transition period',
        'Healthy adjustment process',
      ],
      what_to_be_mindful_of: [
        'Be kind to yourself during adjustment',
        'It takes time to find your rhythm',
      ],
      how_it_can_evolve: [
        "You'll find your balance with time",
        'Routines become more natural',
      ],
    },
  };
}

function getFallbackPrimaryInsight(): EngineeringY1AIDescriptions['primary_insight'] {
  return {
    summary: 'Your Year 1 journey is progressing naturally. Foundation building takes time.',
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
  };
}
