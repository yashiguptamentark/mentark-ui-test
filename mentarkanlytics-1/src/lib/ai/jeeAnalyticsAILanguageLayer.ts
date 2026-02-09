/**
 * JEE ANALYTICS AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for JEE detailed analytics dimensions.
 * Focus: Engineering mindset, JEE-specific preparation patterns.
 * 
 * TONE: Motivational + Practical (encourage action, focus on problem-solving)
 */

import { AIGateway } from '../orchestration/aiGateway';
import type {
    JEEPossibilityOutput,
    StructuredAIDescription,
    EngineeringLearningStyle,
    PreparationRhythm,
    PressureManagement,
    ExecutionPatterns,
    CareerMotivation,
    SubjectEngagement,
    AcademicReadiness,
} from '@/lib/possibility/jee/types';
import { executeParallel, ParallelTask } from './parallelExecution';
import { logger } from '@/lib/utils/logger';
import { getEngineeringMarketData } from './jeePerplexityResearch';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JEEAnalyticsAIDescriptions {
    engineeringLearningStyle?: { summary: string; structured: StructuredAIDescription };
    preparationRhythm?: { summary: string; structured: StructuredAIDescription };
    pressureManagement?: { summary: string; structured: StructuredAIDescription };
    executionPatterns?: { summary: string; structured: StructuredAIDescription };
    careerMotivation?: { summary: string; structured: StructuredAIDescription };
    subjectEngagement?: { summary: string; structured: StructuredAIDescription };
    academicReadiness?: { summary: string; structured: StructuredAIDescription };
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

/** Max characters of raw AI output to log on JSON parse failure */
const MAX_JSON_LOG_SNIPPET = 600;

/**
 * Robustly parse JSON from AI responses
 */
function safeParseJEEJson<T = unknown>(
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
            logger.error(`[JEE] JSON parse failed (${logContext})`, {
                error: err.message,
                snippet,
            });
            return { parsed: null, error: err };
        }
    };

    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');

    if (firstBrace >= 0 && lastBrace > firstBrace) {
        const extracted = cleaned.slice(firstBrace, lastBrace + 1);
        const result = tryParse(extracted);
        if (result.parsed !== null) return result;
    }

    return tryParse(cleaned);
}

// =====================================================
// POST-PROCESSING FILTERS (JEE-SPECIFIC)
// =====================================================

function filterStructuredDescription(
    description: StructuredAIDescription,
    isRepeater: boolean
): StructuredAIDescription {
    const filtered = { ...description };

    // JEE-specific: Ensure motivational but practical tone
    // We don't remove all urgency for JEE, but we make it systematic
    const replacementMap: Record<string, string> = {
        'you must': 'it is essential to',
        'you should': 'successful aspirants typically',
        'you need to': 'one practical approach is to',
        'immediately': 'with priority',
        'hurry': 'stay consistent'
    };

    const processItem = (item: string) => {
        let processed = item;
        Object.entries(replacementMap).forEach(([key, val]) => {
            processed = processed.replace(new RegExp(key, 'gi'), val);
        });
        return processed;
    };

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(processItem);
    filtered.how_it_can_evolve = filtered.how_it_can_evolve.map(processItem);

    // Repeater-specific: Add extra motivation for the "Drop Year"
    if (isRepeater) {
        filtered.how_it_can_evolve = filtered.how_it_can_evolve.map(item => {
            return `For a dedicated dropper, ${item[0].toLowerCase()}${item.slice(1)}`;
        });
    }

    return filtered;
}

// =====================================================
// HELPER: Build profile context string
// =====================================================

