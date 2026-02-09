/**
 * NEET ANALYTICS AI LANGUAGE LAYER
 * 
 * Generates AI-powered descriptions for NEET detailed analytics dimensions.
 * Focus: Medical learning patterns, NEET-specific preparation insights.
 * 
 * TONE: Reassuring + Honest (normalize uncertainty, no urgency)
 * 
 * ARCHITECTURE:
 * - Multi-model AI: gpt-4o-mini (primary) + gemini-2.5-flash (secondary)
 * - Race strategy: First successful response wins
 * - Perplexity integration: Real-time medical market data
 * - Validation layers + post-processing filters
 * - Tone transformation: NEET-specific reassuring tone
 */

import { AIGateway } from '../orchestration/aiGateway';
import type {
    NEETPossibilityOutput,
    StructuredAIDescription,
    MedicalLearningStyle,
    PreparationRhythm,
    PressureManagement,
    ExecutionPatterns,
    CareerMotivation,
    SubjectEngagement,
    AcademicReadiness,
} from '@/lib/possibility/neet/types';
import { executeParallel, ParallelTask } from './parallelExecution';
import { logger } from '@/lib/utils/logger';
import { getNEETMarketData } from './neetPerplexityResearch';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface NEETAnalyticsAIDescriptions {
    medicalLearningStyle?: { summary: string; structured: StructuredAIDescription };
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
function safeParseNEETJson<T = unknown>(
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
            logger.error(`[NEET] JSON parse failed (${logContext})`, {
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
// POST-PROCESSING FILTERS (NEET-SPECIFIC)
// =====================================================

function filterStructuredDescription(
    description: StructuredAIDescription,
    isRepeater: boolean
): StructuredAIDescription {
    const filtered = { ...description };

    // NEET-specific: Remove urgency language (ALWAYS)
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
        'act now',
        'last chance'
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
        let cleaned = item;
        urgencyKeywords.forEach(keyword => {
            cleaned = cleaned.replace(new RegExp(keyword, 'gi'), '');
        });
        return cleaned.trim();
    }).filter(item => item.length > 0);

    // Remove comparison language (normalize uncertainty)
    const comparisonKeywords = ['better than', 'worse than', 'outperform', 'fall behind', 'ahead of', 'behind others'];
    filtered.what_it_typically_indicates = filtered.what_it_typically_indicates.filter(
        item => !comparisonKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );

    // Repeater-specific: Add supportive language
    if (isRepeater) {
        filtered.how_it_can_evolve = filtered.how_it_can_evolve.map(item => {
            return item
                .replace(/you must/g, 'many repeaters find it helpful to')
                .replace(/you should/g, 'successful repeaters often')
                .replace(/you need to/g, 'it can be useful to');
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
    parts.push(`- Attempt: ${isRepeater ? 'Repeater (Second/Third attempt)' : '12th Grade (First attempt)'}`);
    return parts.length > 0 ? '\n' + parts.join('\n') : '';
}

// =====================================================
// ENHANCED GENERATION WITH PARALLEL EXECUTION + PERPLEXITY
// =====================================================

/**
 * Enhanced generation helper with parallel execution and Perplexity
 */
async function generateEnhancedDescription<T extends { summary?: string; structured: StructuredAIDescription }>(
    prompt: string,
    geminiPrompt: string,
    fallback: T,
    isRepeater: boolean,
    category?: string
): Promise<T> {
    const aiGateway = new AIGateway();

    // 1. Parallel LLM tasks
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

    // 2. Parallel research
    const marketDataPromise = category === 'career'
        ? getNEETMarketData().catch((err: Error) => {
            logger.warn('[NEET] Perplexity market data failed', { error: err.message });
            return null;
        })
        : Promise.resolve(null);

    // 3. Set a hard timeout for the entire dimension generation (12 seconds)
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
        logger.warn('[NEET] Dimension generation timed out or failed, using fallback');
        return fallback;
    }

    const parseResult = safeParseNEETJson<Record<string, unknown>>(
        parallelResult.data,
        'NEET.generateEnhancedDescription'
    );
    if (parseResult.parsed === null) {
        return fallback;
    }
    const parsed = parseResult.parsed;

    // Validate structure
    let structured: StructuredAIDescription = fallback.structured;
    if (parsed.structured && validateStructuredDescription(parsed.structured)) {
        structured = parsed.structured as StructuredAIDescription;
    } else {
        logger.warn('[NEET] Invalid structured description, using fallback');
    }

    // Apply post-processing filters
    structured = filterStructuredDescription(structured, isRepeater);

    // Inject summary
    let summary: string = (typeof parsed.summary === 'string' ? parsed.summary : fallback.summary) || '';

    // Add market data insights (when available)
    if (marketData && category === 'career' && marketData.in_demand_specializations && marketData.in_demand_specializations.length > 0) {
        const specializationsInfo = `Currently in demand: ${marketData.in_demand_specializations.slice(0, 2).join(', ')}.`;
        summary = `${summary} ${specializationsInfo}`;
    }

    // Return with all fields from parsed plus filtered structured
    const finalResult: any = {
        ...parsed,
        structured,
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
 * Generate Medical Learning Style description
 */
async function generateMedicalLearningStyleDescription(
    analytics: NEETPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<NEETAnalyticsAIDescriptions['medicalLearningStyle']> {
    if (!analytics.medicalLearningStyle) return undefined;

    const style = analytics.medicalLearningStyle;
    const prompt = `You are helping a NEET student understand their medical learning style in India.

CRITICAL RULES (NEET-SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid "must", "should", "act now", "time is running out")
- NO comparison language (avoid "better than", "worse than", "behind others")
- NO shame language (avoid "falling behind", "too late", "missed opportunity")
- Explain what this learning style typically means, who shows it, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: NEET preparation is about finding what works for YOU

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Medical Learning Style: ${style.label}
- Style Type: ${style.style}
- Strengths: ${style.strengths.join(', ')}
- Study Approach: ${style.study_approach}
- Subject Engagement: Biology ${analytics.subjectEngagement?.biology.score}%, Chemistry ${analytics.subjectEngagement?.chemistry.score}%, Physics ${analytics.subjectEngagement?.physics.score}%

NEET CONTEXT:
- 18 lakh+ students compete for 90,000 seats annually
- Biology = 50% of exam (360/720 marks) - requires both memorization AND understanding
- NCERT is the primary source (90%+ questions from NCERT)
- Requires balance of conceptual clarity + fact recall + application
- Different learning styles can ALL succeed - it's about finding YOUR approach

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this medical learning style means for a NEET student in India. Use reassuring, honest language that normalizes uncertainty.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary that normalizes uncertainty and reassures",
  "structured": {
    "what_this_means": ["bullet point 1", "bullet point 2", "bullet point 3", "bullet point 4"],
    "who_typically_shows_this": ["bullet point 1", "bullet point 2", "bullet point 3", "bullet point 4"],
    "what_it_typically_indicates": ["bullet point 1", "bullet point 2", "bullet point 3", "bullet point 4"],
    "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3", "bullet point 4"],
    "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3", "bullet point 4"]
  }
}

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on NEET student context in India. Normalize uncertainty.`;

    // Gemini enrichment prompt
    const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for NEET learning patterns
- Consider regional variations in medical education preparation
- Include broader perspective on medical learning styles in Indian context
- Ensure reassuring, non-urgent tone
- Reference NCERT, AIIMS, JIPMER, state medical colleges where relevant`;

    // Fallback
    const fallback: NEETAnalyticsAIDescriptions['medicalLearningStyle'] = {
        summary: style.description,
        structured: {
            what_this_means: style.strengths.slice(0, 4),
            who_typically_shows_this: ['NEET students with similar learning patterns', 'Medical aspirants who prefer this approach', 'Students who excel with this style'],
            what_it_typically_indicates: ['Your natural learning preference', 'How you process medical information', 'What study methods work best for you'],
            what_to_be_mindful_of: ['Balance your natural style with NEET requirements', 'Adapt to different question types', 'Practice time management'],
            how_it_can_evolve: ['Develop hybrid approaches', 'Practice with different question types', 'Build on your strengths', 'Address your challenges systematically'],
        },
    };

    return await generateEnhancedDescription(
        prompt,
        geminiPrompt,
        fallback,
        isRepeater,
        'learning_style'
    );
}

/**
 * Generate Preparation Rhythm description
 */
async function generatePreparationRhythmDescription(
    analytics: NEETPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<NEETAnalyticsAIDescriptions['preparationRhythm']> {
    if (!analytics.preparationRhythm) return undefined;

    const rhythm = analytics.preparationRhythm;
    const prompt = `You are helping a NEET student understand their preparation rhythm and stamina patterns in India.

CRITICAL RULES (NEET-SPECIFIC):
- Use REASSURING + HONEST tone (normalize fatigue, no urgency)
- NO shame language about burnout or low endurance
- Explain what this rhythm typically means and how to work WITH it, not against it
- Focus on sustainable preparation, not heroic efforts

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Preparation Rhythm: ${rhythm.label}
- Endurance Level: ${rhythm.endurance_level}
- Burnout Risk: ${rhythm.burnout_risk}
- Recovery Speed: ${rhythm.recovery_speed}
- Optimal Schedule: ${rhythm.optimal_schedule}

NEET CONTEXT:
- NEET preparation is a marathon, not a sprint (12-24 months typically)
- Burnout is COMMON and NORMAL - it's not a weakness
- Different students have different sustainable rhythms
- Recovery and rest are as important as study hours

TASK:
Generate a brief summary and structured 5-section explanation of this preparation rhythm.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3", "point 4"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3", "point 4"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3", "point 4"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3", "point 4"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3", "point 4"]
  }
}

Be supportive, normalize fatigue, emphasize sustainability. No urgency, no shame.`;

    const geminiPrompt = `${prompt}\n\nADDITIONAL CONTEXT:\n- India-specific study culture and pressure\n- Regional variations in preparation intensity\n- Normalize different rhythms as equally valid`;

    const fallback: NEETAnalyticsAIDescriptions['preparationRhythm'] = {
        summary: rhythm.description,
        structured: {
            what_this_means: [`Your preparation rhythm is "${rhythm.label}"`, `Endurance: ${rhythm.endurance_level}`, `Burnout risk: ${rhythm.burnout_risk}`],
            who_typically_shows_this: ['Students with similar stamina patterns', 'Those with comparable recovery speeds'],
            what_it_typically_indicates: ['Your sustainable study capacity', 'How to structure your schedule'],
            what_to_be_mindful_of: ['Watch for burnout signs', 'Respect your limits', 'Prioritize recovery'],
            how_it_can_evolve: ['Build endurance gradually', 'Develop better recovery strategies', 'Learn your optimal rhythm'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'rhythm');
}

/**
 * Generate Pressure Management description
 */
async function generatePressureManagementDescription(
    analytics: NEETPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<NEETAnalyticsAIDescriptions['pressureManagement']> {
    if (!analytics.pressureManagement) return undefined;

    const pressure = analytics.pressureManagement;
    const prompt = `You are helping a NEET student understand their pressure management patterns in India.

CRITICAL RULES (NEET-SPECIFIC):
- Use EXTREMELY SUPPORTIVE tone (pressure and stress are NORMAL)
- NO shame about anxiety or stress
- Validate their feelings while providing coping strategies
- Acknowledge family/social pressure reality in India

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Pressure Management: ${pressure.label}
- Pressure Tolerance: ${pressure.pressure_tolerance}
- Main Triggers: ${pressure.triggers.slice(0, 3).join(', ')}
- Coping Mechanisms: ${pressure.coping_mechanisms.slice(0, 2).join(', ')}

NEET CONTEXT:
- NEET is one of India's most competitive exams - pressure is UNIVERSAL
- Family expectations, peer comparison, financial investment create intense pressure
- Stress and anxiety are NORMAL responses, not weaknesses
- Different students handle pressure differently - all patterns are valid

TASK:
Generate supportive, validating description of this pressure management pattern.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary that validates their experience",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3", "point 4"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3", "point 4"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3", "point 4"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3", "point 4"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3", "point 4"]
  }
}

Be validating, supportive, normalize stress. Acknowledge pressure reality.`;

    const geminiPrompt = `${prompt}\n\nADDITIONAL CONTEXT:\n- India-specific family and social pressures\n- Cultural context of medical career expectations\n- Normalize seeking support`;

    const fallback: NEETAnalyticsAIDescriptions['pressureManagement'] = {
        summary: pressure.description,
        structured: {
            what_this_means: [`Your pressure pattern: "${pressure.label}"`, `Tolerance: ${pressure.pressure_tolerance}`],
            who_typically_shows_this: ['Students facing similar pressures', 'Those with comparable stress responses'],
            what_it_typically_indicates: ['Your stress triggers', 'What support you need'],
            what_to_be_mindful_of: pressure.triggers.slice(0, 4),
            how_it_can_evolve: ['Develop coping mechanisms', 'Build resilience', 'Seek support when needed'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'pressure');
}

/**
 * Generate Execution Patterns description
 */
async function generateExecutionPatternsDescription(
    analytics: NEETPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<NEETAnalyticsAIDescriptions['executionPatterns']> {
    if (!analytics.executionPatterns) return undefined;

    const execution = analytics.executionPatterns;
    const prompt = `You are helping a NEET student understand their execution and consistency patterns in India.

CRITICAL RULES (NEET-SPECIFIC):
- Use HONEST + PRACTICAL tone
- NO shame about inconsistency or planning challenges
- Focus on working WITH their natural tendencies
- Provide realistic optimization strategies

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Execution Pattern: ${execution.label}
- Consistency Level: ${execution.consistency_level}
- Planning Style: ${execution.planning_style}
- Optimization Tips: ${execution.optimization_tips.slice(0, 2).join(', ')}

NEET CONTEXT:
- Consistency matters more than intensity for NEET
- Different planning styles can all succeed
- Accountability systems help many students
- It's okay to need external structure

TASK:
Generate practical description of this execution pattern with actionable optimization strategies.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3", "point 4"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3", "point 4"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3", "point 4"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3", "point 4"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3", "point 4"]
  }
}

Be practical, honest, non-judgmental. Focus on optimization.`;

    const geminiPrompt = `${prompt}\n\nADDITIONAL CONTEXT:\n- India-specific study culture\n- Practical accountability systems\n- Realistic optimization strategies`;

    const fallback: NEETAnalyticsAIDescriptions['executionPatterns'] = {
        summary: execution.description,
        structured: {
            what_this_means: [`Your execution pattern: "${execution.label}"`, `Consistency: ${execution.consistency_level}`],
            who_typically_shows_this: ['Students with similar follow-through patterns', 'Those with comparable planning styles'],
            what_it_typically_indicates: ['How you execute plans', 'What structure you need'],
            what_to_be_mindful_of: ['Build systems that match your style', 'Use accountability when needed'],
            how_it_can_evolve: execution.optimization_tips.slice(0, 4),
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'execution');
}

/**
 * Generate Career Motivation description
 */
async function generateCareerMotivationDescription(
    analytics: NEETPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<NEETAnalyticsAIDescriptions['careerMotivation']> {
    if (!analytics.careerMotivation) return undefined;

    const motivation = analytics.careerMotivation;
    const prompt = `You are helping a NEET student understand their career motivation for medicine in India.

CRITICAL RULES (NEET-SPECIFIC):
- Use HONEST + NON-JUDGMENTAL tone
- ALL motivations are valid - no hierarchy
- Help them understand sustainability of their motivation
- Acknowledge reality of medical career in India

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Primary Driver: ${motivation.label}
- Alignment with Medicine: ${motivation.alignment_with_medicine}
- Intrinsic Motivation: ${motivation.intrinsic_vs_extrinsic.intrinsic}%
- Extrinsic Motivation: ${motivation.intrinsic_vs_extrinsic.extrinsic}%

MEDICAL CAREER CONTEXT:
- Medical education in India is 5.5+ years (MBBS) + 3 years (MD/MS)
- Requires sustained motivation through long training
- Different motivations can all lead to successful medical careers
- It's okay to have mixed motivations (intrinsic + extrinsic)

TASK:
Generate honest, non-judgmental description of this career motivation.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3", "point 4"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3", "point 4"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3", "point 4"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3", "point 4"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3", "point 4"]
  }
}

