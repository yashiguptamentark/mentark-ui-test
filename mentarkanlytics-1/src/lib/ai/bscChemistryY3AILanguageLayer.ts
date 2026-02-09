/**
 * B.Sc Chemistry Year 3 AI Language Layer
 * Multi-model ensemble: OpenAI (empathy, career guidance) + Gemini (technical, factual)
 * Enhanced with: Parallel execution, Math injection, Schema validation, Consensus for critical
 * NEW: Full 7-layer architecture, conversational tone, real-life examples, robust JSON parsing
 * Tone: Directive, urgent - "Decision time is NOW"
 * Year 3 Focus: Specialization Clarity, Competitive Exams, Financial Reality, Career Commitment
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import type { BScChemistryY3AIContext } from './bscChemistryY3AIContextBuilder';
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
  getGateChemistryData,
  getCsirNetData,
  getMastersVsJobData 
} from './chemistryPerplexityResearch';

// Define a simple schema for Year 3 text responses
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
 * Helper function for Year 3 parallel execution with race/consensus strategy
 */
async function executeYear3Parallel(
  prompt: string,
  fallback: string,
  descriptionName: string,
  context: BScChemistryY3AIContext,
  isCritical: boolean = false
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

    // Use consensus for critical, race for others
    const strategy = isCritical ? 'consensus' : 'race';
    const result = await executeParallel(tasks, strategy);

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
 * Enhanced helper function with full 7-layer architecture for Year 3
 * Uses gpt-4o + gemini-2.5-pro with consensus/race + Perplexity + tone transformation
 * Critical decisions: Specialization, GATE/CSIR-NET, Financial, Masters vs Job, Career Path
 */
async function generateEnhancedDescriptionY3(
  basePrompt: string,
  fallbackSummary: string,
  context: BScChemistryY3AIContext,
  category: string,
  isCritical: boolean = false,
  perplexityType?: 'market' | 'gate' | 'csir' | 'masters_vs_job'
): Promise<string> {
  try {
    // Step 1: Generate structured description with parallel execution
    const structuredPrompt = `${basePrompt}

**CRITICAL: Return response as a JSON object with this exact structure:**
{
  "what_this_means": ["2-3 bullet points explaining what this pattern means"],
  "who_typically_shows_this": ["1-2 examples of students who show this pattern"],
  "what_it_indicates": ["2-3 insights about their chemistry journey and readiness"],
  "what_to_be_mindful_of": ["1-2 cautions or urgent things to address"],
  "how_it_can_evolve": ["1-2 paths forward based on their decisions"]
}

**Return ONLY the JSON object, no markdown, no explanation.**`;

    const gateway = new AIGateway();
    
    // Always use gpt-4o + gemini-2.5-pro for Year 3
    // Critical decisions use consensus, others use race
    const tasks: Array<ParallelTask<string>> = [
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
    ];

    const parallelResult = await executeParallel(tasks, isCritical ? 'consensus' : 'race');
    
    if (!parallelResult.success || !parallelResult.data) {
      logger.error('[ChemY3Enhanced] All parallel tasks failed, using fallback');
      return fallbackSummary;
    }

    // Step 2: Parse JSON with robust parsing
    const parsed = parseAIJSON<StructuredDescription>(parallelResult.data);
    if (!parsed) {
      logger.error('[ChemY3Enhanced] Failed to parse JSON, using fallback');
      return fallbackSummary;
    }

    // Step 3: Transform to conversational tone (urgent, directive for Year 3)
    const transformed = transformToChemistryMentorTone(
      parsed,
      {
        year: 3,
        category,
        studentArchetype: context.specialization_profile?.dominant_specialization,
        financialPressure: context.financial_feasibility?.band as 'low' | 'moderate' | 'high' | undefined,
      }
    );

    // Step 4: Combine into final narrative
    let finalDescription = combineTransformedDescription(transformed);

    // Step 5: Inject chemistry example (Year 3 specific)
    finalDescription = injectChemistryExample(finalDescription, 3, category);

    // Step 6: Add Perplexity data based on type
    if (perplexityType) {
      let perplexityData: string = '';
      
      if (perplexityType === 'gate') {
        const gateData = await getGateChemistryData();
        if (gateData) {
          perplexityData = `\n\n🎯 **GATE Chemistry Reality Check:** Recent cutoffs: ${gateData.recent_cutoffs}. Success rate: ${gateData.success_rate}. Top institutes: ${gateData.top_institutes.slice(0, 3).join(', ')}. Preparation timeline: ${gateData.preparation_timeline}.`;
        }
      } else if (perplexityType === 'csir') {
        const csirData = await getCsirNetData();
        if (csirData) {
          perplexityData = `\n\n🎓 **CSIR-NET Reality Check:** JRF cutoff: ${csirData.jrf_cutoff}. LS cutoff: ${csirData.ls_cutoff}. JRF stipend: ${csirData.stipend_amount}. Success rate: ${csirData.success_rate}.`;
        }
      } else if (perplexityType === 'masters_vs_job') {
        perplexityData = `\n\n${await getMastersVsJobData()}`;
      } else if (perplexityType === 'market') {
        const marketData = await getChemistryMarketData(category, 3);
        finalDescription = addMarketDataInsights(finalDescription, marketData);
      }
      
      if (perplexityData) {
        finalDescription += perplexityData;
      }
    }

    return finalDescription;
  } catch (error) {
    logger.error('[ChemY3Enhanced] Enhanced generation failed', error);
    return fallbackSummary;
  }
}

/**
 * Generate Specialization Clarity Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateSpecializationClarityDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    specialization_clarity_band: context.specialization_profile.clarity_band,
    dominant_specialization: context.specialization_profile.dominant_specialization,
    organic_interest: context.specialization_profile.organic,
    inorganic_interest: context.specialization_profile.inorganic,
    physical_interest: context.specialization_profile.physical,
    analytical_interest: context.specialization_profile.analytical,
    industrial_interest: context.specialization_profile.industrial,
    computational_interest: context.specialization_profile.computational,
    green_chemistry_interest: context.specialization_profile.green,
  };

  const prompt = `You are a senior chemistry academic advisor analyzing a Year 3 B.Sc Chemistry student's specialization clarity.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- This is Year 3 - decision time is NOW
- Student needs clarity on specialization for M.Sc applications
- Chemistry-specific paths: Research, Industry R&D, Pharma, Teaching

**Your Task:**
Analyze their specialization clarity - CRITICAL for M.Sc. applications.

**Clarity Band:** ${context.specialization_profile.clarity_band}
**Dominant Specialization:** ${context.specialization_profile.dominant_specialization}

Focus on: M.Sc. specialization choice, application implications, urgency of decision`;

  const fallback = `Your specialization clarity is ${context.specialization_profile.clarity_band}. Your strongest area is ${context.specialization_profile.dominant_specialization}. Focus on this for M.Sc applications.`;
  // Critical decision - use consensus + market data
  return generateEnhancedDescriptionY3(prompt, fallback, context, 'specialization_commitment', true, 'market');
}

/**
 * Generate Competitive Exam Readiness Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateCompetitiveExamReadinessDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    gate_readiness_score: context.competitive_exam_readiness.gate_readiness_score,
    csir_net_readiness_score: context.competitive_exam_readiness.csir_readiness_score,
    overall_readiness: context.competitive_exam_readiness.overall_readiness,
    gate_confidence_tier: context.competitive_exam_readiness.gate_confidence_tier,
    csir_net_confidence_tier: context.competitive_exam_readiness.csir_confidence_tier,
    prep_status: context.competitive_exam_readiness.prep_status,
  };

  const prompt = `You are a competitive exam preparation advisor for chemistry students.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - exams are approaching
- GATE Chemistry and CSIR-NET are critical for M.Sc admissions
- Need realistic assessment and action plan

**Your Task:**
Analyze their GATE Chemistry and CSIR-NET readiness - CRITICAL for M.Sc. admissions.

**Overall Readiness:** ${context.competitive_exam_readiness.overall_readiness}
**Prep Status:** ${context.competitive_exam_readiness.prep_status}
**GATE Confidence:** ${context.competitive_exam_readiness.gate_confidence_tier}
**CSIR-NET Confidence:** ${context.competitive_exam_readiness.csir_confidence_tier}

Focus on: Realistic assessment, action plan, timeline urgency`;

  const fallback = `Your exam readiness is ${context.competitive_exam_readiness.overall_readiness}. ${context.competitive_exam_readiness.prep_status === 'ready' ? 'You are well prepared.' : 'Focus on intensive preparation now.'}`;
  // Critical decision - use consensus + GATE Perplexity data
  return generateEnhancedDescriptionY3(prompt, fallback, context, 'gate_csir_readiness', true, 'gate');
}

/**
 * Generate Financial Feasibility Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateFinancialFeasibilityDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    financial_feasibility_score: context.financial_feasibility.score,
    financial_feasibility_band: context.financial_feasibility.band,
    pg_financial_feasibility: context.financial_feasibility.pg_financial_feasibility,
    loan_impact: context.financial_feasibility.loan_impact,
    income_urgency_level: context.financial_feasibility.income_urgency_level,
    family_support_level: context.financial_feasibility.family_support_level,
    risk_tolerance: context.financial_feasibility.risk_tolerance,
  };

  const prompt = `You are a financial advisor helping a Year 3 chemistry student understand their postgraduate study feasibility.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - need to make financial decisions NOW
- M.Sc/M.Tech costs ₹50k-2L per year
- PhD stipends are ₹30-50k/month
- Need realistic financial planning

**Your Task:**
Write a 150-200 word description that:
1. Assesses their financial feasibility honestly: "Your ${context.financial_feasibility.band} feasibility means..."
2. Explains what their income urgency level means for their timeline
3. Provides SPECIFIC financial options: "Given your ${context.financial_feasibility.family_support_level} support, you can..."
4. Addresses loan burden if present: "With ${context.financial_feasibility.loan_impact} loan impact, consider..."
5. Gives realistic timeline: "If income urgency is ${context.financial_feasibility.income_urgency_level}, you should..."

**Tone:** Empathetic, realistic, supportive
**Length:** 150-200 words`;

  const fallback = `Your financial feasibility is ${context.financial_feasibility.band}. ${context.financial_feasibility.pg_financial_feasibility === 'feasible' ? 'You can pursue postgraduate studies.' : 'Consider financial planning carefully.'}`;
  return executeYear3Parallel(prompt, fallback, 'Financial Feasibility', context, true); // Critical - use consensus
}

/**
 * Generate Career Commitment Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateCareerCommitmentDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    career_commitment_score: context.career_commitment.score,
    career_commitment_band: context.career_commitment.band,
    commitment_level: context.career_commitment.commitment_level,
    chemistry_identity_strength: context.career_commitment.chemistry_identity_strength,
    pivot_openness_count: context.career_commitment.pivot_openness.length,
    vision_clarity: context.career_commitment.vision_clarity,
  };

  const prompt = `You are a career counselor helping a Year 3 chemistry student understand their commitment to chemistry.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - need to commit to a path NOW
- Chemistry commitment affects M.Sc/PhD vs job decision
- Pivot openness indicates alternative paths

**Your Task:**
Write a 150-200 word description that:
1. Assesses their commitment honestly: "Your ${context.career_commitment.band} commitment means..."
2. Explains what their chemistry identity strength means
3. Addresses pivot openness: "Your openness to ${context.career_commitment.pivot_openness.join(', ') || 'pivoting'} suggests..."
4. Provides SPECIFIC guidance: "Given your ${context.career_commitment.commitment_level} commitment, you should..."
5. Addresses vision clarity: "Your ${context.career_commitment.vision_clarity} vision means..."

**Tone:** Empathetic, supportive, directive
**Length:** 150-200 words`;

  const fallback = `Your career commitment is ${context.career_commitment.band}. ${context.career_commitment.chemistry_identity_strength === 'strong' ? 'You have strong chemistry identity.' : 'Consider your commitment level carefully.'}`;
  return executeYear3Parallel(prompt, fallback, 'Career Commitment', context, false); // Not critical - use race
}

/**
 * Generate Application Readiness Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateApplicationReadinessDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    application_readiness_score: context.application_readiness.score,
    application_readiness_band: context.application_readiness.band,
    portfolio_strength: context.application_readiness.portfolio_strength,
    coding_proficiency: context.application_readiness.coding_proficiency,
    research_experience: context.application_readiness.research_experience,
    internship_experience: context.application_readiness.internship_experience,
    skill_gaps_count: context.application_readiness.skill_gaps.length,
  };

  const prompt = `You are a graduate admissions advisor evaluating a Year 3 chemistry student's application readiness.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - applications are due soon
- Need strong portfolio for M.Sc/M.Tech admissions
- Skill gaps need to be addressed NOW

**Your Task:**
Write a 150-200 word description that:
1. Assesses their application readiness honestly: "Your ${context.application_readiness.band} readiness means..."
2. Highlights their strengths: portfolio, coding, research, internships
3. Identifies critical skill gaps: "${context.application_readiness.skill_gaps.join(', ') || 'none'}"
4. Provides SPECIFIC action plan: "To improve your application, you MUST..."
5. Gives timeline: "With applications due in X months, focus on..."

**Tone:** Direct, technical, urgent
**Length:** 150-200 words`;

  const fallback = `Your application readiness is ${context.application_readiness.band}. ${context.application_readiness.skill_gaps.length > 0 ? 'Work on: ' + context.application_readiness.skill_gaps.join(', ') : 'Your portfolio is strong.'}`;
  return executeYear3Parallel(prompt, fallback, 'Application Readiness', context, false); // Not critical - use race
}

/**
 * Generate Research vs Industry Clarity Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateResearchVsIndustryDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    clarity_score: context.research_vs_industry.clarity_score,
    band: context.research_vs_industry.band,
    research_interest_level: context.research_vs_industry.research_interest_level,
    industry_interest_level: context.research_vs_industry.industry_interest_level,
    phd_interest: context.research_vs_industry.phd_interest,
    work_env_preference: context.research_vs_industry.work_env_preference,
  };

  const prompt = `You are a career advisor helping a Year 3 chemistry student understand their research vs industry preference.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - need to choose research vs industry path NOW
- Research path: M.Sc → PhD → Academic/Research
- Industry path: M.Tech → Industry R&D/Pharma
- This decision affects M.Sc specialization choice

**Your Task:**
Write a 150-200 word description that:
1. Assesses their clarity: "Your ${context.research_vs_industry.band} preference means..."
2. Explains what their interest levels mean: "Your ${context.research_vs_industry.research_interest_level} research interest suggests..."
3. Provides SPECIFIC guidance: "Given your ${context.research_vs_industry.work_env_preference} preference, you should..."
4. Addresses PhD interest: "Your ${context.research_vs_industry.phd_interest} PhD interest means..."
5. Gives next steps: "To clarify your path, you should..."

**Tone:** Supportive, directive, career-focused
**Length:** 150-200 words`;

  const fallback = `Your research vs industry clarity is ${context.research_vs_industry.band}. ${context.research_vs_industry.work_env_preference === 'academic' ? 'You lean toward research.' : 'You lean toward industry.'}`;
  return executeYear3Parallel(prompt, fallback, 'Research vs Industry', context, false); // Not critical - use race
}

/**
 * Generate Geographic Mobility Description
 * Enhanced with parallel execution, math injection, and race strategy
 */
export async function generateGeographicMobilityDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    geographic_flexibility_score: context.geographic_mobility.score,
    mobility_level: context.geographic_mobility.mobility_level,
    metro_necessity: context.geographic_mobility.metro_necessity,
    preferred_cities_count: context.geographic_mobility.preferred_cities.length,
    location_constraints: context.geographic_mobility.location_constraints,
  };

  const prompt = `You are a career advisor helping a Year 3 chemistry student understand their geographic mobility constraints.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - need to consider location for M.Sc/M.Tech/Jobs
- Top chemistry institutes are in specific cities
- Location constraints affect opportunities

**Your Task:**
Write a 120-150 word description that:
1. Assesses their mobility: "Your ${context.geographic_mobility.mobility_level} mobility means..."
2. Explains what their constraints mean: "Your ${context.geographic_mobility.location_constraints} constraints mean..."
3. Provides SPECIFIC guidance: "Given your ${context.geographic_mobility.metro_necessity} metro necessity, consider..."
4. Lists relevant cities: "Your preferred cities (${context.geographic_mobility.preferred_cities.join(', ')}) have these opportunities..."
5. Gives practical advice: "To maximize opportunities, you should..."

**Tone:** Practical, supportive, realistic
**Length:** 120-150 words`;

  const fallback = `Your geographic mobility is ${context.geographic_mobility.mobility_level}. ${context.geographic_mobility.preferred_cities.length > 0 ? 'Preferred cities: ' + context.geographic_mobility.preferred_cities.join(', ') : 'Consider location flexibility.'}`;
  return executeYear3Parallel(prompt, fallback, 'Geographic Mobility', context, false); // Not critical - use race
}

