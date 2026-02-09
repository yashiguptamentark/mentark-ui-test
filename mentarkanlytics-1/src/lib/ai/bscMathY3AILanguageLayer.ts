/**
 * B.Sc Mathematics Year 3 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Mathematics Year 3 analytics.
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness (JAM/NET), Application Readiness
 * 
 * Year 3 Framing: Decision & Commitment - "What am I? What do I want? What can I do?"
 */

import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { BScMathY3Analytics } from '../analytics/bsc-math-y3-analytics';
import { buildBScMathY3AIContext, BScMathY3AIContext } from './bscMathY3AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { logger } from '../utils/logger';
import { StructuredDescriptionSchema } from './schemas/analytics-schemas';
import { validateAndRepair } from './repairAgent';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { z } from 'zod';
import { parseAIJSON } from './jsonHelper';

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

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScMathY3AIDescriptions {
  // Primary Analytics Descriptions (8 Cards - Year 3 Decision Focus)
  specialization_clarity: {
    summary: string;
    structured: StructuredDescription;
  };
  competitive_exam_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_reality: {
    summary: string;
    structured: StructuredDescription;
  };
  career_commitment: {
    summary: string;
    structured: StructuredDescription;
  };
  application_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  research_vs_industry_clarity: {
    summary: string;
    structured: StructuredDescription;
  };
  geographic_mobility: {
    summary: string;
    structured: StructuredDescription;
  };
  decision_anxiety: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Enhanced Analytics Descriptions (Year 3)
  jam_net_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  application_portfolio: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_feasibility: {
    summary: string;
    structured: StructuredDescription;
  };
  decision_clarity: {
    summary: string;
    structured: StructuredDescription;
  };
  path_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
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

// =====================================================
// HELPER FUNCTION FOR PARALLEL EXECUTION WITH SCHEMA VALIDATION
// =====================================================

/**
 * Helper function to generate structured descriptions with parallel execution and schema validation
 * Year 3 uses: gpt-4o + gemini-2.5-pro (parallel, consensus for critical)
 */
async function generateStructuredDescriptionWithValidationY3(
  prompt: string,
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext,
  fallbackSummary: string,
  fallbackStructured: StructuredDescription,
  isCritical: boolean = false
): Promise<{ summary: string; structured: StructuredDescription }> {
  try {
    const gateway = new AIGateway();
    
    // Parallel execution: Primary (gpt-4o) + Backup (gemini-2.5-pro) for Year 3
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gpt-4o',
        execute: async () => {
          const response = await gateway.callAI({
            role: 'explanation',
            prompt,
            provider: 'openai',
            model: 'gpt-4o',
          } as any);
          return response.content || '';
        },
      },
      {
        name: 'gemini-2.5-pro',
        execute: async () => {
          const response = await gateway.callAI({
            role: 'explanation',
            prompt,
            provider: 'gemini',
            model: 'gemini-2.5-pro',
          } as any);
          return response.content || '';
        },
      },
    ];

    // Use consensus for critical, race for others
    const strategy = isCritical ? 'consensus' : 'race';
    const result = await executeParallel(tasks, strategy);
    
    if (!result.success || !result.data) {
      throw new Error('All parallel tasks failed');
    }

    // Parse and validate JSON
    let parsed: any;
    try {
      parsed = parseAIJSON<any>(result.data);
      if (!parsed) throw new Error('Failed to parse JSON');
    } catch (parseError) {
      // Try repair
      const repairResult = await validateAndRepair(
        result.data,
        z.object({
          summary: z.string(),
          structured: StructuredDescriptionSchema,
        })
      );
      
      if (repairResult.success && repairResult.data) {
        parsed = repairResult.data;
      } else {
        throw new Error('Failed to parse or repair JSON');
      }
    }

    // Validate structured description
    const structuredValidation = StructuredDescriptionSchema.safeParse(parsed.structured);
    if (!structuredValidation.success) {
      // Try repair structured part
      const repairResult = await validateAndRepair(
        JSON.stringify(parsed.structured),
        StructuredDescriptionSchema
      );
      
      if (repairResult.success && repairResult.data) {
        parsed.structured = repairResult.data;
      } else {
        throw new Error('Invalid structured description format');
      }
    } else {
      parsed.structured = structuredValidation.data;
    }
    
    return {
      summary: parsed.summary || fallbackSummary,
      structured: parsed.structured,
    };
  } catch (e) {
    logger.warn('[bscMathY3AI] Failed to generate structured description', { error: (e as Error).message });
    return {
      summary: fallbackSummary,
      structured: fallbackStructured,
    };
  }
}

