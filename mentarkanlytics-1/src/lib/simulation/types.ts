/**
 * SIMULATION ENGINE TYPES
 * 
 * Type definitions for the Career Simulation Engine.
 * Deterministic core - no AI, no interpretation.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';

/**
 * Career Environment Archetype
 * 
 * Structured definition of career environments (not job titles).
 */
export interface CareerEnvironmentArchetype {
  environment_id: string;
  name: string;
  description: string;
  cognitive_load_intensity: number; // [0.0, 1.0]
  ambiguity_tolerance_requirement: number; // [0.0, 1.0]
  feedback_frequency: number; // [0.0, 1.0] - how often feedback is provided
  repetition_level: number; // [0.0, 1.0] - how repetitive tasks are
  skill_half_life: number; // [0.0, 1.0] - how quickly skills decay (1.0 = very fast decay)
  decision_pressure: number; // [0.0, 1.0] - pressure to make decisions
  social_vs_analytical_demand: number; // [0.0, 1.0] - 0 = analytical, 1 = social
  identity_lock_in_risk: number; // [0.0, 1.0] - risk of career path lock-in
  version: string;
}

/**
 * Career Timeline Phase
 */
export type CareerTimelinePhase = 'early' | 'mid' | 'late_early';

/**
 * Phase State Values
 */
export interface PhaseStateValues {
  stress_index: number; // [0.0, 1.0]
  engagement_level: number; // [0.0, 1.0]
  learning_rate: number; // [0.0, 1.0]
  stagnation_risk: number; // [0.0, 1.0]
  pivot_pressure: number; // [0.0, 1.0]
  satisfaction_level: number; // [0.0, 1.0]
}

/**
 * Stochastic Event
 */
export interface StochasticEvent {
  event_id: string;
  name: string;
  probability: number; // [0.0, 1.0]
  phase: CareerTimelinePhase;
  impact: {
    stress_index_delta?: number;
    engagement_level_delta?: number;
    learning_rate_delta?: number;
    satisfaction_level_delta?: number;
    stagnation_risk_delta?: number;
    pivot_pressure_delta?: number;
  };
}

/**
 * Decision Point
 */
export interface DecisionPoint {
  year: number;
  type: 'pivot' | 'specialization' | 'leadership' | 'exit' | 'adaptation';
  description: string;
  probability_band: [number, number]; // [min, max] probability
}

/**
 * Simulation Trajectory
 */
export interface SimulationTrajectory {
  trajectory_id: string;
  variant: 'typical' | 'strained' | 'adaptive';
  career_environment_id: string;
  timeline_phases: Array<{
    phase: CareerTimelinePhase;
    years: [number, number];
    state_values: PhaseStateValues;
    decision_points: DecisionPoint[];
    stress_flags: string[];
    uncertainty_band: [number, number];
  }>;
  metadata: {
    seed: number;
    generated_at: string;
  };
}

/**
 * Simulation Output
 */
export interface SimulationOutput {
  trajectory_id: string;
  career_environment_id: string;
  variant: 'typical' | 'strained' | 'adaptive';
  timeline_phases: SimulationTrajectory['timeline_phases'];
  probability_bands: {
    stress_index: [number, number];
    engagement_level: [number, number];
    satisfaction_level: [number, number];
  };
  metadata: {
    seed: number;
    version: string;
    generated_at: string;
    execution_bounds: {
      depth_limit?: number;
      timeout_ms?: number;
    };
  };
}

/**
 * Execution Plan (from orchestration)
 */
export interface ExecutionPlan {
  plan_id: string;
  constraints: {
    max_depth?: number;
    max_timeout_ms?: number;
    high_risk_mode?: boolean;
  };
}

// =====================================================
// TRANSITION-BASED CAREER CONTINUITY ENGINE TYPES
// =====================================================

/**
 * Corporate Role Definition (replaces EnvironmentArchetype)
 * Represents a specific job role with requirements, tenure, and growth areas
 */
