/**
 * MENTARK — BA GENERAL YEAR 3 (SIGNALS)
 * 
 * Signal-to-domain mapping and scoring weights.
 * Deterministic logic for converting signals to domain scores.
 */

import { BASignalId, BADomainId, BADomainBand } from './types';

// =====================================================
// SIGNAL TO DOMAIN MAPPING
// =====================================================

export const SIGNAL_TO_DOMAIN: Record<BASignalId, BADomainId> = {
  // Domain A: Thinking & Expression
  writing_expression: 'thinking_expression',
  verbal_expression: 'thinking_expression',
  structured_explanation: 'thinking_expression',
  internal_processing: 'thinking_expression',
  interpretive_thinking: 'thinking_expression',
  applied_thinking: 'thinking_expression',
  analytical_dialogue: 'thinking_expression',
  rote_preference: 'thinking_expression',
  social_science_affinity: 'thinking_expression',
  language_affinity: 'thinking_expression',
  theoretical_affinity: 'thinking_expression',
  structured_analysis: 'thinking_expression',
  low_subject_clarity: 'thinking_expression',
  curiosity_driven: 'thinking_expression',
  clarity_driven: 'thinking_expression',
  problem_resolution: 'thinking_expression',
  execution_focus: 'thinking_expression',
  abstract_comfort: 'thinking_expression',
  concrete_preference: 'thinking_expression',
  practical_only: 'thinking_expression',
  deep_reading: 'thinking_expression',
  reading_fatigue: 'thinking_expression',
  reading_avoidance: 'thinking_expression',
  
  // Domain B: Structure & Discipline
  routine_stability: 'structure_discipline',
  routine_instability: 'structure_discipline',
  high_instability: 'structure_discipline',
  external_structure: 'structure_discipline',
  self_structure: 'structure_discipline',
  guided_execution: 'structure_discipline',
  low_structure_preference: 'structure_discipline',
  exam_tolerance: 'structure_discipline',
  exam_aversion: 'structure_discipline',
  exam_avoidance: 'structure_discipline',
  adaptive_structure: 'structure_discipline',
  rigidity: 'structure_discipline',
  structure_avoidance: 'structure_discipline',
  long_term_orientation: 'structure_discipline',
  short_term_bias: 'structure_discipline',
  avoidance_pattern: 'structure_discipline',
  accountability_dependence: 'structure_discipline',
  accountability_preference: 'structure_discipline',
  self_regulation: 'structure_discipline',
  autonomy_high: 'structure_discipline',
  
  // Domain C: Uncertainty & Risk
  uncertainty_comfort: 'uncertainty_risk',
  uncertainty_tolerance: 'uncertainty_risk',
  uncertainty_anxiety: 'uncertainty_risk',
  high_uncertainty_stress: 'uncertainty_risk',
  stability_preference: 'uncertainty_risk',
  balanced_preference: 'uncertainty_risk',
  exploration_preference: 'uncertainty_risk',
  high_exploration_bias: 'uncertainty_risk',
  risk_openness: 'uncertainty_risk',
  risk_moderation: 'uncertainty_risk',
  risk_aversion: 'uncertainty_risk',
  risk_rejection: 'uncertainty_risk',
  emotional_support: 'uncertainty_risk',
  low_external_pressure: 'uncertainty_risk',
  external_pressure: 'uncertainty_risk',
  high_external_pressure: 'uncertainty_risk',
  financial_resilience: 'uncertainty_risk',
  financial_sensitivity: 'uncertainty_risk',
  financial_pressure_high: 'uncertainty_risk',
  financial_instability_risk: 'uncertainty_risk',
  early_stability_bias: 'uncertainty_risk',
  delayed_stability_acceptance: 'uncertainty_risk',
  decision_avoidance: 'uncertainty_risk',
  
  // Domain D: Social & Real-World Orientation
  people_orientation: 'social_orientation',
  solo_orientation: 'social_orientation',
  balanced_social_style: 'social_orientation',
  low_social_need: 'social_orientation',
  field_comfort: 'social_orientation',
  field_tolerance: 'social_orientation',
  field_aversion: 'social_orientation',
  desk_preference: 'social_orientation',
  impact_orientation: 'social_orientation',
  expertise_focus: 'social_orientation',
  security_focus: 'social_orientation',
  recognition_focus: 'social_orientation',
  collaborative_energy: 'social_orientation',
  group_tolerance: 'social_orientation',
  low_group_assertion: 'social_orientation',
  group_avoidance: 'social_orientation',
  mission_alignment: 'social_orientation',
  institutional_fit: 'social_orientation',
  adaptive_environment: 'social_orientation',
  autonomy_environment: 'social_orientation',
  hierarchy_comfort: 'social_orientation',
  hierarchy_tolerance: 'social_orientation',
  hierarchy_resistance: 'social_orientation',
  hierarchy_rejection: 'social_orientation',
  
  // Domain E: Self-Direction & Initiative
  self_starter: 'self_direction',
  situational_initiative: 'self_direction',
  procrastination_pattern: 'self_direction',
  initiative_low: 'self_direction',
  output_orientation: 'self_direction',
  research_initiative: 'self_direction',
  real_world_action: 'self_direction',
  skill_building: 'self_direction',
  low_action_history: 'self_direction',
  self_learning: 'self_direction',
  guided_learning: 'self_direction',
  compliance_learning: 'self_direction',
  skill_avoidance: 'self_direction',
  purpose_driven_action: 'self_direction',
  deadline_driven_action: 'self_direction',
  external_push_needed: 'self_direction',
  completion_difficulty: 'self_direction',
  growth_orientation: 'self_direction',
  pragmatic_growth: 'self_direction',
  growth_fatigue: 'self_direction',
  burnout_risk: 'self_direction',
  feedback_need: 'self_direction',
  patience_capacity: 'self_direction',
  immediate_reward_bias: 'self_direction',
  low_pressure_preference: 'self_direction',
  
  // Domain F: Interest & Affinity
  policy_interest: 'interest_affinity',
  content_interest: 'interest_affinity',
  education_interest: 'interest_affinity',
  management_interest: 'interest_affinity',
  legal_interest: 'interest_affinity',
  interest_diffusion: 'interest_affinity',
  creative_consistency: 'interest_affinity',
  creative_presence: 'interest_affinity',
  creative_low: 'interest_affinity',
  creative_absent: 'interest_affinity',
  depth_learning: 'interest_affinity',
  application_learning: 'interest_affinity',
  sharing_learning: 'interest_affinity',
  completion_learning: 'interest_affinity',
  introspective_identity: 'interest_affinity',
  expressive_identity: 'interest_affinity',
  organizer_identity: 'interest_affinity',
  executor_identity: 'interest_affinity',
  intrinsic_motivation: 'interest_affinity',
  balanced_motivation: 'interest_affinity',
  external_validation_need: 'interest_affinity',
  high_validation_dependence: 'interest_affinity',
  meaning_priority: 'interest_affinity',
  security_priority: 'interest_affinity',
  growth_priority: 'interest_affinity',
  enjoyment_priority: 'interest_affinity',
  
  // Domain G: Stability vs Exploration
  stability_acceptance: 'stability_exploration',
  balanced_acceptance: 'stability_exploration',
  exploration_tension: 'stability_exploration',
  exploration_bias: 'stability_exploration',
  settlement_pressure_high: 'stability_exploration',
  settlement_pressure: 'stability_exploration',
  low_settlement_pressure: 'stability_exploration',
  no_settlement_pressure: 'stability_exploration',
  clarity_priority: 'stability_exploration',
  interest_priority: 'stability_exploration',
  freedom_priority: 'stability_exploration',
  calculated_risk: 'stability_exploration',
  low_risk: 'stability_exploration',
  risk_stress: 'stability_exploration',
  identity_concern: 'stability_exploration',
  financial_concern: 'stability_exploration',
  clarity_concern: 'stability_exploration',
  comparison_concern: 'stability_exploration',
  structure_readiness: 'stability_exploration',
  skill_readiness: 'stability_exploration',
  exploration_readiness: 'stability_exploration',
  pause_readiness: 'stability_exploration',
  
  // Enhancement signals (cross-domain, used for framing)
  parent_conversation_readiness: 'uncertainty_risk',
  comparison_stress_level: 'stability_exploration',
  time_sensitivity_high: 'stability_exploration',
  time_sensitivity_moderate: 'stability_exploration',
  decision_readiness: 'stability_exploration',
  decision_urgency: 'stability_exploration',
};