// =====================================================
// AI GENERATION FUNCTIONS
// =====================================================

/**
 * Generate specialization clarity description
 */
async function generateSpecializationClarityDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    specialization_clarity_score: analytics.indices.specialization_clarity_score,
    specialization_clarity_band: context.decision_profile.specialization_clarity_band,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for specialization clarity.

**Assessment Context:**
This analysis is based on a comprehensive 50-question assessment covering specialization clarity, competitive exam readiness (JAM/NET), financial reality, career commitment, application readiness, research vs industry clarity, geographic mobility, and decision anxiety.

STUDENT CONTEXT:
- Specialization clarity: ${analytics.specialization_clarity}
- Clarity band: ${context.decision_profile.specialization_clarity_band}
- Clarity score: ${analytics.indices.specialization_clarity_score}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- This is Year 3 - student needs to make decisions about mathematics specialization
- Be direct and honest about clarity level
- Provide actionable guidance based on clarity
- Consider Indian context: IITs, IISERs, ISI, NITs, state universities
- Use simple, clear English
- Be supportive but realistic
- Consider pure math vs applied math vs statistics vs computational math preferences

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their mathematical specialization clarity (decision-focused)",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this clarity level means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 mathematics patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for next steps"],
    "what_to_be_mindful_of": ["2-4 bullet points about things to consider"],
    "how_it_can_evolve": ["2-4 bullet points about how to gain clarity"]
  }
}`;

  const fallbackSummary = analytics.specialization_clarity;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.specialization_clarity],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your specialization clarity level'],
    what_to_be_mindful_of: ['Consider your interests and career goals'],
    how_it_can_evolve: ['Explore different mathematics areas through projects and courses'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate competitive exam readiness description (JAM/NET)
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateCompetitiveExamReadinessDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    jam_readiness_score: analytics.indices.jam_net_readiness.jam_readiness_score,
    net_readiness_score: analytics.indices.jam_net_readiness.net_readiness_score,
    competitive_readiness_band: context.decision_profile.competitive_readiness_band,
    jam_confidence_tier: context.path_readiness.jam_confidence_tier,
    net_confidence_tier: context.path_readiness.net_confidence_tier,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for competitive exam readiness (JAM/NET).

**Assessment Context:**
This analysis is based on a comprehensive 50-question assessment covering specialization clarity, competitive exam readiness (JAM/NET), financial reality, career commitment, application readiness, research vs industry clarity, geographic mobility, and decision anxiety.

STUDENT CONTEXT:
- Exam readiness: ${analytics.competitive_exam_readiness}
- Readiness band: ${context.decision_profile.competitive_readiness_band}
- JAM confidence: ${context.path_readiness.jam_confidence_tier}
- NET confidence: ${context.path_readiness.net_confidence_tier}
- JAM readiness score: ${analytics.indices.jam_net_readiness.jam_readiness_score}/100
- NET readiness score: ${analytics.indices.jam_net_readiness.net_readiness_score}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be realistic about JAM/NET preparation status
- Provide honest assessment of chances
- Consider Indian competitive exam context (JAM for Mathematics, NET for Mathematical Sciences)
- Give actionable advice for improvement
- Use simple, clear English
- Consider both JAM and NET readiness

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their competitive exam readiness for JAM/NET",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for JAM/NET"],
    "what_to_be_mindful_of": ["2-4 bullet points about things to consider"],
    "how_it_can_evolve": ["2-4 bullet points about how to improve readiness"]
  }
}`;

  const fallbackSummary = analytics.competitive_exam_readiness;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.competitive_exam_readiness],
    who_typically_shows_this: ['Year 3 mathematics students preparing for exams'],
    what_it_typically_indicates: ['Your JAM/NET preparation status'],
    what_to_be_mindful_of: ['Competitive exams require consistent preparation'],
    how_it_can_evolve: ['Increase study hours, take mock tests, strengthen weak areas'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true);
}

