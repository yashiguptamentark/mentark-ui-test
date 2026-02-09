/**
 * B.Sc Biology Year 1 AI Language Layer
 * Multi-model ensemble for generating natural language descriptions
 * Enhanced with: Parallel execution, Math injection, Schema validation, Perplexity Layer 0
 * NEW: Conversational tone, real-life examples, robust JSON parsing
 */

import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import type { BScBiologyY1AIContext } from './bscBiologyY1AIContextBuilder';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';
import { parseAIJSON } from './jsonHelper';
import {
  transformToBiologyMentorTone,
  injectBiologyExample,
  addBiologyMarketDataInsights,
  combineBiologyTransformedDescription,
  type StructuredDescription
} from './biologyToneTransformer';
import { getBiologyMarketData } from './biologyPerplexityResearch';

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

// Structured description schema
const StructuredDescriptionSchema = z.object({
  what_this_means: z.array(z.string()).min(1),
  who_typically_shows_this: z.array(z.string()).min(1),
  what_it_indicates: z.array(z.string()).min(1),
  what_to_be_mindful_of: z.array(z.string()).min(1),
  how_it_can_evolve: z.array(z.string()).min(1),
});

/**
 * Helper function for Year 1 parallel execution with race strategy
 * Includes Perplexity Layer 0 for Career Awareness
 */
