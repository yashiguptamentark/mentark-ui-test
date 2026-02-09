/**
 * B.Sc Computer Science Year 2 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Computer Science Year-2 analytics.
 * Focus: Specialization Discovery, Advanced Skills, Competitive Positioning, Career Decision.
 * 
 * TONE: Supportive + honest (Year 2 is about decision-making and preparation)
 * 
 * Uses BBA ensemble pattern: OpenAI (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScCsY2Analytics, BScCsY2Signals } from '../analytics/bsc-cs-y2-analytics';
import { buildBScCsY2AIContext, BScCsY2AIContext } from './bscCsY2AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { parseAIJSON } from './jsonHelper';
import { executeParallel, type ParallelTask } from './parallelExecution';
import { 
  transformToCSMentorTone, 
  injectCSExample, 
  addCSMarketDataInsights,
  combineTransformedDescription,
  type StructuredDescription as CSTructuredDescription 
} from './csToneTransformer';
import { getCSMarketData, getSpecializationMarketData } from './csPerplexityResearch';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScCsY2AIDescriptions {
  specialization_profile: {
    summary: string;
    structured: StructuredDescription;
  };
  advanced_foundations: {
    summary: string;
    structured: StructuredDescription;
  };
  research_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  skill_building_momentum: {
    summary: string;
    structured: StructuredDescription;
  };
  trajectory_health: {
    summary: string;
    structured: StructuredDescription;
  };
  competitive_positioning: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_decision: {
    summary: string;
    structured: StructuredDescription;
  };
  career_decision_matrix: {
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
// ENHANCED DESCRIPTION HELPERS
// =====================================================

/**
 * Enhanced helper function with consensus strategy for critical decisions
 * Uses consensus for specialization, race for others
 */
async function generateEnhancedCSDescriptionY2(
  basePrompt: string,
  fallbackSummary: string,
  context: BScCsY2AIContext,
  category: string,
  useConsensus: boolean = false,
  usePerplexity: boolean = false
): Promise<{ summary: string; structured: StructuredDescription }> {
  try {
    // Layer 0: Perplexity for specialization profile
    if (usePerplexity && category === 'specialization_profile') {
      try {
        const dominantSpecialization = context.specialization_profile.dominant_tendency;
        if (dominantSpecialization) {
          const marketData = await getSpecializationMarketData(dominantSpecialization as any);
          if (marketData) {
            const enhancedPrompt = `${basePrompt}\n\nMARKET DATA CONTEXT: ${JSON.stringify(marketData)}`;
            basePrompt = enhancedPrompt;
          }
        }
      } catch (perplexityError) {
        logger.warn('[BScCsY2] Perplexity Layer 0 failed, continuing with base prompt', { error: (perplexityError as Error).message });
      }
    }

    const gateway = new AIGateway();
    
    if (useConsensus) {
      // Consensus strategy: gpt-4o + gemini-2.5-pro for critical decisions
      const tasks: Array<ParallelTask<string>> = [
        {
          name: 'gpt-4o',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: basePrompt,
              provider: 'openai',
              model: 'gpt-4o',
              role: 'explanation',
            });
            return response.content || '';
          },
        },
        {
          name: 'gemini-2.5-pro',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: basePrompt,
              provider: 'gemini',
              model: 'gemini-2.5-pro',
              role: 'explanation',
            });
            return response.content || '';
          },
        },
      ];

      const result = await executeParallel(tasks, 'consensus');

      if (result.success && result.data) {
        const parsed = parseAIJSON<{ summary: string; structured: CSTructuredDescription }>(result.data);
        
        if (parsed && parsed.summary && parsed.structured) {
          if (validateStructuredDescription(parsed.structured)) {
            const transformed = transformToCSMentorTone(parsed.structured, {
              year: 2,
              category,
            });

            let enhancedSummary = parsed.summary;
            if (category) {
              enhancedSummary = injectCSExample(enhancedSummary, 2, category);
            }

            if (usePerplexity) {
              const marketData = await getCSMarketData();
              enhancedSummary = addCSMarketDataInsights(enhancedSummary, marketData);
            }

            return {
              summary: enhancedSummary,
              structured: parsed.structured,
            };
          }
        }
      }
    } else {
      // Race strategy: gpt-4o-mini + gemini-2.5-flash for non-critical
      const tasks: Array<ParallelTask<string>> = [
        {
          name: 'gemini-2.5-flash',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: basePrompt,
              provider: 'gemini',
              model: 'gemini-2.5-flash',
              role: 'explanation',
            });
            return response.content || '';
          },
        },
        {
          name: 'gpt-4o-mini',
          execute: async () => {
            const response = await gateway.callAI({
              prompt: basePrompt,
              provider: 'openai',
              model: 'gpt-4o-mini',
              role: 'explanation',
            });
            return response.content || '';
          },
        },
      ];

      const result = await executeParallel(tasks, 'race');

      if (result.success && result.data) {
        const parsed = parseAIJSON<{ summary: string; structured: CSTructuredDescription }>(result.data);
        
        if (parsed && parsed.summary && parsed.structured) {
          if (validateStructuredDescription(parsed.structured)) {
            const transformed = transformToCSMentorTone(parsed.structured, {
              year: 2,
              category,
            });

            let enhancedSummary = parsed.summary;
            if (category) {
              enhancedSummary = injectCSExample(enhancedSummary, 2, category);
            }

            return {
              summary: enhancedSummary,
              structured: parsed.structured,
            };
          }
        }
      }
    }

    // Fallback
    logger.warn(`[BScCsY2] Failed to generate enhanced description for ${category}, using fallback`);
    return getCompleteFallbackY2(category);
  } catch (error) {
    logger.error(`[BScCsY2] Error generating enhanced description for ${category}`, error);
    return getCompleteFallbackY2(category);
  }
}