/**
 * Generate financial reality description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateFinancialRealityDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    financial_feasibility_band: context.decision_profile.financial_feasibility_band,
    pg_financial_feasibility: context.financial_reality.pg_financial_feasibility,
    loan_impact: context.financial_reality.loan_impact,
    income_urgency_level: context.financial_reality.income_urgency_level,
    family_support_level: context.financial_reality.family_support_level,
    risk_tolerance: context.financial_reality.risk_tolerance,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for financial reality.

**Assessment Context:**
This analysis is based on a comprehensive 50-question assessment covering specialization clarity, competitive exam readiness (JAM/NET), financial reality, career commitment, application readiness, research vs industry clarity, geographic mobility, and decision anxiety.

STUDENT CONTEXT:
- Financial reality: ${analytics.financial_reality}
- Feasibility band: ${context.decision_profile.financial_feasibility_band}
- PG financial feasibility: ${context.financial_reality.pg_financial_feasibility}
- Loan impact: ${context.financial_reality.loan_impact}
- Income urgency: ${context.financial_reality.income_urgency_level}
- Family support: ${context.financial_reality.family_support_level}
- Risk tolerance: ${context.financial_reality.risk_tolerance}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be realistic about financial constraints
- Provide honest assessment of financial feasibility for PG studies
- Consider Indian context: M.Sc fees, PhD stipends, family support
- Address income urgency realistically
- Use simple, clear English
- Be empathetic but practical

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their financial reality for post-graduation",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this financial situation means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for career paths"],
    "what_to_be_mindful_of": ["2-4 bullet points about financial considerations"],
    "how_it_can_evolve": ["2-4 bullet points about financial planning options"]
  }
}`;

  const fallbackSummary = analytics.financial_reality;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.financial_reality],
    who_typically_shows_this: ['Year 3 mathematics students considering PG'],
    what_it_typically_indicates: ['Your financial feasibility for post-graduation'],
    what_to_be_mindful_of: ['Financial constraints affect career choices'],
    how_it_can_evolve: ['Consider scholarships, stipends, part-time work, loans'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true);
}

/**
 * Generate career commitment description
 */
async function generateCareerCommitmentDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    career_commitment_score: analytics.indices.career_commitment_score,
    career_commitment_band: context.decision_profile.career_commitment_band,
    math_identity_strength: context.commitment_clarity.math_identity_strength,
    pivot_openness: context.commitment_clarity.pivot_openness,
    long_term_vision: context.commitment_clarity.long_term_vision,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for career commitment.

