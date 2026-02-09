/**
 * B.Sc Mathematics Year 2 AI Language Layer
 * Generates AI-powered descriptions for Year 2 analytics (8 primary cards)
 * Focus: Specialization Discovery, Research Readiness, Computational Skills,
 *        Competitive Positioning, Financial Planning, Career Clarity,
 *        Skill Building Momentum, Mentorship & Guidance
 */

import { AIGateway } from '../orchestration/aiGateway';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import type { BScMathY2AIContext } from './bscMathY2AIContextBuilder';
import type { BScMathY2Analytics } from '../analytics/bsc-math-y2-analytics';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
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

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScMathY2AIDescriptions {
  // 8 Primary Card Descriptions
  specialization_discovery: {
    summary: string;
    structured: StructuredDescription;
  };
  research_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  computational_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  competitive_positioning: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_planning: {
    summary: string;
    structured: StructuredDescription;
  };
  career_path_clarity: {
    summary: string;
    structured: StructuredDescription;
  };
  skill_building_momentum: {
    summary: string;
    structured: StructuredDescription;
  };
  mentorship_guidance: {
    summary: string;
    structured: StructuredDescription;
  };
  
  // Career Recommendations (Top 3)
  career_recommendations: Array<{
    path: string;
    structured: StructuredDescription;
    strengths: string[];
    considerations: string[];
    prerequisites: string[];
    financial_implications: string;
  }>;
  
  // Focus Areas (Top 3)
  focus_areas: Array<{
    area: string;
    description: string;
    rationale: string;
    action_items: string[];
  }>;
}

// =====================================================
// VALIDATION LAYERS
// =====================================================

interface StructuredDescriptionCandidate {
  what_this_means?: unknown;
  who_typically_shows_this?: unknown;
  what_it_typically_indicates?: unknown;
  what_to_be_mindful_of?: unknown;
  how_it_can_evolve?: unknown;
}

