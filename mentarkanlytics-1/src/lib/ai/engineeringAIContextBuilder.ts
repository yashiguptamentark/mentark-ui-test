/**
 * ENGINEERING AI CONTEXT BUILDER (Shared Utilities)
 * 
 * Shared helper functions for building rich, structured context for Engineering AI prompts.
 * Used by year-specific context builders.
 */

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

export function getFinancialBand(constraintSensitivity: number): 'low' | 'moderate' | 'high' {
  if (constraintSensitivity < 0.33) return 'low';
  if (constraintSensitivity < 0.67) return 'moderate';
  return 'high';
}

export function getFamilyInfluence(motivationSource: number, constraintSensitivity: number): 'low' | 'moderate' | 'high' {
  const combined = (motivationSource + constraintSensitivity) / 2;
  if (combined < 0.33) return 'low';
  if (combined < 0.67) return 'moderate';
  return 'high';
}

export function getComparisonPressure(confidenceStability: number): 'low' | 'moderate' | 'high' {
  if (confidenceStability > 0.67) return 'low';
  if (confidenceStability > 0.33) return 'moderate';
  return 'high';
}

export function getAdjustmentStress(
  learningStability: number,
  cognitivePersistence: number,
  academicReadiness: number
): 'low' | 'moderate' | 'high' {
  const avgScore = (learningStability + cognitivePersistence + academicReadiness) / 3;
  if (avgScore >= 0.67) return 'low';
  if (avgScore >= 0.33) return 'moderate';
  return 'high';
}

export function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}
