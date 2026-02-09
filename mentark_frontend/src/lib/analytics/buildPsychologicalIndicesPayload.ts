/**
 * Psychological Indices Payload Builder
 * 
 * Converts database rows (with human-readable index names) to UI-ready format
 * (with simplified machine keys).
 * 
 * Pure mapping only - no computation, no normalization, no mutation.
 */

import { PSYCHOLOGICAL_INDEX_NAME_MAP } from './config/psychIndexNameMap';

export interface PsychologicalIndicesDbRow {
  index_name: string;
  score: number;
}

export interface PsychologicalIndicesPayload {
  psychological_indices: Record<string, number>;
}

/**
 * Build psychological indices payload from database rows
 * 
 * @param dbRows Array of rows from user_signal_indices table
 * @returns Payload with psychological_indices object using simplified keys
 */
export function buildPsychologicalIndicesPayload(
  dbRows: PsychologicalIndicesDbRow[]
): PsychologicalIndicesPayload {
  const psychological_indices: Record<string, number> = {};

  for (const row of dbRows) {
    // Look up simplified key in mapping
    const simplifiedKey = PSYCHOLOGICAL_INDEX_NAME_MAP[row.index_name];
    
    // Only include indices that are in the mapping
    if (simplifiedKey && row.score !== null && row.score !== undefined) {
      const score = Number(row.score);
      
      // Validate score is a valid number (do NOT normalize, just validate)
      if (!isNaN(score)) {
        // Store with simplified key
        psychological_indices[simplifiedKey] = score;
      }
    }
  }

  return {
    psychological_indices,
  };
}








