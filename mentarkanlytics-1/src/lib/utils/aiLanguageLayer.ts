/**
 * AI LANGUAGE LAYER
 * 
 * Converts signals into user-facing insights.
 * 
 * CRITICAL PRINCIPLES:
 * - AI ONLY receives: signal bands, conflict flags, user context
 * - AI NEVER receives: raw answers, scoring logic, final authority
 * - AI's role: Explain outcomes, provide empathy, generate recommendations
 * - AI NEVER decides: scores, logic, or meaning
 * 
 * SECURITY: API keys must be provided via environment variables.
 * This file is legacy code for NEET diagnostic and may be deprecated.
 */

// SECURITY: API keys must be provided via environment variables
// This file is legacy code for NEET diagnostic and may be deprecated.
// All API keys are accessed via process.env at runtime to prevent hardcoding.

import { FinalSignals } from '../types/signals';
import { logger } from './logger';
import { env } from './env';

/**
 * AI API PRICING (Per 1 Million Tokens)
 * Updated: December 2024
 * Prices in USD
 */
const AI_PRICING = {
  openai: {
    'gpt-4o': { input: 2.50, output: 10.00 },
    'gpt-4o-mini': { input: 0.075, output: 0.30 },
    'gpt-4-turbo': { input: 10.00, output: 30.00 },
    'gpt-4': { input: 30.00, output: 60.00 },
  },
  gemini: {
    'gemini-2.5-flash': { input: 0.075, output: 0.30 },
    'gemini-2.5-pro': { input: 1.25, output: 5.00 },
    'gemini-3-pro-preview': { input: 1.25, output: 5.00 },
    'gemini-2.5-flash-lite': { input: 0.075, output: 0.30 },
    // Note: gemini-2.0-flash discontinued March 31, 2026 - kept for backward compatibility, will map to gemini-2.5-flash
    'gemini-2.0-flash': { input: 0.075, output: 0.30 },
    'gemini-1.5-flash': { input: 0.075, output: 0.30 },
  },
  perplexity: {
    'sonar-deep-research': { input: 1.00, output: 1.00 },
  },
} as const;

/**
 * Cost tracking interface
 */
export interface AICostTracking {
  provider: 'openai' | 'gemini' | 'perplexity';
  model: string;
  inputTokens: number;
  outputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
}

/**
 * Cost tracking summary
 */
export interface AICostSummary {
  totalCost: number;
  costBreakdown: AICostTracking[];
  modelsUsed: string[];
}

/**
 * Calculate cost for an AI API call
 */
function calculateAICost(
  provider: 'openai' | 'gemini' | 'perplexity',
  model: string,
  inputTokens: number,
  outputTokens: number
): AICostTracking {
  const providerPricing = AI_PRICING[provider];
  const pricing: { input: number; output: number } | undefined = providerPricing
    ? (providerPricing[model as keyof typeof providerPricing] as { input: number; output: number } | undefined)
    : undefined;

  if (!pricing) {
    logger.warn(`[COST] Unknown pricing for ${provider}/${model}, using $0`);
    return {
      provider,
      model,
      inputTokens,
      outputTokens,
      inputCost: 0,
      outputCost: 0,
      totalCost: 0,
    };
  }

  const inputCost = (inputTokens / 1_000_000) * pricing.input;
  const outputCost = (outputTokens / 1_000_000) * pricing.output;
  const totalCost = inputCost + outputCost;

  return {
    provider,
    model,
    inputTokens,
    outputTokens,
    inputCost,
    outputCost,
    totalCost,
  };
}

export interface AIInsights {
  academicInsights: {
    summary: string;
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
  };
  cognitiveInsights: {
    profile: string;
    description: string;
    learningRecommendations: string[];
  };
  mindsetInsights: {
    profile: string;
    description: string;
    stressAnalysis: string;
    recommendations: string[];
  };
  habitInsights: {
    profile: string;
    description: string;
    recommendations: string[];
  };
  improvementRoadmap: {
    immediateActions: string[];
    weeklyPlan: string[];
    monthlyMilestones: string[];
    timeline: string;
  };
  conflictExplanations: Array<{
    conflict: string;
    explanation: string;
    actionItems: string[];
  }>;
}

/**
 * Generate prompt for AI from signals
 */
