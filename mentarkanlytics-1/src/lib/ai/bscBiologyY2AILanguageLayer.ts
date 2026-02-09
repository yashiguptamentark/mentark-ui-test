/**
 * B.Sc Biology Year 2 AI Language Layer
 * Multi-model ensemble: OpenAI (empathy) + Gemini (technical) + Perplexity (market data)
 * Enhanced with: Parallel execution, Math injection, Schema validation, Consensus for critical
 * NEW: Conversational tone, real-life examples, robust JSON parsing
 * Tone: More directive than Year 1 - "here's what you need to do"
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import type { BScBiologyY2AIContext } from './bscBiologyY2AIContextBuilder';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { z } from 'zod';
import { parseAIJSON } from './jsonHelper';
import {
  transformToBiologyMentorTone,
  injectBiologyExample,
  addBiologyMarketDataInsights,
  combineBiologyTransformedDescription,
  type StructuredDescription
} from './biologyToneTransformer';
import {
  getBiologyMarketData,
  getBiologySpecializationMarketData
} from './biologyPerplexityResearch';
import { fetchResearchData } from './researchUtils';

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
  what_it_typically_indicates: z.array(z.string()).min(1),
  what_to_be_mindful_of: z.array(z.string()).min(1),
  how_it_can_evolve: z.array(z.string()).min(1),
});

/**
 * Helper function for Year 2 parallel execution with race/consensus strategy
 */
