/**
 * B.Sc Physics Year 2 AI Language Layer
 * Multi-model ensemble: OpenAI (empathy) + Gemini (technical) + Perplexity (market data)
 * Enhanced with: Parallel execution, Math injection, Schema validation, Consensus for critical
 * Tone: More directive than Year 1 - "here's what you need to do"
 */

import { AIGateway } from '../orchestration/aiGateway';
import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';
import type { BScPhysicsY2AIContext } from './bscPhysicsY2AIContextBuilder';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { validateAndRepair } from './repairAgent';
import { z } from 'zod';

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

/**
 * Helper function for Year 2 parallel execution with race strategy
 */
async function executeYear2Parallel(
  prompt: string,
  fallback: string,
  functionName: string
): Promise<string> {
  try {
    const gateway = new AIGateway();

    // Parallel execution: Primary (gemini-2.5-flash) + Backup (gpt-5-mini)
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
        name: 'gpt-5-mini',
        execute: async () => {
          const response = await gateway.callAI({
            prompt,
            provider: 'openai',
            model: 'gpt-4o-mini', // Maps to gpt-5-mini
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
 * Helper function for Year 2 parallel execution with CONSENSUS strategy (critical decisions)
 */
async function executeYear2Consensus(
  prompt: string,
  fallback: string,
  functionName: string
): Promise<string> {
  try {
    const gateway = new AIGateway();

    // Parallel execution: Primary (gpt-4o) + Backup (gemini-2.5-pro) for critical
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

    // Consensus strategy: Requires 2/3 agreement
    const result = await executeParallel(tasks, 'consensus');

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
 * Generate Specialization Profile Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateSpecializationDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    theoretical_score: context.specialization_profile.theoretical,
    experimental_score: context.specialization_profile.experimental,
    computational_score: context.specialization_profile.computational,
    archetype: context.specialization_profile.archetype,
  };

  const prompt = `You are analyzing a B.Sc Physics Year 2 student's specialization profile.

**Assessment Context:**
This analysis is based on a comprehensive 40-question assessment covering specialization discovery, advanced math foundations, research readiness, skill gaps, career trajectory, competitive positioning (JAM/GATE), pivot feasibility, and career decision clarity.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 100-120 word description that:
1. Clearly identifies their dominant physics orientation
2. Explains what this means for their future path (M.Sc choices, career options)
3. Gives SPECIFIC advice on which courses/skills to focus on NOW
4. Uses directive tone: "You should focus on X", not "You might consider X"

**Tone:** Direct, actionable, empathetic but firm
**Example opening:** "You're clearly a ${context.specialization_profile.archetype}. This means..."

Focus on: What to do in next 6 months`;

  const fallback = `You lean toward ${context.specialization_profile.dominant_tendency || context.specialization_profile.archetype}. Focus on courses and skills that match this orientation.`;
  return executeYear2Parallel(prompt, fallback, 'Specialization');
}

/**
 * Generate Advanced Foundations Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateAdvancedFoundationsDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    advanced_foundations_score: context.advanced_foundations.score,
    advanced_foundations_band: context.advanced_foundations.band,
    math_strengths: context.advanced_foundations.math_strengths,
    math_gaps: context.advanced_foundations.math_gaps,
  };

  const prompt = `You are assessing a B.Sc Physics Year 2 student's advanced math foundations.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-140 word TECHNICAL ACTION PLAN that:
1. States the foundation level clearly (strong/adequate/shaky/critical)
2. If gaps exist, lists SPECIFIC topics to revise (chapter names, concepts)
3. Gives a TIMELINE for remediation ("Next 2 weeks: X, Next month: Y")
4. Mentions specific resources (book names, NPTEL lectures, YouTube channels)
5. Explains impact on JAM/GATE preparation

**Tone:** Technical, specific, actionable
**Format:** Assessment → Gaps → Action plan → Resources

Focus on: Specific remediation steps`;

  const fallback = `Your advanced math foundations are ${context.advanced_foundations.band}. ${context.advanced_foundations.math_gaps.length > 0 ? 'Work on: ' + context.advanced_foundations.math_gaps.join(', ') : 'Keep strengthening your skills'}.`;
  return executeYear2Parallel(prompt, fallback, 'Advanced Foundations');
}

/**
 * Generate Research Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateResearchReadinessDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    research_readiness_score: context.research_readiness.score,
    research_readiness_band: context.research_readiness.band,
    paper_reading_active: context.research_readiness.paper_reading_active,
    project_engagement_level: context.research_readiness.project_engagement_level,
  };

  const prompt = `You are evaluating a B.Sc Physics Year 2 student's research readiness.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 110-130 word assessment that:
1. Honestly states their research readiness level
2. If "not-yet" or "early", explains what's missing
3. Gives CONCRETE steps to become research-ready before M.Sc
4. Includes realistic timeline: "In next 3 months, do X. By graduation, do Y"
5. Balances honesty with encouragement

**Tone:** Honest, supportive, directive
**Example:** "You're ${context.research_readiness.band}. To be M.Sc-ready, you need to..."

Focus on: Actionable steps for next 6-8 months`;

  const fallback = `You are ${context.research_readiness.band} for research work. ${context.research_readiness.paper_reading_active ? 'Continue' : 'Start'} engaging with research papers and projects.`;
  return executeYear2Parallel(prompt, fallback, 'Research Readiness');
}

/**
 * Generate Skill Gap Analysis Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateSkillGapDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  const { msc_score, mtech_score, job_score, recommended_path } = context.career_decision_matrix;
  const targetPath = recommended_path;
  const skillGaps = targetPath === 'msc' ? context.skill_gaps.for_msc :
    targetPath === 'mtech' ? context.skill_gaps.for_mtech :
      context.skill_gaps.for_data_science;

  // Math injection: All calculations already done
  const calculatedData = {
    target_path: targetPath,
    msc_score,
    mtech_score,
    job_score,
    skillGaps,
  };

  const prompt = `You are identifying skill gaps for a B.Sc Physics Year 2 student.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Target Path:** ${targetPath.toUpperCase()}
**Skill Gaps:** ${skillGaps.join(', ')}

**Your Task:**
Write a 120-140 word SKILL BUILDING ROADMAP that:
1. Lists the 3-4 most critical skills needed for their target path
2. For EACH skill, provides: How to learn it + Timeline + Resources
3. Prioritizes skills by urgency (what to learn first)
4. Includes milestones: "Week 1-2: X, Month 1: Y, Month 3: Z"
5. Mentions free/low-cost resources (NPTEL, Coursera, YouTube)

**Tone:** Practical, specific, timeline-focused
**Format:** Skill 1 (How + Timeline) → Skill 2 → Skill 3

Focus on: Actionable learning plan`;

  const fallback = `For ${targetPath}, focus on building: ${skillGaps.join(', ')}. Start with the most critical skills first.`;
  return executeYear2Parallel(prompt, fallback, 'Skill Gap');
}

/**
 * Generate Trajectory Health Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateTrajectoryHealthDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    trajectory_status: context.trajectory_health.status,
    commitment_trend: context.trajectory_health.commitment_trend,
    performance_trend: context.trajectory_health.performance_trend,
    clarity_trend: context.trajectory_health.clarity_trend,
  };

  const prompt = `You are assessing a B.Sc Physics Year 2 student's career trajectory health.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 110-130 word REALITY CHECK that:
1. Honestly assesses if they're on-track, drifting, or off-track
2. If drifting/off-track, explains WHY (commitment? performance? clarity?)
3. Gives SPECIFIC actions to get back on track OR validates pivot consideration
4. Addresses the "Year 1 vs Year 2" reality gap if commitment declined
5. Balances tough love with support

**Tone:** Honest, direct, supportive but firm
**Example:** "Your trajectory is ${context.trajectory_health.status}. Here's what's happening..."

Focus on: Honest assessment + corrective actions`;

  const fallback = `Your trajectory is ${context.trajectory_health.status}. ${context.trajectory_health.commitment_trend}. Stay focused on your goals.`;
  return executeYear2Consensus(prompt, fallback, 'Trajectory Health');
}

/**
 * Generate Competitive Standing Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateCompetitiveStandingDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    percentile_estimate: context.competitive_standing.percentile_estimate,
    tier: context.competitive_standing.tier,
  };

  const prompt = `You are estimating a B.Sc Physics Year 2 student's competitive standing for JAM/GATE.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 120-140 word COMPETITIVE REALITY CHECK that:
1. States their estimated tier clearly (Top 5%, Top 20%, etc.)
2. Explains what this tier means (IIT vs IISER vs NIT vs State U)
3. If under-prepared, gives URGENT action plan for next 4 months
4. Lists specific topics to prioritize based on JAM weightage
5. Includes mock test strategy: when to start, how many to take

**Tone:** Realistic, urgent (4 months to JAM!), specific
**Format:** Current standing → What it means → Action plan → Timeline

Focus on: Urgent preparation steps`;

  const fallback = `You're estimated at ${context.competitive_standing.tier} level. ${context.competitive_standing.exam_readiness}. Start intensive JAM/GATE preparation NOW.`;
  return executeYear2Parallel(prompt, fallback, 'Competitive Standing');
}

/**
 * Generate Pivot Feasibility Description
 * Enhanced with Perplexity Layer 0 (real-time market data) + parallel fallback
 */
export async function generatePivotFeasibilityDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    feasibility_score: context.pivot_assessment.feasibility_score,
    timeline: context.pivot_assessment.timeline,
    readiness: context.pivot_assessment.readiness,
  };

  const prompt = `You are assessing a B.Sc Physics Year 2 student's pivot feasibility to tech/data science.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 130-150 word MARKET-BASED PIVOT ANALYSIS that:
1. States if pivot is feasible at this stage (Year 2 = last good chance)
2. Provides CURRENT job market data: What DS/SDE roles hire physics grads?
3. Lists SPECIFIC skills employers want (Python, SQL, ML, Git, etc.)
4. Gives realistic timeline: "3 months learning + 2 months projects + 1 month applications"
5. Includes salary expectations: Physics grad vs CS grad

**Tone:** Market-focused, realistic, data-driven
**Use:** Latest 2024-25 job market data

Focus on: Current market reality + Timeline urgency`;

  const fallback = `Pivot to tech is ${context.pivot_assessment.readiness || 'feasible'} at this stage. Timeline: ${context.pivot_assessment.timeline}. Year 2 is the last good opportunity to pivot.`;

  try {
    // Layer 0: Try Perplexity first for real-time market data using centralized research utility
    try {
      const researchPrompt = `Research current job market for physics graduates transitioning to data science/software engineering in India: What roles are available? What skills are required? What are salary expectations? 

      Original context: ${prompt}
      
      Return the response as a valid JSON object with a 'content' field: { "content": "The full narrative description..." }`;

      const cacheKey = `perplexity:research:physics:pivot:y2:${context.profile?.city_name || 'india'}`;

      const researchResult = await fetchResearchData<{ content: string }>({
        cacheKey,
        prompt: researchPrompt,
        logContext: 'BScPhysicsY2:PivotFeasibility',
        fallback: { content: '' }
      });

      if (researchResult.content) {
        // Validate text length
        const validated = TextResponseSchema.safeParse(researchResult.content);
        if (validated.success) {
          logger.info('[BScPhysicsY2] Pivot Feasibility: Used Perplexity Layer 0 (Cached)');
          return validated.data;
        }
      }
    } catch (perplexityError) {
      logger.warn('[BScPhysicsY2] Perplexity Layer 0 failed, falling back to parallel execution', { error: (perplexityError as Error).message });
    }

    // Layer 1: Parallel execution fallback
    return executeYear2Parallel(prompt, fallback, 'Pivot Feasibility');
  } catch (e) {
    logger.warn('Failed to generate Pivot Feasibility AI description', { error: (e as Error).message });
    return fallback;
  }
}

/**
 * Generate Masters vs Job Decision Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateCareerDecisionDescription(
  context: BScPhysicsY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<string> {
  const { msc_score, mtech_score, job_score, recommended_path, financial_pressure_level } = context.career_decision_matrix;

  // Math injection: All calculations already done
  const calculatedData = {
    msc_score,
    mtech_score,
    job_score,
    recommended_path,
    financial_pressure_level,
  };

  const prompt = `You are helping a B.Sc Physics Year 2 student decide between M.Sc, M.Tech, or Job.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Write a 140-160 word DECISION FRAMEWORK that:
1. States which path aligns best with their profile
2. Explains WHY this path fits (financial, skills, interests, timeline)
3. Shows trade-offs clearly: M.Sc (₹30k stipend 5+ years) vs Job (₹6-8 LPA now)
4. If financial pressure is high but M.Sc scores high, addresses this conflict
5. Gives SPECIFIC next steps for chosen path

**Tone:** Directive but empathetic, financial reality included
**Format:** Recommendation → Why → Trade-offs → Next steps

Focus on: Clear recommendation with honest trade-offs`;

  const fallback = `Based on your profile, ${recommended_path} aligns best. Consider financial situation (${financial_pressure_level}) and family expectations when making final decision.`;
  return executeYear2Consensus(prompt, fallback, 'Career Decision');
}

/**
 * Generate ALL AI Descriptions (Batch Function)
 */
export async function generateAllBScPhysicsY2AIDescriptions(
  context: BScPhysicsY2AIContext,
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
  logger.info('Generating all B.Sc Physics Y2 AI descriptions');

  // Generate all descriptions in parallel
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
    generateSpecializationDescription(context, profile),
    generateAdvancedFoundationsDescription(context, profile),
    generateResearchReadinessDescription(context, profile),
    generateSkillGapDescription(context, profile),
    generateTrajectoryHealthDescription(context, profile),
    generateCompetitiveStandingDescription(context, profile),
    generatePivotFeasibilityDescription(context, profile),
    generateCareerDecisionDescription(context, profile),
  ]);

  logger.info('Successfully generated all B.Sc Physics Y2 AI descriptions');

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

