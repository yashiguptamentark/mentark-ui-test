/**
 * BBA YEAR-2 AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for BBA Year-2 analytics.
 * Focus: Career path clarity, job readiness, skill gaps, action planning.
 * 
 * IMPROVEMENTS:
 * - 5-section structured format
 * - Enriched context building
 * - Validation layers
 * - Post-processing filters for sensitive states
 * - Enhanced prompt structure with BBA-specific context
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BBAY2Analytics, BBAY2Signals } from '../analytics/bba-y2-analytics';
import { buildBBAY2AIContext, BBAY2AIContext } from './bbaAIContextBuilder';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '@/lib/utils/logger';
import { executeParallel, ParallelTask } from './parallelExecution';
import { transformToBigBrotherTone, injectBusinessExample, addMarketDataInsights } from './bbaToneTransformer';
import { getBBAMarketData } from './bbaPerplexityResearch';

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

export interface BBAY2AIDescriptions {
  careerPathClarity: {
    summary: string;
    structured: StructuredDescription;
  };
  jobReadiness: {
    summary: string;
    structured: StructuredDescription;
  };
  skillGaps: Array<{
    skill: string;
    structured: StructuredDescription;
  }>;
  primaryInsight: {
    label: string;
    structured: StructuredDescription;
  };
  actionPlan: {
    summary: string;
    structured: StructuredDescription;
  };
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

function validateBBAY2AIDescriptions(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  if (!data.careerPathClarity || !validateStructuredDescription(data.careerPathClarity.structured)) {
    return false;
  }
  
  if (!data.jobReadiness || !validateStructuredDescription(data.jobReadiness.structured)) {
    return false;
  }
  
  if (!Array.isArray(data.skillGaps) || data.skillGaps.length === 0) {
    return false;
  }
  
  if (!data.primaryInsight || !validateStructuredDescription(data.primaryInsight.structured)) {
    return false;
  }
  
  if (!data.actionPlan || !validateStructuredDescription(data.actionPlan.structured)) {
    return false;
  }
  
  return true;
}

// =====================================================
// HELPER: Build profile context string for prompts
// =====================================================

function buildProfileContextString(profile?: BBAY2AIContext['profile']): string {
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
  context: BBAY2AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // If low confidence, remove pressure-heavy language
  if (context.trajectory_profile.confidence_band === 'low') {
    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !item.toLowerCase().includes('urgent') && 
              !item.toLowerCase().includes('must') &&
              !item.toLowerCase().includes('critical')
    );
  }
  
  // If high opportunity_band is low, soften language
  if (context.trajectory_profile.opportunity_band === 'low') {
    filtered.what_this_means = filtered.what_this_means.map(item =>
      item.replace(/can't/g, 'may find it challenging to')
          .replace(/won't/g, 'might not')
    );
  }
  
  return filtered;
}

function filterBBAY2AIDescriptions(
  descriptions: BBAY2AIDescriptions,
  context: BBAY2AIContext
): BBAY2AIDescriptions {
  return {
    ...descriptions,
    careerPathClarity: {
      ...descriptions.careerPathClarity,
      structured: filterStructuredDescription(descriptions.careerPathClarity.structured, context),
    },
    jobReadiness: {
      ...descriptions.jobReadiness,
      structured: filterStructuredDescription(descriptions.jobReadiness.structured, context),
    },
    skillGaps: descriptions.skillGaps.map(gap => ({
      ...gap,
      structured: filterStructuredDescription(gap.structured, context),
    })),
    primaryInsight: {
      ...descriptions.primaryInsight,
      structured: filterStructuredDescription(descriptions.primaryInsight.structured, context),
    },
    actionPlan: {
      ...descriptions.actionPlan,
      structured: filterStructuredDescription(descriptions.actionPlan.structured, context),
    },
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
  context: BBAY2AIContext,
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
    logger.warn('[BBAY2] Parallel execution failed, using fallback');
    return fallback;
  }

  const parseResult = safeParseBBAJson<Record<string, unknown>>(
    parallelResult.data,
    'BBAY2.generateEnhancedDescription'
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
      logger.warn('[BBAY2] Invalid structured description, using fallback');
    }
  }

  // Get market data from Perplexity (async, non-blocking)
  const marketDataPromise = getBBAMarketData(undefined, 2).catch(err => {
    logger.warn('[BBAY2] Perplexity market data failed', err);
    return null;
  });

  // Transform to big-brother/sister tone
  const transformed = transformToBigBrotherTone(
    structured,
    2,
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
 * Generate career path clarity description
 */