function validateStructuredDescription(data: unknown): data is StructuredDescription {
  if (!data || typeof data !== 'object') return false;
  
  const candidate = data as StructuredDescriptionCandidate;
  const requiredFields: (keyof StructuredDescription)[] = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(candidate[field]) || candidate[field].length === 0) {
      return false;
    }
    if (!candidate[field].every((item: unknown) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

// =====================================================
// POST-PROCESSING FILTERS
// =====================================================

function filterStructuredDescription(
  description: StructuredDescription,
  context: BScMathY2AIContext
): StructuredDescription {
  const filtered = { ...description };
  
  // Year 2 specific: Moderate urgency but emphasize planning and exploration
  const urgencyKeywords = [
    'you must immediately',
    'you should immediately',
    'urgently',
    'right now',
    'hurry up',
    'time is running out',
  ];

  filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.map(item => {
    let cleaned = item;
    urgencyKeywords.forEach(keyword => {
      cleaned = cleaned.replace(new RegExp(keyword, 'gi'), '');
    });
    return cleaned.trim();
  });

  return filtered;
}

// =====================================================
// HELPER FUNCTION FOR PARALLEL EXECUTION WITH SCHEMA VALIDATION
// =====================================================

/**
 * Helper function to generate structured descriptions with parallel execution and schema validation
 */
async function generateStructuredDescriptionWithValidation(
  prompt: string,
  context: BScMathY2AIContext,
  fallbackSummary: string,
  fallbackStructured: StructuredDescription
): Promise<{ summary: string; structured: StructuredDescription }> {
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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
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
    
    const filtered = filterStructuredDescription(parsed.structured, context);
    
    return {
      summary: parsed.summary || fallbackSummary,
      structured: filtered,
    };
  } catch (e) {
    logger.warn('Failed to generate structured description', { error: (e as Error).message });
    return {
      summary: fallbackSummary,
      structured: fallbackStructured,
    };
  }
}

// =====================================================
// PRIMARY CARD DESCRIPTION GENERATORS (8 Cards)
// =====================================================

/**
 * Generate Specialization Discovery Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateSpecializationDiscoveryDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.specialization_discovery_card.score,
    band: context.specialization_discovery_card.band,
    specialization_clarity: context.specialization_discovery_card.specialization_clarity,
    pure_applied_orientation: context.specialization_discovery_card.pure_applied_orientation,
    top_branches: context.specialization_discovery_card.top_branches,
  };

  const prompt = `You are an expert mathematics advisor helping B.Sc Mathematics Year 2 students discover their specialization interests.

**Assessment Context:**
This analysis is based on a comprehensive 40-question assessment covering specialization discovery, research readiness, computational skills, competitive positioning, financial planning, career clarity, skill building momentum, and mentorship seeking.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Specialization Discovery" description that:
1. Assesses their clarity about specialization direction
2. Identifies their top branch interests (${context.specialization_discovery_card.top_branches.join(', ')})
3. Explains the pure vs applied mathematics distinction and where they fit
4. Provides guidance on exploring different branches
5. Uses encouraging, exploratory language

**Current Score:** ${context.specialization_discovery_card.score}/100
**Band:** ${context.specialization_discovery_card.band}
**Specialization Clarity:** ${context.specialization_discovery_card.specialization_clarity}
**Pure/Applied Orientation:** ${context.specialization_discovery_card.pure_applied_orientation}

**Tone:** Encouraging, exploratory, developmental
**Length:** Summary: 100-150 words, Structured: 5-7 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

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
            model: 'gpt-4o-mini',
            role: 'narrative',
          });
          return response.content || '';
        },
      },
    ];

    const result = await executeParallel(tasks, 'race');
    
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
    
    const filtered = filterStructuredDescription(parsed.structured, context);
    
    return {
      summary: parsed.summary || '',
      structured: filtered,
    };
  } catch (e) {
    logger.warn('Failed to generate Specialization Discovery AI description', { error: (e as Error).message });
    // Fallback
    return {
      summary: `Your specialization clarity is ${context.specialization_discovery_card.band}. Focus on exploring different branches to find your interest.`,
      structured: {
        what_this_means: [
          `Your clarity about which branch of mathematics to pursue is ${context.specialization_discovery_card.band}`,
          `You show interest in ${context.specialization_discovery_card.top_branches.join(', ')}`,
          `Your orientation leans towards ${context.specialization_discovery_card.pure_applied_orientation} mathematics`,
        ],
        who_typically_shows_this: [
          'Students in Year 2 who are still exploring different areas',
          'Students who enjoy multiple branches of mathematics',
        ],
        what_it_typically_indicates: [
          'This is normal for Year 2 - specialization clarity develops over time',
          'Exploration is valuable - don\'t rush the decision',
        ],
        what_to_be_mindful_of: [
          'Avoid choosing too quickly without exploring enough',
          'Don\'t let uncertainty prevent you from trying new areas',
        ],
        how_it_can_evolve: [
          'As you take more advanced courses, your interests will clarify',
          'Talking to professors and reading papers helps narrow focus',
        ],
      },
    };
  }
}

/**
 * Generate Research Readiness Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateResearchReadinessDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.research_readiness_card.score,
    band: context.research_readiness_card.band,
    engagement_level: context.research_readiness_card.engagement_level,
    project_experience: context.research_readiness_card.project_experience,
    mentorship_activity: context.research_readiness_card.mentorship_activity,
    masters_intention_strength: context.research_readiness.masters_intention_strength,
  };

  const prompt = `You are a senior mathematics professor guiding B.Sc Mathematics Year 2 students on research readiness.

**Assessment Context:**
This analysis is based on a comprehensive 40-question assessment covering specialization discovery, research readiness, computational skills, competitive positioning, financial planning, career clarity, skill building momentum, and mentorship seeking.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Research Readiness" description that:
1. Assesses their readiness for research work and M.Sc/PhD
2. Evaluates their research engagement, project experience, and mentorship seeking
3. Provides guidance on building research skills
4. Addresses the academic path commitment
5. Uses professorial, mentoring tone

**Current Score:** ${context.research_readiness_card.score}/100
**Band:** ${context.research_readiness_card.band}
**Engagement Level:** ${context.research_readiness_card.engagement_level}
**Project Experience:** ${context.research_readiness_card.project_experience}
**Mentorship Activity:** ${context.research_readiness_card.mentorship_activity}
**Masters Intention:** ${context.research_readiness.masters_intention_strength}/100

**Tone:** Professorial, mentoring, supportive
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

  const fallbackSummary = `Your research readiness is ${context.research_readiness_card.band}. Building research skills takes time.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your readiness for research work is ${context.research_readiness_card.band}`,
      `Your engagement level is ${context.research_readiness_card.engagement_level}`,
      `Your project experience is ${context.research_readiness_card.project_experience}`,
    ],
    who_typically_shows_this: [
      'Year 2 students exploring research opportunities',
      'Students considering M.Sc or PhD paths',
    ],
    what_it_typically_indicates: [
      'Research readiness develops gradually over time',
      'Early engagement with projects and papers helps build skills',
    ],
    what_to_be_mindful_of: [
      'Don\'t wait until Year 3 to start building research skills',
      'Seek mentorship early - professors appreciate proactive students',
    ],
    how_it_can_evolve: [
      'With consistent engagement, research readiness improves',
      'Project work and paper reading build essential skills',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

/**
 * Generate Computational Readiness Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateComputationalReadinessDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.computational_readiness_card.score,
    band: context.computational_readiness_card.band,
    coding_proficiency: context.computational_readiness_card.coding_proficiency,
    tools_count: context.computational_readiness_card.tools_count,
    portfolio_status: context.computational_readiness_card.portfolio_status,
  };

  const prompt = `You are a computational mathematician and educator helping B.Sc Mathematics Year 2 students build computational skills.

**Assessment Context:**
This analysis is based on a comprehensive 40-question assessment covering specialization discovery, research readiness, computational skills, competitive positioning, financial planning, career clarity, skill building momentum, and mentorship seeking.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Computational Readiness" description that:
1. Assesses their coding proficiency and tool familiarity
2. Evaluates their portfolio development and skill building momentum
3. Explains why computational skills matter for modern mathematics careers
4. Provides guidance on building computational skills
5. Uses practical, skill-building language

**Current Score:** ${context.computational_readiness_card.score}/100
**Band:** ${context.computational_readiness_card.band}
**Coding Proficiency:** ${context.computational_readiness_card.coding_proficiency}
**Tools Familiarity:** ${context.computational_readiness_card.tools_count} tools
**Portfolio Status:** ${context.computational_readiness_card.portfolio_status}

**Tone:** Practical, skill-focused, encouraging
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

  const fallbackSummary = `Your computational skills are ${context.computational_readiness_card.band}. Building programming skills is essential for modern mathematics.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your computational readiness is ${context.computational_readiness_card.band}`,
      `You're familiar with ${context.computational_readiness_card.tools_count} computational tools`,
      `Your portfolio status is ${context.computational_readiness_card.portfolio_status}`,
    ],
    who_typically_shows_this: [
      'Year 2 students building computational skills',
      'Students interested in applied mathematics or data science',
    ],
    what_it_typically_indicates: [
      'Computational skills are increasingly important for mathematics careers',
      'Building projects helps demonstrate your skills',
    ],
    what_to_be_mindful_of: [
      'Start building computational skills early - it takes time',
      'Focus on one language/tool at a time for better learning',
    ],
    how_it_can_evolve: [
      'With consistent practice, computational skills improve',
      'Portfolio projects demonstrate your abilities',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

/**
 * Generate Competitive Positioning Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateCompetitivePositioningDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.competitive_positioning_card.score,
    band: context.competitive_positioning_card.band,
    preparation_intensity: context.competitive_positioning_card.preparation_intensity,
    mock_test_performance: context.competitive_positioning_card.mock_test_performance,
    confidence_level: context.competitive_positioning_card.confidence_level,
  };

  const prompt = `You are a mathematics exam preparation expert helping B.Sc Mathematics Year 2 students prepare for competitive exams.

**Assessment Context:**
This analysis is based on a comprehensive 40-question assessment covering specialization discovery, research readiness, computational skills, competitive positioning, financial planning, career clarity, skill building momentum, and mentorship seeking.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Competitive Positioning" description that:
1. Assesses their exam preparation intensity and mock test performance
2. Evaluates their confidence level and stress resilience
3. Provides guidance on exam preparation strategies
4. Addresses competition-induced stress and peer comparison
5. Uses strategic, supportive language

**Current Score:** ${context.competitive_positioning_card.score}/100
**Band:** ${context.competitive_positioning_card.band}
**Preparation Intensity:** ${context.competitive_positioning_card.preparation_intensity}
**Mock Test Performance:** ${context.competitive_positioning_card.mock_test_performance}
**Confidence Level:** ${context.competitive_positioning_card.confidence_level}

**Tone:** Strategic, supportive, realistic
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

  const fallbackSummary = `Your competitive readiness is ${context.competitive_positioning_card.band}. Consistent preparation is key.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your competitive readiness is ${context.competitive_positioning_card.band}`,
      `Your preparation intensity is ${context.competitive_positioning_card.preparation_intensity}`,
      `Your mock test performance is ${context.competitive_positioning_card.mock_test_performance}`,
    ],
    who_typically_shows_this: [
      'Year 2 students preparing for JAM/NET/GATE',
      'Students aiming for top-tier institutes (IIT/IISER)',
    ],
    what_it_typically_indicates: [
      'Competitive exam preparation requires consistent effort',
      'Mock tests help identify weak areas',
    ],
    what_to_be_mindful_of: [
      'Balance exam preparation with coursework',
      'Don\'t let competition stress overwhelm you',
    ],
    how_it_can_evolve: [
      'With dedicated preparation, competitive readiness improves',
      'Regular mock tests help track progress',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

/**
 * Generate Financial Planning Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateFinancialPlanningDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.financial_planning_card.score,
    band: context.financial_planning_card.band,
    financial_pressure: context.financial_planning_card.financial_pressure,
    family_support: context.financial_planning_card.family_support,
    stipend_acceptance: context.financial_planning_card.stipend_acceptance,
    career_timeline_patience: context.financial_planning.career_timeline_patience,
  };

  const prompt = `You are a career counselor helping B.Sc Mathematics Year 2 students navigate financial planning for their career paths.

**Assessment Context:**
This analysis is based on a comprehensive 40-question assessment covering specialization discovery, research readiness, computational skills, competitive positioning, financial planning, career clarity, skill building momentum, and mentorship seeking.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Financial Planning" description that:
1. Assesses their financial pressure level and family support
2. Evaluates their stipend acceptance and career timeline patience
3. Provides guidance on financial planning for research vs industry paths
4. Addresses the reality of research stipends and career timelines
5. Uses empathetic, realistic language

**Current Score:** ${context.financial_planning_card.score}/100
**Band:** ${context.financial_planning_card.band}
**Financial Pressure:** ${context.financial_planning_card.financial_pressure}
**Family Support:** ${context.financial_planning_card.family_support}
**Stipend Acceptance:** ${context.financial_planning_card.stipend_acceptance}
**Career Timeline Patience:** ${context.financial_planning.career_timeline_patience}

**Tone:** Empathetic, realistic, supportive
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}

**IMPORTANT:** Be honest about financial constraints while being supportive. Address the reality of research stipends (₹30-40k/month) vs industry salaries.`;

  const fallbackSummary = `Your financial situation is ${context.financial_planning_card.band}. Consider your financial constraints when planning your career path.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your financial pressure level is ${context.financial_planning_card.financial_pressure}`,
      `Family support is ${context.financial_planning_card.family_support}`,
      `Your acceptance of research stipends is ${context.financial_planning_card.stipend_acceptance}`,
    ],
    who_typically_shows_this: [
      'Year 2 students planning for M.Sc/PhD vs industry',
      'Students with varying financial situations',
    ],
    what_it_typically_indicates: [
      'Financial constraints affect career path choices',
      'Research paths require accepting lower stipends initially',
    ],
    what_to_be_mindful_of: [
      'Research stipends (₹30-40k/month) are lower than industry salaries',
      'Consider scholarship opportunities and funding options',
    ],
    how_it_can_evolve: [
      'Financial planning helps align career path with constraints',
      'Many research paths lead to high-paying careers later',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

/**
 * Generate Career Path Clarity Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateCareerPathClarityDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.career_path_clarity_card.score,
    band: context.career_path_clarity_card.band,
    specialization_clarity: context.career_path_clarity_card.specialization_clarity,
    career_orientation: context.career_path_clarity_card.career_orientation,
    academic_commitment: context.career_path_clarity_card.academic_commitment,
  };

  const prompt = `You are a mathematics career advisor helping B.Sc Mathematics Year 2 students clarify their career direction.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Career Path Clarity" description that:
1. Assesses their clarity about career direction (research, industry, teaching, etc.)
2. Evaluates their specialization clarity and academic commitment
3. Provides guidance on exploring different career paths
4. Addresses career uncertainty and exploration
5. Uses encouraging, exploratory language

**Current Score:** ${context.career_path_clarity_card.score}/100
**Band:** ${context.career_path_clarity_card.band}
**Specialization Clarity:** ${context.career_path_clarity_card.specialization_clarity}
**Career Orientation:** ${context.career_path_clarity_card.career_orientation}
**Academic Commitment:** ${context.career_path_clarity_card.academic_commitment}

**Tone:** Encouraging, exploratory, developmental
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

  const fallbackSummary = `Your career clarity is ${context.career_path_clarity_card.band}. Exploration is valuable in Year 2.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your career path clarity is ${context.career_path_clarity_card.band}`,
      `Your career orientation is ${context.career_path_clarity_card.career_orientation}`,
      `Your academic commitment is ${context.career_path_clarity_card.academic_commitment}`,
    ],
    who_typically_shows_this: [
      'Year 2 students exploring career options',
      'Students considering multiple paths',
    ],
    what_it_typically_indicates: [
      'Career clarity develops through exploration and experience',
      'It\'s normal to be uncertain about career direction in Year 2',
    ],
    what_to_be_mindful_of: [
      'Don\'t rush into a career path without exploring',
      'Keep options open while building skills',
    ],
    how_it_can_evolve: [
      'As you gain experience, career clarity improves',
      'Talking to professionals helps understand different paths',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

/**
 * Generate Skill Building Momentum Description
 * Enhanced with parallel execution, schema validation, and repair agent
 */
export async function generateSkillBuildingMomentumDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.skill_building_momentum_card.score,
    band: context.skill_building_momentum_card.band,
    momentum_level: context.skill_building_momentum_card.momentum_level,
    skill_investment: context.skill_building_momentum_card.skill_investment,
    autonomous_learning: context.skill_building_momentum_card.autonomous_learning,
  };

  const prompt = `You are a mathematics skill development expert helping B.Sc Mathematics Year 2 students build technical skills.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Skill Building Momentum" description that:
1. Assesses their momentum in building skills outside syllabus
2. Evaluates their self-learning activity and autonomous learning capacity
3. Provides guidance on building computational and technical skills
4. Addresses the importance of skill building for modern mathematics careers
5. Uses practical, momentum-building language

**Current Score:** ${context.skill_building_momentum_card.score}/100
**Band:** ${context.skill_building_momentum_card.band}
**Momentum Level:** ${context.skill_building_momentum_card.momentum_level}
**Skill Investment:** ${context.skill_building_momentum_card.skill_investment}
**Autonomous Learning:** ${context.skill_building_momentum_card.autonomous_learning}

**Tone:** Practical, momentum-focused, encouraging
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

  const fallbackSummary = `Your skill building momentum is ${context.skill_building_momentum_card.band}. Consistent effort builds momentum.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your skill building momentum is ${context.skill_building_momentum_card.band}`,
      `Your autonomous learning capacity is ${context.skill_building_momentum_card.autonomous_learning}`,
      `Your skill investment level is ${context.skill_building_momentum_card.skill_investment}`,
    ],
    who_typically_shows_this: [
      'Year 2 students building technical skills',
      'Students preparing for industry or research careers',
    ],
    what_it_typically_indicates: [
      'Skill building momentum is essential for modern mathematics careers',
      'Self-directed learning is a valuable skill',
    ],
    what_to_be_mindful_of: [
      'Balance skill building with coursework',
      'Focus on skills relevant to your career interests',
    ],
    how_it_can_evolve: [
      'With consistent effort, skill building momentum increases',
      'Online courses and projects help build skills',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

/**
 * Generate Mentorship & Guidance Description
 */
export async function generateMentorshipGuidanceDescription(
  context: BScMathY2AIContext
): Promise<{ summary: string; structured: StructuredDescription }> {
  // Math injection: All calculations already done
  const calculatedData = {
    score: context.mentorship_guidance_card.score,
    band: context.mentorship_guidance_card.band,
    professor_interaction: context.mentorship_guidance_card.professor_interaction,
    mentorship_seeking: context.mentorship_guidance_card.mentorship_seeking,
    academic_confidence: context.mentorship_guidance_card.academic_confidence,
  };

  const prompt = `You are a mathematics mentorship expert helping B.Sc Mathematics Year 2 students seek mentorship and guidance.