// =====================================================
// SIGNAL WEIGHTS (positive = strengthening, negative = dampening)
// =====================================================

export const SIGNAL_WEIGHTS: Record<BASignalId, number> = {
  // Domain A: Thinking & Expression
  writing_expression: 3,
  verbal_expression: 3,
  structured_explanation: 3,
  internal_processing: 1,
  interpretive_thinking: 3,
  applied_thinking: 2,
  analytical_dialogue: 3,
  rote_preference: -1,
  social_science_affinity: 2,
  language_affinity: 2,
  theoretical_affinity: 3,
  structured_analysis: 2,
  low_subject_clarity: -2,
  curiosity_driven: 3,
  clarity_driven: 2,
  problem_resolution: 2,
  execution_focus: 1,
  abstract_comfort: 3,
  concrete_preference: 0,
  practical_only: -1,
  deep_reading: 3,
  reading_fatigue: -2,
  reading_avoidance: -3,
  
  // Domain B: Structure & Discipline
  routine_stability: 3,
  routine_instability: -2,
  high_instability: -3,
  external_structure: 2,
  self_structure: 3,
  guided_execution: 1,
  low_structure_preference: -1,
  exam_tolerance: 3,
  exam_aversion: -2,
  exam_avoidance: -3,
  adaptive_structure: 3,
  rigidity: -2,
  structure_avoidance: -3,
  long_term_orientation: 3,
  short_term_bias: -2,
  avoidance_pattern: -3,
  accountability_dependence: 1,
  accountability_preference: 2,
  self_regulation: 3,
  autonomy_high: 2,
  
  // Domain C: Uncertainty & Risk
  uncertainty_comfort: 3,
  uncertainty_tolerance: 2,
  uncertainty_anxiety: -2,
  high_uncertainty_stress: -3,
  stability_preference: 2,
  balanced_preference: 2,
  exploration_preference: 2,
  high_exploration_bias: 1,
  risk_openness: 2,
  risk_moderation: 2,
  risk_aversion: 0,
  risk_rejection: -1,
  emotional_support: 3,
  low_external_pressure: 2,
  external_pressure: -1,
  high_external_pressure: -3,
  financial_resilience: 3,
  financial_sensitivity: -1,
  financial_pressure_high: -2,
  financial_instability_risk: -3,
  early_stability_bias: 1,
  delayed_stability_acceptance: 2,
  decision_avoidance: -2,
  
  // Domain D: Social & Real-World Orientation
  people_orientation: 2,
  solo_orientation: 1,
  balanced_social_style: 2,
  low_social_need: 0,
  field_comfort: 3,
  field_tolerance: 2,
  field_aversion: -1,
  desk_preference: 0,
  impact_orientation: 3,
  expertise_focus: 2,
  security_focus: 1,
  recognition_focus: 0,
  collaborative_energy: 3,
  group_tolerance: 2,
  low_group_assertion: -1,
  group_avoidance: -2,
  mission_alignment: 3,
  institutional_fit: 2,
  adaptive_environment: 2,
  autonomy_environment: 2,
  hierarchy_comfort: 2,
  hierarchy_tolerance: 1,
  hierarchy_resistance: 0,
  hierarchy_rejection: -1,
  
  // Domain E: Self-Direction & Initiative
  self_starter: 3,
  situational_initiative: 2,
  procrastination_pattern: -2,
  initiative_low: -3,
  output_orientation: 3,
  research_initiative: 3,
  real_world_action: 3,
  skill_building: 3,
  low_action_history: -2,
  self_learning: 3,
  guided_learning: 1,
  compliance_learning: -1,
  skill_avoidance: -3,
  purpose_driven_action: 3,
  deadline_driven_action: 1,
  external_push_needed: -1,
  completion_difficulty: -3,
  growth_orientation: 3,
  pragmatic_growth: 2,
  growth_fatigue: -2,
  burnout_risk: -3,
  feedback_need: 1,
  patience_capacity: 3,
  immediate_reward_bias: -1,
  low_pressure_preference: 0,
  
  // Domain F: Interest & Affinity
  policy_interest: 2,
  content_interest: 2,
  education_interest: 2,
  management_interest: 2,
  legal_interest: 2,
  interest_diffusion: -1,
  creative_consistency: 3,
  creative_presence: 2,
  creative_low: -1,
  creative_absent: -2,
  depth_learning: 3,
  application_learning: 2,
  sharing_learning: 2,
  completion_learning: 0,
  introspective_identity: 2,
  expressive_identity: 2,
  organizer_identity: 2,
  executor_identity: 2,
  intrinsic_motivation: 3,
  balanced_motivation: 2,
  external_validation_need: 0,
  high_validation_dependence: -1,
  meaning_priority: 3,
  security_priority: 2,
  growth_priority: 3,
  enjoyment_priority: 2,
  
  // Domain G: Stability vs Exploration
  stability_acceptance: 2,
  balanced_acceptance: 3,
  exploration_tension: 0,
  exploration_bias: 1,
  settlement_pressure_high: -1,
  settlement_pressure: 0,
  low_settlement_pressure: 2,
  no_settlement_pressure: 2,
  clarity_priority: 3,
  interest_priority: 2,
  freedom_priority: 2,
  calculated_risk: 3,
  low_risk: 1,
  risk_stress: -1,
  identity_concern: 0,
  financial_concern: 0,
  clarity_concern: 0,
  comparison_concern: -1,
  structure_readiness: 3,
  skill_readiness: 3,
  exploration_readiness: 2,
  pause_readiness: 1,
  
  // Enhancement signals
  parent_conversation_readiness: 2,
  comparison_stress_level: -2,
  time_sensitivity_high: -1,
  time_sensitivity_moderate: 0,
  decision_readiness: 3,
  decision_urgency: 0,
};

