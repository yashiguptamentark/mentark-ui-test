/**
 * MENTARK — BA GENERAL YEAR 2 (SIGNALS)
 * 
 * Signal-to-domain mapping and scoring weights.
 * Deterministic logic for converting signals to domain scores.
 */

import { BAY2SignalId, BAY2DomainId, BAY2DomainBand } from './types';

// =====================================================
// SIGNAL TO DOMAIN MAPPING
// =====================================================

export const SIGNAL_TO_DOMAIN: Record<BAY2SignalId, BAY2DomainId> = {
  // Domain A: Academic Engagement & Learning Style
  subject_affinity_strong: 'academic_engagement',
  subject_affinity_moderate: 'academic_engagement',
  subject_clarity_low: 'academic_engagement',
  learning_engagement_high: 'academic_engagement',
  learning_engagement_moderate: 'academic_engagement',
  learning_fatigue: 'academic_engagement',
  theoretical_comfort: 'academic_engagement',
  practical_comfort: 'academic_engagement',
  balanced_learning: 'academic_engagement',
  academic_pressure_comfort: 'academic_engagement',
  academic_pressure_moderate: 'academic_engagement',
  academic_pressure_high: 'academic_engagement',
  exam_comfort: 'academic_engagement',
  exam_stress: 'academic_engagement',
  assignment_comfort: 'academic_engagement',
  assignment_avoidance: 'academic_engagement',
  
  // Domain B: Exploration & Curiosity
  high_exploration: 'exploration_curiosity',
  moderate_exploration: 'exploration_curiosity',
  focused_exploration: 'exploration_curiosity',
  low_exploration: 'exploration_curiosity',
  curiosity_driven: 'exploration_curiosity',
  curiosity_moderate: 'exploration_curiosity',
  curiosity_low: 'exploration_curiosity',
  breadth_preference: 'exploration_curiosity',
  depth_preference: 'exploration_curiosity',
  balanced_exploration: 'exploration_curiosity',
  uncertainty_comfort: 'exploration_curiosity',
  uncertainty_moderate: 'exploration_curiosity',
  uncertainty_anxiety: 'exploration_curiosity',
  trying_new_things: 'exploration_curiosity',
  sticking_to_known: 'exploration_curiosity',
  extracurricular_engagement: 'exploration_curiosity',
  extracurricular_low: 'exploration_curiosity',
  
  // Domain C: Initiative & Self-Direction
  self_starter_strong: 'initiative_self_direction',
  self_starter_moderate: 'initiative_self_direction',
  situational_initiative: 'initiative_self_direction',
  initiative_low: 'initiative_self_direction',
  writing_initiative: 'initiative_self_direction',
  research_initiative: 'initiative_self_direction',
  volunteering_initiative: 'initiative_self_direction',
  skill_learning_initiative: 'initiative_self_direction',
  low_initiative_history: 'initiative_self_direction',
  self_learning_preference: 'initiative_self_direction',
  guided_learning_preference: 'initiative_self_direction',
  compliance_learning: 'initiative_self_direction',
  skill_building_active: 'initiative_self_direction',
  skill_building_passive: 'initiative_self_direction',
  skill_avoidance: 'initiative_self_direction',
  long_term_project_comfort: 'initiative_self_direction',
  long_term_project_stress: 'initiative_self_direction',
  external_guidance_preference: 'initiative_self_direction',
  self_direction_preference: 'initiative_self_direction',
  
  // Domain D: Social & Real-World Orientation
  people_orientation_high: 'social_orientation',
  people_orientation_moderate: 'social_orientation',
  solo_orientation: 'social_orientation',
  balanced_social: 'social_orientation',
  group_work_comfort: 'social_orientation',
  group_work_moderate: 'social_orientation',
  group_work_stress: 'social_orientation',
  field_exposure_interest: 'social_orientation',
  field_exposure_tolerance: 'social_orientation',
  field_exposure_aversion: 'social_orientation',
  desk_preference: 'social_orientation',
  impact_orientation: 'social_orientation',
  expertise_focus: 'social_orientation',
  security_focus: 'social_orientation',
  recognition_focus: 'social_orientation',
  hierarchy_comfort: 'social_orientation',
  hierarchy_tolerance: 'social_orientation',
  hierarchy_resistance: 'social_orientation',
  
  // Domain E: Structure & Discipline
  routine_stability_high: 'structure_discipline',
  routine_stability_moderate: 'structure_discipline',
  routine_instability: 'structure_discipline',
  high_instability: 'structure_discipline',
  external_structure_preference: 'structure_discipline',
  self_structure_preference: 'structure_discipline',
  guided_execution: 'structure_discipline',
  low_structure_preference: 'structure_discipline',
  adaptive_planning: 'structure_discipline',
  rigid_planning: 'structure_discipline',
  planning_avoidance: 'structure_discipline',
  long_term_goal_comfort: 'structure_discipline',
  long_term_goal_stress: 'structure_discipline',
  accountability_helpful: 'structure_discipline',
  accountability_moderate: 'structure_discipline',
  self_regulation: 'structure_discipline',
  
  // Domain F: Future Orientation & Clarity
  future_curiosity: 'future_orientation',
  future_neutral: 'future_orientation',
  future_anxiety: 'future_orientation',
  future_overwhelm: 'future_orientation',
  stability_preference: 'future_orientation',
  flexibility_preference: 'future_orientation',
  open_ended_preference: 'future_orientation',
  clarity_high: 'future_orientation',
  clarity_moderate: 'future_orientation',
  clarity_low: 'future_orientation',
  clarity_very_low: 'future_orientation',
  early_stability_bias: 'future_orientation',
  exploration_bias: 'future_orientation',
  decision_avoidance: 'future_orientation',
  calculated_risk: 'future_orientation',
  risk_moderation: 'future_orientation',
  risk_aversion: 'future_orientation',
  identity_concern: 'future_orientation',
  financial_concern: 'future_orientation',
  clarity_concern: 'future_orientation',
  comparison_concern: 'future_orientation',
  
  // Domain G: Interest & Passion Signals
  policy_interest: 'interest_affinity',
  content_interest: 'interest_affinity',
  education_interest: 'interest_affinity',
  management_interest: 'interest_affinity',
  interest_diffusion: 'interest_affinity',
  creative_consistency: 'interest_affinity',
  creative_presence: 'interest_affinity',
  creative_low: 'interest_affinity',
  depth_learning_preference: 'interest_affinity',
  application_learning_preference: 'interest_affinity',
  sharing_learning_preference: 'interest_affinity',
  completion_learning: 'interest_affinity',
  introspective_identity: 'interest_affinity',
  expressive_identity: 'interest_affinity',
  organizer_identity: 'interest_affinity',
  executor_identity: 'interest_affinity',
  meaning_priority: 'interest_affinity',
  security_priority: 'interest_affinity',
  growth_priority: 'interest_affinity',
  enjoyment_priority: 'interest_affinity',
};