**Student Profile:**
${JSON.stringify(context, null, 2)}
${buildProfileContextString((context as any).profile)}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}

**Your Task:**
Generate a "Mentorship & Guidance" description that:
1. Assesses their professor interaction and mentorship seeking
2. Evaluates their academic confidence and approach to mentorship
3. Provides guidance on approaching professors and seeking mentorship
4. Addresses the importance of mentorship for academic and research success
5. Uses supportive, guidance-focused language

**Current Score:** ${context.mentorship_guidance_card.score}/100
**Band:** ${context.mentorship_guidance_card.band}
**Professor Interaction:** ${context.mentorship_guidance_card.professor_interaction}
**Mentorship Seeking:** ${context.mentorship_guidance_card.mentorship_seeking}
**Academic Confidence:** ${context.mentorship_guidance_card.academic_confidence}

**Tone:** Supportive, guidance-focused, encouraging
**Length:** Summary: 100-150 words, Structured: 3-5 bullets per section

**Format:** Return JSON with:
- summary: string (100-150 words)
- structured: {
  what_this_means: string[] (3-5 items),
  who_typically_shows_this: string[] (2-4 items),
  what_it_typically_indicates: string[] (2-4 items),
  what_to_be_mindful_of: string[] (2-4 items),
  how_it_can_evolve: string[] (2-4 items)
}`;

  const fallbackSummary = `Your mentorship seeking is ${context.mentorship_guidance_card.band}. Approaching professors helps build relationships.`;
  const fallbackStructured: StructuredDescription = {
    what_this_means: [
      `Your mentorship seeking is ${context.mentorship_guidance_card.band}`,
      `Your professor interaction level is ${context.mentorship_guidance_card.professor_interaction}`,
      `Your academic confidence is ${context.mentorship_guidance_card.academic_confidence}`,
    ],
    who_typically_shows_this: [
      'Year 2 students building relationships with professors',
      'Students interested in research or academic paths',
    ],
    what_it_typically_indicates: [
      'Mentorship is valuable for academic and research success',
      'Professors appreciate proactive and curious students',
    ],
    what_to_be_mindful_of: [
      'Don\'t be afraid to approach professors with questions',
      'Build relationships gradually through consistent interaction',
    ],
    how_it_can_evolve: [
      'With practice, approaching professors becomes easier',
      'Mentorship relationships develop over time',
    ],
  };

  return generateStructuredDescriptionWithValidation(prompt, context, fallbackSummary, fallbackStructured);
}

// =====================================================
// CAREER RECOMMENDATIONS & FOCUS AREAS
// =====================================================

/**
 * Generate Career Recommendations Descriptions
 */
export async function generateCareerRecommendationsDescriptions(
  context: BScMathY2AIContext,
  recommendations: Array<{ path: string; alignment_score: number; feasibility_score: number; financial_feasibility: number }>
): Promise<Array<{
  path: string;
  structured: StructuredDescription;
  strengths: string[];
  considerations: string[];
  prerequisites: string[];
  financial_implications: string;
}>> {
  const descriptions = [];
  
  for (const rec of recommendations.slice(0, 3)) {
    const prompt = `You are a mathematics career advisor helping B.Sc Mathematics Year 2 students understand career paths.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Career Path:** ${rec.path}
