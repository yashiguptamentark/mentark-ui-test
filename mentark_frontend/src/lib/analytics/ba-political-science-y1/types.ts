/**
 * BA POLITICAL SCIENCE YEAR 1 - TYPES
 *
 * Year 1 context: exploration + foundation building (not final decisions).
 */

export type BAPolSciY1AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export type BAPolSciY1CategoryId =
  | 'civil_services_upsc'
  | 'policy_governance'
  | 'law_public_affairs'
  | 'political_communication'
  | 'research_academia';

export interface BAPolSciY1CategoryResult {
  category_id: BAPolSciY1CategoryId;
  label: string;
  one_liner: string;
  score: number; // 0-100
  alignment: BAPolSciY1AlignmentLevel;
  blocked: boolean;
  blocker_reasons: string[];
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  parent_conversation_points: string[];
}

export interface BAPolSciY1DomainScores {
  conceptual_clarity: number; // theory + ideology comfort
  institutional_reasoning: number; // polity / governance systems
  analytical_comparison: number; // essay + comparative depth
  academic_endurance: number; // dense reading + consistency
  decision_readiness: number; // containment + identity clarity
  pressure_management: number; // inverse of pressure sensitivity / stress reactivity
  ambiguity_tolerance: number; // uncertainty comfort
  engagement_stability: number; // inverse of engagement drop
}

export interface BAPolSciY1Indices {
  upsc_foundation_fit: number;
  policy_governance_fit: number;
  law_public_affairs_fit: number;
  political_communication_fit: number;
  research_academia_fit: number;

  // Cross-cutting
  long_reading_endurance: number;
  theory_to_events_translation: number;
  decision_containment: number;
  risk_of_overwhelm: number; // higher = more risk
}

export interface BAPolSciY1ExplorationSnapshot {
  primary_orientation: BAPolSciY1CategoryId;
  secondary_orientation: BAPolSciY1CategoryId | null;
  exploration_readiness: 'high' | 'moderate' | 'developing';
  key_interests: string[];
  areas_to_explore: string[];
}

export interface BAPolSciY1FoundationReadiness {
  readiness_score: number; // 0-100
  readiness_band: 'strong' | 'steady' | 'developing';
  strengths: string[];
  gaps: string[];
  next_30_days: string[];
}

export interface BAPolSciY1InterestDiscovery {
  strongest_pull: string;
  curiosity_areas: string[];
  hesitation_areas: string[];
  suggested_experiments: string[];
}

export interface BAPolSciY1SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BAPolSciY1SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BAPolSciY1Simulation {
  category_id: BAPolSciY1CategoryId;
  title: string;
  slides: BAPolSciY1SimulationSlide[];
  orientation_phase: BAPolSciY1SimulationPhase;
  exploration_phase: BAPolSciY1SimulationPhase;
  foundation_building_phase: BAPolSciY1SimulationPhase;
  transition_to_year2: BAPolSciY1SimulationPhase;
  pivot_points: string[];
  reality_check: string[];
  common_concerns: Array<{ q: string; a: string }>;
  success_redefined: string[];
  parent_conversation: string[];
}

export interface BAPolSciY1Analytics {
  user_id: string;
  academic_year: 1;
  domain_scores: BAPolSciY1DomainScores;
  indices: BAPolSciY1Indices;
  categories: BAPolSciY1CategoryResult[];
  exploration_snapshot: BAPolSciY1ExplorationSnapshot;
  interest_discovery: BAPolSciY1InterestDiscovery;
  foundation_readiness: BAPolSciY1FoundationReadiness;
}