function generateSignalPrompt(finalSignals: FinalSignals): string {
  const { signalBands, conflictFlags, userContext } = finalSignals;

  return `
You are a diagnostic insights generator for competitive exam preparation (${userContext.examType.toUpperCase()}).

IMPORTANT: You receive PROCESSED SIGNALS, NOT raw answers. All logic and scoring has already been determined by rules.

SIGNAL BANDS (0-100 scale):
- Academic Strength: ${signalBands.academic}/100
- Cognitive Blueprint: ${signalBands.cognitive}/100
- Exam Mindset: ${signalBands.mindset}/100
- Study Habits: ${signalBands.habits}/100
- Rank Potential: ${signalBands.rank}/100

CONFLICT FLAGS:
${conflictFlags.hasConflicts
      ? conflictFlags.conflicts.map(c => `- ${c.type}: ${c.description} (${c.severity} severity)`).join('\n')
      : '- No conflicts detected'
    }

USER CONTEXT:
- Exam Type: ${userContext.examType.toUpperCase()}
- Analysis Date: ${userContext.timestamp}

YOUR TASK:
Convert these signals into personalized, empathetic, actionable insights. Focus on:
1. Tone and clarity
2. Empathy and encouragement
3. Specific, actionable recommendations
4. Explaining conflicts (if any) in understandable terms

DO NOT:
- Recalculate scores or logic
- Question the signal values
- Make up new scores or metrics
- Provide generic advice

DO:
- Explain what the signals mean in practical terms
- Provide specific, exam-focused recommendations
- Address conflicts with clear explanations
- Use encouraging, supportive language
- Reference ${userContext.examType.toUpperCase()}-specific patterns and strategies

Return your response as valid JSON matching this structure:
{
  "academicInsights": {
    "summary": "2-3 sentence summary",
    "strengths": ["strength 1", "strength 2"],
    "weaknesses": ["weakness 1", "weakness 2"],
    "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"]
  },
  "cognitiveInsights": {
    "profile": "Profile name (e.g., 'Logical Pattern Solver')",
    "description": "2-3 sentence description",
    "learningRecommendations": ["rec 1", "rec 2", "rec 3"]
  },
  "mindsetInsights": {
    "profile": "Profile name (e.g., 'Calm Performer')",
    "description": "2-3 sentence description",
    "stressAnalysis": "Analysis of stress patterns",
    "recommendations": ["rec 1", "rec 2"]
  },
  "habitInsights": {
    "profile": "Profile name",
    "description": "2-3 sentence description",
    "recommendations": ["rec 1", "rec 2"]
  },
  "improvementRoadmap": {
    "immediateActions": ["action 1", "action 2", "action 3"],
    "weeklyPlan": ["plan 1", "plan 2"],
    "monthlyMilestones": ["milestone 1", "milestone 2"],
    "timeline": "Overall timeline description"
  },
  "conflictExplanations": [
    {
      "conflict": "Conflict type",
      "explanation": "User-friendly explanation",
      "actionItems": ["action 1", "action 2"]
    }
  ]
}
`;
}

/**
 * OpenAI: Converts signals → personalized explanations
 */
async function generateInsightsWithOpenAI(finalSignals: FinalSignals): Promise<{ insights: Partial<AIInsights>; cost: AICostTracking | null }> {
  const prompt = generateSignalPrompt(finalSignals);
  // Updated: Replaced gpt-4-turbo and gpt-4 (legacy/expensive) with gpt-4o
  const models = ['gpt-4o', 'gpt-4o-mini'];

  for (const model of models) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${env.openaiApiKey()}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert diagnostic insights generator. You receive processed signals and convert them into empathetic, actionable explanations. Return ONLY valid JSON, no markdown, no explanations.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 3000
        })
      });

      if (!response.ok) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI API error with all models');
          return { insights: {}, cost: null };
        }
        continue;
      }

      const data = await response.json();
      const rawText = data.choices?.[0]?.message?.content;
      if (!rawText) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI returned empty response');
          return { insights: {}, cost: null };
        }
        continue;
      }

      // Track costs
      const usage = data.usage;
      const cost = calculateAICost('openai', model, usage.prompt_tokens, usage.completion_tokens);

      // Log cost
      logger.debug(`[COST] OpenAI ${model}: ${cost.inputTokens} in + ${cost.outputTokens} out = $${cost.totalCost.toFixed(6)}`);

      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return { insights: JSON.parse(jsonMatch[0]), cost };
      }

      if (model === models[models.length - 1]) {
        logger.warn('No JSON found in OpenAI response');
        return { insights: {}, cost };
      }
    } catch (error) {
      if (model === models[models.length - 1]) {
        logger.error('OpenAI analysis error', error instanceof Error ? error : new Error(String(error)));
        return { insights: {}, cost: null };
      }
      continue;
    }
  }

  return { insights: {}, cost: null };
}