Be honest, non-judgmental, validate all motivations. Focus on sustainability.`;

    const geminiPrompt = `${prompt}\n\nADDITIONAL CONTEXT:\n- India-specific medical career realities\n- Cultural context of career choices\n- Long-term sustainability of different motivations`;

    const fallback: NEETAnalyticsAIDescriptions['careerMotivation'] = {
        summary: motivation.description,
        structured: {
            what_this_means: [`Your primary driver: "${motivation.label}"`, `Alignment: ${motivation.alignment_with_medicine}`],
            who_typically_shows_this: ['Students with similar motivational drivers', 'Those with comparable career clarity'],
            what_it_typically_indicates: ['Why you\'re pursuing medicine', 'Sustainability of your motivation'],
            what_to_be_mindful_of: ['Ensure motivation can sustain 5+ years', 'Develop intrinsic reasons'],
            how_it_can_evolve: ['Deepen understanding of medicine', 'Connect with medical professionals', 'Develop multiple motivations'],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'career');
}

/**
 * Generate Academic Readiness description
 */
async function generateAcademicReadinessDescription(
    analytics: NEETPossibilityOutput,
    studentName: string | null,
    isRepeater: boolean
): Promise<NEETAnalyticsAIDescriptions['academicReadiness']> {
    if (!analytics.academicReadiness || !analytics.subjectEngagement) return undefined;

    const readiness = analytics.academicReadiness;
    const subjects = analytics.subjectEngagement;
    const prompt = `You are helping a NEET student understand their academic readiness across PCB subjects in India.

