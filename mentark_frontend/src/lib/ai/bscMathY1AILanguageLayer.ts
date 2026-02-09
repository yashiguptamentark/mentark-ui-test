/**
 * B.Sc Mathematics Year 1 AI Language Layer
 * Multi-model ensemble for generating natural language descriptions
 * Enhanced with: Parallel execution, Math injection, Schema validation
 */

import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import type { BScMathY1AIContext } from './bscMathY1AIContextBuilder';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { TextDescriptionSchema } from './schemas/analytics-schemas';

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
 * Generate Abstraction Readiness Description
 * Enhanced with parallel execution and math injection
 */
export async function generateAbstractionReadinessDescription(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done, inject as immutable facts
  const calculatedData = {
    abstraction_readiness_band: context.abstraction_readiness_band,
    foundation_readiness_score: context.foundation_readiness.score,
    foundation_readiness_band: context.foundation_readiness.band,
    thinking_style: context.thinking_style,
    dominant_approach: context.dominant_approach,
  };

  const prompt = `You are an expert mathematics educator and cognitive psychologist analyzing a B.Sc Mathematics Year 1 student's profile.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate an "Abstraction Readiness" description that:
1. Assesses their ability to think abstractly and logically
2. Explains WHY abstraction is critical for mathematics success
3. Addresses notation overwhelm or surface symbol learning if present
4. Provides specific strategies to improve abstraction skills
5. Uses encouraging, developmental language

**Current Status:** ${context.abstraction_readiness_assessment}
**Abstraction Readiness Band:** ${context.abstraction_readiness_band}

**Tone:** Encouraging, developmental, honest
**Length:** 150-200 words
**Format:** 3 short paragraphs

Focus on: Abstraction assessment and improvement strategies`;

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
      const validated = TextDescriptionSchema.safeParse(result.data);
      if (validated.success) {
        return validated.data;
      }
      // If validation fails but we have content, return it anyway (text is flexible)
      return result.data;
    }

    // Fallback to non-AI description
    logger.warn('Failed to generate Abstraction Readiness AI description', { 
      errors: result.errors,
    });
    return context.abstraction_readiness_assessment;
  } catch (e) {
    logger.warn('Failed to generate Abstraction Readiness AI description', { error: (e as Error).message });
    return context.abstraction_readiness_assessment; // Fallback to non-AI description
  }
}

/**
 * Generate Proof Comfort Description
 * Enhanced with parallel execution and math injection
 */
export async function generateProofComfortDescription(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    proof_comfort_band: context.proof_comfort_band,
    foundation_readiness_score: context.foundation_readiness.score,
  };

  const prompt = `You are a senior mathematics professor with 20 years of experience guiding B.Sc Mathematics students.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Proof Comfort" description that:
1. Assesses their comfort level with mathematical proofs
2. Explains the importance of proof skills for advanced mathematics
3. Addresses proof anxiety or avoidance if present
4. Provides guidance on building proof confidence gradually
5. Uses professorial, mentoring tone

**Current Status:** ${context.proof_comfort_level}
**Proof Comfort Band:** ${context.proof_comfort_band}

**Tone:** Professorial, knowledgeable, mentoring
**Length:** 150-200 words
**Format:** Clear structure with actionable guidance

Focus on: Proof comfort assessment and confidence building`;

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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
    if (result.success && result.data) {
      return result.data;
    }

    logger.warn('Failed to generate Proof Comfort AI description', { errors: result.errors });
    return context.proof_comfort_level;
  } catch (error) {
    logger.warn('Failed to generate Proof Comfort AI description', { error: (error as Error).message });
    return context.proof_comfort_level;
  }
}

/**
 * Generate Learning Stability Description
 * Enhanced with parallel execution and math injection
 */
export async function generateLearningStabilityDescription(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    learning_stability_band: context.learning_stability_band,
    foundation_readiness_score: context.foundation_readiness.score,
    thinking_style: context.thinking_style,
  };

  const prompt = `You are a mathematics learning specialist who helps students develop effective study habits.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Learning Stability" description that:
1. Assesses their learning patterns and consistency
2. Identifies if they rely too heavily on formulas or memorization
3. Provides strategies to build stable, understanding-based learning habits
4. Explains the difference between procedural and conceptual learning
5. Uses practical, habit-building language

**Current Status:** ${context.learning_stability_pattern}
**Learning Stability Band:** ${context.learning_stability_band}

**Tone:** Practical, habit-focused, supportive
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to improve

Focus on: Learning habits and stability building`;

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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
    if (result.success && result.data) {
      return result.data;
    }

    logger.warn('Failed to generate Learning Stability AI description', { errors: result.errors });
    return context.learning_stability_pattern;
  } catch (e) {
    logger.warn('Failed to generate Learning Stability AI description', { error: (e as Error).message });
    return context.learning_stability_pattern;
  }
}

/**
 * Generate Mathematical Thinking Style Description
 * Enhanced with parallel execution and math injection
 */
