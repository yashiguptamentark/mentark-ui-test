/**
 * BA PSYCHOLOGY YEAR 2 - TYPE DEFINITIONS
 * 
 * Types for psychology-specific analytics for Year 2 students.
 * Focus: Foundation building, clarity development, path narrowing.
 * 
 * Year 2 Context:
 * - Moving from exploration to foundation building
 * - Some clarity should be emerging
 * - Building practical skills and exposure
 * - 7-14 years until career establishment
 */

import { StructuredDescription } from "@/lib/ai/shared-types";

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export type BAPsychY2CategoryId =
  | 'clinical_psychology'
  | 'io_psychology'
  | 'counseling_psychology'
  | 'research_academia';

export type BAPsychY2AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export interface BAPsychY2CategoryResult {
  category_id: BAPsychY2CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BAPsychY2AlignmentLevel;
  blocked: boolean;
  blocker_reasons: string[];
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  clarity_indicators: string[];
  foundation_checklist: string[];
  year2_milestones: string[];
  parent_conversation_points: string[];
}

// ============================================================================
// DOMAIN SCORES
// ============================================================================

export interface BAPsychY2DomainScores {
  empathy_sensitivity: number;
  analytical_thinking: number;
  communication_skills: number;
  patience_persistence: number;
  scientific_curiosity: number;
  interpersonal_comfort: number;
  self_awareness: number;
  stress_tolerance: number;
  practical_orientation: number;      // New for Y2: practical vs theoretical
  research_competence: number;        // New for Y2: research skills development
}

// ============================================================================
// INDEX SCORES
// ============================================================================

export interface BAPsychY2Indices {
  // Orientation indices (same as Y1)
  clinical_orientation: number;
  organizational_orientation: number;
  counseling_orientation: number;
  research_orientation: number;

  // Core indices (same as Y1)
  empathy_quotient: number;
  scientific_mindset: number;
  people_comfort: number;
  long_term_commitment: number;

  // Year 2-specific indices
  clarity_development: number;        // How clear is their direction?
  foundation_strength: number;        // How solid is their skill base?
  path_commitment: number;            // How committed to a direction?
  exploration_completion: number;     // Have they explored enough?
}

// ============================================================================
// CLARITY DEVELOPMENT (Year 2 Specific)
// ============================================================================

export interface BAPsychY2ClarityDevelopment {
  clarity_level: 'clear' | 'forming' | 'mixed' | 'unclear';
  clarity_trajectory: 'improving' | 'stable' | 'declining';
  top_path_confidence: number;
  second_path_gap: number;
  decision_readiness: 'ready' | 'building' | 'exploring' | 'drifting';
  clarity_blockers: string[];
  clarity_accelerators: string[];
}

// ============================================================================
// FOUNDATION STRENGTH (Year 2 Specific)
// ============================================================================

export interface BAPsychY2FoundationStrength {
  academic_foundation: number;
  practical_exposure: number;
  skill_development: number;
  network_building: number;
  overall_strength: 'strong' | 'building' | 'early' | 'gaps';
  strengths: string[];
  gaps: string[];
  recommended_activities: string[];
}

// ============================================================================
// PATH NARROWING (Year 2 Specific)
// ============================================================================

export interface BAPsychY2PathNarrowing {
  narrowing_status: 'narrowed' | 'narrowing' | 'exploring' | 'scattered';
  primary_path: BAPsychY2CategoryId;
  secondary_path: BAPsychY2CategoryId | null;
  paths_explored: BAPsychY2CategoryId[];
  paths_eliminated: BAPsychY2CategoryId[];
  narrowing_confidence: number;
}

// ============================================================================
// INTEREST DISCOVERY (Updated for Y2)
// ============================================================================

export interface BAPsychY2InterestDiscovery {
  strongest_pull: string;
  curiosity_areas: string[];
  emerging_preferences: string[];
  hesitation_areas: string[];
  exploration_suggestions: string[];
}

// ============================================================================
// SIMULATION TYPES
// ============================================================================

export interface BAPsychY2SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BAPsychY2SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BAPsychY2FoundationBuildingPhase {
  title: string;
  skills_to_develop: string[];
  practical_exposure: string[];
  academic_priorities: string[];
  portfolio_building: string[];
}

export interface BAPsychY2ClarityDevelopmentPhase {
  title: string;
  signs_of_clarity: string[];
  questions_to_answer: string[];
  decision_timeline: string;
  actions_to_increase_clarity: string[];
}

export interface BAPsychY2TransitionPhase {
  title: string;
  readiness_indicators: string[];
  gaps_to_address: string[];
  timeline_expectations: string;
}

export interface BAPsychY2PivotPoints {
  title: string;
  common_pivots: string[];
  leverage_points: string[];
}

export interface BAPsychY2CommonConcern {
  question: string;
  answer: string;
}

export interface BAPsychY2RealityCheck {
  ideal_scenario: string[];
  reality_check: string[];
  timeline_expectations: string;
}

export interface BAPsychY2SuccessRedefined {
  title: string;
  definition: string[];
  timeline: string;
}

export interface BAPsychY2ParentConversation {
  title: string;
  key_points: string[];
}

export interface BAPsychY2Simulation {
  category_id: BAPsychY2CategoryId;
  title: string;
  slides: BAPsychY2SimulationSlide[];
  foundation_building_phase: BAPsychY2FoundationBuildingPhase;
  clarity_development_phase: BAPsychY2ClarityDevelopmentPhase;
  transition_to_year3: BAPsychY2TransitionPhase;
  year2_milestones: string[];
  foundation_checklist: string[];
  practical_exposure_opportunities: string[];
  parent_conversation: BAPsychY2ParentConversation;
  reality_check: BAPsychY2RealityCheck;
  pivot_points: BAPsychY2PivotPoints;
  common_concerns: BAPsychY2CommonConcern[];
  success_redefined: BAPsychY2SuccessRedefined;
}

// ============================================================================
// MAIN ANALYTICS RESULT
// ============================================================================

export interface BAPsychY2Analytics {
  user_id: string;
  academic_year: 2;
  degree: 'BA';
  specialization: 'PSYCHOLOGY';

  // Core scores
  domain_scores: BAPsychY2DomainScores;
  indices: BAPsychY2Indices;

  // Categories
  categories: BAPsychY2CategoryResult[];
  top_category: BAPsychY2CategoryId;

  // Year 2-specific snapshots
  clarity_development: BAPsychY2ClarityDevelopment;
  foundation_strength: BAPsychY2FoundationStrength;
  path_narrowing: BAPsychY2PathNarrowing;
  interest_discovery: BAPsychY2InterestDiscovery;

  // Parent communication
  parent_conversation_points: string[];

  // Foundation building
  foundation_building_checklist: {
    skills_to_develop: string[];
    experiences_to_gain: string[];
    knowledge_to_build: string[];
    activities_to_try: string[];
  };

  // Clarity development path
  clarity_development_path: {
    current_clarity: string;
    how_clarity_develops: string[];
    actions_to_increase_clarity: string[];
    timeline_expectations: string;
  };

  // Metadata
  computed_at: string;
}

// ============================================================================
// AI TYPES (Decoupled from language layer for client use)
// ============================================================================

export interface BAPsychY2AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  clarityInsight: StructuredDescription | null;
  primaryPathInsight: StructuredDescription | null;
  gapAnalysis: StructuredDescription | null;
  categoryInsights: Record<BAPsychY2CategoryId, string> | null;
  resourceSearches: string[] | null;
}