CRITICAL RULES (NEET-SPECIFIC):
- Use PRACTICAL + HONEST tone
- Focus on actionable next steps
- Prioritize based on NEET weightage (Biology 50%, Chemistry 25%, Physics 25%)
- Provide realistic timeline

STUDENT CONTEXT:${buildProfileContextString(studentName, isRepeater)}
- Overall Readiness: ${readiness.overall_score}% (${readiness.band})
- Biology: ${subjects.biology.score}% (${subjects.biology.interest_level} interest)
- Chemistry: ${subjects.chemistry.score}% (${subjects.chemistry.interest_level} interest)
- Physics: ${subjects.physics.score}% (${subjects.physics.interest_level} interest)
- Overall Balance: ${subjects.overall_balance}
- Timeline Estimate: ${readiness.timeline_estimate}

NEET WEIGHTAGE:
- Biology: 360/720 marks (50%) - MOST CRITICAL
- Chemistry: 180/720 marks (25%)
- Physics: 180/720 marks (25%)

TASK:
Generate practical, actionable description of academic readiness with subject-wise priorities.

Return ONLY valid JSON in this format:
{
  "summary": "Brief 2-3 sentence summary with timeline",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3", "point 4"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3", "point 4"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3", "point 4"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3", "point 4"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3", "point 4"]
  }
}

