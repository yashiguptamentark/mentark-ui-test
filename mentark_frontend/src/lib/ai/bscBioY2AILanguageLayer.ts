/**
 * B.Sc Biotechnology Year 2 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Biotechnology Year-2 analytics.
 * Focus: Specialization, Research Readiness, Competitive Positioning, Skill Building.
 * 
 * TONE: Supportive + honest (Year 2 is about decision-making and preparation)
 * 
 * Uses BBA ensemble pattern: OpenAI (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScBioY2Analytics, BScBioY2Signals } from '../analytics/bsc-bio-y2-analytics';
import { buildBScBioY2AIContext, BScBioY2AIContext } from './bscBioY2AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { parseAIJSON } from './jsonHelper';
import {
  getBioTechMarketData,
  getBioTechSpecializationMarketData,
  addBioTechMarketDataInsights
} from './bioTechPerplexityResearch';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBioY2AIDescriptions {
  specialization_discovery: {
    summary: string;
    structured: StructuredDescription;
  };
  research_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  advanced_foundations: {
    summary: string;
    structured: StructuredDescription;
  };
  skill_building_momentum: {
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
  trajectory_health: {
    summary: string;
    structured: StructuredDescription;
  };
}

// =====================================================
// PERPLEXITY MARKET DATA INTEGRATION
// =====================================================

/**
 * Enhance description with market data insights
 */
async function enhanceWithMarketData(
  summary: string,
  category: string,
  year: 1 | 2 | 3,
  specialization?: 'industrial_biotech' | 'medical_biotech' | 'agricultural_biotech' | 'environmental_biotech' | 'pharmaceutical_biotech'
): Promise<string> {
  try {
    if (specialization) {
      const specData = await getBioTechSpecializationMarketData(specialization);
      if (specData) {
        summary += `\n\n🔬 **${specData.specialization} Market Reality:** ${specData.industry_demand}. Salary range: ${specData.salary_range}.`;
        if (specData.required_skills && specData.required_skills.length > 0) {
          summary += ` Key skills: ${specData.required_skills.slice(0, 2).join(', ')}.`;
        }
      }
    } else {
      const marketData = await getBioTechMarketData(category, year);
      if (marketData) {
        summary = addBioTechMarketDataInsights(summary, marketData);
      }
    }
  } catch (error) {
    logger.warn(`[BScBioY${year}] Failed to fetch market data for ${category} (non-critical)`, { error: (error as Error).message });
  }
  return summary;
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
// AI DESCRIPTION GENERATORS
// =====================================================

/**
 * Generate specialization discovery description
 */
async function generateSpecializationDiscoveryDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['specialization_discovery']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their specialization discovery in India.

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
- Specialization Clarity: ${analytics.primary_analytics.specialization_discovery.clarity}
- Specialization Archetype: ${context.specialization_profile.specialization_archetype}
- Top Areas: ${context.specialization_profile.top_areas.map(a => a.area).join(', ')}
- Theoretical Orientation: ${context.specialization_profile.theoretical_orientation}
- Applied Orientation: ${context.specialization_profile.applied_orientation}
- Computational Orientation: ${context.specialization_profile.computational_orientation}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 2 (Second year of B.Sc Biotechnology - specialization and decision-making phase)

CORE INDICES:
- Specialization Clarity Index: ${analytics.indices.specialization_clarity_index}%
- Research Readiness: ${analytics.indices.research_readiness_index}%
- Advanced Foundations: ${analytics.indices.advanced_foundations_score}%

YEAR-2 CONTEXT: Second year is about specialization direction and career path clarity. This student is making important decisions about their biotechnology focus. The core question is: "How ready are you for specialization and competitive exams?"

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this specialization discovery means for a B.Sc Biotechnology Year-2 student in India.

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

Be factual, neutral, supportive, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Sc Biotechnology Year-2 student context in India.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for biotechnology specialization choices
- Consider regional variations in biotechnology specializations and career paths
- Include broader perspective on second-year specialization decisions in Indian context
- Ensure supportive, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'specialization discovery', 2);

  return result;
}