async function generateCareerPathClarityDescription(
  analytics: BBAY2Analytics,
  context: BBAY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for BBA Year-2 students. Generate a structured description for career path clarity.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Career intentions: ${analytics.career_intentions.join(', ')}
- Clarity score: ${analytics.career_path_clarity.score}/100 (${analytics.career_path_clarity.band})
- Alignment score: ${Math.round(analytics.career_path_clarity.alignment_score * 100)}%
- Current skills: ${analytics.current_skills.length} skills developed
- Execution consistency: ${context.trajectory_profile.execution_band}
- Directional clarity: ${context.trajectory_profile.direction_band}

CRITICAL RULES:
- Use reassuring but honest language
- No urgency or panic language
- Focus on momentum, not position
- Normalize exploration and uncertainty
- Emphasize time advantage (Year-2 is early)
- No "you are behind" language
- No irreversible conclusions

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their career path clarity state",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this clarity level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about potential risks or patterns to watch"],
    "how_it_can_evolve": ["2-3 bullet points about how clarity typically develops"]
  }
}

Tone: Supportive, honest, momentum-focused.`;

  try {
    const gateway = new AIGateway();
    
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for career path clarity in BBA Year-2
- Consider regional variations in career exploration patterns
- Include broader perspective on career clarity development in Indian context`;

    // Use enhanced generation with parallel execution, Perplexity, and tone transformation
    const fallback: { summary: string; structured: StructuredDescription } = {
      summary: 'Your career path clarity is developing',
      structured: {
        what_this_means: [
          'You are exploring career options and building awareness',
          'Clarity develops gradually through experience and reflection',
        ],
        who_typically_shows_this: [
          'Students actively considering multiple paths',
          'Those building skills while exploring options',
        ],
        what_it_typically_indicates: [
          'Healthy exploration phase in Year-2',
          'Time advantage to build clarity intentionally',
        ],
        what_to_be_mindful_of: [
          'Avoid random skill hopping without reflection',
          'Balance exploration with some focus areas',
        ],
        how_it_can_evolve: [
          'Clarity increases through internships and projects',
          'Patterns emerge from intentional exploration',
        ],
      },
    };

    return await generateEnhancedDescriptionY2(
      prompt,
      geminiPrompt,
      fallback,
      context,
      'career_path'
    );
  } catch (error) {
    logger.error('Error generating career path clarity description', error);
    // Return fallback
    return {
      summary: 'Your career path clarity is developing',
      structured: {
        what_this_means: [
          'You are exploring career options and building awareness',
          'Clarity develops gradually through experience and reflection',
        ],
        who_typically_shows_this: [
          'Students actively considering multiple paths',
          'Those building skills while exploring options',
        ],
        what_it_typically_indicates: [
          'Healthy exploration phase in Year-2',
          'Time advantage to build clarity intentionally',
        ],
        what_to_be_mindful_of: [
          'Avoid random skill hopping without reflection',
          'Balance exploration with some focus areas',
        ],
        how_it_can_evolve: [
          'Clarity increases through internships and projects',
          'Patterns emerge from intentional exploration',
        ],
      },
    };
  }
}

/**
 * Generate job readiness description
 */