/**
 * Complete fallback for Year 2
 */
function getCompleteFallbackY2(category: string): { summary: string; structured: StructuredDescription } {
  const fallbacks: Record<string, { summary: string; structured: StructuredDescription }> = {
    specialization_profile: {
      summary: 'Your specialization profile is developing. Year 2 is about discovering your CS direction.',
      structured: {
        what_this_means: ['Specialization patterns are forming', 'Year 2 is discovery phase', 'Multiple specializations available'],
        who_typically_shows_this: ['Year 2 students exploring specializations', 'Those discovering interests', 'Students building skills'],
        what_it_typically_indicates: ['Normal exploration phase', 'Building specialization awareness', 'Discovering preferences'],
        what_to_be_mindful_of: ['Explore different areas', 'Build projects in each', 'Talk to professionals'],
        how_it_can_evolve: ['Through projects and internships', 'By learning different technologies', 'With continued exploration'],
      },
    },
  };

  return fallbacks[category] || {
    summary: 'Analysis in progress. Continue building your CS skills.',
    structured: {
      what_this_means: ['Patterns are being analyzed', 'This is normal', 'Continue learning'],
      who_typically_shows_this: ['CS students', 'Those building skills', 'Learners'],
      what_it_typically_indicates: ['Ongoing development', 'Learning phase', 'Growth stage'],
      what_to_be_mindful_of: ['Keep practicing', 'Stay curious', 'Build projects'],
      how_it_can_evolve: ['With consistent effort', 'Through practice', 'By building projects'],
    },
  };
}

// =====================================================
// AI DESCRIPTION GENERATORS
// =====================================================

/**
 * Generate specialization profile description (CRITICAL - uses consensus)
 */
async function generateSpecializationProfileDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['specialization_profile']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their specialization profile in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use SUPPORTIVE + HONEST tone (Year 2 is about decision-making)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- Explain what this specialization pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-2 is about specialization direction and career path clarity

STUDENT CONTEXT:
- Specialization Archetype: ${context.specialization_profile.archetype}
- Systems Score: ${context.specialization_profile.systems}%
- AI/ML Score: ${context.specialization_profile.ai_ml}%
- Web Score: ${context.specialization_profile.web}%
- Data Science Score: ${context.specialization_profile.data_science}%
- Security Score: ${context.specialization_profile.security}%
- Dominant Tendency: ${context.specialization_profile.dominant_tendency}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of B.Sc Computer Science - specialization and decision-making phase)

CORE INDICES:
- Advanced Foundations: ${analytics.indices.advanced_foundations_score}%
- Research Readiness: ${analytics.indices.research_readiness}%
- Skill Building Momentum: ${analytics.indices.skill_building_momentum_index}%

YEAR-2 CONTEXT: Second year is about specialization direction and career path clarity. This student is making important decisions about their CS focus. The core question is: "Which CS domain aligns with your interests and strengths?"

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this specialization profile means for a B.Sc Computer Science Year-2 student in India.

Return ONLY valid JSON:
{
  "summary": "Brief 2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, supportive, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Sc Computer Science Year-2 student context in India.`;

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your specialization profile is developing. Year 2 is about discovering your CS direction.',
    context,
    'specialization_profile',
    true, // Use consensus for critical decision
    true  // Use Perplexity for market data
  );
}

/**
 * Generate advanced foundations description
 */
async function generateAdvancedFoundationsDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['advanced_foundations']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their advanced CS foundations in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this foundation level typically means, who usually shows this, what it indicates, what to be mindful of, and how it can evolve

STUDENT CONTEXT:
- Advanced Foundations Score: ${context.advanced_foundations.score}%
- Band: ${context.advanced_foundations.band}
- Strengths: ${context.advanced_foundations.cs_strengths.join(', ') || 'None identified'}
- Gaps: ${context.advanced_foundations.cs_gaps.join(', ') || 'None identified'}
- Year: 2 (Second year of B.Sc Computer Science)

YEAR-2 CONTEXT: Second year CS students need strong foundations in algorithms, data structures, system design, and math for specialization and placements.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON with the same structure as before.`;

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your advanced foundations are developing. Year 2 is about building strong CS fundamentals.',
    context,
    'advanced_foundations',
    false, // Race strategy
    false
  );
}

/**
 * Generate research readiness description
 */
async function generateResearchReadinessDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['research_readiness']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their research readiness in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language
- Explain what this research readiness level typically means

STUDENT CONTEXT:
- Research Readiness Score: ${context.research_readiness.score}%
- Band: ${context.research_readiness.band}
- Open Source Active: ${context.research_readiness.open_source_active ? 'Yes' : 'No'}
- GitHub Activity: ${context.research_readiness.github_activity_level}
- Paper Reading: ${context.research_readiness.paper_reading_frequency}
- Technical Writing: ${context.research_readiness.technical_writing_comfort}
- Year: 2

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation about research readiness for CS students.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS research paths (M.Tech, PhD) and what research readiness means for Indian CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your research readiness is developing. Year 2 is about building research skills.',
    context,
    'research_readiness',
    false,
    false
  );
}

/**
 * Generate skill building momentum description
 */
async function generateSkillBuildingMomentumDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['skill_building_momentum']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their skill building momentum in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language

STUDENT CONTEXT:
- Momentum Level: ${context.skill_building_momentum.momentum_level}
- Active Skills: ${context.skill_building_momentum.active_skills.join(', ') || 'None'}
- Portfolio Status: ${context.skill_building_momentum.portfolio_status}
- Interview Readiness: ${context.skill_building_momentum.interview_readiness_level}
- Year: 2

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about skill building for CS placements (LeetCode, frameworks, projects).`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your skill building momentum is developing. Year 2 is about building practical skills.',
    context,
    'skill_building_momentum',
    false,
    false
  );
}

/**
 * Generate trajectory health description
 */
async function generateTrajectoryHealthDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['trajectory_health']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their career trajectory health in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language

STUDENT CONTEXT:
- Status: ${context.trajectory_health.status}
- Commitment Level: ${context.trajectory_health.commitment_level}
- Performance Trend: ${context.trajectory_health.performance_trend}
- Engagement Trend: ${context.trajectory_health.engagement_trend}
- Year: 2

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS career trajectories and what trajectory health means.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your trajectory health is developing. Year 2 is about maintaining momentum.',
    context,
    'trajectory_health',
    false,
    false
  );
}

/**
 * Generate competitive positioning description
 */
async function generateCompetitivePositioningDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['competitive_positioning']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their competitive positioning for placements in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language

STUDENT CONTEXT:
- Positioning Level: ${context.competitive_positioning.tier}
- Percentile Estimate: ${context.competitive_positioning.percentile_estimate}%
- Interview Readiness: ${context.competitive_positioning.interview_readiness}
- Preparation Status: ${context.competitive_positioning.preparation_status}
- Year: 2

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS placement competition (FAANG, startups, coding contests).`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your competitive positioning is developing. Year 2 is about building placement readiness.',
    context,
    'competitive_positioning',
    false,
    false
  );
}

/**
 * Generate financial decision description
 */
async function generateFinancialDecisionDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['financial_decision']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their financial decision context in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language

STUDENT CONTEXT:
- Financial Pressure Level: ${context.career_decision_matrix.financial_pressure_level}
- Financial Pressure Score: ${context.signals.financial_pressure}
- Family Expectations: ${context.signals.family_expectations}
- Year: 2

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about CS career financial decisions (tech salaries vs M.Tech costs).`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your financial decision context is developing. Year 2 is about understanding financial factors.',
    context,
    'financial_decision',
    false,
    false
  );
}

/**
 * Generate career decision matrix description
 */