async function executeBiologyYear2Parallel(
  prompt: string,
  fallback: string,
  descriptionName: string,
  context: BScBiologyY2AIContext,
  useConsensus: boolean = false
): Promise<string> {
  try {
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
      // Validate text length
      const validated = TextResponseSchema.safeParse(result.data);
      if (validated.success) {
        return validated.data;
      }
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
 * Enhanced helper function with structured responses and tone transformation for Year 2
 * Uses parallel execution + Perplexity + tone transformation
 * Critical decisions use consensus, others use race
 */
async function generateEnhancedBiologyDescriptionY2(
  basePrompt: string,
  fallbackSummary: string,
  context: BScBiologyY2AIContext,
  category: string,
  isCritical: boolean = false,
  usePerplexity: boolean = false,
  specialization?: 'molecular_biology' | 'genetics' | 'ecology' | 'microbiology'
): Promise<string> {
  try {
    // Step 1: Generate structured description with parallel execution
    const structuredPrompt = `${basePrompt}

**CRITICAL: Return response as a JSON object with this exact structure:**
{
  "what_this_means": ["2-3 bullet points explaining what this pattern means"],
  "who_typically_shows_this": ["1-2 examples of students who show this pattern"],
  "what_it_typically_indicates": ["2-3 insights about their biology journey"],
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
      logger.error('[BioY2Enhanced] All parallel tasks failed, using fallback');
      return fallbackSummary;
    }

    // Step 2: Parse JSON with robust parsing
    const parsed = parseAIJSON<StructuredDescription>(parallelResult.data);
    if (!parsed) {
      logger.error('[BioY2Enhanced] Failed to parse JSON, using fallback');
      return fallbackSummary;
    }

    // Step 3: Transform to conversational tone
    const transformed = transformToBiologyMentorTone(
      parsed,
      {
        year: 2,
        category,
        studentArchetype: context.specialization_profile.archetype,
        financialPressure: context.financial_pressure_band as 'low' | 'moderate' | 'high',
      }
    );

    // Step 4: Combine into final narrative
    let finalDescription = combineBiologyTransformedDescription(transformed);

    // Step 5: Inject biology example
    finalDescription = injectBiologyExample(finalDescription, 2, category);

    // Step 6: Add market data insights (if Perplexity enabled)
    if (usePerplexity) {
      if (specialization) {
        const specData = await getBiologySpecializationMarketData(specialization);
        if (specData) {
          finalDescription += `\n\n🔬 **${specData.specialization} Market Reality:** ${specData.industry_demand}. Salary range: ${specData.salary_range}.`;
          if (specData.required_skills && specData.required_skills.length > 0) {
            finalDescription += ` Key skills: ${specData.required_skills.slice(0, 2).join(', ')}.`;
          }
        }
      } else {
        const marketData = await getBiologyMarketData(category, 2);
        finalDescription = addBiologyMarketDataInsights(finalDescription, marketData);
      }
    }

    return finalDescription;
  } catch (error) {
    logger.error('[BioY2Enhanced] Enhanced generation failed', error);
    return fallbackSummary;
  }
}

/**
 * Generate Specialization Profile Description (Enhanced with consensus and tone)
 */
export async function generateSpecializationProfileDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    molecular_score: context.specialization_profile.molecular_biology,
    genetics_score: context.specialization_profile.genetics,
    ecology_score: context.specialization_profile.ecology,
    microbiology_score: context.specialization_profile.microbiology,
    archetype: context.specialization_profile.archetype,
    dominant_tendency: context.specialization_profile.dominant_tendency,
  };

  const prompt = `You are analyzing a B.Sc Biology Year 2 student's specialization profile.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Analyze their specialization pattern - which biology branch suits them (Molecular Biology, Genetics, Ecology, Microbiology).
This is a CRITICAL decision affecting M.Sc. choice and career path.

**Archetype:** ${context.specialization_profile.archetype}
**Dominant Tendency:** ${context.specialization_profile.dominant_tendency}

Focus on: Specialization clarity, M.Sc. implications, skills to build now`;

  const fallback = `You lean toward ${context.specialization_profile.dominant_tendency}. Focus on courses and skills that match this orientation.`;

  // Get the specialization type for Perplexity data
  const specializationMap: Record<string, 'molecular_biology' | 'genetics' | 'ecology' | 'microbiology'> = {
    'molecular_biology': 'molecular_biology',
    'genetics': 'genetics',
    'ecology': 'ecology',
    'microbiology': 'microbiology',
  };

  const specType = specializationMap[context.specialization_profile.dominant_tendency] || 'molecular_biology';

  // Use consensus for critical specialization decision + Perplexity for market data
  return generateEnhancedBiologyDescriptionY2(prompt, fallback, context, 'specialization_discovery', true, true, specType);
}

/**
 * Generate Advanced Foundations Description (Gemini - Technical Action Plan)
 */
export async function generateAdvancedFoundationsDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are assessing a B.Sc Biology Year 2 student's advanced biology foundations.

**Assessment:**
- Score: ${context.advanced_foundations.score}/100
- Band: ${context.advanced_foundations.band}
- Strengths: ${context.advanced_foundations.biology_strengths.join(', ') || 'None identified'}
- Gaps: ${context.advanced_foundations.biology_gaps.join(', ') || 'None identified'}

**Your Task:**
Write a 140-160 word TECHNICAL ACTION PLAN that:
1. States the foundation level clearly (strong/adequate/shaky/critical)
2. If gaps exist, lists SPECIFIC topics to revise (DNA replication, gene expression, PCR techniques, etc.)
3. Gives a TIMELINE for remediation ("Next 2 weeks: X, Next month: Y, Before M.Sc: Z")
4. Mentions specific resources (books: Alberts Molecular Biology, Campbell Biology; NPTEL lectures; YouTube channels)
5. Explains impact on GATE/CSIR-NET/JAM preparation
6. Provides concrete study schedule if band is shaky/critical

**Tone:** Technical, specific, actionable
**Format:** Assessment → Gaps → Action plan → Resources → Timeline

Focus on: Specific remediation steps for advanced biology topics`;

  return executeBiologyYear2Parallel(prompt, `Your advanced biology foundations are ${context.advanced_foundations.band}. Focus on strengthening identified gaps before M.Sc preparation.`, 'Advanced Foundations', context);
}

/**
 * Generate Research Readiness Description (Gemini - M.Sc/PhD Preparation Focus)
 */
export async function generateResearchReadinessDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are evaluating a B.Sc Biology Year 2 student's readiness for research (M.Sc/PhD).

**Readiness Assessment:**
- Score: ${context.research_readiness.score}/100
- Band: ${context.research_readiness.band}
- Paper Reading: ${context.research_readiness.paper_reading_active ? 'Active' : 'Needs development'}
- Project Engagement: ${context.research_readiness.project_engagement_level}
- Scientific Writing: ${context.research_readiness.scientific_writing_comfort}

**Your Task:**
Write a 130-150 word RESEARCH PREPARATION GUIDE that:
1. States research readiness clearly (research-ready/developing/early/not-yet)
2. If not ready, provides SPECIFIC steps to get research-ready (e.g., "Start reading 2 papers/week", "Approach professor X for project", "Learn LaTeX in next month")
3. Recommends M.Sc/PhD preparation timeline based on readiness
4. Addresses scientific writing, paper reading, and project engagement gaps
5. Gives specific actionable advice for next 6-12 months

**Tone:** Mentoring, specific, research-focused
**Format:** Current readiness → Gaps → Action plan → Timeline

Focus on: Specific steps to become research-ready for M.Sc/PhD`;

  return executeBiologyYear2Parallel(prompt, `You are ${context.research_readiness.band} for research work. Focus on building research skills before applying to M.Sc/PhD programs.`, 'Research Readiness', context);
}

/**
 * Generate Skill Gap Analysis Description (Gemini - Specific Remediation)
 */
export async function generateSkillGapAnalysisDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are analyzing a B.Sc Biology Year 2 student's skill gaps for different career paths.

**Skill Gaps:**
- For M.Sc: ${context.skill_gaps.for_msc.join(', ') || 'Well-prepared'}
- For M.Tech: ${context.skill_gaps.for_mtech.join(', ') || 'Ready'}
- For Data Science: ${context.skill_gaps.for_data_science.join(', ') || 'Pivot-ready'}
- For Industry: ${context.skill_gaps.for_industry.join(', ') || 'Industry-ready'}

**Your Task:**
Write a 140-160 word SKILL REMEDIATION PLAN that:
1. Identifies the TOP 3 skill gaps across all paths
2. Provides SPECIFIC resources to address each gap (e.g., "Learn Python for bioinformatics: NPTEL course X, book Y")
3. Gives priority order: "Most urgent: X (do this month), Then: Y (next 3 months)"
4. Recommends courses, books, online resources, internships
5. Explains how these skills impact career path choices (M.Sc vs M.Tech vs Job)

**Tone:** Practical, resource-focused, action-oriented
**Format:** Top gaps → Specific resources → Priority timeline → Impact

Focus on: Concrete resources and timeline to fill skill gaps`;

  return executeBiologyYear2Parallel(prompt, 'Focus on building skills identified in the gap analysis. Prioritize based on your target career path.', 'Skill Gap Analysis', context);
}

/**
 * Generate Trajectory Health Description (OpenAI - Calibration Advice)
 */
export async function generateTrajectoryHealthDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are analyzing a B.Sc Biology Year 2 student's career trajectory health.

**Trajectory Assessment:**
- Status: ${context.trajectory_health.status}
- Commitment Trend: ${context.trajectory_health.commitment_trend}
- Performance Trend: ${context.trajectory_health.performance_trend}
- Clarity Trend: ${context.trajectory_health.clarity_trend}

**Your Task:**
Write a 130-150 word TRAJECTORY CALIBRATION ADVICE that:
1. Assesses trajectory status (on-track/drifting/off-track) honestly
2. Explains what the trends mean (commitment/performance/clarity changes from Year 1 to Year 2)
3. If drifting/off-track, provides SPECIFIC course correction steps (e.g., "Reconnect with biology passion: join research project", "Address performance: focus on X courses")
4. If on-track, validates progress and suggests acceleration strategies
5. Uses directive tone: "You need to X", "Focus on Y now"

**Tone:** Honest, directive, supportive
**Format:** Status assessment → Trend analysis → Course correction steps → Next steps

Focus on: Specific actions to stay on-track or get back on-track`;

  const fallback = `Your career trajectory is ${context.trajectory_health.status}. ${context.trajectory_health.status === 'on-track' ? 'Continue building on this momentum.' : 'Consider course correction strategies.'}`;
  return executeBiologyYear2Parallel(prompt, fallback, 'Trajectory Health', context);
}

/**
 * Generate Competitive Standing Description (Gemini - Exam Reality Check)
 */
export async function generateCompetitiveStandingDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are providing a competitive standing assessment for a B.Sc Biology Year 2 student preparing for exams.

**Competitive Assessment:**
- Estimated Percentile: ${context.competitive_standing.percentile_estimate}
- Tier: ${context.competitive_standing.tier}
- Exam Readiness: ${context.competitive_standing.exam_readiness}
- Preparation Status: ${context.competitive_standing.preparation_status}

**Your Task:**
Write a 140-160 word EXAM REALITY CHECK that:
1. States competitive tier honestly (top-5/top-20/top-40/below-40)
2. Interprets percentile in context of GATE Life Sciences/CSIR-NET/JAM Biology
3. If below top-20, provides SPECIFIC improvement plan (e.g., "You need X score in practice tests to reach top-20", "Focus on weak subjects: Y, Z")
4. If top-20+, validates and suggests how to maintain/improve rank
5. Gives realistic timeline for exam preparation (GATE: 5-7 months, CSIR-NET: 6-8 months)
6. Addresses preparation status and urgency

**Tone:** Realistic, specific, exam-focused
**Format:** Current standing → Interpretation → Improvement plan → Timeline

Focus on: Specific steps to improve competitive standing for exams`;

  const fallback = `Your estimated competitive standing is ${context.competitive_standing.tier} percentile. ${context.competitive_standing.exam_readiness}.`;
  return executeBiologyYear2Parallel(prompt, fallback, 'Competitive Standing', context);
}

/**
 * Generate Pivot Feasibility Description (OpenAI - Tech Pivot vs Stay in Biology)
 */
export async function generatePivotFeasibilityDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are assessing a B.Sc Biology Year 2 student's feasibility of pivoting to tech/data science.

**Pivot Assessment:**
- Feasibility Score: ${context.pivot_assessment.feasibility_score}/100
- Timeline: ${context.pivot_assessment.timeline}
- Readiness: ${context.pivot_assessment.readiness}
- Current Tech Skills: ${context.pivot_assessment.tech_skills_current}

**Your Task:**
Write a 130-150 word PIVOT GUIDANCE that:
1. States pivot feasibility honestly (highly feasible/moderately feasible/challenging/very difficult)
2. Explains what the timeline means (3-6 months vs 6-9 months vs 12+ months)
3. If feasible, provides SPECIFIC steps to pivot (e.g., "Month 1-2: Learn Python basics, Month 3-4: BioPython, Month 5-6: Build projects")
4. If not feasible, explains why and suggests alternatives (stay in biology, build tech skills on side)
5. Addresses the tech vs biology identity conflict honestly

**Tone:** Honest, practical, decision-supportive
**Format:** Feasibility → Timeline → Action plan → Alternatives
Focus on: Specific steps to pivot if feasible, or alternatives if not`;

  const fallback = `Pivot to tech is ${context.pivot_assessment.readiness}. Timeline: ${context.pivot_assessment.timeline}.`;

  try {
    // Layer 0: Try Perplexity first for real-time market data
    try {
      const researchPrompt = `Research current job market for biology graduates transitioning to bioinformatics, data science, or health-tech roles in India: What roles are available? What skills are required? What are salary expectations? 

      Original context: ${prompt}
      
      Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

      const cacheKey = `perplexity:research:biology:pivot:y2:${context.profile?.city_name || 'india'}`;

      const researchResult = await fetchResearchData<{ content: string }>({
        cacheKey,
        prompt: researchPrompt,
        logContext: 'BScBiologyY2:PivotFeasibility',
        fallback: { content: '' }
      });

      if (researchResult.content) {
        // Validate text length
        const validated = TextResponseSchema.safeParse(researchResult.content);
        if (validated.success) {
          logger.info('[BScBiologyY2] Pivot Feasibility: Used Perplexity Layer 0 (Cached)');
          return validated.data;
        }
      }
    } catch (perplexityError) {
      logger.warn('[BScBiologyY2] Perplexity Layer 0 failed, falling back to parallel execution', { error: (perplexityError as Error).message });
    }

    // Layer 1: Parallel execution fallback with validation
    return await executeBiologyYear2Parallel(prompt, fallback, 'Pivot Feasibility', context);
  } catch (error) {
    logger.warn('Failed to generate Pivot Feasibility AI description', { error: (error as Error).message });
    return fallback;
  }
}

