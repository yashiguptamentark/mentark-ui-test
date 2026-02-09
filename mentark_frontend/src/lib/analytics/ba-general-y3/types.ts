/**
 * MENTARK — BA GENERAL YEAR 3 ANALYTICS (TYPES)
 * 
 * Analytics engine for BA General Year 3 students.
 * Focus: Decision support, clarity, dignity preservation, parent-readability.
 * All logic is deterministic - no AI inference in core analytics.
 */

// =====================================================
// DOMAIN DEFINITIONS
// =====================================================

export type BADomainId =
  | 'thinking_expression'
  | 'structure_discipline'
  | 'uncertainty_risk'
  | 'social_orientation'
  | 'self_direction'
  | 'interest_affinity'
  | 'stability_exploration';

export type BADomainBand = 'fragile' | 'strained' | 'developing' | 'stable' | 'strong';

export interface BADomainScore {
  domainId: BADomainId;
  score: number; // 0-100
  band: BADomainBand;
  signals: Partial<Record<BASignalId, number>>;
}

// =====================================================
// SIGNAL DEFINITIONS
// =====================================================

export type BASignalId =
  // Domain A: Thinking & Expression
  | 'writing_expression'
  | 'verbal_expression'
  | 'structured_explanation'
  | 'internal_processing'
  | 'interpretive_thinking'
  | 'applied_thinking'
  | 'analytical_dialogue'
  | 'rote_preference'
  | 'social_science_affinity'
  | 'language_affinity'
  | 'theoretical_affinity'
  | 'structured_analysis'
  | 'low_subject_clarity'
  | 'curiosity_driven'
  | 'clarity_driven'
  | 'problem_resolution'
  | 'execution_focus'
  | 'abstract_comfort'
  | 'concrete_preference'
  | 'practical_only'
  | 'deep_reading'
  | 'reading_fatigue'
  | 'reading_avoidance'
  
  // Domain B: Structure & Discipline
  | 'routine_stability'
  | 'routine_instability'
  | 'high_instability'
  | 'external_structure'
  | 'self_structure'
  | 'guided_execution'
  | 'low_structure_preference'
  | 'exam_tolerance'
  | 'exam_aversion'
  | 'exam_avoidance'
  | 'adaptive_structure'
  | 'rigidity'
  | 'structure_avoidance'
  | 'long_term_orientation'
  | 'short_term_bias'
  | 'avoidance_pattern'
  | 'accountability_dependence'
  | 'accountability_preference'
  | 'self_regulation'
  | 'autonomy_high'
  
  // Domain C: Uncertainty & Risk
  | 'uncertainty_comfort'
  | 'uncertainty_tolerance'
  | 'uncertainty_anxiety'
  | 'high_uncertainty_stress'
  | 'stability_preference'
  | 'balanced_preference'
  | 'exploration_preference'
  | 'high_exploration_bias'
  | 'risk_openness'
  | 'risk_moderation'
  | 'risk_aversion'
  | 'risk_rejection'
  | 'emotional_support'
  | 'low_external_pressure'
  | 'external_pressure'
  | 'high_external_pressure'
  | 'financial_resilience'
  | 'financial_sensitivity'
  | 'financial_pressure_high'
  | 'financial_instability_risk'
  | 'early_stability_bias'
  | 'delayed_stability_acceptance'
  | 'decision_avoidance'
  
  // Domain D: Social & Real-World Orientation
  | 'people_orientation'
  | 'solo_orientation'
  | 'balanced_social_style'
  | 'low_social_need'
  | 'field_comfort'
  | 'field_tolerance'
  | 'field_aversion'
  | 'desk_preference'
  | 'impact_orientation'
  | 'expertise_focus'
  | 'security_focus'
  | 'recognition_focus'
  | 'collaborative_energy'
  | 'group_tolerance'
  | 'low_group_assertion'
  | 'group_avoidance'
  | 'mission_alignment'
  | 'institutional_fit'
  | 'adaptive_environment'
  | 'autonomy_environment'
  | 'hierarchy_comfort'
  | 'hierarchy_tolerance'
  | 'hierarchy_resistance'
  | 'hierarchy_rejection'
  
  // Domain E: Self-Direction & Initiative
  | 'self_starter'
  | 'situational_initiative'
  | 'procrastination_pattern'
  | 'initiative_low'
  | 'output_orientation'
  | 'research_initiative'
  | 'real_world_action'
  | 'skill_building'
  | 'low_action_history'
  | 'self_learning'
  | 'guided_learning'
  | 'compliance_learning'
  | 'skill_avoidance'
  | 'purpose_driven_action'
  | 'deadline_driven_action'
  | 'external_push_needed'
  | 'completion_difficulty'
  | 'growth_orientation'
  | 'pragmatic_growth'
  | 'growth_fatigue'
  | 'burnout_risk'
  | 'feedback_need'
  | 'patience_capacity'
  | 'immediate_reward_bias'
  | 'low_pressure_preference'
  
  // Domain F: Interest & Affinity
  | 'policy_interest'
  | 'content_interest'
  | 'education_interest'
  | 'management_interest'
  | 'legal_interest'
  | 'interest_diffusion'
  | 'creative_consistency'
  | 'creative_presence'
  | 'creative_low'
  | 'creative_absent'
  | 'depth_learning'
  | 'application_learning'
  | 'sharing_learning'
  | 'completion_learning'
  | 'introspective_identity'
  | 'expressive_identity'
  | 'organizer_identity'
  | 'executor_identity'
  | 'intrinsic_motivation'
  | 'balanced_motivation'
  | 'external_validation_need'
  | 'high_validation_dependence'
  | 'meaning_priority'
  | 'security_priority'
  | 'growth_priority'
  | 'enjoyment_priority'
  
  // Domain G: Stability vs Exploration
  | 'stability_acceptance'
  | 'balanced_acceptance'
  | 'exploration_tension'
  | 'exploration_bias'
  | 'settlement_pressure_high'
  | 'settlement_pressure'
  | 'low_settlement_pressure'
  | 'no_settlement_pressure'
  | 'clarity_priority'
  | 'interest_priority'
  | 'freedom_priority'
  | 'calculated_risk'
  | 'low_risk'
  | 'risk_stress'
  | 'identity_concern'
  | 'financial_concern'
  | 'clarity_concern'
  | 'comparison_concern'
  | 'structure_readiness'
  | 'skill_readiness'
  | 'exploration_readiness'
  | 'pause_readiness'
  
  // Enhancement signals
  | 'parent_conversation_readiness'
  | 'comparison_stress_level'
  | 'time_sensitivity_high'
  | 'time_sensitivity_moderate'
  | 'decision_readiness'
  | 'decision_urgency';

