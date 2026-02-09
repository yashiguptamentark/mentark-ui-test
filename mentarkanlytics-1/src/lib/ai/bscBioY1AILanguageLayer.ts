/**
 * B.Sc Biotechnology Year 1 AI Language Layer
 * 
 * Generates AI-powered descriptions for B.Sc Biotechnology Year-1 analytics.
 * Focus: Foundation signals, lab readiness, biological thinking, career awareness.
 * 
 * TONE: Reassuring + honest (no urgency, normalize uncertainty)
 * 
 * Uses BBA ensemble pattern: OpenAI (primary) + Gemini (enrichment)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BScBioY1Analytics, BScBioY1Signals } from '../analytics/bsc-bio-y1-analytics';
import { buildBScBioY1AIContext, BScBioY1AIContext } from './bscBioY1AIContextBuilder';
import { StructuredDescription } from './commerceY2AILanguageLayer';
import { executeEnsemblePattern, validateAndNormalizeGeminiOutput } from './multiModelSynthesis';
import { selectAIModel, AITaskType } from './aiModelRouter';
import { logger } from '../utils/logger';
import { parseAIJSON } from './jsonHelper';
import {
  getBioTechMarketData,
  addBioTechMarketDataInsights
} from './bioTechPerplexityResearch';

// Re-export StructuredDescription for use in other files
export type { StructuredDescription };

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBioY1AIDescriptions {
  identity_clarity: {
    summary: string;
    structured: StructuredDescription;
  };
  lab_readiness: {
    summary: string;
    structured: StructuredDescription;
  };
  biological_thinking: {
    summary: string;
    structured: StructuredDescription;
  };
  learning_orientation: {
    summary: string;
    structured: StructuredDescription;
  };
  career_awareness: {
    summary: string;
    structured: StructuredDescription;
  };
  financial_reality: {
    summary: string;
    structured: StructuredDescription;
  };
  resilience_persistence: {
    summary: string;
    structured: StructuredDescription;
  };
  foundation_strength: {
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
  year: 1 | 2 | 3
): Promise<string> {
  try {
    const marketData = await getBioTechMarketData(category, year);
    if (marketData) {
      return addBioTechMarketDataInsights(summary, marketData);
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
 * Generate identity clarity description
 */
async function generateIdentityClarityDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['identity_clarity']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their identity clarity and career awareness in India.

CRITICAL RULES (YEAR-1 SPECIFIC):
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty, no urgency)
- NO urgency language (avoid prescriptive phrases like "must", "should", "act now")
- NO comparison language (avoid phrases like "better than", "worse than", "behind others")
- Explain what this identity clarity pattern typically means, who usually shows this pattern, what it indicates, what to be mindful of, and how it can evolve
- Use neutral, factual, non-promotional language
- Focus on explaining patterns, not making predictions
- Remember: Year-1 is about foundation formation and exploration

STUDENT CONTEXT:
- Identity Clarity: ${analytics.identity_clarity}
- Career Clarity Band: ${context.foundation_profile.biological_thinking_band}
- Career Clusters: ${context.career_alignment.top_clusters.map(c => c.cluster_id).join(', ')}
- Research vs Industry Clarity: ${context.career_alignment.research_vs_industry_clarity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%
- Year: 1 (First year of B.Sc Biotechnology - foundation and exploration phase)

CORE INDICES:
- Career Clarity: ${analytics.indices.career_clarity}%
- Intrinsic Motivation: ${analytics.indices.intrinsic_motivation}%
- Foundation Readiness: ${analytics.indices.foundation_readiness_score}%

YEAR-1 CONTEXT: First year is about foundation formation and career exploration. This student is in an early stage of biotechnology studies. The core question is: "Are healthy foundations forming?" Uncertainty is normal and expected at this stage.

TASK:
Generate a brief summary (2-3 sentences) and a structured 5-section explanation of what this identity clarity means for a B.Sc Biotechnology Year-1 student in India.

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

Be factual, neutral, reassuring, and respectful. No motivational language, no promises, no predictions, NO URGENCY. Focus on B.Sc Biotechnology Year-1 student context in India.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific cultural context for biotechnology career exploration
- Consider regional variations in biotechnology education and career paths
- Include broader perspective on first-year career awareness in Indian context
- Ensure reassuring, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'identity clarity and career awareness', 1);

  return result;
}

/**
 * Generate lab readiness description
 */
async function generateLabReadinessDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['lab_readiness']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their lab readiness in India.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone
- NO urgency language
- Explain what this lab readiness pattern typically means

STUDENT CONTEXT:
- Lab Readiness: ${analytics.lab_readiness}
- Lab Readiness Band: ${context.foundation_profile.lab_readiness_band}
- Lab Readiness Score: ${analytics.indices.lab_readiness_score}%
- Theory-Lab Connection: ${context.learning_patterns.theory_lab_connection}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this lab readiness means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields as above.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for biotechnology lab education
- Consider lab infrastructure variations across Indian institutions
- Ensure reassuring, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'lab readiness', 1);

  return result;
}

/**
 * Generate biological thinking description
 */
async function generateBiologicalThinkingDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['biological_thinking']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their biological thinking capabilities in India.

STUDENT CONTEXT:
- Biological Thinking: ${analytics.biological_thinking}
- Biological Thinking Band: ${context.foundation_profile.biological_thinking_band}
- Biological Thinking Score: ${analytics.indices.biological_thinking_score}%
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this biological thinking means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for biological sciences education
- Ensure reassuring, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'biological thinking', 1);

  return result;
}

/**
 * Generate learning orientation description
 */
async function generateLearningOrientationDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['learning_orientation']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their learning orientation in India.