async function generateCareerDecisionMatrixDescription(
  analytics: BScCsY2Analytics,
  context: BScCsY2AIContext,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions['career_decision_matrix']> {
  const prompt = `You are helping a B.Sc Computer Science Year-2 student understand their career decision matrix (M.Tech vs Job) in India.

CRITICAL RULES (YEAR-2 SPECIFIC):
- Do NOT recommend, predict outcomes, or guarantee success
- Use SUPPORTIVE + HONEST tone
- NO urgency language

STUDENT CONTEXT:
- M.Tech Score: ${context.career_decision_matrix.mtech_score}%
- Job Score: ${context.career_decision_matrix.job_score}%
- Recommended Path: ${context.career_decision_matrix.recommended_path}
- Financial Pressure: ${context.career_decision_matrix.financial_pressure_level}
- Year: 2

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation.

Return ONLY valid JSON with the same structure as before.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT: Provide India-specific insights about M.Tech vs Job decision for CS students.`;

  const taskType: AITaskType = AITaskType.CAREER_PATH_EXPLANATION;
  const modelSelection = selectAIModel(taskType);

  return generateEnhancedCSDescriptionY2(
    prompt,
    'Your career decision matrix is developing. Year 2 is about evaluating M.Tech vs job options.',
    context,
    'career_decision_matrix',
    true, // Use consensus for critical decision
    false
  );
}

/**
 * Generate all AI descriptions (orchestration)
 */
export async function generateAllBScCsY2AIDescriptions(
  analytics: BScCsY2Analytics,
  signals: BScCsY2Signals,
  aiGateway: AIGateway
): Promise<BScCsY2AIDescriptions> {
  try {
    const context = buildBScCsY2AIContext(analytics, signals);

    const [
      specialization_result,
      foundations_result,
      research_result,
      skills_result,
      trajectory_result,
      competitive_result,
      financial_result,
      career_result,
    ] = await Promise.allSettled([
      generateSpecializationProfileDescription(analytics, context, aiGateway),
      generateAdvancedFoundationsDescription(analytics, context, aiGateway),
      generateResearchReadinessDescription(analytics, context, aiGateway),
      generateSkillBuildingMomentumDescription(analytics, context, aiGateway),
      generateTrajectoryHealthDescription(analytics, context, aiGateway),
      generateCompetitivePositioningDescription(analytics, context, aiGateway),
      generateFinancialDecisionDescription(analytics, context, aiGateway),
      generateCareerDecisionMatrixDescription(analytics, context, aiGateway),
    ]);

    return {
      specialization_profile: specialization_result.status === 'fulfilled' 
        ? specialization_result.value 
        : getCompleteFallbackY2('specialization_profile'),
      advanced_foundations: foundations_result.status === 'fulfilled'
        ? foundations_result.value
        : getCompleteFallbackY2('advanced_foundations'),
      research_readiness: research_result.status === 'fulfilled'
        ? research_result.value
        : getCompleteFallbackY2('research_readiness'),
      skill_building_momentum: skills_result.status === 'fulfilled'
        ? skills_result.value
        : getCompleteFallbackY2('skill_building_momentum'),
      trajectory_health: trajectory_result.status === 'fulfilled'
        ? trajectory_result.value
        : getCompleteFallbackY2('trajectory_health'),
      competitive_positioning: competitive_result.status === 'fulfilled'
        ? competitive_result.value
        : getCompleteFallbackY2('competitive_positioning'),
      financial_decision: financial_result.status === 'fulfilled'
        ? financial_result.value
        : getCompleteFallbackY2('financial_decision'),
      career_decision_matrix: career_result.status === 'fulfilled'
        ? career_result.value
        : getCompleteFallbackY2('career_decision_matrix'),
    };
  } catch (error) {
    logger.error('[BScCsY2] Error generating descriptions', error);
    // Return complete fallback
    return {
      specialization_profile: getCompleteFallbackY2('specialization_profile'),
      advanced_foundations: getCompleteFallbackY2('advanced_foundations'),
      research_readiness: getCompleteFallbackY2('research_readiness'),
      skill_building_momentum: getCompleteFallbackY2('skill_building_momentum'),
      trajectory_health: getCompleteFallbackY2('trajectory_health'),
      competitive_positioning: getCompleteFallbackY2('competitive_positioning'),
      financial_decision: getCompleteFallbackY2('financial_decision'),
      career_decision_matrix: getCompleteFallbackY2('career_decision_matrix'),
    };
  }
}

/**
 * Default structured description fallback
 */
function getDefaultStructuredDescription(): StructuredDescription {
  return {
    what_this_means: ['Description generation is in progress'],
    who_typically_shows_this: ['Students in similar situations'],
    what_it_typically_indicates: ['Further analysis needed'],
    what_to_be_mindful_of: ['Continue building skills'],
    how_it_can_evolve: ['With continued effort and focus'],
  };
}