/**
 * Generate research readiness description
 */
async function generateResearchReadinessDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['research_readiness']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their research readiness in India.

STUDENT CONTEXT:
- Research Readiness: ${analytics.primary_analytics.research_readiness.description}
- Research Readiness Band: ${context.research_readiness_profile.research_readiness_band}
- Research Readiness Score: ${analytics.indices.research_readiness_index}%
- Project Experience: ${context.research_readiness_profile.project_experience}
- Literature Reading: ${context.research_readiness_profile.literature_reading}
- Scientific Writing: ${context.research_readiness_profile.scientific_writing}
- Academic Path Commitment: ${context.research_readiness_profile.academic_path_commitment}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for biotechnology research paths
- Consider research opportunities in Indian institutions
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'research readiness', 2);

  return result;
}

/**
 * Generate advanced foundations description
 */
async function generateAdvancedFoundationsDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['advanced_foundations']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their advanced foundations in India.

STUDENT CONTEXT:
- Advanced Foundations: ${analytics.primary_analytics.advanced_foundations.description}
- Advanced Foundations Band: ${context.advanced_foundations_profile.advanced_foundations_band}
- Advanced Foundations Score: ${analytics.indices.advanced_foundations_score}%
- Lab Techniques Comfort: ${context.advanced_foundations_profile.lab_techniques_comfort}
- Biochemistry Depth: ${context.advanced_foundations_profile.biochemistry_depth}
- Data Analysis Comfort: ${context.advanced_foundations_profile.data_analysis_comfort}
- Bioinformatics Familiarity: ${context.advanced_foundations_profile.bioinformatics_familiarity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for biotechnology advanced foundations
- Consider foundation requirements for competitive exams and higher studies
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'advanced foundations', 2);

  return result;
}

/**
 * Generate skill building momentum description
 */
async function generateSkillBuildingMomentumDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['skill_building_momentum']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their skill building momentum in India.

STUDENT CONTEXT:
- Skill Building Momentum: ${analytics.primary_analytics.skill_building_momentum.description}
- Momentum Band: ${context.skill_building_profile.skill_building_momentum_band}
- Momentum Index: ${analytics.indices.skill_building_momentum_index}%
- Self Learning Activity: ${context.skill_building_profile.self_learning_activity}
- Coding Proficiency: ${context.skill_building_profile.coding_proficiency}
- Portfolio Status: ${context.skill_building_profile.portfolio_status}
- Internship Exposure: ${context.skill_building_profile.internship_exposure}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for biotechnology skill development
- Consider skill requirements for industry and research
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'skill building momentum', 2);

  return result;
}

/**
 * Generate competitive positioning description
 */
async function generateCompetitivePositioningDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['competitive_positioning']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their competitive positioning in India.

STUDENT CONTEXT:
- Competitive Positioning: ${analytics.primary_analytics.competitive_positioning.description}
- Competitive Readiness Band: ${context.competitive_profile.competitive_readiness_band}
- Competitive Readiness Index: ${analytics.indices.competitive_readiness_index}%
- Exam Preparation Intensity: ${context.competitive_profile.exam_preparation_intensity}
- Mock Test Performance: ${context.competitive_profile.mock_test_performance}
- Confidence Level: ${context.competitive_profile.confidence_level}
- Stress Resilience: ${context.competitive_profile.stress_resilience}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for competitive exams (GATE, CSIR-NET)
- Consider exam preparation strategies in Indian context
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'competitive positioning', 2);

  return result;
}

/**
 * Generate financial planning description
 */
async function generateFinancialPlanningDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['financial_planning']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their financial planning in India.