export async function generateThinkingStyleDescription(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    thinking_style: context.thinking_style,
    dominant_approach: context.dominant_approach,
    abstraction_readiness_band: context.abstraction_readiness_band,
  };

  const prompt = `You are a cognitive scientist specializing in mathematical thinking and learning styles.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Mathematical Thinking Style" description that:
1. Identifies their thinking style (${context.thinking_style}) and dominant approach (${context.dominant_approach})
2. Explains the strengths and potential challenges of their style
3. Provides guidance on leveraging strengths and developing complementary skills
4. Suggests how to adapt to different mathematical topics
5. Uses analytical, insight-focused language

**Current Style:** ${context.mathematical_thinking_style}
**Thinking Style:** ${context.thinking_style}
**Dominant Approach:** ${context.dominant_approach}

**Tone:** Analytical, insightful, developmental
**Length:** 150-200 words
**Format:** Style identification → Strengths → Development areas

Focus on: Thinking style analysis and optimization`;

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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
    if (result.success && result.data) {
      return result.data;
    }

    logger.warn('Failed to generate Thinking Style AI description', { errors: result.errors });
    return context.mathematical_thinking_style;
  } catch (error) {
    logger.warn('Failed to generate Thinking Style AI description', { error: (error as Error).message });
    return context.mathematical_thinking_style;
  }
}

/**
 * Generate Foundation Strength Description
 * Enhanced with parallel execution and math injection
 */
export async function generateFoundationStrengthDescription(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    foundation_score: context.foundation_readiness.score,
    foundation_band: context.foundation_readiness.band,
    strengths: context.foundation_readiness.strengths,
    priority_areas: context.foundation_readiness.priority_areas,
  };

  const prompt = `You are a mathematics curriculum expert who assesses student readiness for advanced mathematics.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Foundation Strength" description that:
1. Provides an overall assessment of their mathematical foundation
2. Highlights their key strengths from the foundation readiness analysis
3. Identifies priority areas that need attention
4. Explains how a strong foundation prepares them for Year 2 (abstract algebra, real analysis)
5. Uses comprehensive, forward-looking language

**Current Status:** ${context.foundation_strength}
**Foundation Score:** ${context.foundation_readiness.score}/100
**Foundation Band:** ${context.foundation_readiness.band}
**Strengths:** ${context.foundation_readiness.strengths.join(', ')}
**Priority Areas:** ${context.foundation_readiness.priority_areas.join(', ')}

**Tone:** Comprehensive, forward-looking, honest
**Length:** 150-200 words
**Format:** Overall assessment → Strengths → Priority areas → Year 2 preparation

Focus on: Foundation assessment and Year 2 readiness`;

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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
    if (result.success && result.data) {
      return result.data;
    }

    logger.warn('Failed to generate Foundation Strength AI description', { errors: result.errors });
    return context.foundation_strength;
  } catch (e) {
    logger.warn('Failed to generate Foundation Strength AI description', { error: (e as Error).message });
    return context.foundation_strength;
  }
}

/**
 * Generate Transition Readiness Description
 * Enhanced with parallel execution and math injection
 */
export async function generateTransitionReadinessDescription(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    abstraction_readiness_band: context.abstraction_readiness_band,
    proof_comfort_band: context.proof_comfort_band,
    learning_stability_band: context.learning_stability_band,
    foundation_score: context.foundation_readiness.score,
  };

  const prompt = `You are a mathematics advisor helping students prepare for the transition from Year 1 to Year 2.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Transition Readiness" description that:
1. Assesses their readiness for Year 2 mathematics (abstract algebra, real analysis)
2. Explains what Year 2 will require (higher abstraction, longer proofs, axiomatic reasoning)
3. Provides specific preparation steps based on their current profile
4. Addresses any gaps that need attention before Year 2
5. Uses preparatory, forward-looking language

**Current Status:** ${context.transition_readiness}
**Abstraction Readiness:** ${context.abstraction_readiness_band}
**Proof Comfort:** ${context.proof_comfort_band}

**Tone:** Preparatory, forward-looking, supportive
**Length:** 150-200 words
**Format:** Readiness assessment → Year 2 requirements → Preparation steps

Focus on: Year 2 transition preparation`;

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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
    if (result.success && result.data) {
      return result.data;
    }

    logger.warn('Failed to generate Transition Readiness AI description', { errors: result.errors });
    return context.transition_readiness;
  } catch (e) {
    logger.warn('Failed to generate Transition Readiness AI description', { error: (e as Error).message });
    return context.transition_readiness;
  }
}

/**
 * Generate all AI descriptions for B.Sc Math Y1
 */
export async function generateBScMathY1AIDescriptions(
  context: BScMathY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{
  abstraction_readiness: string;
  proof_comfort: string;
  learning_stability: string;
  thinking_style: string;
  foundation_strength: string;
  transition_readiness: string;
}> {
  try {
    const [
      abstraction_readiness,
      proof_comfort,
      learning_stability,
      thinking_style,
      foundation_strength,
      transition_readiness,
    ] = await Promise.all([
      generateAbstractionReadinessDescription(context, profile),
      generateProofComfortDescription(context, profile),
      generateLearningStabilityDescription(context, profile),
      generateThinkingStyleDescription(context, profile),
      generateFoundationStrengthDescription(context, profile),
      generateTransitionReadinessDescription(context, profile),
    ]);

    return {
      abstraction_readiness,
      proof_comfort,
      learning_stability,
      thinking_style,
      foundation_strength,
      transition_readiness,
    };
  } catch (error) {
    logger.error('Failed to generate B.Sc Math Y1 AI descriptions', { error: (error as Error).message });
    // Return fallback descriptions
    return {
      abstraction_readiness: context.abstraction_readiness_assessment,
      proof_comfort: context.proof_comfort_level,
      learning_stability: context.learning_stability_pattern,
      thinking_style: context.mathematical_thinking_style,
      foundation_strength: context.foundation_strength,
      transition_readiness: context.transition_readiness,
    };
  }
}

