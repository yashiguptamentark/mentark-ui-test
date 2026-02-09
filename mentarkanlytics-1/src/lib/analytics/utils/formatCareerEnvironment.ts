/**
 * Career Environment Formatter
 * 
 * Converts alignment_band enum to human-readable string.
 * Pure mapping - no logic, no conditionals beyond direct translation.
 */

import { AlignmentBand } from '../../affinity/types';

/**
 * Format alignment band to human-readable string
 * 
 * @param alignmentBand - The alignment band from affinity evaluation
 * @returns Human-readable string representation
 */
export function formatCareerEnvironment(alignmentBand: AlignmentBand): string {
  const mapping: Record<AlignmentBand, string> = {
    strong: "Strongly Aligned",
    moderate: "Moderately Aligned",
    exploratory: "Exploratory",
  };

  return mapping[alignmentBand] || "Unknown";
}