function buildProfileContextString(studentName: string | null, isRepeater: boolean): string {
    const parts: string[] = [];
    if (studentName) parts.push(`- Name: ${studentName}`);
    parts.push(`- Attempt: ${isRepeater ? 'Repeater (Dropper)' : '12th Grade (First attempt)'}`);
    return parts.length > 0 ? '\n' + parts.join('\n') : '';
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY
// =====================================================

async function generateEnhancedDescription<T extends { summary?: string; structured: StructuredAIDescription }>(
    prompt: string,
    geminiPrompt: string,
    fallback: T,
    isRepeater: boolean,
    category?: string
): Promise<T> {
    const aiGateway = new AIGateway();

    // 1. Kick off LLM tasks in parallel (Race Strategy)
    const aiTasks: Array<ParallelTask<string>> = [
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

    // 2. Kick off Research tasks in parallel (Only for career category)
    const marketDataPromise = category === 'career'
        ? getEngineeringMarketData().catch((err: Error) => {
            logger.warn('[JEE] Perplexity market data failed', { error: err.message });
            return null;
        })
        : Promise.resolve(null);

    // 3. Set a hard timeout for the entire dimension generation (12 seconds)
    // This ensures we never hit the 60s Vercel limit by accumulating too much time
    const dimensionTimeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 12000));

    // Execute AI Race and Market Research in parallel
    const [parallelResult, marketData] = await Promise.race([
        Promise.all([
            executeParallel(aiTasks, 'race'),
            marketDataPromise
        ]),
        dimensionTimeout.then(() => [null, null] as [any, any])
    ]);

    if (!parallelResult || !parallelResult.success || !parallelResult.data) {
        logger.warn('[JEE] Dimension generation timed out or failed, using fallback');
        return fallback;
    }

    const parseResult = safeParseJEEJson<Record<string, unknown>>(
        parallelResult.data,
        'JEE.generateEnhancedDescription'
    );
    if (parseResult.parsed === null) return fallback;

    const parsed = parseResult.parsed;

    // Validate structure
    let structured: StructuredAIDescription = fallback.structured;
    if (parsed.structured && validateStructuredDescription(parsed.structured)) {
        structured = parsed.structured as StructuredAIDescription;
    }

    // Apply filters
    structured = filterStructuredDescription(structured, isRepeater);

    // Merge summary and market data
    let summary: string = (typeof parsed.summary === 'string' ? parsed.summary : fallback.summary) || '';

    if (marketData && category === 'career' && marketData.in_demand_branches?.length > 0) {
        const branchesInfo = `High growth areas like ${marketData.in_demand_branches.slice(0, 2).join(' or ')} are currently seeing strong industry focus.`;
        summary = `${summary} ${branchesInfo}`;
    }

    const finalResult: any = {
        ...parsed,
        structured,
    };

    if (summary) finalResult.summary = summary;

    return finalResult as T;
}

// =====================================================
// AI DESCRIPTION GENERATORS
// =====================================================

/**
 * Generate Engineering Learning Style description
 */