STUDENT CONTEXT:
- Financial Planning: ${analytics.primary_analytics.financial_planning.description}
- Financial Pressure Band: ${context.financial_profile.financial_pressure_band}
- Financial Pressure Index: ${analytics.indices.financial_pressure_index}%
- Family Support: ${context.financial_profile.family_support}
- Stipend Acceptance: ${context.financial_profile.stipend_acceptance}
- Timeline Patience: ${context.financial_profile.career_timeline_patience}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for financial planning in higher education
- Consider financial aid and stipend options in India
- Ensure supportive, sensitive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'financial planning', 2);

  return result;
}

/**
 * Generate career path clarity description
 */
async function generateCareerPathClarityDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['career_path_clarity']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their career path clarity in India.

STUDENT CONTEXT:
- Career Path Clarity: ${analytics.primary_analytics.career_path_clarity.description}
- Clarity Level: ${context.research_readiness_profile.academic_path_commitment}
- Masters vs Job: ${analytics.primary_analytics.career_path_clarity.masters_vs_job}
- Timeline Patience: ${analytics.primary_analytics.career_path_clarity.timeline_patience}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for M.Sc vs Job decisions
- Consider career paths in Indian biotechnology industry
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'career path clarity', 2);

  return result;
}

/**
 * Generate trajectory health description
 */
async function generateTrajectoryHealthDescription(
  analytics: BScBioY2Analytics,
  context: BScBioY2AIContext,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions['trajectory_health']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-2 student understand their trajectory health in India.

STUDENT CONTEXT:
- Trajectory Health: ${analytics.primary_analytics.trajectory_health.description}
- Trajectory Status: ${context.trajectory_profile.trajectory_status}
- Trajectory Health Index: ${analytics.indices.trajectory_health_index}%
- Biotechnology Commitment: ${context.trajectory_profile.biotechnology_commitment}
- Pivot Consideration: ${context.trajectory_profile.pivot_consideration}
- Long-term Vision Clarity: ${context.trajectory_profile.long_term_vision_clarity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for biotechnology career trajectories
- Consider trajectory adjustments in Indian context
- Ensure supportive, non-judgmental tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY2] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
        throw new Error('Missing required fields in response');
      }
      const normalized = validateAndNormalizeGeminiOutput(parsed.structured);
      return {
        summary: parsed.summary,
        structured: normalized || parsed.structured,
      };
    },
    { mergeEnrichment: true, useGeminiFallback: true }
  );

  if (!validateStructuredDescription(result.structured)) {
    throw new Error('Final structured description failed validation');
  }

  // Enhance summary with market data insights from Perplexity
  result.summary = await enhanceWithMarketData(result.summary, 'trajectory health', 2);

  return result;
}

// =====================================================
// MAIN GENERATOR FUNCTION
// =====================================================

/**
 * Generate all AI descriptions for B.Sc Biotechnology Year 2
 */
export async function generateAllBScBioY2AIDescriptions(
  analytics: BScBioY2Analytics,
  signals: BScBioY2Signals,
  aiGateway: AIGateway
): Promise<BScBioY2AIDescriptions> {
  const context = buildBScBioY2AIContext(analytics, signals);

  // Generate all descriptions in parallel
  const [
    specialization_discovery,
    research_readiness,
    advanced_foundations,
    skill_building_momentum,
    competitive_positioning,
    financial_planning,
    career_path_clarity,
    trajectory_health,
  ] = await Promise.all([
    generateSpecializationDiscoveryDescription(analytics, context, aiGateway),
    generateResearchReadinessDescription(analytics, context, aiGateway),
    generateAdvancedFoundationsDescription(analytics, context, aiGateway),
    generateSkillBuildingMomentumDescription(analytics, context, aiGateway),
    generateCompetitivePositioningDescription(analytics, context, aiGateway),
    generateFinancialPlanningDescription(analytics, context, aiGateway),
    generateCareerPathClarityDescription(analytics, context, aiGateway),
    generateTrajectoryHealthDescription(analytics, context, aiGateway),
  ]);

  return {
    specialization_discovery,
    research_readiness,
    advanced_foundations,
    skill_building_momentum,
    competitive_positioning,
    financial_planning,
    career_path_clarity,
    trajectory_health,
  };
}
