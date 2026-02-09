/**
 * B.Sc Biotechnology Year 3 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Biotechnology Year-3 analytics.
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness.
 * 
 * TONE: Supportive + honest (Year 3 is about decision-making and commitment)
 * 
 * Uses BBA ensemble pattern: OpenAI (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScBioY3Analytics, BScBioY3Signals } from '../analytics/bsc-bio-y3-analytics';
import { buildBScBioY3AIContext, BScBioY3AIContext } from './bscBioY3AIContextBuilder';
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

export interface BScBioY3AIDescriptions {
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
 * Generate specialization clarity description
 */
async function generateSpecializationClarityDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['specialization_clarity']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their specialization clarity in India.

CRITICAL RULES (YEAR-3 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use SUPPORTIVE + HONEST tone (Year 3 is about decision-making and commitment)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- Explain what this specialization pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-3 is about decision clarity and commitment

STUDENT CONTEXT:
- Specialization Clarity: ${analytics.primary_analytics.specialization_clarity.clarity_level}
- Specialization Clarity Band: ${context.specialization_profile.specialization_clarity_band}
- Specialization Clarity Score: ${analytics.indices.specialization_clarity_score}%
- Top Areas: ${context.specialization_profile.top_areas.map(a => a.area).join(', ')}
- Research vs Industry Clarity: ${context.specialization_profile.research_vs_industry_clarity}
- PhD Interest: ${context.specialization_profile.phd_interest}
- Biotechnology Identity: ${context.specialization_profile.biotechnology_identity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 3 (Third year of B.Sc Biotechnology - decision and commitment phase)

CORE INDICES:
- Specialization Clarity Index: ${analytics.indices.specialization_clarity_score}%
- Competitive Readiness: ${analytics.indices.competitive_readiness_score}%
- Financial Feasibility: ${analytics.indices.financial_feasibility_score}%
- Career Commitment: ${analytics.indices.career_commitment_score}%

YEAR-3 CONTEXT: Third year is about decision clarity and commitment. This student is making critical decisions about their biotechnology specialization and career path. The core question is: "What am I? What do I want? What can I do?"

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this specialization clarity means for a B.Sc Biotechnology Year-3 student in India.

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

Be factual, neutral, supportive, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Sc Biotechnology Year-3 student context in India.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for biotechnology specialization decisions in Year 3
- Consider regional variations in biotechnology specializations and career paths
- Include broader perspective on third-year specialization decisions in Indian context
- Ensure supportive, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'specialization clarity', 3);

  return result;
}

/**
 * Generate competitive exam readiness description
 */
async function generateCompetitiveExamReadinessDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['competitive_exam_readiness']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their competitive exam readiness in India.

STUDENT CONTEXT:
- Competitive Exam Readiness: ${analytics.primary_analytics.competitive_exam_readiness.readiness_level}
- Competitive Readiness Band: ${context.competitive_exam_profile.competitive_readiness_band}
- Competitive Readiness Score: ${analytics.indices.competitive_readiness_score}%
- GATE Prep Status: ${context.competitive_exam_profile.gate_prep_status}
- CSIR-NET Prep Status: ${context.competitive_exam_profile.csir_prep_status}
- Exam Confidence: ${context.competitive_exam_profile.exam_confidence}
- Mock Test Performance: ${context.competitive_exam_profile.mock_test_performance}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for competitive exams (GATE Biotechnology, CSIR-NET Life Sciences)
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
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'competitive exam readiness', 3);

  return result;
}

/**
 * Generate financial reality description
 */
async function generateFinancialRealityDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['financial_reality']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their financial reality in India.

STUDENT CONTEXT:
- Financial Reality: ${analytics.primary_analytics.financial_reality.feasibility_level}
- Financial Feasibility Band: ${context.financial_profile.financial_feasibility_band}
- Financial Feasibility Score: ${analytics.indices.financial_feasibility_score}%
- Family Support: ${context.financial_profile.family_support_level}
- Income Urgency: ${context.financial_profile.income_urgency}
- Loan Comfort: ${context.financial_profile.loan_comfort}
- Risk Tolerance: ${context.financial_profile.risk_tolerance}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for financial planning in biotechnology
- Consider financial support options and loan programs in India
- Ensure supportive, non-judgmental tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'financial reality', 3);

  return result;
}

/**
 * Generate career commitment description
 */
async function generateCareerCommitmentDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['career_commitment']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their career commitment in India.

STUDENT CONTEXT:
- Career Commitment: ${analytics.primary_analytics.career_commitment.commitment_level}
- Career Commitment Band: ${context.career_commitment_profile.career_commitment_band}
- Career Commitment Score: ${analytics.indices.career_commitment_score}%
- Biotechnology Identity: ${context.career_commitment_profile.biotechnology_identity}
- Pivot Openness: ${context.career_commitment_profile.pivot_openness}
- Vision Clarity: ${context.career_commitment_profile.vision_clarity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for biotechnology career commitment
- Consider career paths and opportunities in Indian biotechnology sector
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'career commitment', 3);

  return result;
}