async function generateJobReadinessDescription(
  analytics: BBAY2Analytics,
  context: BBAY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for BBA Year-2 students. Generate a structured description for job readiness.

STUDENT CONTEXT:
- Overall readiness: ${analytics.job_readiness.overall_score}/100 (${analytics.job_readiness.band})
- Resume readiness: ${analytics.job_readiness.resume_readiness}/100
- Interview readiness: ${analytics.job_readiness.interview_readiness}/100
- Networking readiness: ${analytics.job_readiness.networking_readiness}/100
- Portfolio readiness: ${analytics.job_readiness.portfolio_readiness}/100
- Gaps identified: ${analytics.job_readiness.gaps.join(', ')}
- Career intentions: ${analytics.career_intentions.join(', ')}
- Execution consistency: ${context.trajectory_profile.execution_band}

CRITICAL RULES:
- Be encouraging but realistic
- Focus on actionable improvements
- No panic or urgency language
- Emphasize that Year-2 is preparation time
- Provide hope and clear next steps
- No "you're not ready" language

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their job readiness state",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical student patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about areas needing attention"],
    "how_it_can_evolve": ["2-3 bullet points about how readiness improves"]
  }
}

Tone: Supportive, actionable, growth-oriented.`;

  try {
    const gateway = new AIGateway();
    
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on job readiness for BBA Year-2 students
- Consider regional variations in job market expectations
- Include broader perspective on job readiness development in Indian context`;

    // Use enhanced generation with parallel execution, Perplexity, and tone transformation
    const fallback: { summary: string; structured: StructuredDescription } = {
      summary: 'Your job readiness is building',
      structured: {
        what_this_means: [
          'You are in the preparation phase for career readiness',
          'Year-2 is the right time to build these foundations',
        ],
        who_typically_shows_this: [
          'Students actively working on professional development',
          'Those building skills and exploring opportunities',
        ],
        what_it_typically_indicates: [
          'Healthy awareness of what needs to be built',
          'Time advantage to prepare systematically',
        ],
        what_to_be_mindful_of: [
          'Focus on building portfolio and networking consistently',
          'Practice interviews and refine resume regularly',
        ],
        how_it_can_evolve: [
          'Readiness improves through practice and experience',
          'Each skill and project adds to overall readiness',
        ],
      },
    };

    return await generateEnhancedDescriptionY2(
      prompt,
      geminiPrompt,
      fallback,
      context,
      'job_readiness'
    );
  } catch (error) {
    logger.error('Error generating job readiness description', error);
    // Fallback
    return {
      summary: 'Your job readiness is building',
      structured: {
        what_this_means: [
          'You are in the preparation phase for career readiness',
          'Year-2 is the right time to build these foundations',
        ],
        who_typically_shows_this: [
          'Students actively working on professional development',
          'Those building skills and exploring opportunities',
        ],
        what_it_typically_indicates: [
          'Healthy awareness of what needs to be built',
          'Time advantage to prepare systematically',
        ],
        what_to_be_mindful_of: [
          'Focus on building portfolio and networking consistently',
          'Practice interviews and refine resume regularly',
        ],
        how_it_can_evolve: [
          'Readiness improves through practice and experience',
          'Each skill and project adds to overall readiness',
        ],
      },
    };
  }
}

/**
 * Generate skill gap descriptions
 */
