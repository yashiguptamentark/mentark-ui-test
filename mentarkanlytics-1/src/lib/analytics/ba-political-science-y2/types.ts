/**
 * BA POLITICAL SCIENCE YEAR 2 - TYPES
 *
 * Year 2 context: foundation building + clarity development + path narrowing.
 */

export type BAPolSciY2AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export type BAPolSciY2CategoryId =
  | 'civil_services_upsc'
  | 'policy_governance'
  | 'law_public_affairs'
  | 'political_communication'
  | 'research_academia';

export interface BAPolSciY2CategoryResult {
  category_id: BAPolSciY2CategoryId;
  label: string;
  one_liner: string;
  score: number; // 0-100
  alignment: BAPolSciY2AlignmentLevel;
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

export interface BAPolSciY2DomainScores {
  conceptual_clarity: number;
  institutional_reasoning: number;
  analytical_comparison: number;
  academic_endurance: number;
  decision_readiness: number;
  pressure_management: number;
  ambiguity_tolerance: number;
  engagement_stability: number;
  feedback_utilization: number;
}

export interface BAPolSciY2Indices {
  // Category fits (0-100)
  upsc_foundation_fit: number;
  policy_governance_fit: number;
  law_public_affairs_fit: number;
  political_communication_fit: number;
  research_academia_fit: number;

  // Cross-cutting (0-100)
  long_reading_endurance: number;
  theory_to_events_translation: number;
  decision_containment: number;
  risk_of_overwhelm: number; // higher = more risk

  // Year 2 specific (0-100)
  clarity_development: number;
  foundation_strength: number;
  path_commitment: number;
  exploration_completion: number;
}

export interface BAPolSciY2ClarityDevelopment {
  clarity_level: 'clear' | 'forming' | 'mixed' | 'unclear';
  top_path_confidence: number; // top category score
  second_path_gap: number; // top - second
  decision_readiness: 'ready' | 'building' | 'exploring' | 'drifting';
  clarity_blockers: string[];
  clarity_accelerators: string[];
}

export interface BAPolSciY2FoundationStrength {
  academic_foundation: number;
  writing_reasoning: number;
  institutional_literacy: number;
  output_discipline: number;
  overall_strength: 'strong' | 'building' | 'early' | 'gaps';
  strengths: string[];
  gaps: string[];
  recommended_activities: string[];
}

export interface BAPolSciY2PathNarrowing {
  narrowing_status: 'narrowed' | 'narrowing' | 'exploring' | 'scattered';
  primary_path: BAPolSciY2CategoryId;
  secondary_path: BAPolSciY2CategoryId | null;
  narrowing_confidence: number;
  paths_explored: BAPolSciY2CategoryId[];
  paths_eliminated: BAPolSciY2CategoryId[];
  proof_tasks_next_6_weeks: string[];
}

export interface BAPolSciY2InterestDiscovery {
  strongest_pull: string;
  curiosity_areas: string[];
  emerging_preferences: string[];
  hesitation_areas: string[];
  exploration_suggestions: string[];
}

export interface BAPolSciY2SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BAPolSciY2SimulationPhase {
  title: string;
  activities: string[];
  goals: string[];
  challenges: string[];
}

export interface BAPolSciY2Simulation {
  category_id: BAPolSciY2CategoryId;
  title: string;
  slides: BAPolSciY2SimulationSlide[];
  foundation_building_phase: BAPolSciY2SimulationPhase;
  clarity_development_phase: BAPolSciY2SimulationPhase;
  transition_to_year3: BAPolSciY2SimulationPhase;
  pivot_points: string[];
  reality_check: string[];
  common_concerns: Array<{ q: string; a: string }>;
  success_redefined: string[];
  parent_conversation: string[];
}

export interface BAPolSciY2Analytics {
  user_id: string;
  academic_year: 2;
  domain_scores: BAPolSciY2DomainScores;
  indices: BAPolSciY2Indices;
  categories: BAPolSciY2CategoryResult[];
  clarity_development: BAPolSciY2ClarityDevelopment;
  foundation_strength: BAPolSciY2FoundationStrength;
  path_narrowing: BAPolSciY2PathNarrowing;
  interest_discovery: BAPolSciY2InterestDiscovery;
}