STUDENT CONTEXT:
- Career commitment: ${analytics.career_commitment}
- Commitment band: ${context.decision_profile.career_commitment_band}
- Math identity strength: ${context.commitment_clarity.math_identity_strength}
- Pivot openness: ${context.commitment_clarity.pivot_openness}
- Long-term vision: ${context.commitment_clarity.long_term_vision}
- Commitment score: ${analytics.indices.career_commitment_score}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess commitment level to mathematics
- Consider pivot openness
- Address identity strength
- Provide guidance based on commitment level
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their career commitment to mathematics",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this commitment level means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for career path"],
    "what_to_be_mindful_of": ["2-4 bullet points about commitment considerations"],
    "how_it_can_evolve": ["2-4 bullet points about building or maintaining commitment"]
  }
}`;

  const fallbackSummary = analytics.career_commitment;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.career_commitment],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your commitment to mathematics career'],
    what_to_be_mindful_of: ['Commitment level affects career decisions'],
    how_it_can_evolve: ['Explore mathematics deeper, engage with research, build identity'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate application readiness description
 */
async function generateApplicationReadinessDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    application_readiness_score: analytics.indices.application_readiness_score,
    application_readiness_band: context.decision_profile.application_readiness_band,
    portfolio_strength: context.path_readiness.portfolio_strength,
    skill_gaps: context.path_readiness.skill_gaps,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for application readiness.

STUDENT CONTEXT:
- Application readiness: ${analytics.application_readiness}
- Readiness band: ${context.decision_profile.application_readiness_band}
- Portfolio strength: ${context.path_readiness.portfolio_strength}
- Skill gaps: ${context.path_readiness.skill_gaps.join(', ')}
- Readiness score: ${analytics.indices.application_readiness_score}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess application materials readiness
- Consider portfolio, skills, experience
- Provide actionable advice for improvement
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their application readiness",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for applications"],
    "what_to_be_mindful_of": ["2-4 bullet points about application considerations"],
    "how_it_can_evolve": ["2-4 bullet points about how to improve readiness"]
  }
}`;

  const fallbackSummary = analytics.application_readiness;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.application_readiness],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your application materials readiness'],
    what_to_be_mindful_of: ['Strong applications require preparation'],
    how_it_can_evolve: ['Build portfolio, gain experience, develop skills, prepare materials'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate research vs industry clarity description
 */
async function generateResearchVsIndustryDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    research_vs_industry_clarity: analytics.indices.research_vs_industry_clarity,
    research_vs_industry_band: context.commitment_clarity.research_vs_industry_band,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for research vs industry clarity.

STUDENT CONTEXT:
- Research vs industry: ${analytics.research_vs_industry_clarity}
- Preference band: ${context.commitment_clarity.research_vs_industry_band}
- Clarity score: ${analytics.indices.research_vs_industry_clarity}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Help clarify research vs industry preference
- Provide guidance based on preference
- Consider Indian context: research opportunities vs industry jobs
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their research vs industry clarity",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this preference means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for career paths"],
    "what_to_be_mindful_of": ["2-4 bullet points about preference considerations"],
    "how_it_can_evolve": ["2-4 bullet points about how to gain clarity"]
  }
}`;

  const fallbackSummary = analytics.research_vs_industry_clarity;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.research_vs_industry_clarity],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your research vs industry preference'],
    what_to_be_mindful_of: ['Consider both paths before deciding'],
    how_it_can_evolve: ['Try research projects and industry internships'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate geographic mobility description
 */
async function generateGeographicMobilityDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    geographic_flexibility_score: analytics.indices.geographic_flexibility_score,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for geographic mobility.

STUDENT CONTEXT:
- Geographic mobility: ${analytics.geographic_mobility}
- Flexibility score: ${analytics.indices.geographic_flexibility_score}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess location flexibility
- Consider how it affects opportunities
- Provide guidance on location constraints
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their geographic mobility",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this mobility level means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests for opportunities"],
    "what_to_be_mindful_of": ["2-4 bullet points about location considerations"],
    "how_it_can_evolve": ["2-4 bullet points about mobility options"]
  }
}`;

  const fallbackSummary = analytics.geographic_mobility;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.geographic_mobility],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your location flexibility'],
    what_to_be_mindful_of: ['Location affects opportunities'],
    how_it_can_evolve: ['Consider remote options or local opportunities'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate decision anxiety description
 */
async function generateDecisionAnxietyDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    clarity_band: context.decision_anxiety.clarity_band,
    primary_worries: context.decision_anxiety.primary_worries,
    time_pressure_level: context.decision_anxiety.time_pressure_level,
    support_system_strength: context.decision_anxiety.support_system_strength,
  };

  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for decision anxiety.

