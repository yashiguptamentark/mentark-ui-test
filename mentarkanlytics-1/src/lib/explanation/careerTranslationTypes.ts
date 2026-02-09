/**
 * Career Translation Types
 * 
 * Types for AI Career Simulation Translator output.
 */

/**
 * Dashboard Summary
 */
export interface DashboardSummary {
  cognitive_tendencies: string;
  academic_readiness: string;
  learning_patterns: string;
}

/**
 * Career Environment Block
 */
export interface CareerBlock {
  environment_description: string;
  typical_working_style: string;
  learning_pressure_pace: string;
  uncertainty_level: string;
}

/**
 * Career Path Stage
 */
export interface CareerPathStage {
  typical_role_title: string;
  role_description: string;
  tool_stack: string[];
  cognitive_skills_used: string[];
  academic_skills_strengthened: string[];
  soft_skills_developed: string[];
}

/**
 * Skill Insights
 */
export interface SkillInsights {
  skills_commonly_built: string;
  existing_strengths_support: string;
  potential_friction: string;
  learning_pressure_description: string;
}

/**
 * Career Translation Output
 * 
 * Strict output format - no deviation allowed
 */
export interface CareerTranslationOutput {
  dashboard_summary: DashboardSummary;
  career_blocks: {
    strong: CareerBlock;
    moderate: CareerBlock;
    exploratory: CareerBlock;
  };
  career_paths: {
    strong: CareerPathStage[];
    moderate: CareerPathStage[];
    exploratory: CareerPathStage[];
  };
  skill_insights: SkillInsights;
  metadata: {
    generated_at: string;
    payload_version: string;
  };
}

/**
 * Validation Error Response
 */
export interface ValidationErrorResponse {
  error: 'INVALID_PAYLOAD';
  details: string;
}