/**
 * Gemini: Checks internal consistency, flags contradictions
 */
async function generateInsightsWithGemini(finalSignals: FinalSignals): Promise<{ insights: Partial<AIInsights>; cost: AICostTracking | null }> {
  const prompt = generateSignalPrompt(finalSignals);
  // Migrated from gemini-2.0-flash (discontinued March 31, 2026) to gemini-2.5-flash
  // Updated: Replaced gemini-1.5-flash (legacy) with gemini-2.5-flash-lite (current, cost-effective)
  const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-3-pro-preview', 'gemini-2.5-flash-lite'];

  for (const model of models) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.geminiApiKey()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 4000,
          }
        })
      });

      if (!response.ok) {
        if (model === models[models.length - 1]) {
          logger.warn('Gemini API error');
          return { insights: {}, cost: null };
        }
        continue;
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        if (model === models[models.length - 1]) {
          logger.warn('Gemini returned empty response');
          return { insights: {}, cost: null };
        }
        continue;
      }

      // Track costs - Gemini returns usage in usageMetadata
      const usageMetadata = data.usageMetadata;
      const inputTokens = usageMetadata?.promptTokenCount || 0;
      const outputTokens = usageMetadata?.candidatesTokenCount || 0;
      const cost = calculateAICost('gemini', model, inputTokens, outputTokens);

      // Log cost
      logger.debug(`[COST] Gemini ${model}: ${cost.inputTokens} in + ${cost.outputTokens} out = $${cost.totalCost.toFixed(6)}`);

      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return { insights: JSON.parse(jsonMatch[0]), cost };
      }
    } catch (error) {
      if (model === models[models.length - 1]) {
        logger.error('Gemini analysis error', error instanceof Error ? error : new Error(String(error)));
        return { insights: {}, cost: null };
      }
      continue;
    }
  }
  return { insights: {}, cost: null };
}

/**
 * Perplexity: Validates market & career reality, injects neutral facts
 */
async function generateInsightsWithPerplexity(finalSignals: FinalSignals): Promise<{ insights: Partial<AIInsights>; cost: AICostTracking | null }> {
  const { signalBands, userContext } = finalSignals;

  const prompt = `Based on these ${userContext.examType.toUpperCase()} diagnostic signals:
- Academic: ${signalBands.academic}/100
- Cognitive: ${signalBands.cognitive}/100
- Mindset: ${signalBands.mindset}/100
- Habits: ${signalBands.habits}/100
- Rank Potential: ${signalBands.rank}/100

Provide market reality validation and neutral facts:
- Typical improvement timelines for students with similar profiles
- Realistic expectations for ${userContext.examType.toUpperCase()} preparation
- Industry benchmarks and statistics
- Evidence-based learning strategies

Return ONLY valid JSON with realistic timelines and benchmarks.`;

  try {
    // Sanitize API Key
    const apiKey = (env.perplexityApiKey() || '').trim().replace(/^["']|["']$/g, '');

    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      body: JSON.stringify({
        model: 'sonar-deep-research',
        messages: [
          {
            role: 'system',
            content: 'You are a JSON-only API. Return ONLY valid JSON with realistic timelines, benchmarks, and evidence-based strategies.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 1500
      })
    });

    if (!response.ok) {
      logger.warn('Perplexity API failed');
      return { insights: {}, cost: null };
    }

    const data = await response.json();
    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) {
      logger.warn('Perplexity returned empty response');
      return { insights: {}, cost: null };
    }

    // Track costs - Perplexity uses same format as OpenAI
    const usage = data.usage;
    const inputTokens = usage?.prompt_tokens || 0;
    const outputTokens = usage?.completion_tokens || 0;
    const cost = calculateAICost('perplexity', 'sonar-deep-research', inputTokens, outputTokens);

    // Log cost
    logger.debug(`[COST] Perplexity sonar-deep-research: ${cost.inputTokens} in + ${cost.outputTokens} out = $${cost.totalCost.toFixed(6)}`);

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return { insights: JSON.parse(jsonMatch[0]), cost };
    }

    return { insights: {}, cost };
  } catch (error) {
    logger.error('Perplexity analysis error', error instanceof Error ? error : new Error(String(error)));
    return { insights: {}, cost: null };
  }
}

/**
 * Synthesize insights from multiple AI models
 */