**Alignment Score:** ${rec.alignment_score}/100
**Feasibility Score:** ${rec.feasibility_score}/100
**Financial Feasibility:** ${rec.financial_feasibility}/100

**Your Task:**
Generate a structured description for this career path that:
1. Explains what this path involves
2. Identifies who typically pursues this path
3. Indicates what it means for their career
4. Highlights what to be mindful of
5. Explains how the path can evolve

Also provide:
- strengths: string[] (3-5 items) - Why this path fits them
- considerations: string[] (3-5 items) - What to be mindful of
- prerequisites: string[] (3-5 items) - What's needed to pursue this path
- financial_implications: string (50-100 words) - Financial reality check

**Tone:** Realistic, supportive, informative
**Format:** Return JSON with structured (5 sections with 5-7 items each), strengths, considerations, prerequisites, financial_implications`;

    try {
      const gateway = new AIGateway();
      const response = await gateway.callAI({
        prompt,
        provider: 'openai',
        model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(), // Use gpt-5.2 (mapped to gpt-4o)
        role: 'narrative',
      });

      const content = response.content || '';
      const parsed = parseAIJSON<any>(content);
      if (!parsed) throw new Error('Failed to parse JSON');
      
      if (!validateStructuredDescription(parsed.structured)) {
        throw new Error('Invalid structured description format');
      }
      
      const filtered = filterStructuredDescription(parsed.structured, context);
      
      descriptions.push({
        path: rec.path,
        structured: filtered,
        strengths: parsed.strengths || [],
        considerations: parsed.considerations || [],
        prerequisites: parsed.prerequisites || [],
        financial_implications: parsed.financial_implications || '',
      });
    } catch (e) {
      logger.warn(`Failed to generate career recommendation description for ${rec.path}`, { error: (e as Error).message });
      // Fallback
      descriptions.push({
        path: rec.path,
        structured: {
          what_this_means: [`The ${rec.path} career path`],
          who_typically_shows_this: ['Students with similar profiles'],
          what_it_typically_indicates: ['This path aligns with your profile'],
          what_to_be_mindful_of: ['Consider your interests and constraints'],
          how_it_can_evolve: ['This path can lead to various opportunities'],
        },
        strengths: [],
        considerations: [],
        prerequisites: [],
        financial_implications: '',
      });
    }
  }
  
  return descriptions;
}

/**
 * Generate Focus Areas Descriptions
 */
export async function generateFocusAreasDescriptions(
  context: BScMathY2AIContext,
  focusAreas: Array<{ area: string; priority: string; rationale: string; action_items: string[] }>
): Promise<Array<{
  area: string;
  description: string;
  rationale: string;
  action_items: string[];
}>> {
  const descriptions = [];
  
  for (const area of focusAreas.slice(0, 3)) {
    const prompt = `You are a mathematics advisor helping B.Sc Mathematics Year 2 students focus on priority areas.

