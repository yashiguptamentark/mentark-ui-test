/**
 * Year-Wise Output Types
 * 
 * Type definitions for year-specific career path outputs.
 * Each year (1-4) has a distinct output structure following the year-wise strategy.
 */

/**
 * Year 1: Exploration Mode Output
 */
export interface Year1ExplorationOutput {
  mode: 'exploration';
  domain_track: {
    domain_name: string; // e.g., "AI Systems", "Backend Systems"
    domain_description: string; // What this domain is
    corporate_roles: Array<{
      role_title: string; // e.g., "ML Engineer", "Data Analyst"
      role_description: string; // What this role typically involves
      general_skills: string[]; // Skills these roles generally require
    }>; // 4-6 roles
    subjects_to_explore: string[]; // Subjects to explore in next 12 months
  };
  tone: 'curious' | 'exploratory';
}

/**
 * Year 2: Skill-Building Mode Output
 */
export interface Year2SkillBuildingOutput {
  mode: 'skill_building';
  skill_direction: {
    direction_name: string; // e.g., "Backend Systems", "Data Analytics"
    direction_description: string;
    project_suggestions: Array<{
      project_type: string; // e.g., "API Development", "Analytics Dashboard"
      project_description: string; // What this project type involves
      aligned_with: {
        academic_performance: string[]; // Subjects/courses
        cognitive_strengths: string[]; // Cognitive indices
        branch_fundamentals: string[]; // Core branch subjects
      };
    }>; // 3-5 projects
    tools_to_practice: string[]; // High-level tools/technologies
  };
  tone: 'encouraging' | 'growth_focused';
}

/**
 * Year 3: Pre-Professional Mode Output
 */
export interface Year3InternshipOutput {
  mode: 'pre_professional';
  internship_direction: {
    internship_role_category: string; // e.g., "Software Engineering Internship"
    company_type_context: string; // Type of companies (informational)
    skill_readiness_checklist: Array<{
      skill_area: string; // e.g., "API Development", "Database Design"
      readiness_level: 'developing' | 'ready' | 'strong';
    }>;
    preparation_focus: string; // What internship prepares them for
  };
  tone: 'grounded' | 'preparatory' | 'reassuring';
}

/**
 * Year 4: Career Commitment Mode Output
 */
export interface Year4CareerCommitmentOutput {
  mode: 'career_commitment';
  career_path: {
    final_role_path: string; // Final corporate role path
    promotion_ladder: Array<{
      stage: number;
      role_title: string;
      typical_timeline: string; // e.g., "Years 0-2"
    }>;
    work_life_context: string; // Work-life and stability framing
    next_12_month_focus: string[]; // Action items for next year
  };
  tone: 'confident' | 'calm' | 'decisive';
}

/**
 * Union type for all year-wise outputs
 */
export type YearWiseOutput =
  | Year1ExplorationOutput
  | Year2SkillBuildingOutput
  | Year3InternshipOutput
  | Year4CareerCommitmentOutput;


