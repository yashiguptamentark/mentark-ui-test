/**
 * Year-Wise Path Selector
 * 
 * Deterministically selects the strong alignment path from affinity evaluation results.
 * This module ensures only ONE path is shown to the user, following the core philosophy
 * of no comparison, no anxiety, single authoritative path.
 */

import { AffinityOutput } from '../affinity/types';
import { logger } from '../utils/logger';

/**
 * Select the single strong alignment path from affinity outputs
 * 
 * @param affinityOutputs - Array of affinity outputs from evaluation
 * @returns Single affinity output with strong alignment classification
 * @throws Error if no strong alignment found (should not happen in normal operation)
 */
export function selectSinglePath(affinityOutputs: AffinityOutput[]): AffinityOutput {
  if (!affinityOutputs || affinityOutputs.length === 0) {
    throw new Error('No affinity outputs provided to path selector');
  }

  // Filter for strong alignment classification
  const strongAlignment = affinityOutputs.find(
    output => output.alignment_classification.alignment_band === 'strong'
  );

  if (strongAlignment) {
    return strongAlignment;
  }

  // Fallback: If no strong alignment exists (edge case), log warning and return first
  // This should not happen in normal operation, but provides graceful degradation
  logger.warn('[YearWisePathSelector] No strong alignment found, falling back to first available path');
  
  if (affinityOutputs.length > 0) {
    return affinityOutputs[0];
  }

  // Last resort: throw error if no paths available at all
  throw new Error('No affinity outputs available for path selection');
}

/**
 * Year-Wise Path Selector Class (alternative interface)
 */
export class YearWisePathSelector {
  /**
   * Select single path from affinity outputs
   */
  selectSinglePath(affinityOutputs: AffinityOutput[]): AffinityOutput {
    return selectSinglePath(affinityOutputs);
  }
}


