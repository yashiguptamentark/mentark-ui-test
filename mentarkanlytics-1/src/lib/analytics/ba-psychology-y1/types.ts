/**
 * BA PSYCHOLOGY YEAR 1 - TYPE DEFINITIONS
 * 
 * Types for psychology-specific analytics, focusing on:
 * - Clinical Psychology exploration
 * - I/O Psychology discovery
 * - Counseling Psychology
 * - Research & Academia
 */

import { StructuredDescription } from "@/lib/ai/shared-types";

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export type BAPsychY1CategoryId =
  | 'clinical_psychology'
  | 'io_psychology'
  | 'counseling_psychology'
  | 'research_academia';

export type BAPsychY1AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BAPsychY1CategoryResult {
  category_id: BAPsychY1CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BAPsychY1AlignmentLevel;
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

export interface BAPsychY1DomainScores {
  empathy_sensitivity: number;           // Emotional attunement
  analytical_thinking: number;           // Research & data analysis
  communication_skills: number;          // Verbal & written expression
  patience_persistence: number;          // Long-term commitment
  scientific_curiosity: number;          // Research interest
  interpersonal_comfort: number;         // Working with people
  self_awareness: number;                // Personal insight
  stress_tolerance: number;              // Handling emotional load
}

// ============================================================================
// INDEX SCORES
// ============================================================================

export interface BAPsychY1Indices {
  clinical_orientation: number;          // Interest in therapy/treatment
  organizational_orientation: number;    // Interest in corporate/HR
  counseling_orientation: number;        // Interest in guidance/support
  research_orientation: number;          // Interest in academic research
  empathy_quotient: number;              // Emotional sensitivity
  scientific_mindset: number;            // Analytical/research thinking
  people_comfort: number;                // Comfort with interpersonal work
  long_term_commitment: number;          // Willingness for extended training
}

// ============================================================================
// EXPLORATION SNAPSHOT
// ============================================================================

export interface BAPsychY1ExplorationSnapshot {
  primary_orientation: BAPsychY1CategoryId;
  secondary_orientation: BAPsychY1CategoryId | null;
  exploration_readiness: 'high' | 'moderate' | 'developing';
  key_interests: string[];
  areas_to_explore: string[];
}

// ============================================================================
// INTEREST DISCOVERY
// ============================================================================

export interface BAPsychY1InterestDiscovery {
  strongest_pull: string;
  curiosity_areas: string[];
  hesitation_areas: string[];
  exploration_suggestions: string[];
}

// ============================================================================
// FOUNDATION READINESS
// ============================================================================

export interface BAPsychY1FoundationReadiness {
  readiness_score: number;
  readiness_band: 'ready' | 'building' | 'developing';
  strengths: string[];
  growth_areas: string[];
  recommended_activities: string[];
}

// ============================================================================
// SIMULATION TYPES
// ============================================================================

export interface BAPsychY1SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BAPsychY1SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BAPsychY1PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface BAPsychY1CommonConcern {
  question: string;
  answer: string;
}

export interface BAPsychY1RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface BAPsychY1SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface BAPsychY1ParentConversation {
  title: string;
  key_points: string[];
}

export interface BAPsychY1Simulation {
  category_id: BAPsychY1CategoryId;
  title: string;
  slides: BAPsychY1SimulationSlide[];
  orientation_phase: BAPsychY1SimulationPhase;
  exploration_phase: BAPsychY1SimulationPhase;
  foundation_building_phase: BAPsychY1SimulationPhase;
  transition_to_year2: BAPsychY1SimulationPhase;
  year1_exploration_activities: string[];
  foundation_building: string[];
  interest_testing: string[];
  passion_skills_alignment: string[];
  parent_conversation: BAPsychY1ParentConversation;
  reality_check: BAPsychY1RealityCheck;
  pivot_points: BAPsychY1PivotPoints;
  common_concerns: BAPsychY1CommonConcern[];
  success_redefined: BAPsychY1SuccessRedefined;
}

// ============================================================================
// MAIN ANALYTICS RESULT
// ============================================================================

export interface BAPsychY1Analytics {
  user_id: string;
  academic_year: 1;
  degree: 'BA';
  specialization: 'PSYCHOLOGY';

  // Core scores
  domain_scores: BAPsychY1DomainScores;
  indices: BAPsychY1Indices;

  // Categories
  categories: BAPsychY1CategoryResult[];
  top_category: BAPsychY1CategoryId;

  // Exploration
  exploration_snapshot: BAPsychY1ExplorationSnapshot;
  interest_discovery: BAPsychY1InterestDiscovery;
  foundation_readiness: BAPsychY1FoundationReadiness;

  // Parent conversation
  parent_conversation_points: string[];

  // Metadata
  computed_at: string;
}

// ============================================================================
// AI TYPES (Decoupled from language layer for client use)
// ============================================================================

export interface BAPsychY1AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  primaryInsight: StructuredDescription | null;
  interestSnapshot: StructuredDescription | null;
  focusAreas: StructuredDescription | null;
  categoryInsights: Record<BAPsychY1CategoryId, string> | null;
  resourceSearches: string[] | null;
}


