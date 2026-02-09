/**
 * MULTI-MODEL SYNTHESIS UTILITY
 * 
 * Intelligently combines results from OpenAI (primary), Gemini (enrichment), and Perplexity (research)
 * to create enhanced, validated, and contextually rich AI outputs.
 * 
 * PRINCIPLES:
 * - OpenAI: Primary source (structured, reliable JSON)
 * - Gemini: Enrichment layer (broader context, validation, cultural nuances)
 * - Perplexity: Research layer (real-time data, resources)
 * - Graceful degradation: If any model fails, continue with available results
 */

import { StructuredDescription } from './commerceY2AILanguageLayer';
import { logger } from '../utils/logger';

/**
 * Result from a single AI model call
 */
export interface ModelResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  model: 'openai' | 'gemini' | 'perplexity';
}

/**
 * Structured description with enrichment
 */
export interface EnrichedStructuredDescription extends StructuredDescription {
  // Additional context from Gemini
  cultural_context?: string[];
  alternative_perspectives?: string[];
  validation_flags?: string[];
}

/**
 * Synthesis options
 */
export interface SynthesisOptions {
  // If true, merge Gemini enrichment into structured descriptions
  mergeEnrichment?: boolean;
  // If true, use Gemini as fallback if OpenAI fails
  useGeminiFallback?: boolean;
  // If true, add Perplexity research data
  includeResearch?: boolean;
}

/**
 * Synthesize structured description from multiple models
 */
export function synthesizeStructuredDescription(
  openaiResult: ModelResult<StructuredDescription>,
  geminiResult?: ModelResult<StructuredDescription>,
  options: SynthesisOptions = {}
): StructuredDescription {
  const { mergeEnrichment = true, useGeminiFallback = true } = options;

  // Primary: Use OpenAI if available
  if (openaiResult.success && openaiResult.data) {
    const primary = openaiResult.data;

    // If Gemini enrichment available, merge it
    if (mergeEnrichment && geminiResult?.success && geminiResult.data) {
      return mergeStructuredDescriptions(primary, geminiResult.data);
    }

    return primary;
  }

  // Fallback: Use Gemini if OpenAI failed
  if (useGeminiFallback && geminiResult?.success && geminiResult.data) {
    logger.warn('[MultiModelSynthesis] Using Gemini as fallback for structured description');
    return geminiResult.data;
  }

  // Final fallback: Return empty structure (should not happen if validation works)
  throw new Error('Both OpenAI and Gemini failed to generate structured description');
}

/**
 * Merge two structured descriptions intelligently
 */
function mergeStructuredDescriptions(
  primary: StructuredDescription,
  enrichment: StructuredDescription
): StructuredDescription {
  return {
    what_this_means: mergeArrays(primary.what_this_means, enrichment.what_this_means, 3),
    who_typically_shows_this: mergeArrays(primary.who_typically_shows_this, enrichment.who_typically_shows_this, 3),
    what_it_typically_indicates: mergeArrays(primary.what_it_typically_indicates, enrichment.what_it_typically_indicates, 3),
    what_to_be_mindful_of: mergeArrays(primary.what_to_be_mindful_of, enrichment.what_to_be_mindful_of, 3),
    how_it_can_evolve: mergeArrays(primary.how_it_can_evolve, enrichment.how_it_can_evolve, 3),
  };
}

/**
 * Merge arrays, prioritizing primary, adding unique items from enrichment
 */
function mergeArrays(primary: string[], enrichment: string[], maxItems: number = 3): string[] {
  const merged = [...primary];
  const primaryLower = primary.map(p => p.toLowerCase());

  // Add unique items from enrichment
  for (const item of enrichment) {
    if (merged.length >= maxItems) break;
    if (!primaryLower.includes(item.toLowerCase())) {
      merged.push(item);
    }
  }

  return merged.slice(0, maxItems);
}

/**
 * Synthesize summary text from multiple models
 */
export function synthesizeSummary(
  openaiResult: ModelResult<string>,
  geminiResult?: ModelResult<string>,
  options: SynthesisOptions = {}
): string {
  const { useGeminiFallback = true } = options;

  // Primary: Use OpenAI
  if (openaiResult.success && openaiResult.data) {
    return openaiResult.data;
  }

  // Fallback: Use Gemini
  if (useGeminiFallback && geminiResult?.success && geminiResult.data) {
    logger.warn('[MultiModelSynthesis] Using Gemini as fallback for summary');
    return geminiResult.data;
  }

  throw new Error('Both OpenAI and Gemini failed to generate summary');
}

