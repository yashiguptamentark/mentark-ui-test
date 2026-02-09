/**
 * BA SOCIOLOGY YEAR 1 - TYPE DEFINITIONS
 * 
 * Types for sociology-specific analytics, focusing on:
 * - Social Work & NGO path
 * - Corporate HR path
 * - Research & Academia path
 * - UPSC Civil Services path
 */

import { StructuredDescription } from "@/lib/ai/shared-types";

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export type BASocY1CategoryId =
  | 'social_work'
  | 'corporate_hr'
  | 'research_academia'
  | 'civil_services';

export type BASocY1AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BASocY1CategoryResult {
  category_id: BASocY1CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BASocY1AlignmentLevel;
  blocked: boolean;
  blocker_reasons: string[];
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  parent_conversation_points: string[];
}

// ============================================================================
// DOMAIN SCORES
// ============================================================================

export interface BASocY1DomainScores {
  conceptual_understanding: number;      // Grasping abstract sociological concepts
  theory_application: number;            // Applying theory to real situations
  abstraction_handling: number;          // Tolerating ambiguity & multiple perspectives
  revision_effectiveness: number;        // Active vs. passive learning
  subject_persistence: number;           // Genuine interest in sociology
  stress_response: number;               // Handling academic/life pressure
  cognitive_processing: number;          // Deliberate vs. reactive thinking
  identity_clarity: number;              // Knowing why they chose sociology
  motivation_driver: number;             // Intrinsic vs. extrinsic motivation
  self_trust: number;                    // Trusting own judgment
  emotional_recovery: number;            // Bouncing back from setbacks
  decision_style: number;                // How they make decisions
}

// ============================================================================
// INDEX SCORES
// ============================================================================

export interface BASocY1Indices {
  social_work_orientation: number;       // Interest in NGO/community work
  corporate_orientation: number;         // Interest in HR/business pivot
  research_orientation: number;          // Interest in academic research
  civil_services_orientation: number;    // Interest in UPSC/government
  empathy_quotient: number;              // Emotional sensitivity for people work
  analytical_mindset: number;            // Research & critical thinking
  long_term_commitment: number;          // Willingness for extended training
  ambiguity_tolerance: number;           // Comfort with uncertainty
}

// ============================================================================
// EXPLORATION SNAPSHOT
// ============================================================================

export interface BASocY1ExplorationSnapshot {
  primary_orientation: BASocY1CategoryId;
  secondary_orientation: BASocY1CategoryId | null;
  exploration_readiness: 'high' | 'moderate' | 'developing';
  key_interests: string[];
  areas_to_explore: string[];
}

// ============================================================================
// INTEREST DISCOVERY
// ============================================================================

export interface BASocY1InterestDiscovery {
  strongest_pull: string;
  curiosity_areas: string[];
  hesitation_areas: string[];
  exploration_suggestions: string[];
}

// ============================================================================
// FOUNDATION READINESS
// ============================================================================

export interface BASocY1FoundationReadiness {
  readiness_score: number;
  readiness_band: 'ready' | 'building' | 'developing';
  strengths: string[];
  growth_areas: string[];
  recommended_activities: string[];
}

// ============================================================================
// SIMULATION TYPES
// ============================================================================

export interface BASocY1SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BASocY1SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BASocY1PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface BASocY1CommonConcern {
  question: string;
  answer: string;
}

export interface BASocY1RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface BASocY1SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface BASocY1ParentConversation {
  title: string;
  key_points: string[];
}

export interface BASocY1Simulation {
  category_id: BASocY1CategoryId;
  title: string;
  slides: BASocY1SimulationSlide[];
  orientation_phase: BASocY1SimulationPhase;
  exploration_phase: BASocY1SimulationPhase;
  foundation_building_phase: BASocY1SimulationPhase;
  transition_to_year2: BASocY1SimulationPhase;
  year1_exploration_activities: string[];
  foundation_building: string[];
  interest_testing: string[];
  passion_skills_alignment: string[];
  parent_conversation: BASocY1ParentConversation;
  reality_check: BASocY1RealityCheck;
  pivot_points: BASocY1PivotPoints;
  common_concerns: BASocY1CommonConcern[];
  success_redefined: BASocY1SuccessRedefined;
}

// ============================================================================
// MAIN ANALYTICS RESULT
// ============================================================================

export interface BASocY1Analytics {
  user_id: string;
  academic_year: 1;
  degree: 'BA';
  specialization: 'SOCIOLOGY';

  // Core scores
  domain_scores: BASocY1DomainScores;
  indices: BASocY1Indices;

  // Categories
  categories: BASocY1CategoryResult[];
  top_category: BASocY1CategoryId;

  // Exploration
  exploration_snapshot: BASocY1ExplorationSnapshot;
  interest_discovery: BASocY1InterestDiscovery;
  foundation_readiness: BASocY1FoundationReadiness;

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
  how_to_explore: string;
}

export interface BASocY1AIDescriptions {
  foundation_snapshot: string | null;
  primary_insight: string | null;
  interest_snapshot: string | null;
  category_insights: Record<BASocY1CategoryId, CategoryInsight> | null;
  focus_areas: string | null;
  resource_searches: Array<{ query: string; context: string }> | null;
}


