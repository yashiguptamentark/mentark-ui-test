/**
 * BA PSYCHOLOGY YEAR 3 - TYPE DEFINITIONS
 *
 * Types for psychology-specific analytics for Year 3 students.
 * Focus: decision support, transition readiness, admissions/portfolio execution.
 *
 * Year 3 Context:
 * - Choose 1 primary path + 1 realistic backup
 * - Translate interest into evidence (portfolio / exposure / research output)
 * - Prepare for admissions/entrance timelines
 * - Parent conversation shifts to plan + feasibility + timeline
 */

import { StructuredDescription } from "@/lib/ai/shared-types";

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export type BAPsychY3CategoryId =
  | 'clinical_psychology'
  | 'io_psychology'
  | 'counseling_psychology'
  | 'research_academia';

export type BAPsychY3AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BAPsychY3CategoryResult {
  category_id: BAPsychY3CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BAPsychY3AlignmentLevel;
  blocked: boolean;
  blocker_reasons: string[];
  why_fit: string[];

  // Execution (Year 3)
  what_demands: string[];
  what_to_watch: string[];
  access_gates: string[];
  next_6_months_actions: string[];
  next_12_months_actions: string[];
  backup_routes: string[];

  // Parent framing (Year 3)
  parent_conversation_points: string[];
}

// ============================================================================
// DOMAIN SCORES (0-100)
// ============================================================================

export interface BAPsychY3DomainScores {
  empathy_sensitivity: number;
  analytical_thinking: number;
  communication_skills: number;
  patience_persistence: number;
  scientific_curiosity: number;
  interpersonal_comfort: number;
  self_awareness: number;
  stress_tolerance: number;
  practical_orientation: number;
  research_competence: number;

  // Year 3: execution domains
  exam_execution: number; // exam pressure, revision, consistency
  portfolio_orientation: number; // building evidence & output
}

// ============================================================================
// INDEX SCORES
// ============================================================================

export interface BAPsychY3Indices {
  // Orientation indices
  clinical_orientation: number;
  organizational_orientation: number;
  counseling_orientation: number;
  research_orientation: number;

  // Core indices
  empathy_quotient: number;
  scientific_mindset: number;
  people_comfort: number;
  long_term_commitment: number;

  // Year 3-specific indices
  clarity_development: number; // clarity on primary direction
  transition_readiness: number; // readiness to execute next steps
  admissions_readiness: number; // exam + admissions process readiness
  portfolio_strength: number; // evidence of work (projects/exposure/output)
  risk_management: number; // backup planning + feasibility mindset
}

// ============================================================================
// DECISION SUPPORT (Year 3 Specific)
// ============================================================================

export interface BAPsychY3DecisionSupport {
  decision_readiness: 'ready' | 'building' | 'exploring' | 'stuck';
  primary_path: BAPsychY3CategoryId;
  backup_path: BAPsychY3CategoryId | null;
  confidence_primary: number;
  confidence_gap: number; // primary - second
  why_primary_now: string[];
  top_risks: string[];
  mitigation_steps: string[];
}

// ============================================================================
// TRANSITION READINESS (Year 3 Specific)
// ============================================================================

export interface BAPsychY3TransitionReadiness {
  readiness_band: 'ready' | 'building' | 'early' | 'fragile';
  readiness_score: number;
  strengths: string[];
  gaps: string[];
  next_3_months: string[];
  next_6_months: string[];
  next_12_months: string[];
}

// ============================================================================
// PORTFOLIO / ADMISSIONS PLAN
// ============================================================================

export interface BAPsychY3ActionPlan {
  portfolio: {
    projects: string[];
    exposure_hours: string[];
    artifacts: string[];
  };
  admissions: {
    exams_to_consider: string[];
    timeline: string[];
    materials: string[];
  };
  backup_plan: {
    backup_path: string;
    what_to_keep_ready: string[];
  };
}

// ============================================================================
// INTEREST DISCOVERY (Year 3)
// ============================================================================

export interface BAPsychY3InterestDiscovery {
  strongest_pull: string;
  commitment_signals: string[];
  hesitation_areas: string[];
  execution_suggestions: string[];
}

// ============================================================================
// SIMULATION TYPES
// ============================================================================

export interface BAPsychY3SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BAPsychY3DecisionPhase {
  title: string;
  what_to_decide_now: string[];
  decision_questions: string[];
  signals_you_are_ready: string[];
  signals_you_should_delay: string[];
}

export interface BAPsychY3PortfolioPhase {
  title: string;
  portfolio_building: string[];
  exposure_targets: string[];
  outputs_to_create: string[];
  credibility_builders: string[];
}

export interface BAPsychY3TransitionPhase {
  title: string;
  entrance_prep: string[];
  applications: string[];
  timeline_expectations: string;
  fallback_moves: string[];
}

export interface BAPsychY3PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface BAPsychY3CommonConcern {
  question: string;
  answer: string;
}

export interface BAPsychY3RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface BAPsychY3SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface BAPsychY3ParentConversation {
  title: string;
  key_points: string[];
}

export interface BAPsychY3Simulation {
  category_id: BAPsychY3CategoryId;
  title: string;
  slides: BAPsychY3SimulationSlide[];
  decision_phase: BAPsychY3DecisionPhase;
  portfolio_phase: BAPsychY3PortfolioPhase;
  transition_phase: BAPsychY3TransitionPhase;
  pivot_points: BAPsychY3PivotPoints;
  common_concerns: BAPsychY3CommonConcern[];
  reality_check: BAPsychY3RealityCheck;
  success_redefined: BAPsychY3SuccessRedefined;
  parent_conversation: BAPsychY3ParentConversation;
}

// ============================================================================
// MAIN ANALYTICS RESULT
// ============================================================================

export interface BAPsychY3Analytics {
  user_id: string;
  academic_year: 3;
  degree: 'BA';
  specialization: 'PSYCHOLOGY';

  domain_scores: BAPsychY3DomainScores;
  indices: BAPsychY3Indices;

  categories: BAPsychY3CategoryResult[];
  top_category: BAPsychY3CategoryId;

  decision_support: BAPsychY3DecisionSupport;
  transition_readiness: BAPsychY3TransitionReadiness;
  action_plan: BAPsychY3ActionPlan;
  interest_discovery: BAPsychY3InterestDiscovery;

  parent_conversation_points: string[];

  computed_at: string;
}

// ============================================================================
// AI TYPES (Decoupled from language layer for client use)
// ============================================================================

export interface BAPsychY3AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  decisionSupport: StructuredDescription | null;
  transitionReadiness: StructuredDescription | null;
  gapAnalysis: StructuredDescription | null;
  categoryInsights: Record<BAPsychY3CategoryId, string> | null;
  resourceSearches: string[] | null;
}



