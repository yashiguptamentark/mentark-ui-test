/**
 * Career Path Types
 * 
 * Types for career path generation and display.
 */

/**
 * Actionable Insights for a role
 */
export interface ActionableInsight {
  what_to_learn: string[]; // Skills/topics to focus on in this role
  skills_to_develop: string[]; // Skills to develop for next transition
  transition_timing: string; // When to consider transitioning
  market_readiness: 'high' | 'medium' | 'low'; // Market readiness for next role
  transition_readiness_score: number; // 0.0-1.0 score for transition readiness
}

/**
 * Career Stage
 */
export interface CareerStage {
  stage: number; // 0 for internships (Year 1-2 only), 1+ for full-time roles
  role_title: string; // Global-standard job title
  role_description: string; // What this role typically involves
  
  tools_used: string[]; // Explicit tools (Docker, Linux, SQL, etc.)
  
  technical_skills_developed: string[];
  cognitive_skills_used: string[]; // References to psychological indices
  soft_skills_used: string[];
  
  actionable_insights?: ActionableInsight; // Actionable guidance for this role
}

/**
 * Career Path
 */
export interface CareerPath {
  alignment?: 'strong' | 'moderate' | 'exploratory'; // Optional, for categorized paths
  path_name: string; // e.g., "Backend Engineering Path"
  why_this_path_aligns: string; // Explanation of alignment (neutral, explanatory)
  
  career_stages: CareerStage[]; // 3-4 stages (or 4-5 if Stage 0 included)
  
  learning_curve_summary: string; // Typical learning progression
  
  potential_friction_points: string[]; // Areas that may be challenging (not prescriptive)
}

/**
 * Career Paths Response
 */
export interface CareerPathsResponse {
  alignment: 'strong' | 'moderate' | 'exploratory' | 'auto'; // 'auto' indicates auto-categorization
  career_paths: CareerPath[]; // 2-3 paths (or 3 paths when alignment is 'auto')
}

/**
 * Career Path Generation Request
 */
export interface CareerPathGenerationRequest {
  branch: string; // e.g., "CSE"
  year: number; // 1-4
  psychological_indices: Record<string, number>;
  academic_indices: Record<string, number>;
  selected_alignment: 'strong' | 'moderate' | 'exploratory';
}