/**
 * Validate structured description from Gemini
 * (Gemini may have slightly different structure, so we validate and normalize)
 */
export function validateAndNormalizeGeminiOutput(data: any): StructuredDescription | null {
  if (!data || typeof data !== 'object') return null;

  // Check if it has the required structure
  const requiredFields = [
    'what_this_means',
    'who_typically_shows_this',
    'what_it_typically_indicates',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(data[field]) || data[field].length === 0) {
      return null;
    }
  }

  // Normalize: Ensure all items are strings
  const normalized: StructuredDescription = {
    what_this_means: data.what_this_means.map((item: any) => String(item)).filter((s: string) => s.trim().length > 0),
    who_typically_shows_this: data.who_typically_shows_this.map((item: any) => String(item)).filter((s: string) => s.trim().length > 0),
    what_it_typically_indicates: data.what_it_typically_indicates.map((item: any) => String(item)).filter((s: string) => s.trim().length > 0),
    what_to_be_mindful_of: data.what_to_be_mindful_of.map((item: any) => String(item)).filter((s: string) => s.trim().length > 0),
    how_it_can_evolve: data.how_it_can_evolve.map((item: any) => String(item)).filter((s: string) => s.trim().length > 0),
  };

  return normalized;
}

/**
 * Create model result from AI Gateway response
 */
export function createModelResult<T>(
  response: { success: boolean; content?: string; error?: string },
  model: 'openai' | 'gemini' | 'perplexity',
  parser?: (content: string) => T
): ModelResult<T> {
  if (!response.success || !response.content) {
    return {
      success: false,
      error: response.error || 'AI call failed',
      model,
    };
  }

  try {
    const data = parser ? parser(response.content) : (response.content as unknown as T);
    return {
      success: true,
      data,
      model,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to parse response',
      model,
    };
  }
}

/**
 * Execute multi-model ensemble pattern
 * 
 * Pattern:
 * 1. Call OpenAI (primary, required)
 * 2. Call Gemini in parallel (enrichment, optional)
 * 3. Synthesize results
 * 4. Fallback chain: OpenAI → Gemini → Error
 */
export async function executeEnsemblePattern<T>(
  primaryCall: () => Promise<{ success: boolean; content?: string; error?: string }>,
  enrichmentCall: () => Promise<{ success: boolean; content?: string; error?: string }>,
  parser: (content: string) => T,
  options: SynthesisOptions = {}
): Promise<T> {
  const { useGeminiFallback = true } = options;

  // Execute primary call (OpenAI)
  let primaryResult: ModelResult<T>;
  try {
    const primaryResponse = await primaryCall();
    primaryResult = createModelResult(primaryResponse, 'openai', parser);
  } catch (error) {
    primaryResult = {
      success: false,
      error: error instanceof Error ? error.message : 'Primary call failed',
      model: 'openai',
    };
  }

  // Execute enrichment call in parallel (Gemini) - non-blocking
  let geminiResult: ModelResult<T> | undefined;
  try {
    const geminiResponse = await enrichmentCall();
    geminiResult = createModelResult(geminiResponse, 'gemini', parser);
  } catch (error) {
    // Gemini failure is non-critical, log and continue
    logger.warn('[MultiModelSynthesis] Gemini enrichment failed (non-critical)', { error: error instanceof Error ? error.message : String(error) });
    geminiResult = {
      success: false,
      error: error instanceof Error ? error.message : 'Gemini call failed',
      model: 'gemini',
    };
  }

  // Synthesize results
  if (primaryResult.success && primaryResult.data) {
    // Primary succeeded, optionally merge with Gemini
    if (options.mergeEnrichment && geminiResult?.success && geminiResult.data) {
      // For structured descriptions, merge intelligently
      if (typeof primaryResult.data === 'object' && 'what_this_means' in primaryResult.data) {
        const primary = primaryResult.data as unknown as StructuredDescription;
        const gemini = geminiResult.data as unknown as StructuredDescription;
        return mergeStructuredDescriptions(primary, gemini) as unknown as T;
      }
    }
    return primaryResult.data;
  }

  // Fallback: Use Gemini if OpenAI failed
  if (useGeminiFallback && geminiResult?.success && geminiResult.data) {
    logger.warn('[MultiModelSynthesis] Using Gemini as fallback');
    return geminiResult.data;
  }

  // Both failed
  throw new Error(
    `Both OpenAI and Gemini failed. OpenAI: ${primaryResult.error}, Gemini: ${geminiResult?.error || 'N/A'}`
  );
}