// =====================================================
// DOMAIN BAND THRESHOLDS
// =====================================================

export function scoreToBand(score: number): BADomainBand {
  if (score <= 25) return 'fragile';
  if (score <= 45) return 'strained';
  if (score <= 65) return 'developing';
  if (score <= 85) return 'stable';
  return 'strong';
}

// =====================================================
// DOMAIN LABELS (for UI)
// =====================================================

export const DOMAIN_LABELS: Record<BADomainId, { label: string; description: string }> = {
  thinking_expression: {
    label: 'Thinking & Expression Style',
    description: 'How you process and express ideas'
  },
  structure_discipline: {
    label: 'Structure & Discipline Capacity',
    description: 'How much structure you can handle long-term'
  },
  uncertainty_risk: {
    label: 'Uncertainty & Risk Response',
    description: 'How safely you handle unclear futures'
  },
  social_orientation: {
    label: 'Social & Real-World Orientation',
    description: 'Whether meaning comes from people, systems, or ideas'
  },
  self_direction: {
    label: 'Self-Direction & Initiative',
    description: 'Whether progress happens without external pushing'
  },
  interest_affinity: {
    label: 'Interest & Affinity Patterns',
    description: 'What naturally draws your attention'
  },
  stability_exploration: {
    label: 'Stability vs Exploration',
    description: 'Your preference for security vs freedom'
  }
};