function synthesizeInsights(
  openaiResult: Partial<AIInsights>,
  geminiResult: Partial<AIInsights>,
  perplexityResult: Partial<AIInsights>
): AIInsights {
  // Use OpenAI as primary (best for explanations)
  // Use Gemini for consistency checks
  // Use Perplexity for realistic timelines

  return {
    academicInsights: openaiResult.academicInsights || geminiResult.academicInsights || {
      summary: 'Academic profile analysis',
      strengths: [],
      weaknesses: [],
      recommendations: []
    },
    cognitiveInsights: openaiResult.cognitiveInsights || geminiResult.cognitiveInsights || {
      profile: 'General Learner',
      description: 'Balanced cognitive profile',
      learningRecommendations: []
    },
    mindsetInsights: openaiResult.mindsetInsights || geminiResult.mindsetInsights || {
      profile: 'Moderate Performer',
      description: 'Moderate stress with room for improvement',
      stressAnalysis: 'Stress levels are manageable',
      recommendations: []
    },
    habitInsights: openaiResult.habitInsights || geminiResult.habitInsights || {
      profile: 'Developing Student',
      description: 'Study habits show potential',
      recommendations: []
    },
    improvementRoadmap: perplexityResult.improvementRoadmap || openaiResult.improvementRoadmap || geminiResult.improvementRoadmap || {
      immediateActions: [],
      weeklyPlan: [],
      monthlyMilestones: [],
      timeline: '3-month intensive preparation'
    },
    conflictExplanations: openaiResult.conflictExplanations || geminiResult.conflictExplanations || []
  };
}

/**
 * Aggregate costs from all AI providers
 */
function aggregateCosts(costs: (AICostTracking | null)[]): AICostSummary {
  const validCosts = costs.filter((c): c is AICostTracking => c !== null);
  const totalCost = validCosts.reduce((sum, cost) => sum + cost.totalCost, 0);
  const modelsUsed = validCosts.map(c => `${c.provider}:${c.model}`);

  return {
    totalCost,
    costBreakdown: validCosts,
    modelsUsed,
  };
}

/**
 * Main function: Generate insights from signals
 * Returns insights and cost tracking information
 */
export async function generateInsightsFromSignals(finalSignals: FinalSignals): Promise<{
  insights: AIInsights;
  costTracking: AICostSummary;
}> {
  try {
    // Run all three models in parallel
    const [openaiResult, geminiResult, perplexityResult] = await Promise.allSettled([
      generateInsightsWithOpenAI(finalSignals),
      generateInsightsWithGemini(finalSignals),
      generateInsightsWithPerplexity(finalSignals)
    ]);

    const openai = openaiResult.status === 'fulfilled' ? openaiResult.value : { insights: {}, cost: null };
    const gemini = geminiResult.status === 'fulfilled' ? geminiResult.value : { insights: {}, cost: null };
    const perplexity = perplexityResult.status === 'fulfilled' ? perplexityResult.value : { insights: {}, cost: null };

    // Aggregate costs
    const costTracking = aggregateCosts([openai.cost, gemini.cost, perplexity.cost]);

    // Log total cost
    logger.debug(`[COST] Total AI cost: $${costTracking.totalCost.toFixed(6)} (${costTracking.modelsUsed.join(', ')})`);

    // Synthesize results
    const insights = synthesizeInsights(openai.insights, gemini.insights, perplexity.insights);

    return {
      insights,
      costTracking,
    };
  } catch (error) {
    logger.error('AI language layer error', error instanceof Error ? error : new Error(String(error)));
    // Return default structure if all fail
    return {
      insights: {
        academicInsights: {
          summary: 'Analysis in progress',
          strengths: [],
          weaknesses: [],
          recommendations: []
        },
        cognitiveInsights: {
          profile: 'General Learner',
          description: 'Balanced cognitive abilities',
          learningRecommendations: []
        },
        mindsetInsights: {
          profile: 'Moderate Performer',
          description: 'Moderate stress with room for improvement',
          stressAnalysis: 'Stress levels are manageable',
          recommendations: []
        },
        habitInsights: {
          profile: 'Developing Student',
          description: 'Study habits show potential',
          recommendations: []
        },
        improvementRoadmap: {
          immediateActions: [],
          weeklyPlan: [],
          monthlyMilestones: [],
          timeline: '3-month intensive preparation'
        },
        conflictExplanations: []
      },
      costTracking: {
        totalCost: 0,
        costBreakdown: [],
        modelsUsed: [],
      },
    };
  }
}

