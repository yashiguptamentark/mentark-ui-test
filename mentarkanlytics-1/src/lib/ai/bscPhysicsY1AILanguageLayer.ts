/**
 * B.Sc Physics Year 1 AI Language Layer
 * Multi-model ensemble for generating natural language descriptions
 * Enhanced with: Parallel execution, Math injection, Schema validation
 */

import { AIGateway } from '../orchestration/aiGateway';
import { fetchResearchData } from './researchUtils';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import type { BScPhysicsY1AIContext } from './bscPhysicsY1AIContextBuilder';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';

// Define a simple schema for Year 1 text responses
const TextResponseSchema = z.string().min(50); // Expecting a string of at least 50 characters

/**
 * Build profile context string for personalization
 */
function buildProfileContextString(profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }): string {
  if (!profile) return '';

  const parts = [];
  if (profile.full_name) parts.push(`Name: ${profile.full_name}`);
  if (profile.gender) parts.push(`Gender: ${profile.gender}`);
  if (profile.city_name && profile.city_state) {
    parts.push(`Location: ${profile.city_name}, ${profile.city_state}`);
  } else if (profile.city_name) {
    parts.push(`Location: ${profile.city_name}`);
  }
  if (profile.college_name) parts.push(`College: ${profile.college_name}`);
  if (profile.institution_name) parts.push(`Institution: ${profile.institution_name}`);

  return parts.length > 0 ? `\nSTUDENT PROFILE:\n${parts.join('\n')}\n` : '';
}

/**
 * Helper function for Year 1 parallel execution with race strategy
 */