export interface CorporateRole {
  role_id: string;
  job_title: string;
  industry: string;
  company_type: string; // e.g., "FAANG", "Startup", "Enterprise"
  
  // Requirements
  cognitive_requirements: Record<string, number>; // Signal name -> minimum threshold
  academic_requirements: Record<string, number>; // Academic signal -> minimum threshold
  skill_prerequisites: string[]; // Required skills
  
  // Tenure & Transition
  typical_tenure_years: [number, number]; // e.g., [2, 3] years
  transition_checkpoint: number; // When to evaluate next role (e.g., 2.5 years)
  next_role_preparation: {
    skills_developed: string[]; // Skills this role builds
    cognitive_growth_areas: string[]; // Signals that improve
    academic_growth_areas: string[]; // Academic signals that improve
  };
  
  // Safety & Sustainability
  cognitive_load: number; // [0.0, 1.0]
  stress_risk: number; // [0.0, 1.0]
  learning_opportunity: number; // [0.0, 1.0]
  
  version: string;
}

/**
 * Accumulated Profile (what user has built)
 * Tracks skills, experience, and evolved cognitive/academic profile
 */
export interface AccumulatedProfile {
  user_id: string;
  current_role_id: string | null;
  years_experience: number;
  
  // Frozen skills/experience from previous roles
  acquired_skills: string[]; // Skills gained across all roles
  role_history: RoleTenure[]; // History of roles held
  
  // Evolved cognitive/academic profile
  evolved_cognitive_signals: Record<string, number>; // Base + improvements
  evolved_academic_signals: Record<string, number>; // Base + improvements
  
  // Metadata
  last_updated: string;
  version: string;
}

/**
 * Role Tenure (frozen record)
 * Immutable record of time spent in a role and what was gained
 */
export interface RoleTenure {
  role_id: string;
  job_title: string;
  start_year: number;
  end_year: number | null; // null if current
  skills_acquired: string[];
  cognitive_growth: Record<string, number>; // Signal -> improvement delta
  academic_growth: Record<string, number>; // Academic signal -> improvement delta
}

/**
 * Transition Checkpoint
 * Represents a decision point where role transition is evaluated
 */
export interface TransitionCheckpoint {
  checkpoint_id: string;
  user_id: string;
  current_role_id: string;
  years_in_role: number;
  accumulated_profile: AccumulatedProfile;
  
  // Research data (from AI)
  market_research?: MarketResearchData;
  transition_patterns?: TransitionPattern[];
  
  // Selected next role (deterministic)
  selected_next_role_id: string | null;
  selection_confidence: number; // [0.0, 1.0]
  selection_reasoning: string; // Deterministic explanation
  
  timestamp: string;
}

/**
 * Market Research Data (AI-generated)
 * Factual research about job market, tenure, and industry standards
 */
export interface MarketResearchData {
  role_id: string;
  market_demand: 'high' | 'medium' | 'low';
  typical_transitions: string[]; // Common next roles (job titles)
  industry_standards: {
    typical_tenure: [number, number];
    transition_timing: number;
    skill_requirements: string[];
  };
  research_timestamp: string;
}

/**
 * Transition Pattern (AI-researched)
 * Common transition patterns between roles
 */
export interface TransitionPattern {
  from_role_id: string;
  to_role_id: string;
  frequency: number; // [0.0, 1.0]
  typical_timing_years: number;
  required_skills: string[];
  cognitive_shifts: Record<string, number>; // Signal changes
}

/**
 * Career Continuity Path
 * Complete career path with checkpoints and transitions
 */
export interface CareerContinuityPath {
  user_id: string;
  initial_profile: CognitiveMap;
  final_profile: AccumulatedProfile;
  checkpoints: TransitionCheckpoint[];
  career_path: {
    roles: Array<{
      role: CorporateRole;
      tenure: RoleTenure;
      checkpoint?: TransitionCheckpoint;
    }>;
  };
  metadata: {
    version: string;
    generated_at: string;
  };
}