// =====================================================
// SIGNAL WEIGHTS (for domain scoring)
// =====================================================

export const SIGNAL_WEIGHTS: Partial<Record<BAY2SignalId, number>> = {
  // Positive signals (higher weight = more positive)
  subject_affinity_strong: 3,
  learning_engagement_high: 3,
  theoretical_comfort: 2,
  practical_comfort: 2,
  balanced_learning: 2,
  academic_pressure_comfort: 2,
  exam_comfort: 2,
  assignment_comfort: 2,
  
  high_exploration: 3,
  curiosity_driven: 3,
  breadth_preference: 2,
  depth_preference: 2,
  balanced_exploration: 2,
  uncertainty_comfort: 2,
  trying_new_things: 3,
  extracurricular_engagement: 2,
  
  self_starter_strong: 3,
  writing_initiative: 2,
  research_initiative: 2,
  volunteering_initiative: 2,
  skill_learning_initiative: 2,
  self_learning_preference: 2,
  skill_building_active: 3,
  long_term_project_comfort: 2,
  self_direction_preference: 2,
  
  people_orientation_high: 3,
  balanced_social: 2,
  group_work_comfort: 2,
  field_exposure_interest: 3,
  impact_orientation: 2,
  expertise_focus: 2,
  hierarchy_comfort: 2,
  
  routine_stability_high: 3,
  external_structure_preference: 2,
  self_structure_preference: 2,
  adaptive_planning: 2,
  long_term_goal_comfort: 2,
  self_regulation: 2,
  
  future_curiosity: 3,
  clarity_high: 3,
  flexibility_preference: 2,
  open_ended_preference: 2,
  exploration_bias: 2,
  calculated_risk: 2,
  
  policy_interest: 2,
  content_interest: 2,
  education_interest: 2,
  management_interest: 2,
  creative_consistency: 2,
  depth_learning_preference: 2,
  application_learning_preference: 2,
  meaning_priority: 2,
  growth_priority: 2,
  
  // Negative signals (lower weight = more negative)
  subject_clarity_low: -2,
  learning_fatigue: -2,
  academic_pressure_high: -2,
  exam_stress: -2,
  assignment_avoidance: -2,
  
  low_exploration: -2,
  curiosity_low: -2,
  uncertainty_anxiety: -2,
  sticking_to_known: -2,
  extracurricular_low: -2,
  
  initiative_low: -3,
  low_initiative_history: -2,
  compliance_learning: -1,
  skill_building_passive: -1,
  skill_avoidance: -3,
  long_term_project_stress: -2,
  
  solo_orientation: -1,
  group_work_stress: -2,
  field_exposure_aversion: -2,
  desk_preference: -2,
  hierarchy_resistance: -1,
  
  routine_instability: -2,
  high_instability: -3,
  rigid_planning: -1,
  planning_avoidance: -2,
  long_term_goal_stress: -2,
  
  future_overwhelm: -3,
  clarity_very_low: -3,
  decision_avoidance: -2,
  risk_aversion: -1,
  
  interest_diffusion: -1,
  creative_low: -1,
  completion_learning: -1,
};

// =====================================================
// DOMAIN BAND THRESHOLDS
// =====================================================

export function getDomainBand(score: number): BAY2DomainBand {
  if (score >= 75) return 'strong';
  if (score >= 55) return 'stable';
  if (score >= 40) return 'developing';
  if (score >= 25) return 'strained';
  return 'fragile';
}