/**
 * Generate application readiness description
 */
async function generateApplicationReadinessDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['application_readiness']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their application readiness in India.

STUDENT CONTEXT:
- Application Readiness: ${analytics.primary_analytics.application_readiness.readiness_level}
- Application Readiness Band: ${context.application_readiness_profile.application_readiness_band}
- Application Readiness Score: ${analytics.indices.application_readiness_score}%
- Portfolio Strength: ${context.application_readiness_profile.portfolio_strength}
- Coding Proficiency: ${context.application_readiness_profile.coding_proficiency}
- Research Experience: ${context.application_readiness_profile.research_experience}
- Internship Experience: ${context.application_readiness_profile.internship_experience}
- Skill Gaps: ${context.application_readiness_profile.skill_gaps.join(', ') || 'None identified'}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for application readiness in biotechnology
- Consider application requirements for M.Sc programs and industry jobs in India
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'application readiness', 3);

  return result;
}

/**
 * Generate research vs industry clarity description
 */
async function generateResearchVsIndustryClarityDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['research_vs_industry_clarity']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their research vs industry clarity in India.

STUDENT CONTEXT:
- Research vs Industry Clarity: ${analytics.primary_analytics.research_vs_industry_clarity.clarity_level}
- Research vs Industry Band: ${context.research_vs_industry_profile.research_vs_industry_band}
- Research vs Industry Score: ${analytics.indices.research_vs_industry_clarity_score}%
- Research Interest: ${context.research_vs_industry_profile.research_interest}
- Industry Interest: ${context.research_vs_industry_profile.industry_interest}
- Work Environment Preference: ${context.research_vs_industry_profile.work_env_preference}
- PhD Interest Clarity: ${context.research_vs_industry_profile.phd_interest_clarity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for research vs industry paths in biotechnology
- Consider research opportunities and industry jobs in Indian context
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'research vs industry clarity', 3);

  return result;
}

/**
 * Generate geographic mobility description
 */
async function generateGeographicMobilityDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['geographic_mobility']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their geographic mobility in India.

STUDENT CONTEXT:
- Geographic Mobility: ${analytics.primary_analytics.geographic_mobility.mobility_level}
- Geographic Flexibility Score: ${analytics.indices.geographic_flexibility_score}%
- Mobility Level: ${context.geographic_mobility_profile.mobility_level}
- Metro Necessity: ${context.geographic_mobility_profile.metro_necessity}
- Location Constraints: ${context.geographic_mobility_profile.location_constraints}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for geographic mobility in biotechnology
- Consider biotechnology hubs and opportunities across Indian cities
- Ensure supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'geographic mobility', 3);

  return result;
}

/**
 * Generate decision anxiety description
 */
async function generateDecisionAnxietyDescription(
  analytics: BScBioY3Analytics,
  context: BScBioY3AIContext,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions['decision_anxiety']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-3 student understand their decision anxiety in India.

STUDENT CONTEXT:
- Decision Anxiety: ${analytics.primary_analytics.decision_anxiety.anxiety_level}
- Decision Confidence Band: ${context.decision_anxiety_profile.decision_confidence_band}
- Decision Confidence Score: ${analytics.indices.decision_confidence_score}%
- Primary Worries: ${context.decision_anxiety_profile.primary_worries.join(', ') || 'General uncertainty'}
- Time Pressure: ${context.decision_anxiety_profile.time_pressure}
- Decision Paralysis: ${context.decision_anxiety_profile.decision_paralysis}
- Support System: ${context.decision_anxiety_profile.support_system}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK: Generate summary and structured explanation. Return ONLY valid JSON as above.`;

  const geminiPrompt = `${prompt}
- Provide India-specific context for decision-making in biotechnology
- Consider support systems and resources available in India
- Ensure supportive, empathetic tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY3] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'decision anxiety', 3);

  return result;
}

// =====================================================
// MAIN GENERATOR FUNCTION
// =====================================================

/**
 * Generate all AI descriptions for B.Sc Biotechnology Year 3
 */
export async function generateAllBScBioY3AIDescriptions(
  analytics: BScBioY3Analytics,
  signals: BScBioY3Signals,
  aiGateway: AIGateway
): Promise<BScBioY3AIDescriptions> {
  const context = buildBScBioY3AIContext(analytics, signals);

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
    generateSpecializationClarityDescription(analytics, context, aiGateway),
    generateCompetitiveExamReadinessDescription(analytics, context, aiGateway),
    generateFinancialRealityDescription(analytics, context, aiGateway),
    generateCareerCommitmentDescription(analytics, context, aiGateway),
    generateApplicationReadinessDescription(analytics, context, aiGateway),
    generateResearchVsIndustryClarityDescription(analytics, context, aiGateway),
    generateGeographicMobilityDescription(analytics, context, aiGateway),
    generateDecisionAnxietyDescription(analytics, context, aiGateway),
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
  };
}