async function generateSkillGapDescriptions(
  analytics: BBAY2Analytics,
  context: BBAY2AIContext
): Promise<Array<{ skill: string; structured: StructuredDescription }>> {
  const topGaps = analytics.skill_gaps.slice(0, 3);
  
  const descriptions = await Promise.all(
    topGaps.map(async (gap) => {
      const prompt = `You are an expert career advisor for BBA Year-2 students. Generate a structured description for a skill gap.

STUDENT CONTEXT:${buildProfileContextString(context.profile)}
- Skill needed: ${gap.skill_name}
- Priority: ${gap.priority}
- Reason: ${gap.reason}
- Career paths requiring this: ${gap.career_paths.join(', ')}
- Current skills: ${analytics.current_skills.length} skills
- Execution consistency: ${context.trajectory_profile.execution_band}

CRITICAL RULES:
- Be encouraging about learning
- Provide practical learning paths
- No pressure or urgency
- Emphasize that skills can be built
- Focus on why this skill matters
- No "you're missing" language

Generate a JSON object with this exact structure:
{
  "structured": {
    "what_this_means": ["2-3 bullet points explaining why this skill matters"],
    "who_typically_shows_this": ["2 bullet points about students who need this skill"],
    "what_it_typically_indicates": ["2 bullet points about what this gap suggests"],
    "what_to_be_mindful_of": ["2 bullet points about how to approach learning this"],
    "how_it_can_evolve": ["2-3 bullet points about how to build this skill"]
  }
}

Tone: Encouraging, practical, growth-focused.`;

      try {
        // Gemini enrichment prompt
        const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on building this skill
- Consider regional variations in skill development opportunities
- Include broader perspective on skill gaps in Indian context`;

        // Use enhanced generation with parallel execution, Perplexity, and tone transformation
        const fallback: { skill: string; structured: StructuredDescription } = {
          skill: gap.skill_name,
          structured: {
            what_this_means: [
              `This skill is important for your career paths: ${gap.career_paths.join(', ')}`,
              'Building this skill will strengthen your profile',
            ],
            who_typically_shows_this: [
              'Students preparing for specific career paths',
              'Those building targeted skill sets',
            ],
            what_it_typically_indicates: [
              'Awareness of what needs to be developed',
              'Opportunity to build competitive advantage',
            ],
            what_to_be_mindful_of: [
              'Start with fundamentals and build gradually',
              'Practice through projects or real applications',
            ],
            how_it_can_evolve: [
              'Skills develop through consistent practice',
              'Combine learning with practical application',
            ],
          },
        };

        const result = await generateEnhancedDescriptionY2(
          prompt,
          geminiPrompt,
          fallback,
          context,
          'skill_gap'
        );

        return {
          skill: gap.skill_name,
          structured: result.structured,
        };
      } catch (error) {
        logger.error(`Error generating skill gap description for ${gap.skill_name}`, error);
        // Fallback
        return {
          skill: gap.skill_name,
          structured: {
            what_this_means: [
              `This skill is important for your career paths: ${gap.career_paths.join(', ')}`,
              'Building this skill will strengthen your profile',
            ],
            who_typically_shows_this: [
              'Students preparing for specific career paths',
              'Those building targeted skill sets',
            ],
            what_it_typically_indicates: [
              'Awareness of what needs to be developed',
              'Opportunity to build competitive advantage',
            ],
            what_to_be_mindful_of: [
              'Start with fundamentals and build gradually',
              'Practice through projects or real applications',
            ],
            how_it_can_evolve: [
              'Skills develop through consistent practice',
              'Combine learning with practical application',
            ],
          },
        };
      }
    })
  );
  
  return descriptions;
}

/**
 * Generate primary insight description
 */
async function generatePrimaryInsightDescription(
  analytics: BBAY2Analytics,
  context: BBAY2AIContext
): Promise<{ label: string; structured: StructuredDescription }> {
  const prompt = `You are an expert career advisor for BBA Year-2 students. Generate a structured description for the primary insight.

STUDENT CONTEXT:
- Primary insight: "${analytics.primary_insight}"
- Career clarity: ${analytics.career_path_clarity.band}
- Job readiness: ${analytics.job_readiness.band}
- Positioning momentum: ${analytics.positioning_momentum}
- Execution consistency: ${context.trajectory_profile.execution_band}
- Confidence stability: ${context.trajectory_profile.confidence_band}

CRITICAL RULES:
- Be honest but supportive
- No judgmental language
- Focus on patterns, not personality
- Provide hope and direction
- Normalize challenges
- No "you are" definitive statements

Generate a JSON object with this exact structure:
{
  "label": "Short label for this insight (max 5 words)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining this insight"],
    "who_typically_shows_this": ["2-3 bullet points about typical patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about patterns to watch"],
    "how_it_can_evolve": ["2-3 bullet points about how this can improve"]
  }
}

Tone: Honest, supportive, growth-oriented.`;

  try {
    const gateway = new AIGateway();
    
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for this insight pattern
- Consider regional variations in trajectory patterns
- Include broader perspective on Year-2 insights in Indian context`;

    // Use enhanced generation with parallel execution, Perplexity, and tone transformation
    const fallback: { label: string; structured: StructuredDescription } = {
      label: analytics.primary_insight,
      structured: {
        what_this_means: [
          analytics.primary_insight,
          'This is a common pattern in Year-2 students',
        ],
        who_typically_shows_this: [
          'Students actively working on career development',
          'Those building awareness and skills',
        ],
        what_it_typically_indicates: [
          'Healthy engagement with career planning',
          'Opportunity for intentional growth',
        ],
        what_to_be_mindful_of: [
          'Balance awareness with action',
          'Avoid overthinking without progress',
        ],
        how_it_can_evolve: [
          'Progress comes through consistent small steps',
          'Clarity and readiness build gradually',
        ],
      },
    };

    const result = await generateEnhancedDescriptionY2<{ label: string; structured: StructuredDescription }>(
      prompt,
      geminiPrompt,
      fallback,
      context,
      'primary_insight'
    );

    return {
      label: result.label || fallback.label,
      structured: result.structured,
    };
  } catch (error) {
    logger.error('Error generating primary insight description', error);
    // Fallback
    return {
      label: analytics.primary_insight,
      structured: {
        what_this_means: [
          analytics.primary_insight,
          'This is a common pattern in Year-2 students',
        ],
        who_typically_shows_this: [
          'Students actively working on career development',
          'Those building awareness and skills',
        ],
        what_it_typically_indicates: [
          'Healthy engagement with career planning',
          'Opportunity for intentional growth',
        ],
        what_to_be_mindful_of: [
          'Balance awareness with action',
          'Avoid overthinking without progress',
        ],
        how_it_can_evolve: [
          'Progress comes through consistent small steps',
          'Clarity and readiness build gradually',
        ],
      },
    };
  }
}

/**
 * Generate action plan description
 */
async function generateActionPlanDescription(
  analytics: BBAY2Analytics,
  context: BBAY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const immediateActions = analytics.action_timeline.find(t => t.timeframe === 'immediate')?.actions || [];
  const oneMonthActions = analytics.action_timeline.find(t => t.timeframe === '1_month')?.actions || [];
  
  const prompt = `You are an expert career advisor for BBA Year-2 students. Generate a structured description for the action plan.

STUDENT CONTEXT:
- Immediate actions: ${immediateActions.join('; ')}
- 1-month actions: ${oneMonthActions.join('; ')}
- Top focus areas: ${analytics.focus_areas.slice(0, 3).map(a => a.area).join(', ')}
- Career intentions: ${analytics.career_intentions.join(', ')}
- Execution consistency: ${context.trajectory_profile.execution_band}
- Motivation source: ${context.momentum_patterns.initiative_pattern}

CRITICAL RULES:
- Be actionable and specific
- No overwhelming lists
- Focus on 2-3 key actions
- Emphasize small, consistent steps
- Provide hope and momentum
- No pressure or urgency

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of the action plan approach",
  "structured": {
    "what_this_means": ["2-3 bullet points explaining the action plan approach"],
    "who_typically_shows_this": ["2 bullet points about students who benefit from this plan"],
    "what_it_typically_indicates": ["2 bullet points about what this plan suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about how to execute this plan"],
    "how_it_can_evolve": ["2-3 bullet points about how progress builds"]
  }
}

Tone: Practical, encouraging, momentum-focused.`;

  try {
    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context on action planning for BBA Year-2 students
- Consider regional variations in opportunities and resources
- Include broader perspective on action plans in Indian context`;

    // Use enhanced generation with parallel execution, Perplexity, and tone transformation
    const fallback: { summary: string; structured: StructuredDescription } = {
      summary: 'Build skills and readiness through consistent action',
      structured: {
        what_this_means: [
          'Focus on 2-3 key areas at a time',
          'Small consistent steps build momentum',
        ],
        who_typically_shows_this: [
          'Students ready to take action',
          'Those building career readiness',
        ],
        what_it_typically_indicates: [
          'Clear direction for growth',
          'Systematic approach to development',
        ],
        what_to_be_mindful_of: [
          'Avoid trying to do everything at once',
          'Prioritize based on career intentions',
        ],
        how_it_can_evolve: [
          'Progress compounds through consistency',
          'Each action builds toward readiness',
        ],
      },
    };

    return await generateEnhancedDescriptionY2(
      prompt,
      geminiPrompt,
      fallback,
      context,
      'action_plan'
    );
  } catch (error) {
    logger.error('Error generating action plan description', error);
    // Fallback
    return {
      summary: 'Build skills and readiness through consistent action',
      structured: {
        what_this_means: [
          'Focus on 2-3 key areas at a time',
          'Small consistent steps build momentum',
        ],
        who_typically_shows_this: [
          'Students ready to take action',
          'Those building career readiness',
        ],
        what_it_typically_indicates: [
          'Clear direction for growth',
          'Systematic approach to development',
        ],
        what_to_be_mindful_of: [
          'Avoid trying to do everything at once',
          'Prioritize based on career intentions',
        ],
        how_it_can_evolve: [
          'Progress compounds through consistency',
          'Each action builds toward readiness',
        ],
      },
    };
  }
}

/**
 * Generate resource searches using Perplexity
 */
async function generateResourceSearches(
  analytics: BBAY2Analytics,
  context: BBAY2AIContext
): Promise<Array<{ query: string; description: string }>> {
  const searches: Array<{ query: string; description: string }> = [];
  
  // Career path specific searches
  if (analytics.career_intentions.includes('internship')) {
    searches.push({
      query: `BBA internship opportunities ${new Date().getFullYear()} how to apply`,
      description: 'Find current internship opportunities and application tips',
    });
  }
  
  if (analytics.career_intentions.includes('mba')) {
    searches.push({
      query: 'MBA GMAT preparation guide 2024 best resources',
      description: 'MBA and GMAT preparation resources and strategies',
    });
  }
  
  // Skill-specific searches
  const topSkillGap = analytics.skill_gaps[0];
  if (topSkillGap) {
    searches.push({
      query: `learn ${topSkillGap.skill_name} BBA students free courses`,
      description: `Resources to learn ${topSkillGap.skill_name}`,
    });
  }
  
  // Job readiness searches
  if (analytics.job_readiness.band === 'needs_work' || analytics.job_readiness.band === 'early_stage') {
    searches.push({
      query: 'BBA resume template 2024 job application tips',
      description: 'Resume building and job application guidance',
    });
  }
  
  // Use Perplexity for actual searches if available
  try {
    const searchResults = await Promise.all(
      searches.map(async (search) => {
        try {
          const gateway = new AIGateway();
          // Use proper AI model routing: Deep research uses Gemini 3 Flash Preview
          const researchModel = selectAIModel(AITaskType.CAREER_DEEP_RESEARCH);
          const result = await gateway.callAI({
            role: 'research',
            prompt: `Search for: ${search.query}`,
            provider: researchModel.provider,
            model: researchModel.model, // Use gemini-3-flash-preview for research
          } as any);
          return {
            ...search,
            description: result.success && result.content ? result.content.substring(0, 200) : search.description,
          };
        } catch (error) {
          return search; // Return original if search fails
        }
      })
    );
    return searchResults;
  } catch (error) {
    return searches; // Return basic searches if Perplexity fails
  }
}

/**
 * Main AI description generation function
 */
export async function generateBBAY2AIDescriptions(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<BBAY2AIDescriptions> {
  // Build context with profile data
  const context = buildBBAY2AIContext(analytics, signals, profile);
  
  // Generate all descriptions in parallel
  const [
    careerPathClarity,
    jobReadiness,
    skillGaps,
    primaryInsight,
    actionPlan,
    resourceSearches,
  ] = await Promise.all([
    generateCareerPathClarityDescription(analytics, context),
    generateJobReadinessDescription(analytics, context),
    generateSkillGapDescriptions(analytics, context),
    generatePrimaryInsightDescription(analytics, context),
    generateActionPlanDescription(analytics, context),
    generateResourceSearches(analytics, context),
  ]);
  
  // Combine results
  const descriptions: BBAY2AIDescriptions = {
    careerPathClarity,
    jobReadiness,
    skillGaps,
    primaryInsight,
    actionPlan,
    resourceSearches,
  };
  
  // Apply post-processing filters
  const filtered = filterBBAY2AIDescriptions(descriptions, context);
  
  // Final validation
  if (!validateBBAY2AIDescriptions(filtered)) {
    logger.warn('BBAY2 AI descriptions validation failed, using filtered version');
  }
  
  return filtered;
}

