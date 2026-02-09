/**
 * Skill Readiness Thresholds
 * 
 * Converts normalized scores (0.0 - 1.0) into readiness bands.
 * These thresholds determine how skills are categorized.
 */

export type ReadinessLevel = 'beginner' | 'working' | 'strong';

export interface ReadinessThreshold {
  min: number;
  max: number;
}

export const SKILL_READINESS_THRESHOLDS: Record<ReadinessLevel, ReadinessThreshold> = {
  beginner: { min: 0.0, max: 0.4 },
  working: { min: 0.4, max: 0.7 },
  strong: { min: 0.7, max: 1.0 },
};

/**
 * Determine readiness level from a normalized score
 */
export function getReadinessLevel(score: number): ReadinessLevel {
  if (score >= SKILL_READINESS_THRESHOLDS.strong.min) {
    return 'strong';
  } else if (score >= SKILL_READINESS_THRESHOLDS.working.min) {
    return 'working';
  } else {
    return 'beginner';
  }
}