STUDENT CONTEXT:
- Decision anxiety: ${analytics.decision_anxiety}
- Clarity band: ${context.decision_anxiety.clarity_band}
- Primary worries: ${context.decision_anxiety.primary_worries.join(', ')}
- Time pressure: ${context.decision_anxiety.time_pressure_level}
- Support system: ${context.decision_anxiety.support_system_strength}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be empathetic about anxiety
- Normalize decision-making challenges
- Provide support and guidance
- Use simple, clear English
- Be encouraging

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their decision anxiety",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining what this anxiety level means"],
    "who_typically_shows_this": ["2-4 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-4 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-4 bullet points about managing anxiety"],
    "how_it_can_evolve": ["2-4 bullet points about gaining clarity"]
  }
}`;

  const fallbackSummary = analytics.decision_anxiety;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.decision_anxiety],
    who_typically_shows_this: ['Year 3 mathematics students facing decisions'],
    what_it_typically_indicates: ['Decision-making is challenging but normal'],
    what_to_be_mindful_of: ['Anxiety is temporary, decisions can be adjusted'],
    how_it_can_evolve: ['Gather information, seek support, make informed choices'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true);
}

/**
 * Generate JAM/NET readiness description (Enhanced Analytics)
 */
async function generateJamNetReadinessDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const { jam_net_readiness } = analytics.indices;
  
  // Math injection: All calculations already done
  const calculatedData = {
    jam_readiness_score: jam_net_readiness.jam_readiness_score,
    net_readiness_score: jam_net_readiness.net_readiness_score,
    overall_readiness: jam_net_readiness.overall_readiness,
    jam_confidence_tier: jam_net_readiness.jam_confidence_tier,
    net_confidence_tier: jam_net_readiness.net_confidence_tier,
  };
  
  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for JAM/NET readiness.

STUDENT CONTEXT:
- Overall readiness: ${jam_net_readiness.overall_readiness}
- JAM readiness: ${jam_net_readiness.jam_readiness_score}/100
- NET readiness: ${jam_net_readiness.net_readiness_score}/100
- JAM confidence: ${jam_net_readiness.jam_confidence_tier}
- NET confidence: ${jam_net_readiness.net_confidence_tier}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Provide realistic assessment of exam chances
- Consider both JAM and NET separately
- Give actionable preparation advice
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their JAM/NET readiness",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining readiness"],
    "who_typically_shows_this": ["2-4 bullet points"],
    "what_it_typically_indicates": ["2-4 bullet points"],
    "what_to_be_mindful_of": ["2-4 bullet points"],
    "how_it_can_evolve": ["2-4 bullet points"]
  }
}`;

  const fallbackSummary = `JAM readiness: ${jam_net_readiness.jam_readiness_score}%, NET readiness: ${jam_net_readiness.net_readiness_score}% - ${jam_net_readiness.overall_readiness}`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [`JAM readiness: ${jam_net_readiness.jam_readiness_score}%`, `NET readiness: ${jam_net_readiness.net_readiness_score}%`],
    who_typically_shows_this: ['Year 3 mathematics students preparing for competitive exams'],
    what_it_typically_indicates: ['Your preparation level for JAM and NET'],
    what_to_be_mindful_of: ['Consistent preparation is key'],
    how_it_can_evolve: ['Increase study hours, practice mock tests, strengthen fundamentals'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true);
}

/**
 * Generate application portfolio description (Enhanced Analytics)
 */
async function generateApplicationPortfolioDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const { application_portfolio } = analytics.indices;
  
  // Math injection: All calculations already done
  const calculatedData = {
    portfolio_strength_score: application_portfolio.portfolio_strength_score,
    portfolio_band: application_portfolio.portfolio_band,
    project_types: application_portfolio.project_types,
    github_presence: application_portfolio.github_presence,
    skill_gaps: application_portfolio.skill_gaps,
  };
  
  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for application portfolio.