async function generateEngineeringLearningStyleDescription(
    analytics: JEEPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<JEEAnalyticsAIDescriptions['engineeringLearningStyle']> {
    if (!analytics.engineeringLearningStyle) return undefined;

    const style = analytics.engineeringLearningStyle;
    const prompt = `You are helping a JEE aspirant understand their engineering learning style.

CRITICAL RULES (JEE-SPECIFIC):
- Tone: MOTIVATIONAL + PRACTICAL. Focus on system-thinking and problem-solving.
- Acknowledge that JEE is about APPLICATION, not just theory.
- Encourage a "builder" mindset.
- NO toxic comparisons, but maintain competitive awareness.

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Engineering Learning Style: ${style.label}
- Style Type: ${style.style}
- Strengths: ${style.strengths.join(', ')}
- Study Approach: ${style.study_approach}

JEE CONTEXT:
- Competition: 12L+ aspirants, ~16k IIT seats.
- Focus: Problem-solving speed and accuracy.
- Pattern: Physics/Math are logic-heavy, Chemistry requires memory+logic.

TASK:
Generate a summary and 5-section structured explanation.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary that motivates and grounds",
  "structured": {
    "what_this_means": ["point1", "point2", "point3", "point4"],
    "who_typically_shows_this": ["point1", "point2", "point3", "point4"],
    "what_it_typically_indicates": ["point1", "point2", "point3", "point4"],
    "what_to_be_mindful_of": ["point1", "point2", "point3", "point4"],
    "how_it_can_evolve": ["point1", "point2", "point3", "point4"]
  }
}`;

    const geminiPrompt = `${prompt}\n\nADDITIONAL CONTEXT for India: Mention IIT/NIT aspirations and the importance of pattern recognition in Indian coaching culture.`;

    const fallback: JEEAnalyticsAIDescriptions['engineeringLearningStyle'] = {
        summary: style.description,
        structured: {
            what_this_means: [style.study_approach, ...style.strengths.slice(0, 3)],
            who_typically_shows_this: ['Students with strong analytical foundations', 'Future engineers who like building systems'],
            what_it_typically_indicates: ['Your natural way of solving problems', 'How you handle complex concepts'],
            what_to_be_mindful_of: ['Ensure speed matches your conceptual depth', 'Don\'t get stuck in over-analysis'],
            how_it_can_evolve: ['Apply this style to all subjects', 'Develop faster shortcuts', 'Bridge theory and practice'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'style');
}

/**
 * Generate Preparation Rhythm description
 */
async function generatePreparationRhythmDescription(
    analytics: JEEPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<JEEAnalyticsAIDescriptions['preparationRhythm']> {
    if (!analytics.preparationRhythm) return undefined;

    const rhythm = analytics.preparationRhythm;
    const prompt = `You are helping a JEE student understand their preparation stamina.
    
Tone: Practical and Action-Oriented.
Context: JEE prep is an endurance test. Focus on consistency and "Deep Work".

Rhythm: ${rhythm.label}
Endurance: ${rhythm.endurance_level}
Burnout Risk: ${rhythm.burnout_risk}

Return JSON with "summary" and "structured" (5 sections).`;

    const geminiPrompt = `${prompt}\n\nContext: Highlight the intensity of 12-14 hour study days in Indian hubs like Kota or Delhi and how to manage that rhythm.`;

    const fallback: JEEAnalyticsAIDescriptions['preparationRhythm'] = {
        summary: rhythm.description,
        structured: {
            what_this_means: [`Rhythm: ${rhythm.label}`, `Endurance: ${rhythm.endurance_level}`],
            who_typically_shows_this: ['Students with high consistency', 'Aspirants who prefer deep work sessions'],
            what_it_typically_indicates: ['Your sustainable output level', 'Your study stamina'],
            what_to_be_mindful_of: [`Risk of ${rhythm.burnout_risk} burnout`, 'Maintain sleep cycles'],
            how_it_can_evolve: ['Optimize rest periods', 'Increase deep work blocks'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'rhythm');
}

/**
 * Generate Pressure Management description
 */
async function generatePressureManagementDescription(
    analytics: JEEPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<JEEAnalyticsAIDescriptions['pressureManagement']> {
    if (!analytics.pressureManagement) return undefined;

    const pressure = analytics.pressureManagement;
    const prompt = `You are helping a JEE student manage exam pressure.
    
Tone: Stoic and Practical. Focus on "exam temperament".
Pressure Response: ${pressure.label}
Tolerence: ${pressure.pressure_tolerance}

Return JSON with "summary" and "structured" (5 sections).`;

    const geminiPrompt = `${prompt}\n\nContext: Mention the high stakes of D-Day (3 hours for the future) and how to maintain a calm mind.`;

    const fallback: JEEAnalyticsAIDescriptions['pressureManagement'] = {
        summary: pressure.description,
        structured: {
            what_this_means: [`Pattern: ${pressure.label}`, `Tolerance: ${pressure.pressure_tolerance}`],
            who_typically_shows_this: ['Students who stay calm in mock tests', 'Aspirants who thrive under deadlines'],
            what_it_typically_indicates: ['Your exam day temperament', 'How you handle difficult questions'],
            what_to_be_mindful_of: pressure.triggers.slice(0, 3),
            how_it_can_evolve: ['Focus on process, not outcome', 'Incremental stress testing'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'pressure');
}

/**
 * Generate Execution Patterns description
 */
async function generateExecutionPatternsDescription(
    analytics: JEEPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<JEEAnalyticsAIDescriptions['executionPatterns']> {
    if (!analytics.executionPatterns) return undefined;

    const execution = analytics.executionPatterns;
    const prompt = `You are helping a JEE student optimize their study execution.
    
Tone: Highly Practical/Coach-like. Focus on Planning vs Execution.
Pattern: ${execution.label}
Consistency: ${execution.consistency_level}
Planning: ${execution.planning_style}

Return JSON with "summary" and "structured" (5 sections).`;

    const geminiPrompt = `${prompt}\n\nContext: Mention the importance of finishing the syllabus on time and revising multiple times.`;

    const fallback: JEEAnalyticsAIDescriptions['executionPatterns'] = {
        summary: execution.description,
        structured: {
            what_this_means: [`Pattern: ${execution.label}`, `Consistency: ${execution.consistency_level}`],
            who_typically_shows_this: ['Self-starting learners', 'Students who need external structure'],
            what_it_typically_indicates: ['How well you follow your schedule', 'Your planning efficiency'],
            what_to_be_mindful_of: ['Avoid over-planning', 'Focus on daily task completion'],
            how_it_can_evolve: execution.optimization_tips.slice(0, 3),
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'execution');
}

/**
 * Generate Career Motivation description
 */
async function generateCareerMotivationDescription(
    analytics: JEEPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<JEEAnalyticsAIDescriptions['careerMotivation']> {
    if (!analytics.careerMotivation) return undefined;

    const motivation = analytics.careerMotivation;
    const prompt = `You are helping a JEE student align their motivation with an engineering career.
    
Tone: Inspiring and Future-Focused.
Driver: ${motivation.label}
Alignment: ${motivation.alignment_with_engineering}

Return JSON with "summary" and "structured" (5 sections).`;

    const geminiPrompt = `${prompt}\n\nContext: Mention Silicon Valley dreams, PSU stability, and the impact of engineers in modern India.`;

    const fallback: JEEAnalyticsAIDescriptions['careerMotivation'] = {
        summary: motivation.description,
        structured: {
            what_this_means: [`Primary Driver: ${motivation.label}`, `Alignment: ${motivation.alignment_with_engineering}`],
            who_typically_shows_this: ['Natural builders and innovators', 'Security-focused aspirants'],
            what_it_typically_indicates: ['Why you are putting in the effort', 'Long term sustainability'],
            what_to_be_mindful_of: ['Don\'t lose sight of why you started', 'Connect study habits to career goals'],
            how_it_can_evolve: ['Explore different engineering domains', 'Focus on technical mastery'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'career');
}

/**
 * Generate Academic Readiness description
 */
async function generateAcademicReadinessDescription(
    analytics: JEEPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<JEEAnalyticsAIDescriptions['academicReadiness']> {
    if (!analytics.academicReadiness || !analytics.subjectEngagement) return undefined;

    const readiness = analytics.academicReadiness;
    const subjects = analytics.subjectEngagement;
    const prompt = `You are helping a JEE student analyze their academic readiness across Physics, Chemistry, and Math.
    
Tone: Analytical and Strategic.
Readiness: ${readiness.overall_score}% (${readiness.band})
Balance: ${subjects.overall_balance}

Timeline Estimate: ${readiness.timeline_estimate}

Return JSON with "summary" and "structured" (5 sections).`;

    const geminiPrompt = `${prompt}\n\nContext: Focus on the "Math as the Rank Decider" and "Chemistry as the Score Booster" strategy in JEE.`;

    const fallback: JEEAnalyticsAIDescriptions['academicReadiness'] = {
        summary: `Readiness: ${readiness.overall_score}% (${readiness.band}). ${subjects.priority_focus}`,
        structured: {
            what_this_means: [`Physics: ${subjects.physics.score}%`, `Chemistry: ${subjects.chemistry.score}%`, `Math: ${subjects.mathematics.score}%`],
            who_typically_shows_this: ['Students nearing exam-ready stage', 'Aspirants building subject depth'],
            what_it_typically_indicates: ['Your current probability of selection', 'Subject-wise weaknesses'],
            what_to_be_mindful_of: ['Fix subject imbalance', 'Focus on Chemistry for quick marks'],
            how_it_can_evolve: [`${readiness.timeline_estimate}`, ...readiness.overall_priority_actions.slice(0, 2)],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'readiness');
}

// =====================================================
// MAIN EXPORT FUNCTION
// =====================================================

export async function generateJEEAnalyticsAIDescriptions(
    analytics: JEEPossibilityOutput,
    studentName: string | null
): Promise<JEEAnalyticsAIDescriptions> {
    const isRepeater = analytics.attemptType === 'repeater';
    const descriptions: JEEAnalyticsAIDescriptions = {};

    try {
        // Parallelize all dimension generations to prevent sequential timeouts
        const tasks: Promise<any>[] = [];
        const dimensionKeys: (keyof JEEAnalyticsAIDescriptions)[] = [];

        if (analytics.engineeringLearningStyle) {
            tasks.push(generateEngineeringLearningStyleDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('engineeringLearningStyle');
        }
        if (analytics.preparationRhythm) {
            tasks.push(generatePreparationRhythmDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('preparationRhythm');
        }
        if (analytics.pressureManagement) {
            tasks.push(generatePressureManagementDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('pressureManagement');
        }
        if (analytics.executionPatterns) {
            tasks.push(generateExecutionPatternsDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('executionPatterns');
        }
        if (analytics.careerMotivation) {
            tasks.push(generateCareerMotivationDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('careerMotivation');
        }
        if (analytics.academicReadiness && analytics.subjectEngagement) {
            tasks.push(generateAcademicReadinessDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('academicReadiness');
        }

        const results = await Promise.all(tasks);

        results.forEach((result, index) => {
            const key = dimensionKeys[index];
            (descriptions as any)[key] = result;
        });

    } catch (error) {
        logger.error('[JEE] Error generating AI descriptions', error as Error);
    }

    return descriptions;
}