// =====================================================
// POSSIBILITY CATEGORIES
// =====================================================

export type BACategoryId =
  | 'government_public_service'
  | 'postgraduation_academia'
  | 'content_writing_communication'
  | 'policy_ngo_development'
  | 'management_transition';

export interface BACategoryResult {
  id: BACategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  alignmentScore: number;
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
  parent_conversation_points?: string[];
}

// =====================================================
// QUESTION TYPES
// =====================================================

export type Likert4 = 'A' | 'B' | 'C' | 'D';

export interface BAY3QuestionOption {
  id: Likert4;
  label: string;
  signalImpacts: Partial<Record<BASignalId, number>>;
}

export interface BAY3Question {
  id: string;
  section: string;
  prompt: string;
  options: [BAY3QuestionOption, BAY3QuestionOption, BAY3QuestionOption, BAY3QuestionOption];
  type: 'single' | 'multi';
  maxSelections?: number;
}

export type BAY3Responses = Record<BAY3Question['id'], Likert4 | Likert4[]>;

// =====================================================
// ANALYTICS OUTPUT
// =====================================================

export interface BAY3InsightCard {
  title: string;
  insight: string;
  descriptor: string;
}

export interface BAY3InterestSnapshot {
  academic_curiosity: string;
  expression_style: string;
  engagement_pattern: string;
  motivation_driver: string;
}

export interface BAY3ReadinessIndicators {
  decision_readiness: 'Low' | 'Moderate' | 'High';
  structure_need: 'Low' | 'Moderate' | 'High';
  risk_appetite: 'Low' | 'Moderate' | 'High';
  stability_preference: 'Present' | 'Absent';
}

export interface BAY3ParentSummary {
  summary_bullets: string[];
  recommended_paths: string[];
  key_concerns: string[];
}

export interface BAY3Analytics {
  insight_cards: BAY3InsightCard[];
  interest_snapshot: BAY3InterestSnapshot;
  synthesis: { title: string; bullets: string[]; };
  readiness_indicators: BAY3ReadinessIndicators;
  domain_scores: Record<BADomainId, BADomainScore>;
  categories: BACategoryResult[];
  parent_summary?: BAY3ParentSummary;
  comparison_context?: { common_paths: Array<{ path: string; percentage: string }>; user_group: string; };
  time_sensitivity?: { level: 'low' | 'moderate' | 'high'; indicator: string; };
  decision_readiness_vs_urgency?: { readiness: 'Low' | 'Moderate' | 'High'; urgency: 'Low' | 'Moderate' | 'High'; interpretation: string; };
  metadata: { generated_at: string; confidence_score: number; };
}

// =====================================================
// STIMULATION TYPES
// =====================================================

export interface BASimulationSlide {
  title: string;
  content: string;
  year_range?: string;
}

export interface BASimulation {
  categoryId: BACategoryId;
  title: string;
  slides: BASimulationSlide[];
  pivot_points?: { title: string; common_pivots: string[]; };
  parent_conversation?: { title: string; key_points: string[]; };
  reality_check?: { ideal_scenario: string[]; reality_check: string[]; };
  common_concerns?: Array<{ question: string; answer: string; }>;
  success_redefined?: { title: string; definition: string[]; timeline: string; };
}