STUDENT CONTEXT:
- Portfolio strength: ${application_portfolio.portfolio_band}
- Portfolio score: ${application_portfolio.portfolio_strength_score}/100
- Project types: ${application_portfolio.project_types.join(', ')}
- GitHub presence: ${application_portfolio.github_presence}
- Skill gaps: ${application_portfolio.skill_gaps.join(', ') || 'None identified'}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess portfolio completeness
- Identify skill gaps
- Provide actionable advice for improvement
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their application portfolio",
  "structured": {
    "what_this_means": ["3-5 bullet points explaining portfolio status"],
    "who_typically_shows_this": ["2-4 bullet points"],
    "what_it_typically_indicates": ["2-4 bullet points"],
    "what_to_be_mindful_of": ["2-4 bullet points"],
    "how_it_can_evolve": ["2-4 bullet points"]
  }
}`;

  const fallbackSummary = `Portfolio strength: ${application_portfolio.portfolio_band} (${application_portfolio.portfolio_strength_score}%)`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [`Portfolio is ${application_portfolio.portfolio_band}`, `Project types: ${application_portfolio.project_types.join(', ')}`],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your application portfolio completeness'],
    what_to_be_mindful_of: application_portfolio.skill_gaps.length > 0 ? [`Address skill gaps: ${application_portfolio.skill_gaps.join(', ')}`] : ['Continue building portfolio'],
    how_it_can_evolve: ['Add more projects, build skills, create GitHub presence'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate financial feasibility description (Enhanced Analytics)
 */
async function generateFinancialFeasibilityDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const { financial_feasibility_analysis } = analytics.indices;
  
  // Math injection: All calculations already done
  const calculatedData = {
    pg_financial_feasibility: financial_feasibility_analysis.pg_financial_feasibility,
    loan_impact: financial_feasibility_analysis.loan_impact,
    income_urgency_level: financial_feasibility_analysis.income_urgency_level,
    family_support_level: financial_feasibility_analysis.family_support_level,
    risk_tolerance: financial_feasibility_analysis.risk_tolerance,
  };
  
  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for financial feasibility.

STUDENT CONTEXT:
- PG feasibility: ${financial_feasibility_analysis.pg_financial_feasibility}
- Loan impact: ${financial_feasibility_analysis.loan_impact}
- Income urgency: ${financial_feasibility_analysis.income_urgency_level}
- Family support: ${financial_feasibility_analysis.family_support_level}
- Risk tolerance: ${financial_feasibility_analysis.risk_tolerance}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be realistic about financial constraints
- Provide honest assessment
- Consider Indian context
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of financial feasibility",
  "structured": {
    "what_this_means": ["3-5 bullet points"],
    "who_typically_shows_this": ["2-4 bullet points"],
    "what_it_typically_indicates": ["2-4 bullet points"],
    "what_to_be_mindful_of": ["2-4 bullet points"],
    "how_it_can_evolve": ["2-4 bullet points"]
  }
}`;

  const fallbackSummary = `Financial feasibility: ${financial_feasibility_analysis.pg_financial_feasibility} - ${financial_feasibility_analysis.income_urgency_level} income urgency`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [`PG feasibility: ${financial_feasibility_analysis.pg_financial_feasibility}`, `Income urgency: ${financial_feasibility_analysis.income_urgency_level}`],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your financial feasibility for post-graduation'],
    what_to_be_mindful_of: ['Financial constraints affect career choices'],
    how_it_can_evolve: ['Explore scholarships, stipends, financial aid options'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true);
}

/**
 * Generate decision clarity description (Enhanced Analytics)
 */
async function generateDecisionClarityDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const { decision_clarity_analysis } = analytics.indices;
  
  // Math injection: All calculations already done
  const calculatedData = {
    clarity_score: decision_clarity_analysis.clarity_score,
    clarity_band: decision_clarity_analysis.clarity_band,
    primary_worries: decision_clarity_analysis.primary_worries,
    time_pressure_level: decision_clarity_analysis.time_pressure_level,
    decision_paralysis_level: decision_clarity_analysis.decision_paralysis_level,
    support_system_strength: decision_clarity_analysis.support_system_strength,
  };
  
  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for decision clarity.

STUDENT CONTEXT:
- Clarity band: ${decision_clarity_analysis.clarity_band}
- Clarity score: ${decision_clarity_analysis.clarity_score}/100
- Primary worries: ${decision_clarity_analysis.primary_worries.join(', ')}
- Time pressure: ${decision_clarity_analysis.time_pressure_level}
- Decision paralysis: ${decision_clarity_analysis.decision_paralysis_level}
- Support system: ${decision_clarity_analysis.support_system_strength}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be empathetic
- Normalize decision challenges
- Provide support
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of decision clarity",
  "structured": {
    "what_this_means": ["3-5 bullet points"],
    "who_typically_shows_this": ["2-4 bullet points"],
    "what_it_typically_indicates": ["2-4 bullet points"],
    "what_to_be_mindful_of": ["2-4 bullet points"],
    "how_it_can_evolve": ["2-4 bullet points"]
  }
}`;

  const fallbackSummary = `Decision clarity: ${decision_clarity_analysis.clarity_band} (${decision_clarity_analysis.clarity_score}%)`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [`Clarity level: ${decision_clarity_analysis.clarity_band}`, `Primary worries: ${decision_clarity_analysis.primary_worries.join(', ')}`],
    who_typically_shows_this: ['Year 3 mathematics students facing decisions'],
    what_it_typically_indicates: ['Your decision-making clarity'],
    what_to_be_mindful_of: ['Decision-making is a process'],
    how_it_can_evolve: ['Seek guidance, explore options, gather information'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true);
}

/**
 * Generate path readiness description (Enhanced Analytics)
 */
async function generatePathReadinessDescription(
  analytics: BScMathY3Analytics,
  context: BScMathY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  const { path_readiness } = analytics.indices;
  
  // Math injection: All calculations already done
  const calculatedData = {
    overall_transition_readiness: path_readiness.overall_transition_readiness,
    msc_readiness_score: path_readiness.msc_readiness_score,
    phd_readiness_score: path_readiness.phd_readiness_score,
    industry_readiness_score: path_readiness.industry_readiness_score,
    teaching_readiness_score: path_readiness.teaching_readiness_score,
  };
  
  const prompt = `You are an expert career advisor for B.Sc Mathematics Year 3 students in India. Generate a structured description for path readiness (M.Sc, PhD, Industry, Teaching).