**Student Profile:**
${JSON.stringify(context, null, 2)}

**Focus Area:** ${area.area}
**Priority:** ${area.priority}
**Rationale:** ${area.rationale}
**Action Items:** ${area.action_items.join(', ')}

**Your Task:**
Generate a description for this focus area that:
1. Explains why this area is important
2. Provides context for why it's a priority
3. Enhances the action items with specific guidance

**Tone:** Practical, action-oriented, supportive
**Format:** Return JSON with description (100-150 words), rationale (enhanced), action_items (enhanced with 5-7 items)`;

    try {
      const gateway = new AIGateway();
      const response = await gateway.callAI({
        prompt,
        provider: 'openai',
      model: (() => { const m = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION); return m.model; })(), // Use gpt-5.2 (mapped to gpt-4o)
        role: 'narrative',
      });

      const content = response.content || '';
      const parsed = parseAIJSON<any>(content);
      if (!parsed) throw new Error('Failed to parse JSON');
      
      descriptions.push({
        area: area.area,
        description: parsed.description || area.rationale,
        rationale: parsed.rationale || area.rationale,
        action_items: parsed.action_items || area.action_items,
      });
    } catch (e) {
      logger.warn(`Failed to generate focus area description for ${area.area}`, { error: (e as Error).message });
      // Fallback
      descriptions.push({
        area: area.area,
        description: area.rationale,
        rationale: area.rationale,
        action_items: area.action_items,
      });
    }
  }
  
  return descriptions;
}

// =====================================================
// MAIN FUNCTION - GENERATE ALL DESCRIPTIONS
// =====================================================

/**
 * Generate all AI descriptions for Year 2 analytics
 */
export async function generateAllBScMathY2AIDescriptions(
  analytics: BScMathY2Analytics,
  context: BScMathY2AIContext,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<BScMathY2AIDescriptions> {
  try {
    // Generate all 8 primary card descriptions in parallel
    const [
      specialization_discovery,
      research_readiness,
      computational_readiness,
      competitive_positioning,
      financial_planning,
      career_path_clarity,
      skill_building_momentum,
      mentorship_guidance,
    ] = await Promise.all([
      generateSpecializationDiscoveryDescription(context),
      generateResearchReadinessDescription(context),
      generateComputationalReadinessDescription(context),
      generateCompetitivePositioningDescription(context),
      generateFinancialPlanningDescription(context),
      generateCareerPathClarityDescription(context),
      generateSkillBuildingMomentumDescription(context),
      generateMentorshipGuidanceDescription(context),
    ]);
    
    // Generate career recommendations descriptions
    const career_recommendations = await generateCareerRecommendationsDescriptions(
      context,
      analytics.career_recommendations.map(r => ({
        path: r.path,
        alignment_score: r.alignment_score,
        feasibility_score: r.feasibility_score,
        financial_feasibility: r.financial_feasibility,
      }))
    );
    
    // Generate focus areas descriptions
    const focus_areas = await generateFocusAreasDescriptions(
      context,
      analytics.focus_areas
    );
    
    return {
      specialization_discovery,
      research_readiness,
      computational_readiness,
      competitive_positioning,
      financial_planning,
      career_path_clarity,
      skill_building_momentum,
      mentorship_guidance,
      career_recommendations,
      focus_areas,
    };
  } catch (e) {
    logger.error('Failed to generate all B.Sc Mathematics Year 2 AI descriptions', { error: (e as Error).message });
    throw e;
  }
}

