/**
 * Analytics Dashboard Types
 * 
 * Type definitions for Page-1 Analytics Dashboard payloads.
 */

export interface IndexScore {
  name: string;
  score: number; // 0.0 - 1.0
  label: string;
  description: string;
  tooltip?: string;
}

export interface AcademicSkill {
  name: string;
  score: number; // 0.0 - 1.0
  readinessLevel: 'beginner' | 'working' | 'strong';
  description: string;
  tooltip?: string;
}

export interface SkillToImprove {
  academicSkill: string;
  reason: string;
  supportingCognitiveIndices?: string[];
}

export interface YearContext {
  year: 1 | 2 | 3 | 4;
  emphasis: string;
  focusAreas?: string[];
}

export interface Page1AnalyticsPayload {
  cognitiveOverview: {
    indices: IndexScore[];
  };
  academicReadiness: {
    skills: AcademicSkill[];
  };
  skillsToImprove: SkillToImprove[];
  yearContext: YearContext;
  metadata: {
    generatedAt: string;
    userId: string;
    dataVersion: string;
  };
  psychological_indices?: Record<string, number>; // Simplified keys (problem_solving, stress_resilience, etc.)
}

export type ReadinessLevel = 'beginner' | 'working' | 'strong';

/**
 * Unified AI Payload
 * 
 * Simplified payload structure for AI consumption.
 * All data comes from existing computed sources - no recomputation.
 */
export interface UnifiedAIPayload {
  branch: string;
  year: number;
  psychological_indices: Record<string, number>;
  academic_indices: Record<string, number>;
  career_environment: string;
  /**
   * Academic data status
   * - undefined or not present: Academic indices are valid and complete
   * - "insufficient_data": Academic indices are missing or invalid, AI should use descriptive language only
   */
  academic_data_status?: 'insufficient_data';
}