/**
 * Generate Career Decision Matrix Description (OpenAI - Path Recommendation)
 */
export async function generateCareerDecisionMatrixDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are providing career path guidance for a B.Sc Biology Year 2 student.

**Career Decision Scores:**
- M.Sc Score: ${context.career_decision_matrix.msc_score}/100
- M.Tech Score: ${context.career_decision_matrix.mtech_score}/100
- Job Score: ${context.career_decision_matrix.job_score}/100
- Recommended Path: ${context.career_decision_matrix.recommended_path}
- Financial Pressure: ${context.career_decision_matrix.financial_pressure_level}

**Your Task:**
Write a 140-160 word PATH RECOMMENDATION that:
1. Clearly states the recommended path (M.Sc / M.Tech / Job) and WHY
2. Compares the three paths honestly (M.Sc: low income 8-10 years, PhD required for academia; M.Tech: better salary, industry-focused; Job: immediate income, limited growth)
3. Addresses financial reality: "M.Sc stipend: ₹5-12k/month vs Industry job: ₹12-25 LPA"
4. Provides SPECIFIC next steps based on recommended path (e.g., "If M.Sc: Start GATE prep now", "If Job: Build portfolio, apply for internships")
5. Mentions backup plans if recommended path doesn't work

**Tone:** Directive, realistic, decision-supportive
**Format:** Recommendation → Comparison → Financial reality → Next steps → Backup plans