async function executeYear1Parallel(
  prompt: string,
  fallback: string,
  functionName: string
): Promise<string> {
  try {
    const gateway = new AIGateway();

    // Parallel execution: Primary (gemini-2.5-flash-lite) + Backup (gpt-5-nano)
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gemini-2.5-flash-lite',
        execute: async () => {
          const response = await gateway.callAI({
            prompt,
            provider: 'gemini',
            model: 'gemini-2.5-flash-lite',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
      {
        name: 'gpt-5-nano',
        execute: async () => {
          const response = await gateway.callAI({
            prompt,
            provider: 'openai',
            model: 'gpt-4o-mini', // Maps to gpt-5-nano
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    // Race strategy: First valid response wins
    const result = await executeParallel(tasks, 'race');

    if (result.success && result.data) {
      // Validate text length
      const validated = TextResponseSchema.safeParse(result.data);
      if (validated.success) {
        return validated.data;
      }
      // If validation fails but we have content, return it anyway (text is flexible)
      return result.data;
    }

    // Fallback to non-AI description
    logger.warn(`Failed to generate ${functionName} AI description`, {
      errors: result.errors,
    });
    return fallback;
  } catch (e) {
    logger.warn(`Failed to generate ${functionName} AI description`, { error: (e as Error).message });
    return fallback;
  }
}

/**
 * Generate Identity Clarity Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateIdentityDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    motivation_band: context.motivation_band,
    math_readiness_band: context.math_readiness_band,
    financial_pressure_band: context.financial_pressure_band,
  };

  const prompt = `You are an expert educational psychologist and physics career counselor analyzing a B.Sc Physics Year 1 student's profile.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate an "Identity Clarity" description that:
1. Validates their current position (no judgment)
2. Explains WHY they chose physics (True Believer / Engineering Backup / Exploring / Mixed)
3. Addresses whether this choice aligns with their intrinsic interest
4. Provides encouragement and next steps
5. Uses warm, honest, future-oriented language

**Current Status:** ${context.identity_clarity}
**Motivation Band:** ${context.motivation_band}

**Tone:** Warm, validating, realistic
**Length:** 150-200 words
**Format:** 3 short paragraphs

Focus on: Identity validation and alignment check`;

  const fallback = context.identity_clarity;
  return executeYear1Parallel(prompt, fallback, 'Identity Clarity');
}

/**
 * Generate Physics Triangle Position Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generatePhysicsTriangleDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    physics_archetype: context.physics_archetype,
    math_readiness_band: context.math_readiness_band,
  };

  const prompt = `You are a senior physics professor with 20 years of experience guiding B.Sc Physics students.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Physics Triangle Position" description that:
1. Explains the three dimensions: Theory, Math, Experiment
2. Identifies which archetype they are (${context.physics_archetype})
3. Provides guidance on what courses/specializations suit their profile
4. Addresses how to leverage their strengths and develop weaker areas
5. Uses professorial, mentoring tone

**Current Position:** ${context.physics_triangle_position}
**Archetype:** ${context.physics_archetype}

**Tone:** Professorial, knowledgeable, mentoring
**Length:** 150-200 words
**Format:** Clear structure with actionable guidance

Focus on: Archetype explanation and specialization guidance`;

  const fallback = context.physics_triangle_position;
  return executeYear1Parallel(prompt, fallback, 'Physics Triangle');
}

/**
 * Generate Mathematical Foundation Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateMathFoundationDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    math_readiness_band: context.math_readiness_band,
  };

  const prompt = `You are a physics and mathematics mentor helping B.Sc Physics Year 1 students overcome math challenges.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Mathematical Foundation" description that:
1. Assesses their current math readiness (${context.math_readiness_band})
2. Addresses math anxiety if present
3. Provides specific resources and strategies to improve
4. Explains WHY math is critical for physics success
5. Encourages without sugar-coating challenges

**Current Status:** ${context.mathematical_foundation}
**Math Readiness:** ${context.math_readiness_band}

**Tone:** Honest, encouraging, tactical
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to improve

Focus on: Math readiness and improvement strategies`;

  const fallback = context.mathematical_foundation;
  return executeYear1Parallel(prompt, fallback, 'Math Foundation');
}

/**
 * Generate Learning Orientation Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateLearningOrientationDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    primary_learning_style: context.learning_profile.primary_style,
  };

  const prompt = `You are a learning specialist who helps physics students optimize their study strategies.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Learning Orientation" description that:
1. Identifies their dominant learning style (${context.learning_profile.primary_style})
2. Provides specific study techniques for their style
3. Recommends 3-5 resources tailored to their style
4. Explains how to adapt to different teaching styles
5. Uses practical, actionable language

**Current Style:** ${context.learning_orientation}
**Primary Style:** ${context.learning_profile.primary_style}
**Resources:** ${context.learning_profile.resources.join(', ')}

**Tone:** Practical, resource-focused, actionable
**Length:** 150-200 words
**Format:** Style identification → Techniques → Resources

Focus on: Learning optimization and resource recommendations`;

  const fallback = context.learning_orientation;
  return executeYear1Parallel(prompt, fallback, 'Learning Orientation');
}

/**
 * Generate Lab & Experimental Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateLabReadinessDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    physics_archetype: context.physics_archetype,
  };

  const prompt = `You are a physics professor specializing in experimental physics and lab instruction.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Lab & Experimental Readiness" description that:
1. Assesses their comfort with lab work
2. Identifies if they're experimentally-inclined or theory-focused
3. Provides tips for improving lab skills (instrument handling, error analysis)
4. Explains career implications (experimental vs theoretical physics)
5. Uses encouraging, skill-building tone

**Current Status:** ${context.lab_experimental_readiness}
**Archetype:** ${context.physics_archetype}

**Tone:** Skill-focused, encouraging, practical
**Length:** 150-200 words
**Format:** Assessment → Career implications → Skill-building tips

Focus on: Lab comfort and experimental skills development`;

  const fallback = context.lab_experimental_readiness;
  return executeYear1Parallel(prompt, fallback, 'Lab Readiness');
}

/**
 * Generate Career Awareness Description
 * Enhanced with Perplexity Layer 0 (real-time market data) + parallel fallback
 */
export async function generateCareerAwarenessDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    top_career_fit: context.top_career_clusters[0]?.name || 'Unknown',
    top_career_fit_score: context.top_career_clusters[0]?.fit_score || 0,
  };

  const prompt = `You are a career research analyst specializing in physics career paths in India and globally.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Career Awareness" description that:
1. Assesses their current career knowledge
2. Lists TOP 5 career paths for physics graduates with realistic expectations
3. Addresses the "Professor or Nothing" myth
4. Highlights emerging fields (Data Science, Quantum Computing, Space Tech)
5. Provides specific companies/institutions hiring physics graduates

**Current Awareness:** ${context.career_awareness}
**Top Career Fit:** ${context.top_career_clusters[0]?.name} (${context.top_career_clusters[0]?.fit_score}%)

**Tone:** Practical, data-driven, opportunity-focused
**Length:** 150-200 words
**Format:** Current state → Career options → Specific opportunities

Focus on: Expanding career horizon and specific opportunities`;

  const fallback = context.career_awareness;

  try {
    // Layer 0: Try Perplexity first for real-time market data using centralized research utility
    try {
      const researchPrompt = `Research current physics career opportunities in India: What are the top 5 career paths for B.Sc Physics graduates? Include salary ranges, companies hiring, and growth prospects. 

      Original context: ${prompt}
      
      Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

      const cacheKey = `perplexity:research:physics:career:y1:${context.profile?.city_name || 'india'}`;

      const researchResult = await fetchResearchData<{ content: string }>({
        cacheKey,
        prompt: researchPrompt,
        logContext: 'BScPhysicsY1:CareerAwareness',
        fallback: { content: '' }
      });

      if (researchResult.content) {
        // Validate text length
        const validated = TextResponseSchema.safeParse(researchResult.content);
        if (validated.success) {
          logger.info('[BScPhysicsY1] Career Awareness: Used Perplexity Layer 0 (Cached)');
          return validated.data;
        }
      }
    } catch (perplexityError) {
      logger.warn('[BScPhysicsY1] Perplexity Layer 0 failed, falling back to parallel execution', { error: (perplexityError as Error).message });
    }

    // Layer 1: Parallel execution fallback
    return executeYear1Parallel(prompt, fallback, 'Career Awareness');
  } catch (e) {
    logger.warn('Failed to generate Career Awareness AI description', { error: (e as Error).message });
    return fallback;
  }
}

/**
 * Generate Financial Reality Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateFinancialRealityDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    financial_pressure_band: context.financial_pressure_band,
  };

  const prompt = `You are a career counselor who helps students navigate the financial realities of pursuing physics.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Financial Reality" description that:
1. Validates their financial pressure level (${context.financial_pressure_band})
2. Provides realistic income timelines for different paths (Research vs Industry)
3. Highlights scholarship opportunities (CSIR, GATE, JEST, international fellowships)
4. Suggests bridge careers if financial pressure is high
5. Uses honest, planning-focused language

**Current Reality:** ${context.financial_reality}
**Financial Pressure:** ${context.financial_pressure_band}

**Tone:** Honest, realistic, planning-focused
**Length:** 150-200 words
**Format:** Validation → Income reality → Planning strategies

Focus on: Financial planning and realistic expectations`;

  const fallback = context.financial_reality;
  return executeYear1Parallel(prompt, fallback, 'Financial Reality');
}

/**
 * Generate Resilience & Persistence Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateResilienceDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    foundation_readiness_band: context.foundation_readiness.band,
  };

  const prompt = `You are a psychology professor specializing in academic resilience and grit in STEM education.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Resilience & Persistence" description that:
1. Assesses their current resilience level
2. Explains why resilience is CRITICAL for physics (long derivations, tough problems)
3. Provides specific strategies to build grit (growth mindset, failure reframing)
4. Addresses confusion tolerance and learning patience
5. Uses empowering, psychologically-informed language

**Current Status:** ${context.resilience_persistence}

**Tone:** Empowering, psychologically-informed, growth-focused
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to build it

Focus on: Building resilience and growth mindset`;

  const fallback = context.resilience_persistence;
  return executeYear1Parallel(prompt, fallback, 'Resilience');
}

/**
 * Generate Career Cluster Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateCareerClusterDescription(
  context: BScPhysicsY1AIContext,
  clusterName: string,
  fitScore: number,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    cluster_name: clusterName,
    fit_score: fitScore,
    fit_category: fitScore >= 70 ? 'strong' : fitScore >= 50 ? 'moderate' : 'lower',
  };

  const prompt = `You are a career counselor specializing in physics career paths.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Cluster:** ${clusterName}
**Fit Score:** ${fitScore}%

**Your Task:**
Generate a description for the "${clusterName}" career cluster that:
1. Explains what this career path entails (day-to-day work)
2. Lists specific roles and positions
3. Explains why this student is a ${fitScore >= 70 ? 'strong' : fitScore >= 50 ? 'moderate' : 'lower'} fit
4. Provides next steps to explore this path (internships, courses, networking)
5. Includes realistic salary expectations and growth trajectory

**Tone:** Practical, informative, opportunity-focused
**Length:** 120-150 words
**Format:** What it is → Why you fit → Next steps

Focus on: Cluster-specific guidance and fit explanation`;

  const fallback = `${clusterName} - Fit Score: ${fitScore}%. This career path aligns with your profile based on your interests and strengths.`;
  return executeYear1Parallel(prompt, fallback, `Career Cluster (${clusterName})`);
}

/**
 * Generate Foundation Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateFoundationReadinessDescription(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    foundation_score: context.foundation_readiness.score,
    foundation_band: context.foundation_readiness.band,
    strengths: context.foundation_readiness.strengths,
    priority_areas: context.foundation_readiness.priority_areas,
  };

  const prompt = `You are an academic advisor helping B.Sc Physics Year 1 students build a solid foundation.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Foundation Readiness" description that:
1. Assesses their overall foundation (${context.foundation_readiness.band})
2. Highlights their TOP 3 strengths
3. Identifies TOP 3 priority areas for improvement
4. Provides a concrete action plan for Year 1
5. Uses motivating, action-oriented language

**Foundation Score:** ${context.foundation_readiness.score}/100
**Band:** ${context.foundation_readiness.band}
**Strengths:** ${context.foundation_readiness.strengths.join(', ')}
**Priority Areas:** ${context.foundation_readiness.priority_areas.join(', ')}

**Tone:** Motivating, action-oriented, balanced
**Length:** 150-200 words
**Format:** Assessment → Strengths → Priorities → Action plan

Focus on: Overall readiness and concrete action steps`;

  const fallback = `Foundation Score: ${context.foundation_readiness.score}/100 (${context.foundation_readiness.band})`;
  return executeYear1Parallel(prompt, fallback, 'Foundation Readiness');
}

/**
 * Generate All AI Descriptions (Batch)
 */
export async function generateAllBScPhysicsY1AIDescriptions(
  context: BScPhysicsY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{
  identity_clarity: string;
  physics_triangle_position: string;
  mathematical_foundation: string;
  learning_orientation: string;
  lab_experimental_readiness: string;
  career_awareness: string;
  financial_reality: string;
  resilience_persistence: string;
  foundation_readiness: string;
  career_cluster_descriptions: Record<string, string>;
}> {
  logger.info('Generating all B.Sc Physics Y1 AI descriptions');

  // Generate primary descriptions in parallel
  const [
    identity_clarity,
    physics_triangle_position,
    mathematical_foundation,
    learning_orientation,
    lab_experimental_readiness,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_readiness,
  ] = await Promise.all([
    generateIdentityDescription(context, profile),
    generatePhysicsTriangleDescription(context, profile),
    generateMathFoundationDescription(context, profile),
    generateLearningOrientationDescription(context, profile),
    generateLabReadinessDescription(context, profile),
    generateCareerAwarenessDescription(context, profile),
    generateFinancialRealityDescription(context, profile),
    generateResilienceDescription(context, profile),
    generateFoundationReadinessDescription(context, profile),
  ]);

  // Generate career cluster descriptions
  const career_cluster_descriptions: Record<string, string> = {};

  for (const cluster of context.top_career_clusters) {
    const description = await generateCareerClusterDescription(
      context,
      cluster.name,
      cluster.fit_score,
      profile
    );
    career_cluster_descriptions[cluster.cluster_id] = description;
  }

  logger.info('Successfully generated all B.Sc Physics Y1 AI descriptions');

  return {
    identity_clarity,
    physics_triangle_position,
    mathematical_foundation,
    learning_orientation,
    lab_experimental_readiness,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_readiness,
    career_cluster_descriptions,
  };
}

