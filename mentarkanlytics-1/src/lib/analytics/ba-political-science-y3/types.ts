/**
 * BA POLITICAL SCIENCE YEAR 3 - TYPES
 *
 * Year 3 context:
 * - Decide primary + backup direction
 * - Translate interest into evidence (portfolio/output/exposure)
 * - Prepare for admissions / exams / internships timelines
 * - Parent conversation shifts to feasibility + timeline + plan
 */

export type BAPolSciY3AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export type BAPolSciY3CategoryId =
  | 'civil_services_upsc'
  | 'policy_governance'
  | 'law_public_affairs'
  | 'political_communication'
  | 'research_academia';

export interface BAPolSciY3CategoryResult {
  category_id: BAPolSciY3CategoryId;
  label: string;
  one_liner: string;
  score: number;
  alignment: BAPolSciY3AlignmentLevel;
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

  parent_conversation_points: string[];
}

export interface BAPolSciY3DomainScores {
  conceptual_clarity: number;
  institutional_reasoning: number;
  analytical_comparison: number;
  academic_endurance: number;
  decision_readiness: number;
  pressure_management: number;
  ambiguity_tolerance: number;
  engagement_stability: number;
  feedback_utilization: number;

  // Year 3 execution domains
  exam_execution: number;
  portfolio_orientation: number;
}

export interface BAPolSciY3Indices {
  // Category fits
  upsc_foundation_fit: number;
  policy_governance_fit: number;
  law_public_affairs_fit: number;
  political_communication_fit: number;
  research_academia_fit: number;

  // Cross-cutting
  long_reading_endurance: number;
  theory_to_events_translation: number;
  decision_containment: number;
  risk_of_overwhelm: number;

  // Year 3 indices
  clarity_development: number;
  transition_readiness: number;
  admissions_readiness: number;
  portfolio_strength: number;
  risk_management: number;
}

export interface BAPolSciY3DecisionSupport {
  decision_readiness: 'ready' | 'building' | 'exploring' | 'stuck';
  primary_path: BAPolSciY3CategoryId;
  backup_path: BAPolSciY3CategoryId | null;
  confidence_primary: number;
  confidence_gap: number;
  why_primary_now: string[];
  top_risks: string[];
  mitigation_steps: string[];
}

export interface BAPolSciY3TransitionReadiness {
  readiness_band: 'ready' | 'building' | 'early' | 'fragile';
  readiness_score: number;
  strengths: string[];
  gaps: string[];
  next_3_months: string[];
  next_6_months: string[];
  next_12_months: string[];
}

export interface BAPolSciY3ActionPlan {
  portfolio: {
    outputs: string[];
    exposure: string[];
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

export interface BAPolSciY3InterestDiscovery {
  strongest_pull: string;
  commitment_signals: string[];
  hesitation_areas: string[];
  execution_suggestions: string[];
}

export interface BAPolSciY3SimulationSlide {
  year_range: string;
  title: string;
  content: string;
}

export interface BAPolSciY3SimulationPhase {
  title: string;
  bullets: string[];
}

export interface BAPolSciY3Simulation {
  category_id: BAPolSciY3CategoryId;
  title: string;
  slides: BAPolSciY3SimulationSlide[];
  decision_phase: BAPolSciY3SimulationPhase;
  portfolio_phase: BAPolSciY3SimulationPhase;
  transition_phase: BAPolSciY3SimulationPhase;
  pivot_points: string[];
  common_concerns: Array<{ q: string; a: string }>;
  reality_check: string[];
  success_redefined: string[];
  parent_conversation: string[];
}

export interface BAPolSciY3Analytics {
  user_id: string;
  academic_year: 3;
  degree: 'BA';
  specialization: 'POLITICAL_SCIENCE';

  domain_scores: BAPolSciY3DomainScores;
  indices: BAPolSciY3Indices;

  categories: BAPolSciY3CategoryResult[];
  top_category: BAPolSciY3CategoryId;

  decision_support: BAPolSciY3DecisionSupport;
  transition_readiness: BAPolSciY3TransitionReadiness;
  action_plan: BAPolSciY3ActionPlan;
  interest_discovery: BAPolSciY3InterestDiscovery;

  parent_conversation_points: string[];
  computed_at: string;
}