Focus on: Clear recommendation with specific next steps`;

  const fallback = `Based on your profile, ${context.career_decision_matrix.recommended_path} aligns best with your interests and financial situation.`;

  try {
    // Layer 0: Try Perplexity first for real-time market data
    try {
      const researchPrompt = `Research current market realities for biology graduates in India choosing between M.Sc, M.Tech, and direct Jobs: What are the typical entry-level salaries for each? What is the long-term career growth like? 

      Original context: ${prompt}
      
      Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

      const cacheKey = `perplexity:research:biology:career_decision:y2:${context.profile?.city_name || 'india'}`;

      const researchResult = await fetchResearchData<{ content: string }>({
        cacheKey,
        prompt: researchPrompt,
        logContext: 'BScBiologyY2:CareerDecisionMatrix',
        fallback: { content: '' }
      });

      if (researchResult.content) {
        // Validate text length
        const validated = TextResponseSchema.safeParse(researchResult.content);
        if (validated.success) {
          logger.info('[BScBiologyY2] Career Decision Matrix: Used Perplexity Layer 0 (Cached)');
          return validated.data;
        }
      }
    } catch (perplexityError) {
      logger.warn('[BScBiologyY2] Perplexity Layer 0 failed, falling back to parallel execution', { error: (perplexityError as Error).message });
    }

    // Layer 1: Parallel execution fallback with validation
    return await executeBiologyYear2Parallel(prompt, fallback, 'Career Decision Matrix', context);
  } catch (error) {
    logger.warn('Failed to generate Career Decision Matrix AI description', { error: (error as Error).message });
    return fallback;
  }
}

