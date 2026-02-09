/**
 * BA SOCIOLOGY YEAR 3 - TYPE DEFINITIONS
 * 
 * Year 3 context: DECISION SUPPORT & TRANSITION READINESS
 * - Final year decision making
 * - Entrance exam preparation
 * - Application readiness
 * - Backup planning
 */

import { StructuredDescription } from "@/lib/ai/shared-types";

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export type BASocY3CategoryId =
  | 'msw_application'
  | 'mba_hr_application'
  | 'ma_application'
  | 'upsc_fulltime';

export type BASocY3AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BASocY3CategoryResult {
  category_id: BASocY3CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BASocY3AlignmentLevel;
  blocked: boolean;
  blocker_reasons: string[];
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  parent_conversation_points: string[];
  // Year 3 specific
  access_gates: string[];
  next_6_months_actions: string[];
  next_12_months_actions: string[];
  backup_routes: string[];
}

// ============================================================================
// DOMAIN SCORES
// ============================================================================

export interface BASocY3DomainScores {
  conceptual_understanding: number;
  theory_application: number;
  abstraction_handling: number;
  revision_effectiveness: number;
  subject_persistence: number;
  stress_response: number;
  cognitive_processing: number;
  identity_clarity: number;
  motivation_driver: number;
  self_trust: number;
  emotional_recovery: number;
  decision_style: number;
}

// ============================================================================
// YEAR 3 SPECIFIC INDICES
// ============================================================================

export interface BASocY3Indices {
  // Orientation indices
  msw_orientation: number;
  mba_hr_orientation: number;
  research_orientation: number;
  upsc_orientation: number;

  // Year 3 specific indices
  transition_readiness: number;
  application_readiness: number;
  decision_confidence: number;
  backup_planning: number;

  // General indices
  empathy_quotient: number;
  analytical_mindset: number;
  long_term_commitment: number;
  ambiguity_tolerance: number;
}

// ============================================================================
// YEAR 3 SNAPSHOTS
// ============================================================================

export interface BASocY3DecisionSupport {
  decision_status: 'decided' | 'deciding' | 'unclear';
  primary_path: BASocY3CategoryId;
  backup_path: BASocY3CategoryId | null;
  confidence_score: number;
  decision_drivers: string[];
  remaining_concerns: string[];
}

export interface BASocY3TransitionReadiness {
  readiness_score: number;
  readiness_band: 'ready' | 'preparing' | 'not_ready';
  entrance_prep_status: string;
  application_timeline: string;
  gaps_to_close: string[];
}

export interface BASocY3ActionPlan {
  immediate_actions: string[];
  next_semester_actions: string[];
  post_graduation_plan: string;
  backup_activated: boolean;
}

// ============================================================================
// SIMULATION TYPES
// ============================================================================

export interface BASocY3SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BASocY3SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BASocY3PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface BASocY3CommonConcern {
  question: string;
  answer: string;
}

export interface BASocY3RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface BASocY3SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface BASocY3ParentConversation {
  title: string;
  key_points: string[];
}

export interface BASocY3Simulation {
  category_id: BASocY3CategoryId;
  title: string;
  slides: BASocY3SimulationSlide[];
  // Year 3 specific phases
  decision_phase: BASocY3SimulationPhase;
  application_phase: BASocY3SimulationPhase;
  preparation_phase: BASocY3SimulationPhase;
  transition_phase: BASocY3SimulationPhase;
  // Activities
  year3_action_items: string[];
  entrance_preparation: string[];
  application_checklist: string[];
  backup_preparation: string[];
  // Enhanced sections
  parent_conversation: BASocY3ParentConversation;
  reality_check: BASocY3RealityCheck;
  pivot_points: BASocY3PivotPoints;
  common_concerns: BASocY3CommonConcern[];
  success_redefined: BASocY3SuccessRedefined;
}

// ============================================================================
// MAIN ANALYTICS RESULT
// ============================================================================

export interface BASocY3Analytics {
  user_id: string;
  academic_year: 3;
  degree: 'BA';
  specialization: 'SOCIOLOGY';

  // Core scores
  domain_scores: BASocY3DomainScores;
  indices: BASocY3Indices;

  // Categories
  categories: BASocY3CategoryResult[];
  top_category: BASocY3CategoryId;

  // Year 3 specific snapshots
  decision_support: BASocY3DecisionSupport;
  transition_readiness: BASocY3TransitionReadiness;
  action_plan: BASocY3ActionPlan;

  // Parent conversation
  parent_conversation_points: string[];

  // Metadata
  computed_at: string;
}

// ============================================================================
// AI TYPES (Decoupled from language layer for client use)
// ============================================================================

export interface ResourceSearch {
  query: string;
  context: string;
}

export interface CategoryInsight {
  summary: string;
  readiness_assessment: string;
  next_step: string;
}

export interface BASocY3AIDescriptions {
  decision_snapshot: string | null;
  primary_insight: string | null;
  transition_assessment: string | null;
  action_guidance: string | null;
  category_insights: Record<BASocY3CategoryId, CategoryInsight> | null;
  resource_searches: ResourceSearch[] | null;
}


