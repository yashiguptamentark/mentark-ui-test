/**
 * B.Sc Physics Year 3 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Physics Year 3 analytics.
 * Enhanced with: Parallel execution, Math injection, Schema validation, Consensus for critical
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
 * 
 * Year 3 Framing: Decision & Commitment - "What am I? What do I want? What can I do?"
 */

import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { BScPhysicsY3Analytics } from '../analytics/bsc-physics-y3-analytics';
import { buildBScPhysicsY3AIContext, BScPhysicsY3AIContext } from './bscPhysicsY3AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { validateAndRepair } from './repairAgent';
import { StructuredDescriptionSchema } from './schemas/analytics-schemas';
import { logger } from '../utils/logger';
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

export interface BScPhysicsY3AIDescriptions {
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
  jam_gate_readiness: {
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
 * Helper function to generate structured descriptions for Year 3 with parallel execution, validation, and repair.
 */
async function generateStructuredDescriptionWithValidationY3(
  prompt: string,
  analytics: BScPhysicsY3Analytics, // Analytics for math injection
  context: BScPhysicsY3AIContext, // Context for math injection
  fallbackSummary: string,
  fallbackStructured: StructuredDescription,
  isCritical: boolean = false // Flag to use consensus for critical decisions
): Promise<{ summary: string; structured: StructuredDescription }> {
  try {
    const gateway = new AIGateway();
    
    // Parallel execution: Primary (gpt-4o) + Backup (gemini-2.5-pro) for Year 3
    const tasks: Array<ParallelTask<string>> = [
      {
        name: 'gpt-4o',
        execute: async () => {
          const response = await gateway.callAI({
            role: 'narrative',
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
            role: 'narrative',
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
    logger.warn('[bscPhysicsY3AI] Failed to generate structured description', { error: (e as Error).message });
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
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateSpecializationClarityDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    specialization_clarity_score: analytics.indices.specialization_clarity_score,
    specialization_clarity_band: context.decision_profile.specialization_clarity_band,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for specialization clarity.

**Assessment Context:**
This analysis is based on a comprehensive 50-question assessment covering specialization clarity, competitive exam readiness (JAM/GATE), financial reality, career commitment, application readiness, research vs industry clarity, geographic mobility, and decision anxiety.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- This is Year 3 - student needs to make decisions about specialization
- Be direct and honest about clarity level
- Provide actionable guidance based on clarity
- Consider Indian context: IITs, IISERs, NITs, state universities
- Use simple, clear English
- Be supportive but realistic

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their specialization clarity (decision-focused)",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this clarity level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for next steps"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to consider"],
    "how_it_can_evolve": ["2-3 bullet points about how to gain clarity"]
  }
}`;

  const fallbackSummary = analytics.specialization_clarity;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.specialization_clarity],
    who_typically_shows_this: ['Year 3 physics students'],
    what_it_typically_indicates: ['Your specialization clarity level'],
    what_to_be_mindful_of: ['Consider your interests and career goals'],
    how_it_can_evolve: ['Explore different areas through projects and courses'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate competitive exam readiness description
 * Enhanced with parallel execution, schema validation, and CONSENSUS (critical for JAM/GATE)
 */
async function generateCompetitiveExamReadinessDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    competitive_readiness_score: analytics.indices.competitive_readiness_score,
    competitive_readiness_band: context.decision_profile.competitive_readiness_band,
    jam_confidence_tier: context.path_readiness.jam_confidence_tier,
    gate_confidence_tier: context.path_readiness.gate_confidence_tier,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for competitive exam readiness (JAM/GATE).

**Assessment Context:**
This analysis is based on a comprehensive 50-question assessment covering specialization clarity, competitive exam readiness (JAM/GATE), financial reality, career commitment, application readiness, research vs industry clarity, geographic mobility, and decision anxiety.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be realistic about exam preparation status
- Provide honest assessment of chances
- Consider Indian competitive exam context
- Give actionable advice for improvement
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their competitive exam readiness",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for JAM/GATE"],
    "what_to_be_mindful_of": ["2-3 bullet points about things to consider"],
    "how_it_can_evolve": ["2-3 bullet points about how to improve readiness"]
  }
}`;

  const fallbackSummary = analytics.competitive_exam_readiness;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.competitive_exam_readiness],
    who_typically_shows_this: ['Year 3 physics students preparing for JAM/GATE'],
    what_it_typically_indicates: ['Your exam preparation status'],
    what_to_be_mindful_of: ['Focus on consistent preparation'],
    how_it_can_evolve: ['Improve through regular practice and mock tests'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true); // Use consensus for critical
}

/**
 * Generate financial reality description
 * Enhanced with parallel execution, schema validation, and CONSENSUS (critical decision)
 */
async function generateFinancialRealityDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    financial_feasibility_score: analytics.indices.financial_feasibility_score,
    financial_feasibility_band: context.decision_profile.financial_feasibility_band,
    pg_financial_feasibility: context.financial_reality.pg_financial_feasibility,
    family_support_level: context.financial_reality.family_support_level,
    income_urgency_level: context.financial_reality.income_urgency_level,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for financial reality.

**Assessment Context:**
This analysis is based on a comprehensive 50-question assessment covering specialization clarity, competitive exam readiness (JAM/GATE), financial reality, career commitment, application readiness, research vs industry clarity, geographic mobility, and decision anxiety.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Be honest and realistic about financial constraints
- Consider Indian middle-class financial context
- Provide practical alternatives
- Use simple, clear English
- Be empathetic but direct

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their financial reality",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this financial situation means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for career paths"],
    "what_to_be_mindful_of": ["2-3 bullet points about financial considerations"],
    "how_it_can_evolve": ["2-3 bullet points about financial planning options"]
  }
}`;

  const fallbackSummary = analytics.financial_reality;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.financial_reality],
    who_typically_shows_this: ['Year 3 physics students'],
    what_it_typically_indicates: ['Your financial situation'],
    what_to_be_mindful_of: ['Consider financial constraints in decisions'],
    how_it_can_evolve: ['Explore scholarships, part-time work, or job-first paths'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true); // Use consensus for critical
}

/**
 * Generate career commitment description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateCareerCommitmentDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    career_commitment_score: analytics.indices.career_commitment_score,
    career_commitment_band: context.decision_profile.career_commitment_band,
    physics_identity_strength: context.commitment_clarity.physics_identity_strength,
    pivot_openness: context.commitment_clarity.pivot_openness,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for career commitment.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess commitment level honestly
- Consider pivot options if commitment is low
- Provide guidance based on commitment level
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their career commitment",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this commitment level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for career paths"],
    "what_to_be_mindful_of": ["2-3 bullet points about commitment considerations"],
    "how_it_can_evolve": ["2-3 bullet points about commitment development"]
  }
}`;

  const fallbackSummary = analytics.career_commitment;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.career_commitment],
    who_typically_shows_this: ['Year 3 physics students'],
    what_it_typically_indicates: ['Your commitment to physics'],
    what_to_be_mindful_of: ['Consider your true interests'],
    how_it_can_evolve: ['Explore both physics and pivot options'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate application readiness description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateApplicationReadinessDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    application_readiness_score: analytics.indices.application_readiness_score,
    application_readiness_band: context.decision_profile.application_readiness_band,
    portfolio_strength: context.path_readiness.portfolio_strength,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for application readiness.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Assess portfolio and skills honestly
- Provide actionable steps to improve
- Consider what's needed for M.Sc/M.Tech applications
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their application readiness",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this readiness level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for applications"],
    "what_to_be_mindful_of": ["2-3 bullet points about application considerations"],
    "how_it_can_evolve": ["2-3 bullet points about how to improve readiness"]
  }
}`;

  const fallbackSummary = analytics.application_readiness;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.application_readiness],
    who_typically_shows_this: ['Year 3 physics students'],
    what_it_typically_indicates: ['Your application readiness'],
    what_to_be_mindful_of: ['Build portfolio and skills'],
    how_it_can_evolve: ['Complete projects, build GitHub, gain experience'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate research vs industry clarity description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateResearchVsIndustryDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    research_vs_industry_clarity_score: analytics.indices.research_vs_industry_clarity,
    research_vs_industry_band: context.commitment_clarity.research_vs_industry_band,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for research vs industry clarity.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

CRITICAL RULES (Year 3 - Decision Focus):
- Help clarify research vs industry preference
- Provide guidance based on preference
- Consider Indian context: research vs industry opportunities
- Use simple, clear English

Generate a JSON object with this exact structure:
{
  "summary": "One-sentence summary of their research vs industry clarity",
  "structured": {
    "what_this_means": ["3-4 bullet points explaining what this preference means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for career paths"],
    "what_to_be_mindful_of": ["2-3 bullet points about preference considerations"],
    "how_it_can_evolve": ["2-3 bullet points about how to gain clarity"]
  }
}`;

  const fallbackSummary = analytics.research_vs_industry_clarity;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.research_vs_industry_clarity],
    who_typically_shows_this: ['Year 3 physics students'],
    what_it_typically_indicates: ['Your research vs industry preference'],
    what_to_be_mindful_of: ['Consider both paths'],
    how_it_can_evolve: ['Try research projects and industry internships'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate geographic mobility description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
async function generateGeographicMobilityDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    geographic_flexibility_score: analytics.indices.geographic_flexibility_score,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for geographic mobility.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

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
    "what_this_means": ["3-4 bullet points explaining what this mobility level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests for opportunities"],
    "what_to_be_mindful_of": ["2-3 bullet points about location considerations"],
    "how_it_can_evolve": ["2-3 bullet points about mobility options"]
  }
}`;

  const fallbackSummary = analytics.geographic_mobility;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.geographic_mobility],
    who_typically_shows_this: ['Year 3 physics students'],
    what_it_typically_indicates: ['Your location flexibility'],
    what_to_be_mindful_of: ['Location affects opportunities'],
    how_it_can_evolve: ['Consider remote options or local opportunities'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, false);
}

/**
 * Generate decision anxiety description
 * Enhanced with parallel execution, schema validation, and CONSENSUS (critical - needs empathy)
 */
async function generateDecisionAnxietyDescription(
  analytics: BScPhysicsY3Analytics,
  context: BScPhysicsY3AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    decision_confidence_score: analytics.indices.decision_confidence_score,
    decision_confidence_band: context.decision_profile.decision_confidence_band,
    time_pressure_level: context.decision_anxiety.time_pressure_level,
    support_system_strength: context.decision_anxiety.support_system_strength,
  };

  const prompt = `You are an expert career advisor for B.Sc Physics Year 3 students in India. Generate a structured description for decision anxiety.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString(context.profile)}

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
    "what_this_means": ["3-4 bullet points explaining what this anxiety level means"],
    "who_typically_shows_this": ["2-3 bullet points describing typical Year 3 patterns"],
    "what_it_typically_indicates": ["2-3 bullet points about what this suggests"],
    "what_to_be_mindful_of": ["2-3 bullet points about managing anxiety"],
    "how_it_can_evolve": ["2-3 bullet points about gaining clarity"]
  }
}`;

  const fallbackSummary = analytics.decision_anxiety;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [analytics.decision_anxiety],
    who_typically_shows_this: ['Year 3 physics students facing decisions'],
    what_it_typically_indicates: ['Your decision-making state'],
    what_to_be_mindful_of: ['Anxiety is normal in Year 3'],
    how_it_can_evolve: ['Seek guidance, explore options, take time'],
  };

  return generateStructuredDescriptionWithValidationY3(prompt, analytics, context, fallbackSummary, fallbackStructured, true); // Use consensus for critical
}

/**
 * Main function to generate all AI descriptions
 */
export async function generateBScPhysicsY3AIDescriptions(
  analytics: BScPhysicsY3Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<BScPhysicsY3AIDescriptions> {
  const context = buildBScPhysicsY3AIContext(analytics, profile);

  // Generate all descriptions in parallel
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

  // Generate enhanced analytics descriptions
  const jam_gate_readiness = await generateCompetitiveExamReadinessDescription(analytics, context);
  const application_portfolio = await generateApplicationReadinessDescription(analytics, context);
  const financial_feasibility = await generateFinancialRealityDescription(analytics, context);
  const decision_clarity = await generateDecisionAnxietyDescription(analytics, context);

  return {
    specialization_clarity,
    competitive_exam_readiness,
    financial_reality,
    career_commitment,
    application_readiness,
    research_vs_industry_clarity,
    geographic_mobility,
    decision_anxiety,
    jam_gate_readiness,
    application_portfolio,
    financial_feasibility,
    decision_clarity,
  };
}