STUDENT CONTEXT:
- Overall transition readiness: ${path_readiness.overall_transition_readiness}
- M.Sc readiness: ${path_readiness.msc_readiness_score}/100
- PhD readiness: ${path_readiness.phd_readiness_score}/100
- Industry readiness: ${path_readiness.industry_readiness_score}/100
- Teaching readiness: ${path_readiness.teaching_readiness_score}/100

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess readiness for different paths
- Provide realistic assessment
- Give actionable advice
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of path readiness",
  "structured": {
    "what_this_means": ["3-5 bullet points"],
    "who_typically_shows_this": ["2-4 bullet points"],
    "what_it_typically_indicates": ["2-4 bullet points"],
    "what_to_be_mindful_of": ["2-4 bullet points"],
    "how_it_can_evolve": ["2-4 bullet points"]
  }
}`;

  const fallbackSummary = `Overall readiness: ${path_readiness.overall_transition_readiness} - M.Sc: ${path_readiness.msc_readiness_score}%, PhD: ${path_readiness.phd_readiness_score}%, Industry: ${path_readiness.industry_readiness_score}%, Teaching: ${path_readiness.teaching_readiness_score}%`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `M.Sc readiness: ${path_readiness.msc_readiness_score}%`,
      `PhD readiness: ${path_readiness.phd_readiness_score}%`,
      `Industry readiness: ${path_readiness.industry_readiness_score}%`,
      `Teaching readiness: ${path_readiness.teaching_readiness_score}%`,
    ],
    who_typically_shows_this: ['Year 3 mathematics students'],
    what_it_typically_indicates: ['Your readiness for different career paths'],
    what_to_be_mindful_of: ['Different paths require different preparation'],
    how_it_can_evolve: ['Build skills, gain experience, prepare applications'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Main function to generate all AI descriptions
 */
export async function generateBScMathY3AIDescriptions(
  analytics: BScMathY3Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<BScMathY3AIDescriptions> {
  const context = buildBScMathY3AIContext(analytics, profile);

  // Generate all primary descriptions in parallel
  const [
    specialization_clarity,
    competitive_exam_readiness,
    financial_reality,
    career_commitment,
    application_readiness,
    research_vs_industry_clarity,
    geographic_mobility,
    decision_anxiety,
  ] = await Promise.all([
    generateSpecializationClarityDescription(analytics, context),
    generateCompetitiveExamReadinessDescription(analytics, context),
    generateFinancialRealityDescription(analytics, context),
    generateCareerCommitmentDescription(analytics, context),
    generateApplicationReadinessDescription(analytics, context),
    generateResearchVsIndustryDescription(analytics, context),
    generateGeographicMobilityDescription(analytics, context),
    generateDecisionAnxietyDescription(analytics, context),
  ]);

  // Generate enhanced analytics descriptions in parallel
  const [
    jam_net_readiness,
    application_portfolio,
    financial_feasibility,
    decision_clarity,
    path_readiness,
  ] = await Promise.all([
    generateJamNetReadinessDescription(analytics, context),
    generateApplicationPortfolioDescription(analytics, context),
    generateFinancialFeasibilityDescription(analytics, context),
    generateDecisionClarityDescription(analytics, context),
    generatePathReadinessDescription(analytics, context),
  ]);

  return {
    specialization_clarity,
    competitive_exam_readiness,
    financial_reality,
    career_commitment,
    application_readiness,
    research_vs_industry_clarity,
    geographic_mobility,
    decision_anxiety,
    jam_net_readiness,
    application_portfolio,
    financial_feasibility,
    decision_clarity,
    path_readiness,
  };
}