async function executeBiologyYear1Parallel(
  prompt: string,
  fallback: string,
  descriptionName: string,
  context: BScBiologyY1AIContext
): Promise<string> {
  try {
    // Layer 0: Perplexity for Career Awareness (if applicable)
    if (descriptionName === 'Career Awareness') {
      try {
        const gateway = new AIGateway();
        const perplexityResponse = await gateway.callAI({
          prompt: `Research current job market for biology graduates in India: What roles are available? What skills are required? What are salary expectations? What are emerging fields (Biotech, Pharma, Environmental)? ${prompt}`,
          provider: 'perplexity',
          model: 'sonar-deep-research',
          role: 'narrative',
        });

        if (perplexityResponse.success && perplexityResponse.content) {
          const validationResult = await validateAndRepair(perplexityResponse.content, TextResponseSchema);
          if (validationResult.success && validationResult.data) {
            logger.info('[BScBiologyY1] ${descriptionName}: Used Perplexity Layer 0');
            return validationResult.data;
          }
        }
      } catch (perplexityError) {
        logger.warn('[BScBiologyY1] Perplexity Layer 0 failed for ${descriptionName}, falling back to parallel execution', { error: (perplexityError as Error).message });
      }
    }

    const gateway = new AIGateway();
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gemini-2.5-flash',
        execute: async () => {
          const response = await gateway.callAI({
            prompt,
            provider: 'gemini',
            model: 'gemini-2.5-flash',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
      {
        name: 'gpt-4o-mini',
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
      const validated = await validateAndRepair(result.data, TextResponseSchema);
      if (validated.success && validated.data) {
        return validated.data;
      }
      logger.warn(`Repaired text response for ${descriptionName} still invalid or repair failed, using raw content.`, { error: validated.error });
      return result.data; // Return raw content if repair fails but content exists
    }

    logger.warn(`Failed to generate ${descriptionName} AI description`, {
      errors: result.errors,
    });
    return fallback;
  } catch (e) {
    logger.error(`Failed to generate ${descriptionName} AI description (overall catch)`, { error: (e as Error).message });
    return fallback;
  }
}

/**
 * Enhanced helper function with structured responses and tone transformation
 * Uses parallel execution + Perplexity + tone transformation
 */
async function generateEnhancedBiologyDescriptionY1(
  basePrompt: string,
  fallbackSummary: string,
  context: BScBiologyY1AIContext,
  category: string,
  usePerplexity: boolean = false
): Promise<string> {
  try {
    // Step 1: Generate structured description with parallel execution
    const structuredPrompt = `${basePrompt}

**CRITICAL: Return response as a JSON object with this exact structure:**
{
  "what_this_means": ["2-3 bullet points explaining what this pattern means"],
  "who_typically_shows_this": ["1-2 examples of students who show this pattern"],
  "what_it_indicates": ["2-3 insights about their biology journey"],
  "what_to_be_mindful_of": ["1-2 cautions or things to watch"],
  "how_it_can_evolve": ["1-2 growth paths or future possibilities"]
}

**Return ONLY the JSON object, no markdown, no explanation.**`;

    const gateway = new AIGateway();
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gemini-2.5-flash',
        execute: async () => {
          const response = await gateway.callAI({
            prompt: structuredPrompt,
            provider: 'gemini',
            model: 'gemini-2.5-flash',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
      {
        name: 'gpt-4o-mini',
        execute: async () => {
          const response = await gateway.callAI({
            prompt: structuredPrompt,
            provider: 'openai',
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const parallelResult = await executeParallel(tasks, 'race');

    if (!parallelResult.success || !parallelResult.data) {
      logger.error('[BioY1Enhanced] All parallel tasks failed, using fallback');
      return fallbackSummary;
    }

    // Step 2: Parse JSON with robust parsing
    const parsed = parseAIJSON<StructuredDescription>(parallelResult.data);
    if (!parsed) {
      logger.error('[BioY1Enhanced] Failed to parse JSON, using fallback');
      return fallbackSummary;
    }

    // Step 3: Transform to conversational tone
    const transformed = transformToBiologyMentorTone(
      parsed,
      {
        year: 1,
        category,
        studentArchetype: context.biology_archetype,
        financialPressure: context.financial_pressure_band as 'low' | 'moderate' | 'high',
        medicalBackup: context.medical_backup > 2, // If medical backup score is high
      }
    );

    // Step 4: Combine into final narrative
    let finalDescription = combineBiologyTransformedDescription(transformed);

    // Step 5: Inject biology example
    finalDescription = injectBiologyExample(finalDescription, 1, category);

    // Step 6: Add market data insights (if Perplexity enabled)
    if (usePerplexity) {
      const marketData = await getBiologyMarketData(category, 1);
      finalDescription = addBiologyMarketDataInsights(finalDescription, marketData);
    }

    return finalDescription;
  } catch (error) {
    logger.error('[BioY1Enhanced] Enhanced generation failed', error);
    return fallbackSummary;
  }
}

/**
 * Generate Identity Clarity Description
 * Enhanced with structured responses and conversational tone
 */
export async function generateIdentityDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    motivation_band: context.motivation_band,
    foundation_readiness_band: context.foundation_readiness_band,
    financial_pressure_band: context.financial_pressure_band,
  };

  const prompt = `You are an expert educational psychologist and biology career counselor analyzing a B.Sc Biology Year 1 student's profile.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze the student's "Identity Clarity" - whether they chose biology for the right reasons and if it aligns with their interests. Be sensitive to "medical backup" students.

**Current Status:** ${context.identity_clarity}
**Motivation Band:** ${context.motivation_band}
**Medical Backup Score:** ${context.medical_backup}

Focus on: Identity validation, medical backup sensitivity, alignment check, encouragement for Year 1 confusion`;

  const fallback = context.identity_clarity;
  return generateEnhancedBiologyDescriptionY1(prompt, fallback, context, 'identity_clarity', false);
}

/**
 * Generate Biology Triangle Position Description
 */
export async function generateBiologyTriangleDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are a senior biology professor with 20 years of experience guiding B.Sc Biology students.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Your Task:**
Generate a "Biology Triangle Position" description that:
1. Explains the three dimensions: Theory (concepts/principles), Experiment (lab work), Systems Thinking (holistic understanding)
2. Identifies which archetype they are (${context.biology_archetype})
3. Provides guidance on what courses/specializations suit their profile
4. Addresses how to leverage their strengths and develop weaker areas
5. Uses professorial, mentoring tone

**Current Position:** ${context.biology_triangle_position}
**Archetype:** ${context.biology_archetype}

**Tone:** Professorial, knowledgeable, mentoring
**Length:** 150-200 words
**Format:** Clear structure with actionable guidance

Focus on: Archetype explanation and specialization guidance`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'gemini',
      model: (() => { const m = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (error) {
    logger.warn('Failed to generate Biology Triangle AI description', { error: (error as Error).message });
    return context.biology_triangle_position;
  }
}

/**
 * Generate Biological Foundation Description
 */
export async function generateBiologicalFoundationDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are a biology mentor helping B.Sc Biology Year 1 students build a strong biological foundation.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Your Task:**
Generate a "Biological Foundation" description that:
1. Assesses their current foundation readiness (${context.foundation_readiness_band})
2. Addresses key areas: cell biology, molecular biology, taxonomy, diversity
3. Provides specific resources and strategies to improve
4. Explains WHY a strong foundation is critical for advanced biology
5. Encourages without sugar-coating challenges

**Current Status:** ${context.biological_foundation}
**Foundation Readiness:** ${context.foundation_readiness_band}

**Tone:** Honest, encouraging, tactical
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to improve

Focus on: Foundation readiness and improvement strategies`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (e) {
    logger.warn('Failed to generate Biological Foundation AI description', { error: (e as Error).message });
    return context.biological_foundation;
  }
}

/**
 * Generate Learning Orientation Description
 */
export async function generateLearningOrientationDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are a learning specialist who helps biology students optimize their study strategies.

**Student Profile:**
${JSON.stringify(context, null, 2)}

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

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (e) {
    logger.warn('Failed to generate Learning Orientation AI description', { error: (e as Error).message });
    return context.learning_orientation;
  }
}

/**
 * Generate Lab & Experimental Readiness Description
 */
export async function generateLabReadinessDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are a biology professor specializing in experimental biology and lab instruction.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Your Task:**
Generate a "Lab & Experimental Readiness" description that:
1. Assesses their comfort with lab work (microscopy, dissection, experiments)
2. Identifies if they're experimentally-inclined or theory-focused
3. Provides tips for improving lab skills (microscopy techniques, observation accuracy, data recording)
4. Explains career implications (research vs teaching vs industry)
5. Uses encouraging, skill-building tone

**Current Status:** ${context.lab_experimental_readiness}
**Archetype:** ${context.biology_archetype}

**Tone:** Skill-focused, encouraging, practical
**Length:** 150-200 words
**Format:** Assessment → Career implications → Skill-building tips

Focus on: Lab comfort and experimental skills development`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'gemini',
      model: (() => { const m = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (error) {
    logger.warn('Failed to generate Lab Readiness AI description', { error: (error as Error).message });
    return context.lab_experimental_readiness;
  }
}

/**
 * Generate Career Awareness Description
 */
export async function generateCareerAwarenessDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    top_career_fit: context.top_career_clusters[0]?.name || 'Exploring',
    top_career_fit_score: context.top_career_clusters[0]?.fit_score || 0,
    career_clusters_count: context.top_career_clusters.length,
  };

  const prompt = `You are a career research analyst specializing in biology career paths in India and globally.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze the student's "Career Awareness" - their understanding of biology career options beyond medical school.

**Current Awareness:** ${context.career_awareness}
**Top Career Fit:** ${context.top_career_clusters[0]?.name || 'Exploring'} (${context.top_career_clusters[0]?.fit_score || 0}%)

Focus on: Real biology career paths (Biotech, Research, Pharma, Environmental), breaking "Medical or Nothing" myth, emerging fields`;

  const fallback = context.career_awareness;
  // Enable Perplexity for real-time market data
  return generateEnhancedBiologyDescriptionY1(prompt, fallback, context, 'career_awareness', true);
}

/**
 * Generate Financial Reality Description
 */
export async function generateFinancialRealityDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are a career counselor who helps students navigate the financial realities of pursuing biology.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Your Task:**
Generate a "Financial Reality" description that:
1. Validates their financial pressure level (${context.financial_pressure_band})
2. Provides realistic income timelines for different paths (Research vs Industry vs Teaching)
3. Highlights scholarship opportunities (CSIR, DBT, GATE, international fellowships)
4. Suggests bridge careers if financial pressure is high
5. Uses honest, planning-focused language

**Current Reality:** ${context.financial_reality}
**Financial Pressure:** ${context.financial_pressure_band}

**Tone:** Honest, realistic, planning-focused
**Length:** 150-200 words
**Format:** Validation → Income reality → Planning strategies

Focus on: Financial planning and realistic expectations`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (e) {
    logger.warn('Failed to generate Financial Reality AI description', { error: (e as Error).message });
    return context.financial_reality;
  }
}

/**
 * Generate Resilience & Persistence Description
 */
export async function generateResilienceDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are a psychology professor specializing in academic resilience and grit in STEM education.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Your Task:**
Generate a "Resilience & Persistence" description that:
1. Assesses their current resilience level
2. Explains why resilience is CRITICAL for biology (complex concepts, lab work, memorization)
3. Provides specific strategies to build grit (growth mindset, failure reframing)
4. Addresses confusion tolerance and learning patience
5. Uses empowering, psychologically-informed language

**Current Status:** ${context.resilience_persistence}

**Tone:** Empowering, psychologically-informed, growth-focused
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to build it

Focus on: Building resilience and growth mindset`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (e) {
    logger.warn('Failed to generate Resilience AI description', { error: (e as Error).message });
    return context.resilience_persistence;
  }
}

/**
 * Generate Career Cluster Description
 */
export async function generateCareerClusterDescription(
  context: BScBiologyY1AIContext,
  clusterName: string,
  fitScore: number,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  const prompt = `You are a career counselor specializing in biology career paths.

**Student Profile:**
${JSON.stringify(context, null, 2)}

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

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'gemini',
      model: (() => { const m = selectAIModel(AITaskType.DASHBOARD_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (error) {
    logger.warn(`Failed to generate Career Cluster AI description for ${clusterName}`, { error: (error as Error).message });
    return `${clusterName} - Fit Score: ${fitScore}%. This career path aligns with your profile based on your interests and strengths.`;
  }
}

/**
 * Generate Foundation Readiness Description
 */
export async function generateFoundationReadinessDescription(
  context: BScBiologyY1AIContext
): Promise<string> {
  const prompt = `You are an academic advisor helping B.Sc Biology Year 1 students build a solid foundation.

**Student Profile:**
${JSON.stringify(context, null, 2)}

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

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(),
      role: 'narrative',
    });

    return response.content || '';
  } catch (e) {
    logger.warn('Failed to generate Foundation Readiness AI description', { error: (e as Error).message });
    return `Foundation Score: ${context.foundation_readiness.score}/100 (${context.foundation_readiness.band})`;
  }
}

/**
 * Generate All AI Descriptions (Batch)
 */
export async function generateAllBScBiologyY1AIDescriptions(
  context: BScBiologyY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{
  identity_clarity: string;
  biology_triangle_position: string;
  biological_foundation: string;
  learning_orientation: string;
  lab_experimental_readiness: string;
  career_awareness: string;
  financial_reality: string;
  resilience_persistence: string;
  foundation_readiness: string;
  career_cluster_descriptions: Record<string, string>;
}> {
  logger.info('Generating all B.Sc Biology Y1 AI descriptions');

  // Generate primary descriptions in parallel
  const [
    identity_clarity,
    biology_triangle_position,
    biological_foundation,
    learning_orientation,
    lab_experimental_readiness,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_readiness,
  ] = await Promise.all([
    generateIdentityDescription(context),
    generateBiologyTriangleDescription(context),
    generateBiologicalFoundationDescription(context),
    generateLearningOrientationDescription(context),
    generateLabReadinessDescription(context),
    generateCareerAwarenessDescription(context),
    generateFinancialRealityDescription(context),
    generateResilienceDescription(context),
    generateFoundationReadinessDescription(context),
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

  logger.info('Successfully generated all B.Sc Biology Y1 AI descriptions');

  return {
    identity_clarity,
    biology_triangle_position,
    biological_foundation,
    learning_orientation,
    lab_experimental_readiness,
    career_awareness,
    financial_reality,
    resilience_persistence,
    foundation_readiness,
    career_cluster_descriptions,
  };
}







