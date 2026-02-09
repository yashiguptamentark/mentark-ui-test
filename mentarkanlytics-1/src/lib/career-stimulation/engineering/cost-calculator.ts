/**
 * Cost Calculator for Engineering Career Path Stimulation
 * 
 * Calculates actual cost based on token usage from AI API responses
 * (Reused from B.Pharma implementation)
 */

import { logger } from '../../utils/logger';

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
    'sonar-pro': { input: 1.00, output: 1.00 },
  },
} as const;

/**
 * Calculate cost from token usage
 */
export function calculateCostFromTokens(
  model: string,
  inputTokens: number,
  outputTokens: number
): number {
  // Determine provider from model name
  let provider: 'openai' | 'gemini' | 'perplexity';
  if (model.startsWith('gpt-')) {
    provider = 'openai';
  } else if (model.startsWith('gemini-')) {
    provider = 'gemini';
  } else if (model.startsWith('sonar-')) {
    provider = 'perplexity';
  } else {
    // Default to OpenAI for unknown models
    console.warn(`[CostCalculator] Unknown model ${model}, defaulting to OpenAI pricing`);
    provider = 'openai';
  }

  const providerPricing = AI_PRICING[provider];
  let pricing = providerPricing[model as keyof typeof providerPricing] as { input: number; output: number } | undefined;

  if (!pricing) {
    // Fallback: use cheapest pricing for the provider
    logger.warn(`[CostCalculator] Unknown pricing for ${model}, using fallback pricing`);
    if (provider === 'openai') {
      pricing = { input: 0.075, output: 0.30 }; // gpt-4o-mini pricing
    } else if (provider === 'gemini') {
      pricing = { input: 0.075, output: 0.30 }; // gemini-2.5-flash pricing
    } else {
      pricing = { input: 1.00, output: 1.00 }; // perplexity pricing
    }
  }

  const inputCost = (inputTokens / 1_000_000) * pricing.input;
  const outputCost = (outputTokens / 1_000_000) * pricing.output;
  const totalCost = inputCost + outputCost;

  return totalCost;
}

/**
 * Calculate cost from AI Gateway response
 */
export function calculateCostFromResponse(
  model: string | undefined,
  tokenUsage: { input_tokens: number; output_tokens: number } | undefined
): number {
  if (!model || !tokenUsage) {
    // Fallback to fixed cost if token usage not available
    logger.warn('[CostCalculator] Token usage not available, using fallback fixed cost');
    if (model?.startsWith('gpt-4o') && !model.includes('mini')) {
      return 0.08; // GPT-4o fallback
    }
    return 0.015; // Gemini/other fallback
  }

  return calculateCostFromTokens(model, tokenUsage.input_tokens, tokenUsage.output_tokens);
}

