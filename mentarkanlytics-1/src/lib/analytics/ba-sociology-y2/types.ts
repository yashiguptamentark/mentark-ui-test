/**
 * BA SOCIOLOGY YEAR 2 - TYPE DEFINITIONS
 * 
 * Year 2 context: CLARITY DEVELOPMENT & FOUNDATION BUILDING
 * - Moving from exploration to focused interest
 * - Building specific skills for chosen direction
 * - Narrowing down career possibilities
 */

import { StructuredDescription } from "@/lib/ai/shared-types";

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export type BASocY2CategoryId =
  | 'msw_track'
  | 'mba_hr_route'
  | 'ma_research'
  | 'upsc_prep';

export type BASocY2AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BASocY2CategoryResult {
  category_id: BASocY2CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BASocY2AlignmentLevel;
  blocked: boolean;
  blocker_reasons: string[];
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  parent_conversation_points: string[];
  // Year 2 specific
  clarity_indicators: string[];
  foundation_checklist: string[];
  year2_milestones: string[];
  transition_signals: string[];
}

// ============================================================================
// DOMAIN SCORES
// ============================================================================

export interface BASocY2DomainScores {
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
// YEAR 2 SPECIFIC INDICES
// ============================================================================

export interface BASocY2Indices {
  // Orientation indices
  msw_orientation: number;
  mba_hr_orientation: number;
  research_orientation: number;
  upsc_orientation: number;

  // Year 2 specific indices
  clarity_development: number;      // How clear is their direction?
  foundation_strength: number;      // How strong is their foundation?
  path_commitment: number;          // How committed to a path?
  exploration_completion: number;   // How much exploration is done?

  // General indices
  empathy_quotient: number;
  analytical_mindset: number;
  long_term_commitment: number;
  ambiguity_tolerance: number;
}

// ============================================================================
// YEAR 2 SNAPSHOTS
// ============================================================================

export interface BASocY2ClarityDevelopment {
  clarity_level: 'clear' | 'emerging' | 'still_exploring';
  primary_direction: BASocY2CategoryId;
  secondary_direction: BASocY2CategoryId | null;
  confidence_score: number;
  clarity_signals: string[];
  remaining_questions: string[];
}

export interface BASocY2FoundationStrength {
  strength_score: number;
  strength_band: 'strong' | 'building' | 'developing';
  completed_foundations: string[];
  in_progress_foundations: string[];
  gaps_to_address: string[];
}

export interface BASocY2PathNarrowing {
  narrowing_status: 'narrowed' | 'narrowing' | 'still_broad';
  focused_paths: BASocY2CategoryId[];
  deprioritized_paths: BASocY2CategoryId[];
  decision_timeline: string;
}

// ============================================================================
// SIMULATION TYPES
// ============================================================================

export interface BASocY2SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BASocY2SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BASocY2PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface BASocY2CommonConcern {
  question: string;
  answer: string;
}

export interface BASocY2RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface BASocY2SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface BASocY2ParentConversation {
  title: string;
  key_points: string[];
}

export interface BASocY2Simulation {
  category_id: BASocY2CategoryId;
  title: string;
  slides: BASocY2SimulationSlide[];
  // Year 2 specific phases
  foundation_building_phase: BASocY2SimulationPhase;
  clarity_development_phase: BASocY2SimulationPhase;
  skill_building_phase: BASocY2SimulationPhase;
  transition_to_year3: BASocY2SimulationPhase;
  // Activities
  year2_focus_activities: string[];
  foundation_building: string[];
  skill_development: string[];
  network_building: string[];
  // Enhanced sections
  parent_conversation: BASocY2ParentConversation;
  reality_check: BASocY2RealityCheck;
  pivot_points: BASocY2PivotPoints;
  common_concerns: BASocY2CommonConcern[];
  success_redefined: BASocY2SuccessRedefined;
}

// ============================================================================
// MAIN ANALYTICS RESULT
// ============================================================================

export interface BASocY2Analytics {
  user_id: string;
  academic_year: 2;
  degree: 'BA';
  specialization: 'SOCIOLOGY';

  // Core scores
  domain_scores: BASocY2DomainScores;
  indices: BASocY2Indices;

  // Categories
  categories: BASocY2CategoryResult[];
  top_category: BASocY2CategoryId;

  // Year 2 specific snapshots
  clarity_development: BASocY2ClarityDevelopment;
  foundation_strength: BASocY2FoundationStrength;
  path_narrowing: BASocY2PathNarrowing;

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
  why_this_might_fit: string;
  foundation_focus: string;
}

export interface BASocY2AIDescriptions {
  clarity_snapshot: string | null;
  primary_insight: string | null;
  foundation_assessment: string | null;
  path_narrowing_guidance: string | null;
  category_insights: Record<BASocY2CategoryId, CategoryInsight> | null;
  resource_searches: ResourceSearch[] | null;
}


