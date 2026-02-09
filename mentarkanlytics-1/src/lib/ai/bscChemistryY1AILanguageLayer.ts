/**
 * B.Sc Chemistry Year 1 AI Language Layer
 * Multi-model ensemble for generating natural language descriptions
 * Enhanced with: Parallel execution, Math injection, Schema validation, Perplexity Layer 0
 * NEW: Conversational tone, real-life examples, robust JSON parsing
 */

import { AIGateway } from '../orchestration/aiGateway';
import { fetchResearchData } from './researchUtils';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import type { BScChemistryY1AIContext } from './bscChemistryY1AIContextBuilder';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';
import { parseAIJSON } from './jsonHelper';
import {
  transformToChemistryMentorTone,
  injectChemistryExample,
  addMarketDataInsights,
  combineTransformedDescription,
  type StructuredDescription
} from './chemistryToneTransformer';
import { getChemistryMarketData } from './chemistryPerplexityResearch';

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
async function executeYear1Parallel(
  prompt: string,
  fallback: string,
  descriptionName: string,
  context: BScChemistryY1AIContext
): Promise<string> {
  try {
    // Layer 0: Perplexity for Career Awareness using centralized research utility
    if (descriptionName === 'Career Awareness') {
      try {
        const researchPrompt = `Research current job market for chemistry graduates in India: What roles are available? What skills are required? What are salary expectations? What are emerging fields (Pharmaceuticals, Green Chemistry, Materials Science)? 

        Original prompt: ${prompt}
        
        Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

        const cacheKey = `perplexity:research:chemistry:career:y1:${context.profile?.city_name || 'india'}`;

        const researchResult = await fetchResearchData<{ content: string }>({
          cacheKey,
          prompt: researchPrompt,
          logContext: `BScChemistryY1:${descriptionName}`,
          fallback: { content: '' }
        });

        if (researchResult.content) {
          // Validate text length
          const validated = TextResponseSchema.safeParse(researchResult.content);
          if (validated.success) {
            logger.info(`[BScChemistryY1] ${descriptionName}: Used Perplexity Layer 0 (Cached)`);
            return validated.data;
          }
        }
      } catch (perplexityError) {
        logger.warn(`[BScChemistryY1] Perplexity Layer 0 failed for ${descriptionName}, falling back to parallel execution`, { error: (perplexityError as Error).message });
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
async function generateEnhancedDescriptionY1(
  basePrompt: string,
  fallbackSummary: string,
  context: BScChemistryY1AIContext,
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
  "what_it_indicates": ["2-3 insights about their chemistry journey"],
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
      logger.error('[ChemY1Enhanced] All parallel tasks failed, using fallback');
      return fallbackSummary;
    }

    // Step 2: Parse JSON with robust parsing
    const parsed = parseAIJSON<StructuredDescription>(parallelResult.data);
    if (!parsed) {
      logger.error('[ChemY1Enhanced] Failed to parse JSON, using fallback');
      return fallbackSummary;
    }

    // Step 3: Transform to conversational tone
    const transformed = transformToChemistryMentorTone(
      parsed,
      {
        year: 1,
        category,
        studentArchetype: context.chemistry_archetype,
        financialPressure: context.financial_pressure_band as 'low' | 'moderate' | 'high',
      }
    );

    // Step 4: Combine into final narrative
    let finalDescription = combineTransformedDescription(transformed);

    // Step 5: Inject chemistry example
    finalDescription = injectChemistryExample(finalDescription, 1, category);

    // Step 6: Add market data insights (if Perplexity enabled)
    if (usePerplexity) {
      const marketData = await getChemistryMarketData(category, 1);
      finalDescription = addMarketDataInsights(finalDescription, marketData);
    }

    return finalDescription;
  } catch (error) {
    logger.error('[ChemY1Enhanced] Enhanced generation failed', error);
    return fallbackSummary;
  }
}

/**
 * Generate Identity Clarity Description
 * Enhanced with structured responses and conversational tone
 */
export async function generateIdentityDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    motivation_band: context.motivation_band,
    foundation_readiness_band: context.foundation_readiness_band,
    financial_pressure_band: context.financial_pressure_band,
  };

  const prompt = `You are an expert educational psychologist and chemistry career counselor analyzing a B.Sc Chemistry Year 1 student's profile.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze the student's "Identity Clarity" - whether they chose chemistry for the right reasons and if it aligns with their interests.

**Current Status:** ${context.identity_clarity}
**Motivation Band:** ${context.motivation_band}

Focus on: Identity validation, alignment check, encouragement for Year 1 confusion`;

  const fallback = context.identity_clarity;
  return generateEnhancedDescriptionY1(prompt, fallback, context, 'identity_clarity', false);
}

/**
 * Generate Chemistry Triangle Position Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateChemistryTriangleDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    chemistry_archetype: context.chemistry_archetype,
    foundation_readiness_band: context.foundation_readiness_band,
  };

  const prompt = `You are a senior chemistry professor with 20 years of experience guiding B.Sc Chemistry students.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Chemistry Triangle Position" description that:
1. Explains the three dimensions: Theoretical (concepts), Quantitative (calculations), Experimental (lab work)
2. Identifies which archetype they are (${context.chemistry_archetype})
3. Provides guidance on what courses/specializations suit their profile
4. Addresses how to leverage their strengths and develop weaker areas
5. Uses professorial, mentoring tone

**Current Position:** ${context.chemistry_triangle_position}
**Archetype:** ${context.chemistry_archetype}

**Tone:** Professorial, knowledgeable, mentoring
**Length:** 150-200 words
**Format:** Clear structure with actionable guidance

Focus on: Archetype explanation and specialization guidance`;

  const fallback = context.chemistry_triangle_position;
  return executeYear1Parallel(prompt, fallback, 'Chemistry Triangle', context);
}

/**
 * Generate Chemical Foundation Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateChemicalFoundationDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    foundation_readiness_band: context.foundation_readiness_band,
    foundation_readiness_score: context.foundation_readiness.score,
  };

  const prompt = `You are a chemistry mentor helping B.Sc Chemistry Year 1 students build strong foundations.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Chemical Foundation" description that:
1. Assesses their current foundation readiness (${context.foundation_readiness_band})
2. Addresses any gaps in core concepts (bonding, reactions, stoichiometry)
3. Provides specific resources and strategies to improve
4. Explains WHY foundational concepts are critical for chemistry success
5. Encourages without sugar-coating challenges

**Current Status:** ${context.chemical_foundation}
**Foundation Readiness:** ${context.foundation_readiness_band}

**Tone:** Honest, encouraging, tactical
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to improve

Focus on: Foundation readiness and improvement strategies`;

  const fallback = context.chemical_foundation;
  return executeYear1Parallel(prompt, fallback, 'Chemical Foundation', context);
}

/**
 * Generate Learning Orientation Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateLearningOrientationDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    primary_learning_style: context.learning_profile.primary_style,
    resources_count: context.learning_profile.resources.length,
  };

  const prompt = `You are a learning specialist who helps chemistry students optimize their study strategies.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Learning Orientation" description that:
1. Identifies their dominant learning style (${context.learning_profile.primary_style})
2. Provides specific study techniques for their style in chemistry
3. Recommends 3-5 resources tailored to their style (textbooks, videos, apps)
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
  return executeYear1Parallel(prompt, fallback, 'Learning Orientation', context);
}

/**
 * Generate Lab & Experimental Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateLabReadinessDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    chemistry_archetype: context.chemistry_archetype,
    foundation_readiness_band: context.foundation_readiness_band,
  };

  const prompt = `You are a chemistry professor specializing in laboratory instruction and experimental chemistry.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Lab & Experimental Readiness" description that:
1. Assesses their comfort with lab work
2. Identifies if they're experimentally-inclined or theory-focused
3. Provides tips for improving lab skills (safety, technique, error analysis)
4. Explains career implications (experimental vs theoretical chemistry)
5. Uses encouraging, skill-building tone

**Current Status:** ${context.lab_experimental_readiness}
**Archetype:** ${context.chemistry_archetype}

**Tone:** Skill-focused, encouraging, practical
**Length:** 150-200 words
**Format:** Assessment → Career implications → Skill-building tips

Focus on: Lab comfort and experimental skills development`;

  const fallback = context.lab_experimental_readiness;
  return executeYear1Parallel(prompt, fallback, 'Lab Readiness', context);
}

/**
 * Generate Career Awareness Description
 * Enhanced with Perplexity Layer 0, parallel execution, math injection, and race strategy
 */
export async function generateCareerAwarenessDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    top_career_fit: context.top_career_clusters[0]?.name || 'Exploring',
    top_career_fit_score: context.top_career_clusters[0]?.fit_score || 0,
    career_clusters_count: context.top_career_clusters.length,
  };

  const prompt = `You are a career research analyst specializing in chemistry career paths in India and globally.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze the student's "Career Awareness" - their understanding of chemistry career options beyond teaching.

**Current Awareness:** ${context.career_awareness}
**Top Career Fit:** ${context.top_career_clusters[0]?.name || 'Exploring'} (${context.top_career_clusters[0]?.fit_score || 0}%)

Focus on: Real career paths (Pharma, R&D, Industry, Tech), breaking "Professor or Nothing" myth, emerging fields`;

  const fallback = context.career_awareness;
  // Enable Perplexity for real-time market data
  return generateEnhancedDescriptionY1(prompt, fallback, context, 'career_awareness', true);
}

/**
 * Generate Financial Reality Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateFinancialRealityDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    financial_pressure_band: context.financial_pressure_band,
  };

  const prompt = `You are a career counselor who helps students navigate the financial realities of pursuing chemistry.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Financial Reality" description that:
1. Validates their financial pressure level (${context.financial_pressure_band})
2. Provides realistic income timelines for different paths (Research vs Industry vs Pharma)
3. Highlights scholarship opportunities (CSIR, GATE Chemistry, UGC, international fellowships)
4. Suggests bridge careers if financial pressure is high (Pharma Industry, Applied Chemistry)
5. Uses honest, planning-focused language

**Current Reality:** ${context.financial_reality}
**Financial Pressure:** ${context.financial_pressure_band}

**Tone:** Honest, realistic, planning-focused
**Length:** 150-200 words
**Format:** Validation → Income reality → Planning strategies

Focus on: Financial planning and realistic expectations`;

  const fallback = context.financial_reality;
  return executeYear1Parallel(prompt, fallback, 'Financial Reality', context);
}

/**
 * Generate Resilience & Persistence Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateResilienceDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    foundation_readiness_band: context.foundation_readiness_band,
    motivation_band: context.motivation_band,
  };

  const prompt = `You are a psychology professor specializing in academic resilience and grit in STEM education.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Resilience & Persistence" description that:
1. Assesses their current resilience level
2. Explains why resilience is CRITICAL for chemistry (complex reactions, long mechanisms, lab failures)
3. Provides specific strategies to build grit (growth mindset, failure reframing)
4. Addresses confusion tolerance and learning patience
5. Uses empowering, psychologically-informed language

**Current Status:** ${context.resilience_persistence}

**Tone:** Empowering, psychologically-informed, growth-focused
**Length:** 150-200 words
**Format:** Assessment → Why it matters → How to build it

Focus on: Building resilience and growth mindset`;

  const fallback = context.resilience_persistence;
  return executeYear1Parallel(prompt, fallback, 'Resilience', context);
}

/**
 * Generate Career Cluster Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateCareerClusterDescription(
  context: BScChemistryY1AIContext,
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

  const prompt = `You are a career counselor specializing in chemistry career paths.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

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
2. Lists specific roles and positions in chemistry
3. Explains why this student is a ${fitScore >= 70 ? 'strong' : fitScore >= 50 ? 'moderate' : 'lower'} fit
4. Provides next steps to explore this path (internships, courses, networking)
5. Includes realistic salary expectations and growth trajectory

**Tone:** Practical, informative, opportunity-focused
**Length:** 120-150 words
**Format:** What it is → Why you fit → Next steps

Focus on: Cluster-specific guidance and fit explanation`;

  const fallback = `${clusterName} - Fit Score: ${fitScore}%. This career path aligns with your profile based on your interests and strengths.`;
  return executeYear1Parallel(prompt, fallback, `Career Cluster (${clusterName})`, context);
}

/**
 * Generate Foundation Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateFoundationReadinessDescription(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    foundation_readiness_score: context.foundation_readiness.score,
    foundation_readiness_band: context.foundation_readiness.band,
    strengths_count: context.foundation_readiness.strengths.length,
    priority_areas_count: context.foundation_readiness.priority_areas.length,
  };

  const prompt = `You are an academic advisor helping B.Sc Chemistry Year 1 students build a solid foundation.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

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

**Tone:** Motivating, action-oriented, supportive
**Length:** 150-200 words
**Format:** Assessment → Strengths → Priority areas → Action plan

Focus on: Foundation building and improvement plan`;

  const fallback = `Your foundation readiness is ${context.foundation_readiness.band} (${context.foundation_readiness.score}/100). Focus on: ${context.foundation_readiness.priority_areas.join(', ')}.`;
  return executeYear1Parallel(prompt, fallback, 'Foundation Readiness', context);
}

/**
 * Generate all B.Sc Chemistry Y1 AI descriptions
 */
export async function generateAllBScChemistryY1AIDescriptions(
  context: BScChemistryY1AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{
  identity_clarity: string;
  chemistry_triangle_position: string;
  chemical_foundation: string;
  learning_orientation: string;
  lab_experimental_readiness: string;
  career_awareness: string;
  financial_reality: string;
  resilience_persistence: string;
  foundation_readiness: string;
  career_cluster_descriptions: Record<string, string>;
}> {
  try {
    // Generate primary analytics descriptions in parallel
    const [
      identity_clarity,
      chemistry_triangle_position,
      chemical_foundation,
      learning_orientation,
      lab_experimental_readiness,
      career_awareness,
      financial_reality,
      resilience_persistence,
      foundation_readiness,
    ] = await Promise.all([
      generateIdentityDescription(context, profile),
      generateChemistryTriangleDescription(context, profile),
      generateChemicalFoundationDescription(context, profile),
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
      try {
        const description = await generateCareerClusterDescription(context, cluster.name, cluster.fit_score, profile);
        career_cluster_descriptions[cluster.cluster_id] = description;
      } catch (e) {
        logger.warn(`Failed to generate description for cluster ${cluster.cluster_id}`, { error: (e as Error).message });
        career_cluster_descriptions[cluster.cluster_id] = `${cluster.name} - Fit Score: ${cluster.fit_score}%`;
      }
    }

    return {
      identity_clarity,
      chemistry_triangle_position,
      chemical_foundation,
      learning_orientation,
      lab_experimental_readiness,
      career_awareness,
      financial_reality,
      resilience_persistence,
      foundation_readiness,
      career_cluster_descriptions,
    };
  } catch (error) {
    logger.error('Failed to generate all B.Sc Chemistry Y1 AI descriptions', { error: (error as Error).message });
    throw error;
  }
}

