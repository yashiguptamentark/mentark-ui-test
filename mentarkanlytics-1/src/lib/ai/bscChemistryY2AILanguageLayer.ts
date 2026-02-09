/**
 * B.Sc Chemistry Year 2 AI Language Layer
 * Multi-model ensemble: OpenAI (empathy) + Gemini (technical) + Perplexity (market data)
 * Enhanced with: Parallel execution, Math injection, Schema validation, Consensus for critical
 * NEW: Conversational tone, real-life examples, robust JSON parsing
 * Tone: More directive than Year 1 - "here's what you need to do"
 */

import { AIGateway } from '../orchestration/aiGateway';
import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';
import type { BScChemistryY2AIContext } from './bscChemistryY2AIContextBuilder';
import { selectAIModel, AITaskType } from './aiModelRouter';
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
import {
  getChemistryMarketData,
  getSpecializationMarketData
} from './chemistryPerplexityResearch';

// Define a simple schema for Year 2 text responses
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
 * Helper function for Year 2 parallel execution with race strategy
 */
async function executeYear2Parallel(
  prompt: string,
  fallback: string,
  descriptionName: string,
  context: BScChemistryY2AIContext,
  useConsensus: boolean = false
): Promise<string> {
  try {
    // Layer 0: Perplexity for Pivot Feasibility using centralized research utility
    if (descriptionName === 'Pivot Feasibility') {
      try {
        const researchPrompt = `Research current job market for chemistry graduates transitioning to data science/software engineering in India: What roles are available? What skills are required? What are salary expectations? 

        Original prompt: ${prompt}
        
        Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

        const cacheKey = `perplexity:research:chemistry:pivot:y2:${context.profile?.city_name || 'india'}`;

        const researchResult = await fetchResearchData<{ content: string }>({
          cacheKey,
          prompt: researchPrompt,
          logContext: `BScChemistryY2:${descriptionName}`,
          fallback: { content: '' }
        });

        if (researchResult.content) {
          // Validate text length
          const validated = TextResponseSchema.safeParse(researchResult.content);
          if (validated.success) {
            logger.info(`[BScChemistryY2] ${descriptionName}: Used Perplexity Layer 0 (Cached)`);
            return validated.data;
          }
        }
      } catch (perplexityError) {
        logger.warn(`[BScChemistryY2] Perplexity Layer 0 failed for ${descriptionName}, falling back to parallel execution`, { error: (perplexityError as Error).message });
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

    const result = await executeParallel(tasks, useConsensus ? 'consensus' : 'race');

    if (result.success && result.data) {
      const validated = await validateAndRepair(result.data, TextResponseSchema);
      if (validated.success && validated.data) {
        return validated.data;
      }
      logger.warn(`Repaired text response for ${descriptionName} still invalid or repair failed, using raw content.`, { error: validated.error });
      return result.data;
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
 * Helper function for Year 2 parallel execution with CONSENSUS strategy (critical decisions)
 */
async function executeYear2Consensus(
  prompt: string,
  fallback: string,
  descriptionName: string,
  context: BScChemistryY2AIContext
): Promise<string> {
  try {
    const gateway = new AIGateway();
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gpt-4o',
        execute: async () => {
          const response = await gateway.callAI({
            prompt,
            provider: 'openai',
            model: 'gpt-4o',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
      {
        name: 'gemini-2.5-pro',
        execute: async () => {
          const response = await gateway.callAI({
            prompt,
            provider: 'gemini',
            model: 'gemini-2.5-pro',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'consensus');

    if (result.success && result.data) {
      const validated = await validateAndRepair(result.data, TextResponseSchema);
      if (validated.success && validated.data) {
        return validated.data;
      }
      logger.warn(`Repaired text response for ${descriptionName} still invalid or repair failed, using raw content.`, { error: validated.error });
      return result.data;
    }

    logger.warn(`Failed to generate ${descriptionName} AI description (consensus)`, {
      errors: result.errors,
    });
    return fallback;
  } catch (e) {
    logger.error(`Failed to generate ${descriptionName} AI description (overall catch)`, { error: (e as Error).message });
    return fallback;
  }
}

/**
 * Enhanced helper function with structured responses and tone transformation for Year 2
 * Uses parallel execution + Perplexity + tone transformation
 * Critical decisions use consensus, others use race
 */
async function generateEnhancedDescriptionY2(
  basePrompt: string,
  fallbackSummary: string,
  context: BScChemistryY2AIContext,
  category: string,
  isCritical: boolean = false,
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

    // Use consensus for critical decisions, race for others
    const tasks: Array<ParallelTask<string>> = isCritical
      ? [
        {
          name: 'gpt-4o',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: structuredPrompt,
              provider: 'openai',
              model: 'gpt-4o',
              role: 'narrative',
            });
            return response.content || '';
          },
        },
        {
          name: 'gemini-2.5-pro',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: structuredPrompt,
              provider: 'gemini',
              model: 'gemini-2.5-pro',
              role: 'narrative',
            });
            return response.content || '';
          },
        },
      ]
      : [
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

    const parallelResult = await executeParallel(tasks, isCritical ? 'consensus' : 'race');

    if (!parallelResult.success || !parallelResult.data) {
      logger.error('[ChemY2Enhanced] All parallel tasks failed, using fallback');
      return fallbackSummary;
    }

    // Step 2: Parse JSON with robust parsing
    const parsed = parseAIJSON<StructuredDescription>(parallelResult.data);
    if (!parsed) {
      logger.error('[ChemY2Enhanced] Failed to parse JSON, using fallback');
      return fallbackSummary;
    }

    // Step 3: Transform to conversational tone
    const transformed = transformToChemistryMentorTone(
      parsed,
      {
        year: 2,
        category,
        studentArchetype: context.specialization_profile?.archetype,
        financialPressure: 'moderate', // Y2 doesn't have direct financial pressure band
      }
    );

    // Step 4: Combine into final narrative
    let finalDescription = combineTransformedDescription(transformed);

    // Step 5: Inject chemistry example
    finalDescription = injectChemistryExample(finalDescription, 2, category);

    // Step 6: Add market data insights (if Perplexity enabled)
    if (usePerplexity) {
      const marketData = await getChemistryMarketData(category, 2);
      finalDescription = addMarketDataInsights(finalDescription, marketData);
    }

    return finalDescription;
  } catch (error) {
    logger.error('[ChemY2Enhanced] Enhanced generation failed', error);
    return fallbackSummary;
  }
}

/**
 * Generate Specialization Profile Description
 * Enhanced with consensus strategy (critical decision) and conversational tone
 */
export async function generateSpecializationDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    organic_score: context.specialization_profile.organic,
    inorganic_score: context.specialization_profile.inorganic,
    physical_score: context.specialization_profile.physical,
    analytical_score: context.specialization_profile.analytical,
    archetype: context.specialization_profile.archetype,
  };

  const prompt = `You are analyzing a B.Sc Chemistry Year 2 student's specialization profile.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze their specialization pattern - which chemistry branch suits them (Organic, Inorganic, Physical, Analytical).
This is a CRITICAL decision affecting M.Sc. choice and career path.

**Archetype:** ${context.specialization_profile.archetype}
**Dominant Tendency:** ${context.specialization_profile.dominant_tendency}

Focus on: Specialization clarity, M.Sc. implications, skills to build now`;

  const fallback = `You lean toward ${context.specialization_profile.dominant_tendency}. Focus on courses and skills that match this orientation.`;
  // Use consensus for critical specialization decision + Perplexity for market data
  return generateEnhancedDescriptionY2(prompt, fallback, context, 'specialization_discovery', true, true);
}

/**
 * Generate Advanced Foundations Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateAdvancedFoundationsDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    advanced_foundations_score: context.advanced_foundations.score,
    advanced_foundations_band: context.advanced_foundations.band,
    strengths_count: context.advanced_foundations.strengths.length,
    gaps_count: context.advanced_foundations.gaps.length,
  };

  const prompt = `You are a senior chemistry professor evaluating a B.Sc Chemistry Year 2 student's advanced chemical foundations.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-150 word description that:
1. Clearly states their current foundation level (${context.advanced_foundations.band})
2. Highlights their strengths and explains why they matter
3. Addresses gaps with SPECIFIC actions: "You need to master X by doing Y"
4. Provides timeline: "In the next 3-6 months, focus on..."
5. Uses directive, technical tone appropriate for Year 2

**Tone:** Direct, technical, action-oriented
**Length:** 120-150 words
**Format:** Assessment → Strengths → Gaps → Action plan

Focus on: What they must master NOW before Year 3`;

  const fallback = `Your advanced chemical foundations are ${context.advanced_foundations.band}. ${context.advanced_foundations.gaps.length > 0 ? 'Work on: ' + context.advanced_foundations.gaps.join(', ') : 'Keep strengthening your skills'}.`;
  return executeYear2Parallel(prompt, fallback, 'Advanced Foundations', context);
}

/**
 * Generate Research Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateResearchReadinessDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    research_readiness_score: context.research_readiness.score,
    research_readiness_band: context.research_readiness.band,
    paper_reading_active: context.research_readiness.paper_reading_active,
    project_engagement_level: context.research_readiness.project_engagement_level,
  };

  const prompt = `You are a research mentor guiding B.Sc Chemistry Year 2 students toward research careers.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-150 word description that:
1. Assesses their research readiness honestly
2. Provides SPECIFIC steps: "Start by reading 2 papers per week on [topic]"
3. Recommends concrete actions: "Approach Professor X about summer projects"
4. Explains timeline: "By end of Year 2, you should have..."
5. Uses encouraging but realistic tone

**Tone:** Mentoring, encouraging, specific
**Length:** 120-150 words
**Format:** Assessment → Current status → Action steps → Timeline

Focus on: Concrete research engagement steps`;

  const fallback = `You are ${context.research_readiness.band} for research work. ${context.research_readiness.paper_reading_active ? 'Continue' : 'Start'} engaging with research papers and projects.`;
  return executeYear2Parallel(prompt, fallback, 'Research Readiness', context);
}

/**
 * Generate Skill Gap Analysis Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateSkillGapAnalysisDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const targetPath = context.career_decision_matrix.recommended_path;
  const skillGaps = targetPath === 'msc' ? context.skill_gaps.for_msc :
    targetPath === 'mtech' ? context.skill_gaps.for_mtech :
      targetPath === 'data_science' ? context.skill_gaps.for_data_science :
        context.skill_gaps.for_industry;

  const calculatedData = {
    recommended_path: targetPath,
    skill_gaps_count: skillGaps.length,
    top_gaps: skillGaps.slice(0, 3),
  };

  const prompt = `You are a career counselor helping a B.Sc Chemistry Year 2 student identify skill gaps for their target path.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-150 word description that:
1. Identifies the top 3-4 critical skill gaps for their recommended path
2. Prioritizes: "Most urgent: X, then Y, then Z"
3. Provides specific learning resources: "Take course X on platform Y"
4. Sets timeline: "Master X by [month], Y by [month]"
5. Uses directive, actionable language

**Tone:** Direct, practical, resource-focused
**Length:** 120-150 words
**Format:** Priority gaps → Resources → Timeline

Focus on: What skills to build NOW for their target path`;

  const fallback = `For ${targetPath}, focus on building: ${skillGaps.join(', ')}. Start with the most critical skills first.`;
  return executeYear2Parallel(prompt, fallback, 'Skill Gap Analysis', context);
}

/**
 * Generate Trajectory Health Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateTrajectoryHealthDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    trajectory_status: context.trajectory_health.status,
    commitment_trend: context.trajectory_health.commitment_trend,
    performance_trend: context.trajectory_health.performance_trend,
    clarity_trend: context.trajectory_health.clarity_trend,
    chemistry_commitment: context.signals.chemistry_commitment_strong ? 'Strong' : 'Uncertain',
  };

  const prompt = `You are a supportive mentor assessing a B.Sc Chemistry Year 2 student's trajectory health.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-150 word description that:
1. Honestly assesses their trajectory (${context.trajectory_health.status})
2. Validates their journey: "It's normal to feel X at Year 2"
3. Addresses concerning trends with empathy
4. Provides corrective actions if needed: "To get back on track, you should..."
5. Encourages if on-track: "You're doing well, continue focusing on..."

**Tone:** Empathetic, honest, supportive but direct
**Length:** 120-150 words
**Format:** Assessment → Validation → Action (if needed) → Encouragement

Focus on: Trajectory assessment and course correction if needed`;

  const fallback = `Your trajectory is ${context.trajectory_health.status}. ${context.trajectory_health.commitment_trend}. Stay focused on your goals.`;
  return executeYear2Consensus(prompt, fallback, 'Trajectory Health', context);
}

/**
 * Generate Competitive Standing Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateCompetitiveStandingDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    percentile_estimate: context.competitive_standing.percentile_estimate,
    tier: context.competitive_standing.tier,
    exam_readiness: context.competitive_standing.exam_readiness,
    preparation_status: context.competitive_standing.preparation_status,
  };

  const prompt = `You are a competitive exam coach analyzing a B.Sc Chemistry Year 2 student's competitive standing.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-150 word description that:
1. Clearly states their competitive tier (${context.competitive_standing.tier})
2. Provides realistic assessment: "To get into top IITs, you need to be in top-5%"
3. Gives SPECIFIC preparation plan: "Start with GATE Chemistry syllabus, focus on..."
4. Sets milestones: "By end of Year 2, complete X, by mid-Year 3, complete Y"
5. Uses urgent, directive tone

**Tone:** Direct, urgent, strategic
**Length:** 120-150 words
**Format:** Tier assessment → Reality check → Preparation plan → Milestones

Focus on: What they must do NOW for competitive exams`;

  const fallback = `You're estimated at ${context.competitive_standing.tier} level. ${context.competitive_standing.exam_readiness}. Start intensive GATE/CSIR-NET preparation NOW.`;
  return executeYear2Parallel(prompt, fallback, 'Competitive Standing', context);
}

/**
 * Generate Pivot Feasibility Description
 * Enhanced with Perplexity Layer 0, parallel execution, math injection, and race strategy
 */
export async function generatePivotFeasibilityDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    pivot_feasibility_score: context.pivot_assessment.feasibility_score,
    timeline: context.pivot_assessment.timeline,
    readiness: context.pivot_assessment.readiness,
    tech_skills_current: context.pivot_assessment.tech_skills_current,
    pivot_consideration_active: context.signals.pivot_consideration_active,
  };

  const prompt = `You are a career transition advisor helping a B.Sc Chemistry Year 2 student assess pivot feasibility.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-150 word description that:
1. Honestly assesses pivot feasibility (${context.pivot_assessment.readiness})
2. States timeline clearly: "Year 2 is your ${context.pivot_assessment.timeline} window"
3. Provides specific steps if feasible: "Start with Python, then data structures, then..."
4. Warns if too late: "Pivoting now would require significant catch-up"
5. Uses realistic, direct tone

**Tone:** Honest, realistic, action-oriented
**Length:** 120-150 words
**Format:** Feasibility → Timeline → Action steps (if feasible) or Warning (if not)

Focus on: Realistic pivot assessment and timeline`;

  const fallback = `Pivot to tech is ${context.pivot_assessment.readiness} at this stage. Timeline: ${context.pivot_assessment.timeline}. Year 2 is the last good opportunity to pivot.`;
  return executeYear2Parallel(prompt, fallback, 'Pivot Feasibility', context);
}

/**
 * Generate Masters vs Job Decision Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateMastersVsJobDescription(
  context: BScChemistryY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    msc_score: context.career_decision_matrix.msc_score,
    mtech_score: context.career_decision_matrix.mtech_score,
    job_score: context.career_decision_matrix.job_score,
    recommended_path: context.career_decision_matrix.recommended_path,
    financial_pressure_level: context.career_decision_matrix.financial_pressure_level,
  };

  const prompt = `You are a career counselor helping a B.Sc Chemistry Year 2 student make the M.Sc vs M.Tech vs Job decision.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 150-180 word description that:
1. Clearly recommends a path based on scores: "Your profile strongly suggests ${context.career_decision_matrix.recommended_path}"
2. Explains WHY: "Your research interest (X) and financial situation (Y) point to..."
3. Addresses financial reality: "Given ${context.career_decision_matrix.financial_pressure_level}, consider..."
4. Provides decision framework: "If X, choose M.Sc; if Y, choose M.Tech; if Z, choose Job"
5. Uses empathetic but directive tone

**Tone:** Empathetic, realistic, decision-focused
**Length:** 150-180 words
**Format:** Recommendation → Reasoning → Financial reality → Decision framework

Focus on: Clear path recommendation with realistic considerations`;

  const fallback = `Based on your profile, ${context.career_decision_matrix.recommended_path} aligns best. Consider financial situation (${context.career_decision_matrix.financial_pressure_level}) and family expectations when making final decision.`;
  return executeYear2Consensus(prompt, fallback, 'Masters vs Job', context);
}

/**
 * Generate ALL AI Descriptions (Batch Function)
 */
export async function generateAllBScChemistryY2AIDescriptions(
  context: BScChemistryY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{
  specialization_profile: string;
  advanced_foundations: string;
  research_readiness: string;
  skill_gap_analysis: string;
  trajectory_health: string;
  competitive_standing: string;
  pivot_feasibility: string;
  masters_vs_job: string;
}> {
  logger.info('Generating all B.Sc Chemistry Y2 AI descriptions');

  // Generate all descriptions in parallel for efficiency
  const [
    specialization_profile,
    advanced_foundations,
    research_readiness,
    skill_gap_analysis,
    trajectory_health,
    competitive_standing,
    pivot_feasibility,
    masters_vs_job,
  ] = await Promise.all([
    generateSpecializationDescription(context),
    generateAdvancedFoundationsDescription(context),
    generateResearchReadinessDescription(context),
    generateSkillGapAnalysisDescription(context),
    generateTrajectoryHealthDescription(context),
    generateCompetitiveStandingDescription(context),
    generatePivotFeasibilityDescription(context),
    generateMastersVsJobDescription(context),
  ]);

  logger.info('Successfully generated all B.Sc Chemistry Y2 AI descriptions');

  return {
    specialization_profile,
    advanced_foundations,
    research_readiness,
    skill_gap_analysis,
    trajectory_health,
    competitive_standing,
    pivot_feasibility,
    masters_vs_job,
  };
}