Be practical, prioritize Biology, provide realistic timeline.`;

    const geminiPrompt = `${prompt}\n\nADDITIONAL CONTEXT:\n- NEET-specific preparation strategies\n- Subject-wise optimization for Indian syllabus\n- Realistic timelines based on current readiness`;

    const fallback: NEETAnalyticsAIDescriptions['academicReadiness'] = {
        summary: `Overall readiness: ${readiness.overall_score}% (${readiness.band}). ${subjects.priority_focus}`,
        structured: {
            what_this_means: [
                `Biology: ${subjects.biology.score}% (${subjects.biology.interest_level} interest)`,
                `Chemistry: ${subjects.chemistry.score}% (${subjects.chemistry.interest_level} interest)`,
                `Physics: ${subjects.physics.score}% (${subjects.physics.interest_level} interest)`,
                `Balance: ${subjects.overall_balance}`
            ],
            who_typically_shows_this: ['Students at similar readiness levels', 'Those with comparable subject balance'],
            what_it_typically_indicates: ['Which subjects need attention', 'Your exam readiness timeline'],
            what_to_be_mindful_of: [
                readiness.subject_breakdown.biology.priority_actions[0] || 'Focus on Biology (50% of NEET)',
                readiness.subject_breakdown.chemistry.priority_actions[0] || 'Strengthen Chemistry',
                readiness.subject_breakdown.physics.priority_actions[0] || 'Practice Physics'
            ],
            how_it_can_evolve: [readiness.timeline_estimate, ...readiness.overall_priority_actions.slice(0, 3)],
        },
    };

    return await generateEnhancedDescription(prompt, geminiPrompt, fallback, isRepeater, 'readiness');
}

// =====================================================
// MAIN EXPORT FUNCTION
// =====================================================

/**
 * Generate AI-powered descriptions for all NEET analytics dimensions
 */
export async function generateNEETAnalyticsAIDescriptions(
    analytics: NEETPossibilityOutput,
    studentName: string | null
): Promise<NEETAnalyticsAIDescriptions> {
    const isRepeater = analytics.attemptType === 'repeater';
    const descriptions: NEETAnalyticsAIDescriptions = {};

    try {
        // Parallelize all dimension generations
        const tasks: Promise<any>[] = [];
        const dimensionKeys: (keyof NEETAnalyticsAIDescriptions)[] = [];

        // Medical Learning Style
        if (analytics.medicalLearningStyle) {
            tasks.push(generateMedicalLearningStyleDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('medicalLearningStyle');
        }

        // Preparation Rhythm
        if (analytics.preparationRhythm) {
            tasks.push(generatePreparationRhythmDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('preparationRhythm');
        }

        // Pressure Management
        if (analytics.pressureManagement) {
            tasks.push(generatePressureManagementDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('pressureManagement');
        }

        // Execution Patterns
        if (analytics.executionPatterns) {
            tasks.push(generateExecutionPatternsDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('executionPatterns');
        }

        // Career Motivation
        if (analytics.careerMotivation) {
            tasks.push(generateCareerMotivationDescription(analytics, studentName, isRepeater));
            dimensionKeys.push('careerMotivation');
        }

        // Academic Readiness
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
        logger.error('[NEET] Error generating AI descriptions', error as Error);
    }

    return descriptions;
}