/**
 * Generate Decision Clarity Description
 * Enhanced with parallel execution, math injection, and CONSENSUS strategy (critical decision)
 */
export async function generateDecisionClarityDescription(
  context: BScChemistryY3AIContext
): Promise<string> {
  // Math injection: All calculations already done
  const calculatedData = {
    decision_clarity_score: context.decision_clarity.clarity_score,
    clarity_band: context.decision_clarity.clarity_band,
    primary_worries_count: context.decision_clarity.primary_worries.length,
    time_pressure_level: context.decision_clarity.time_pressure_level,
    decision_paralysis_level: context.decision_clarity.decision_paralysis_level,
    support_system_strength: context.decision_clarity.support_system_strength,
  };

  const prompt = `You are a supportive advisor helping a Year 3 chemistry student navigate decision anxiety.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Context:**
- Year 3 - decision time is NOW
- Multiple paths: M.Sc, M.Tech, Jobs, PhD
- Decision anxiety is common and normal
- Need supportive but directive guidance

**Your Task:**
Write a 150-200 word description that:
1. Acknowledges their situation: "Your ${context.decision_clarity.clarity_band} clarity is understandable..."
2. Addresses their worries: "Your worries about ${context.decision_clarity.primary_worries.join(', ')} are valid, but..."
3. Provides SPECIFIC steps: "To reduce decision paralysis, you should..."
4. Addresses time pressure: "Given your ${context.decision_clarity.time_pressure_level} time pressure, you need to..."
5. Leverages support system: "Your ${context.decision_clarity.support_system_strength} support system can help by..."

**Tone:** Empathetic, supportive, directive
**Length:** 150-200 words`;

  const fallback = `Your decision clarity is ${context.decision_clarity.clarity_band}. ${context.decision_clarity.primary_worries.length > 0 ? 'Address your worries: ' + context.decision_clarity.primary_worries.join(', ') : 'You have good clarity.'}`;
  return executeYear3Parallel(prompt, fallback, 'Decision Clarity', context, true); // Critical - use consensus
}

/**
 * Generate All AI Descriptions
 */
export async function generateAllBScChemistryY3AIDescriptions(
  context: BScChemistryY3AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<Record<string, string>> {
  const [
    specializationClarity,
    competitiveExamReadiness,
    financialFeasibility,
    careerCommitment,
    applicationReadiness,
    researchVsIndustry,
    geographicMobility,
    decisionClarity,
  ] = await Promise.all([
    generateSpecializationClarityDescription(context),
    generateCompetitiveExamReadinessDescription(context),
    generateFinancialFeasibilityDescription(context),
    generateCareerCommitmentDescription(context),
    generateApplicationReadinessDescription(context),
    generateResearchVsIndustryDescription(context),
    generateGeographicMobilityDescription(context),
    generateDecisionClarityDescription(context),
  ]);

  return {
    specialization_clarity: specializationClarity,
    competitive_exam_readiness: competitiveExamReadiness,
    financial_feasibility: financialFeasibility,
    career_commitment: careerCommitment,
    application_readiness: applicationReadiness,
    research_vs_industry: researchVsIndustry,
    geographic_mobility: geographicMobility,
    decision_clarity: decisionClarity,
  };
}