STUDENT CONTEXT:
- Learning Orientation: ${analytics.learning_orientation}
- Dominant Learning Style: ${context.learning_patterns.learning_orientation}
- Biological Archetype: ${context.learning_patterns.biological_archetype}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this learning orientation means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for learning styles in biotechnology
- Ensure reassuring, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'learning orientation', 1);

  return result;
}

/**
 * Generate career awareness description
 */
async function generateCareerAwarenessDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['career_awareness']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their career awareness in India.

STUDENT CONTEXT:
- Career Awareness: ${analytics.career_awareness}
- Career Clarity: ${analytics.indices.career_clarity}%
- Top Career Clusters: ${context.career_alignment.top_clusters.map(c => c.cluster_id).join(', ')}
- Research vs Industry: ${context.career_alignment.research_vs_industry_clarity}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this career awareness means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for biotechnology career paths
- Consider research vs industry career options in India
- Ensure reassuring, non-urgent tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'career awareness', 1);

  return result;
}

/**
 * Generate financial reality description
 */
async function generateFinancialRealityDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['financial_reality']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their financial reality in India.

STUDENT CONTEXT:
- Financial Reality: ${analytics.financial_reality}
- Financial Pressure Band: ${context.constraint_profile.financial_band}
- Financial Pressure Index: ${analytics.indices.financial_pressure_index}%
- Resource Access: ${context.constraint_profile.resource_access}
- Opportunity Accessibility: ${context.constraint_profile.opportunity_accessibility}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this financial reality means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for financial considerations in biotechnology education
- Consider scholarship and funding opportunities
- Ensure sensitive, respectful tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'financial reality', 1);

  return result;
}

/**
 * Generate resilience persistence description
 */
async function generateResiliencePersistenceDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['resilience_persistence']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their resilience and persistence in India.

STUDENT CONTEXT:
- Resilience & Persistence: ${analytics.resilience_persistence}
- Resilience Band: ${context.foundation_profile.learning_resilience_band}
- Learning Resilience: ${analytics.indices.learning_resilience}%
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this resilience means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for resilience in biotechnology studies
- Ensure reassuring, supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'resilience and persistence', 1);

  return result;
}

/**
 * Generate foundation strength description
 */
async function generateFoundationStrengthDescription(
  analytics: BScBioY1Analytics,
  context: BScBioY1AIContext,
  aiGateway: AIGateway
): Promise<BScBioY1AIDescriptions['foundation_strength']> {
  const prompt = `You are helping a B.Sc Biotechnology Year-1 student understand their foundation strength in India.

STUDENT CONTEXT:
- Foundation Strength: ${analytics.foundation_strength}
- Foundation Readiness Band: ${context.foundation_profile.foundation_strength_band}
- Foundation Readiness Score: ${analytics.indices.foundation_readiness_score}%
- Priority Areas: ${analytics.foundation_readiness.priority_areas.join(', ')}
- Strengths: ${analytics.foundation_readiness.strengths.join(', ')}
- Confidence Score: ${(context.confidence_score * 100).toFixed(0)}%

TASK:
Generate a brief summary and structured 5-section explanation of what this foundation strength means for a B.Sc Biotechnology Year-1 student in India.

Return ONLY valid JSON with summary and structured fields.`;

  const geminiPrompt = `${prompt}

ADDITIONAL CONTEXT FOR ENRICHMENT:
- Provide India-specific context for biotechnology foundation building
- Ensure reassuring, supportive tone`;

  const openaiModel = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);
  const geminiModel = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
  
  const result = await executeEnsemblePattern<{ summary: string; structured: StructuredDescription }>(
    async () => await aiGateway.callAI({ role: 'explanation', prompt, provider: 'openai', model: openaiModel.model } as any),
    async () => await aiGateway.callAI({ role: 'explanation', prompt: geminiPrompt, provider: 'gemini', model: geminiModel.model } as any),
    (content: string) => {
      const parsed = parseAIJSON<any>(content);
      if (!parsed || !parsed.summary || !parsed.structured) {
        logger.error('[BScBioY1] Failed to parse or validate response', { contentSnippet: content.substring(0, 200) });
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
  result.summary = await enhanceWithMarketData(result.summary, 'foundation strength', 1);

  return result;
}

// =====================================================
// MAIN FUNCTION
// =====================================================

/**
 * Generate all B.Sc Biotechnology Year-1 AI descriptions
 */
export async function generateBScBioY1AIDescriptions(
  analytics: BScBioY1Analytics,
  signals: BScBioY1Signals
): Promise<BScBioY1AIDescriptions> {
  try {
    const aiGateway = new AIGateway();
    
    // Build enriched context
    const context = buildBScBioY1AIContext(analytics, signals);
    
    // Generate all descriptions in parallel
    const [
      identity_clarity,
      lab_readiness,
      biological_thinking,
      learning_orientation,
      career_awareness,
      financial_reality,
      resilience_persistence,
      foundation_strength,
    ] = await Promise.all([
      generateIdentityClarityDescription(analytics, context, aiGateway),
      generateLabReadinessDescription(analytics, context, aiGateway),
      generateBiologicalThinkingDescription(analytics, context, aiGateway),
      generateLearningOrientationDescription(analytics, context, aiGateway),
      generateCareerAwarenessDescription(analytics, context, aiGateway),
      generateFinancialRealityDescription(analytics, context, aiGateway),
      generateResiliencePersistenceDescription(analytics, context, aiGateway),
      generateFoundationStrengthDescription(analytics, context, aiGateway),
    ]);
    
    return {
      identity_clarity,
      lab_readiness,
      biological_thinking,
      learning_orientation,
      career_awareness,
      financial_reality,
      resilience_persistence,
      foundation_strength,
    };
  } catch (error) {
    logger.error('[BScBioY1AI] Error generating descriptions', error as Error);
    throw error;
  }
}