/**
 * Generate Action Timeline Description (OpenAI - Next 6/12/18 Months)
 */
export async function generateActionTimelineDescription(
  context: BScBiologyY2AIContext
): Promise<string> {
  const prompt = `You are creating an action timeline for a B.Sc Biology Year 2 student.

**Profile Context:**
- Specialization: ${context.specialization_profile.archetype}
- Research Readiness: ${context.research_readiness.band}
- Competitive Standing: ${context.competitive_standing.tier}
- Recommended Path: ${context.career_decision_matrix.recommended_path}
- Financial Pressure: ${context.career_decision_matrix.financial_pressure_level}

**Your Task:**
Write a 150-180 word ACTION TIMELINE that:
1. Provides SPECIFIC actions for next 6 months (current semester focus)
2. Provides SPECIFIC actions for next 12 months (M.Sc prep or internship / job prep)
3. Provides SPECIFIC actions for next 18 months (exam applications or job applications)
4. Links actions to recommended path (if M.Sc: focus on exam prep; if Job: focus on internships / skills)
5. Includes concrete deadlines (e.g., "GATE exam: Feb 2027, start prep by Aug 2026")
6. Addresses specialization building, skill gaps, and competitive positioning

**Tone:** Directive, timeline-focused, actionable
**Format:** 6 months → 12 months → 18 months → Deadlines → Priorities

Focus on: Specific actions with timelines based on recommended path`;

  try {
    // Layer 0: Try Perplexity first for real-time market data
    try {
      const researchPrompt = `Research specific deadlines and preparation timelines for biology graduates in India for 2026-2027: GATE Life Sciences, CSIR-NET, JAM Biology, and biotech industry hiring cycles. 

      Original context: ${prompt}
      
      Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

      const cacheKey = `perplexity:research:biology:action_timeline:y2:${context.profile?.city_name || 'india'}`;

      const researchResult = await fetchResearchData<{ content: string }>({
        cacheKey,
        prompt: researchPrompt,
        logContext: 'BScBiologyY2:ActionTimeline',
        fallback: { content: '' }
      });

      if (researchResult.content) {
        // Validate text length
        const validated = TextResponseSchema.safeParse(researchResult.content);
        if (validated.success) {
          logger.info('[BScBiologyY2] Action Timeline: Used Perplexity Layer 0 (Cached)');
          return validated.data;
        }
      }
    } catch (perplexityError) {
      logger.warn('[BScBiologyY2] Perplexity Layer 0 failed, falling back to parallel execution', { error: (perplexityError as Error).message });
    }

    const fallback = 'Focus on building specialization and skills in the next 6 months, then prepare for M.Sc applications or job opportunities.';
    return await executeBiologyYear2Parallel(prompt, fallback, 'Action Timeline', context);
  } catch (error) {
    logger.warn('Failed to generate Action Timeline AI description', { error: (error as Error).message });
    return 'Focus on building specialization and skills in the next 6 months, then prepare for M.Sc applications or job opportunities.';
  }
}

/**
 * Generate Career Cluster Description (Gemini - Cluster-Specific Guidance)
 */
export async function generateCareerClusterDescription(
  context: BScBiologyY2AIContext,
  clusterName: string,
  fitScore: number,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  const prompt = `You are a career counselor specializing in biology career paths.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**Cluster:** ${clusterName}
**Fit Score:** ${fitScore}%

**Your Task:**
Generate a description for the "${clusterName}" career cluster that:
1. Explains what this career path entails (day-to-day work)
2. Lists specific roles and positions
3. Explains why this student is a ${fitScore >= 70 ? 'strong' : fitScore >= 50 ? 'moderate' : 'lower'} fit
4. Provides next steps to explore this path (internships, courses, networking)
5. Includes realistic salary expectations and growth trajectory
6. Addresses M.Sc vs Job vs PhD requirements

**Tone:** Practical, informative, opportunity-focused
**Length:** 120-150 words
**Format:** What it is → Why you fit → Next steps → Salary / Growth

Focus on: Cluster-specific guidance and fit explanation`;

  const fallback = `${clusterName} - Fit Score: ${fitScore}%. This career path aligns with your profile based on your interests and strengths.`;
  return executeBiologyYear2Parallel(prompt, fallback, `Career Cluster: ${clusterName}`, context);
}

/**
 * Generate All B.Sc Biology Y2 AI Descriptions (Batch Generation)
 */
export async function generateAllBScBiologyY2AIDescriptions(
  context: BScBiologyY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<{
  specialization_profile: string;
  advanced_foundations: string;
  research_readiness: string;
  skill_gap_analysis: string;
  trajectory_health: string;
  competitive_standing: string;
  pivot_feasibility: string;
  career_decision_matrix: string;
  action_timeline: string;
  career_cluster_descriptions: Record<string, string>;
}> {
  logger.info('Generating all B.Sc Biology Y2 AI descriptions');

  // Generate primary descriptions in parallel
  const [
    specialization_profile,
    advanced_foundations,
    research_readiness,
    skill_gap_analysis,
    trajectory_health,
    competitive_standing,
    pivot_feasibility,
    career_decision_matrix,
    action_timeline,
  ] = await Promise.all([
    generateSpecializationProfileDescription(context),
    generateAdvancedFoundationsDescription(context),
    generateResearchReadinessDescription(context),
    generateSkillGapAnalysisDescription(context),
    generateTrajectoryHealthDescription(context),
    generateCompetitiveStandingDescription(context),
    generatePivotFeasibilityDescription(context),
    generateCareerDecisionMatrixDescription(context),
    generateActionTimelineDescription(context),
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

  logger.info('Successfully generated all B.Sc Biology Y2 AI descriptions');

  return {
    specialization_profile,
    advanced_foundations,
    research_readiness,
    skill_gap_analysis,
    trajectory_health,
    competitive_standing,
    pivot_feasibility,
    career_decision_matrix,
    action_timeline,
    career_cluster_descriptions,
  };
}








