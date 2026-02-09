/**
 * Career Stimulator Types
 * 
 * Type definitions for year-wise, alignment-based career path generation.
 */

export type BranchCode = 'CSE' | 'Electronics' | 'Mechanical' | 'Commerce';
export type Alignment = 'strong' | 'moderate' | 'exploratory';
export type Year = 1 | 2 | 3 | 4;
export type Tone = 'exploratory' | 'growth' | 'preparatory' | 'confident';

/**
 * Request payload
 */
export interface CareerStimulatorRequest {
  user_id: string;
  year: Year;
  branch: BranchCode;
  alignment: Alignment;
  academic_signals: Record<string, number>; // Simplified names: "conceptual_readiness", etc.
  cognitive_signals: Record<string, number>; // Simplified names: "problem_solving", etc.
}

/**
 * Response payload (compatible with existing CareerPathsResponse structure)
 * Returns a single, linear time-based career timeline per alignment.
 */
export interface CareerStimulatorResponse {
  alignment: Alignment;
  career_paths: CareerPath[]; // Single path in array for compatibility with frontend
  // Additional metadata (frontend may ignore these)
  year?: number;
  branch?: string;
  tone?: Tone;
}

/**
 * Career Path (compatible with existing CareerPath interface)
 */
export interface CareerPath {
  path_name: string;
  why_this_path_aligns: string;
  career_stages: CareerStage[];
  learning_curve_summary: string;
  potential_friction_points: string[];
}

/**
 * Career Stage (compatible with existing CareerStage interface)
 */
export interface CareerStage {
  stage: number; // 0 for internships (Year 3), 1+ for jobs
  role_title: string;
  role_description: string;
  tools_used: string[];
  technical_skills_developed: string[];
  cognitive_skills_used: string[];
  soft_skills_used: string[];
}

/**
 * Internal: Path candidate (used for selection logic)
 */
export interface PathCandidate {
  path_id: string;
  path_name: string;
  branch: BranchCode;
  year: Year;
  alignment_eligibility: Alignment[];
}

