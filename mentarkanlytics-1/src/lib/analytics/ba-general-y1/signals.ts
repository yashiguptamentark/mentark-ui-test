/**
 * MENTARK — BA GENERAL YEAR 1 (SIGNALS)
 * 
 * Signal-to-domain mapping and scoring weights.
 * Deterministic logic for converting signals to domain scores.
 */

import { BAY1SignalId, BAY1DomainId, BAY1DomainBand } from './types';

// =====================================================
// SIGNAL TO DOMAIN MAPPING
// =====================================================

export const SIGNAL_TO_DOMAIN: Record<BAY1SignalId, BAY1DomainId> = {
  // Domain A: Interest Discovery & Orientation
  subject_affinity_early: 'interest_discovery',
  subject_affinity_moderate: 'interest_discovery',
  subject_clarity_low: 'interest_discovery',
  ba_understanding_high: 'interest_discovery',
  ba_understanding_moderate: 'interest_discovery',
  ba_understanding_low: 'interest_discovery',
  career_awareness_high: 'interest_discovery',
  career_awareness_moderate: 'interest_discovery',
  career_awareness_low: 'interest_discovery',
  future_anxiety_high: 'interest_discovery',
  future_anxiety_moderate: 'interest_discovery',
  future_confidence: 'interest_discovery',
  exploration_anxiety: 'interest_discovery',
  general_vs_specialized_preference: 'interest_discovery',
  breadth_preference: 'interest_discovery',
  depth_preference: 'interest_discovery',
  
  // Domain B: Learning Style & Academic Engagement
  learning_engagement_high: 'learning_style',
  learning_engagement_moderate: 'learning_style',
  learning_fatigue: 'learning_style',
  theoretical_comfort: 'learning_style',
  practical_comfort: 'learning_style',
  balanced_learning: 'learning_style',
  reading_comfort_high: 'learning_style',
  reading_comfort_moderate: 'learning_style',
  reading_fatigue: 'learning_style',
  reading_avoidance: 'learning_style',
  lecture_preference: 'learning_style',
  discussion_preference: 'learning_style',
  self_study_preference: 'learning_style',
  project_preference: 'learning_style',
  academic_pressure_comfort: 'learning_style',
  academic_pressure_moderate: 'learning_style',
  academic_pressure_high: 'learning_style',
  academic_pressure_overwhelming: 'learning_style',
  
  // Domain C: Transition & Adaptation
  transition_smooth: 'transition_adaptation',
  transition_manageable: 'transition_adaptation',
  transition_challenging: 'transition_adaptation',
  transition_overwhelming: 'transition_adaptation',
  academic_confidence_high: 'transition_adaptation',
  academic_confidence_moderate: 'transition_adaptation',
  academic_confidence_low: 'transition_adaptation',
  academic_confidence_very_low: 'transition_adaptation',
  independence_level_high: 'transition_adaptation',
  independence_level_moderate: 'transition_adaptation',
  independence_level_low: 'transition_adaptation',
  independence_level_very_low: 'transition_adaptation',
  social_integration_easy: 'transition_adaptation',
  social_integration_manageable: 'transition_adaptation',
  social_integration_difficult: 'transition_adaptation',
  social_integration_isolating: 'transition_adaptation',
  structure_preference_high: 'transition_adaptation',
  structure_preference_moderate: 'transition_adaptation',
  structure_preference_low: 'transition_adaptation',
  flexible_exploration_preference: 'transition_adaptation',
  
  // Domain D: Exploration & Curiosity
  exploration_comfort_very_high: 'exploration_curiosity',
  exploration_comfort_high: 'exploration_curiosity',
  exploration_comfort_moderate: 'exploration_curiosity',
  exploration_comfort_low: 'exploration_curiosity',
  focused_exploration_preference: 'exploration_curiosity',
  curiosity_level_very_high: 'exploration_curiosity',
  curiosity_level_high: 'exploration_curiosity',
  curiosity_level_moderate: 'exploration_curiosity',
  curiosity_level_low: 'exploration_curiosity',
  breadth_vs_depth_preference: 'exploration_curiosity',
  uncertainty_tolerance_high: 'exploration_curiosity',
  uncertainty_tolerance_moderate: 'exploration_curiosity',
  uncertainty_anxiety: 'exploration_curiosity',
  uncertainty_paralyzing: 'exploration_curiosity',
  discovery_drive_high: 'exploration_curiosity',
  discovery_drive_moderate: 'exploration_curiosity',
  discovery_drive_low: 'exploration_curiosity',
  dive_deep_on_discovery: 'exploration_curiosity',
  explore_broadly_on_discovery: 'exploration_curiosity',
  note_and_move_on: 'exploration_curiosity',
  
  // Domain E: Initiative & Self-Direction
  initiative_level_very_high: 'initiative_self_direction',
  initiative_level_high: 'initiative_self_direction',
  initiative_level_moderate: 'initiative_self_direction',
  initiative_level_low: 'initiative_self_direction',
  self_direction_very_high: 'initiative_self_direction',
  self_direction_high: 'initiative_self_direction',
  self_direction_moderate: 'initiative_self_direction',
  self_direction_low: 'initiative_self_direction',
  research_initiative: 'initiative_self_direction',
  try_it_out_initiative: 'initiative_self_direction',
  ask_others_initiative: 'initiative_self_direction',
  wait_for_guidance: 'initiative_self_direction',
  problem_solving_strong: 'initiative_self_direction',
  problem_solving_moderate: 'initiative_self_direction',
  problem_solving_avoidance: 'initiative_self_direction',
  problem_solving_stress: 'initiative_self_direction',
  motivation_internal: 'initiative_self_direction',
  motivation_external: 'initiative_self_direction',
  motivation_mixed: 'initiative_self_direction',
  motivation_unclear: 'initiative_self_direction',
  autonomy_comfort_high: 'initiative_self_direction',
  autonomy_comfort_moderate: 'initiative_self_direction',
  autonomy_comfort_low: 'initiative_self_direction',
  
  // Domain F: Social & Real-World Orientation
  social_interest_very_high: 'social_orientation',
  social_interest_high: 'social_orientation',
  social_interest_moderate: 'social_orientation',
  social_interest_low: 'social_orientation',
  real_world_connection_high: 'social_orientation',
  real_world_connection_moderate: 'social_orientation',
  real_world_connection_low: 'social_orientation',
  discussion_comfort_very_high: 'social_orientation',
  discussion_comfort_high: 'social_orientation',
  discussion_comfort_moderate: 'social_orientation',
  discussion_avoidance: 'social_orientation',
  impact_orientation_high: 'social_orientation',
  impact_orientation_moderate: 'social_orientation',
  impact_orientation_low: 'social_orientation',
  value_clarity_high: 'social_orientation',
  value_clarity_moderate: 'social_orientation',
  value_clarity_low: 'social_orientation',
  stability_value: 'social_orientation',
  growth_value: 'social_orientation',
  impact_value: 'social_orientation',
  unclear_values: 'social_orientation',
  
  // Domain G: Structure & Discipline
  structure_comfort_very_high: 'structure_discipline',
  structure_comfort_high: 'structure_discipline',
  structure_comfort_moderate: 'structure_discipline',
  structure_comfort_low: 'structure_discipline',
  routine_preference_high: 'structure_discipline',
  routine_preference_moderate: 'structure_discipline',
  routine_preference_low: 'structure_discipline',
  flexible_schedule_preference: 'structure_discipline',
  commitment_ability_very_high: 'structure_discipline',
  commitment_ability_high: 'structure_discipline',
  commitment_ability_moderate: 'structure_discipline',
  commitment_ability_low: 'structure_discipline',
  planning_style_ahead: 'structure_discipline',
  planning_style_consistent: 'structure_discipline',
  planning_style_procrastination: 'structure_discipline',
  planning_style_stress: 'structure_discipline',
  discipline_level_high: 'structure_discipline',
  discipline_level_moderate: 'structure_discipline',
  discipline_level_low: 'structure_discipline',
  
  // Domain H: Passion, Interests & Skills Focus
  passion_identification_clear: 'passion_skills_focus',
  passion_identification_moderate: 'passion_skills_focus',
  passion_identification_unclear: 'passion_skills_focus',
  passion_identification_absent: 'passion_skills_focus',
  interest_clarity_high: 'passion_skills_focus',
  interest_clarity_moderate: 'passion_skills_focus',
  interest_clarity_low: 'passion_skills_focus',
  interest_clarity_very_low: 'passion_skills_focus',
  skills_focus_clear: 'passion_skills_focus',
  skills_focus_moderate: 'passion_skills_focus',
  skills_focus_unclear: 'passion_skills_focus',
  skills_focus_absent: 'passion_skills_focus',
  writing_passion: 'passion_skills_focus',
  reading_passion: 'passion_skills_focus',
  debating_passion: 'passion_skills_focus',
  organizing_passion: 'passion_skills_focus',
  creating_passion: 'passion_skills_focus',
  research_passion: 'passion_skills_focus',
  teaching_passion: 'passion_skills_focus',
  social_impact_passion: 'passion_skills_focus',
  policy_passion: 'passion_skills_focus',
  content_creation_passion: 'passion_skills_focus',
  academic_depth_passion: 'passion_skills_focus',
  skill_building_active: 'passion_skills_focus',
  skill_building_moderate: 'passion_skills_focus',
  skill_building_passive: 'passion_skills_focus',
  skill_building_avoidance: 'passion_skills_focus',
  creative_expression_high: 'passion_skills_focus',
  creative_expression_moderate: 'passion_skills_focus',
  creative_expression_low: 'passion_skills_focus',
  analytical_expression_high: 'passion_skills_focus',
  analytical_expression_moderate: 'passion_skills_focus',
  analytical_expression_low: 'passion_skills_focus',
  practical_skills_interest: 'passion_skills_focus',
  theoretical_skills_interest: 'passion_skills_focus',
  communication_skills_interest: 'passion_skills_focus',
  research_skills_interest: 'passion_skills_focus',
  leadership_skills_interest: 'passion_skills_focus',
  organizational_skills_interest: 'passion_skills_focus',
};

// =====================================================
// SIGNAL WEIGHTS (for domain scoring)
// =====================================================

export const SIGNAL_WEIGHTS: Partial<Record<BAY1SignalId, number>> = {
  // Domain A: Interest Discovery & Orientation (Positive)
  subject_affinity_early: 3,
  ba_understanding_high: 3,
  career_awareness_high: 3,
  future_confidence: 3,
  exploration_comfort_high: 2,
  general_vs_specialized_preference: 2,
  breadth_preference: 2,
  depth_preference: 2,
  
  // Domain A: Interest Discovery & Orientation (Negative)
  ba_understanding_low: -2,
  career_awareness_low: -2,
  future_anxiety_high: -3,
  exploration_anxiety: -2,
  subject_clarity_low: -2,
  
  // Domain B: Learning Style & Academic Engagement (Positive)
  learning_engagement_high: 3,
  theoretical_comfort: 2,
  practical_comfort: 2,
  balanced_learning: 2,
  reading_comfort_high: 3,
  lecture_preference: 2,
  discussion_preference: 2,
  self_study_preference: 2,
  project_preference: 2,
  academic_pressure_comfort: 2,
  
  // Domain B: Learning Style & Academic Engagement (Negative)
  learning_fatigue: -2,
  reading_fatigue: -2,
  reading_avoidance: -3,
  academic_pressure_high: -2,
  academic_pressure_overwhelming: -3,
  
  // Domain C: Transition & Adaptation (Positive)
  transition_smooth: 3,
  academic_confidence_high: 3,
  independence_level_high: 3,
  social_integration_easy: 3,
  structure_preference_high: 2,
  flexible_exploration_preference: 2,
  
  // Domain C: Transition & Adaptation (Negative)
  transition_overwhelming: -3,
  academic_confidence_very_low: -3,
  independence_level_very_low: -3,
  social_integration_isolating: -3,
  
  // Domain D: Exploration & Curiosity (Positive)
  exploration_comfort_very_high: 3,
  curiosity_level_very_high: 3,
  uncertainty_tolerance_high: 3,
  discovery_drive_high: 3,
  dive_deep_on_discovery: 2,
  explore_broadly_on_discovery: 2,
  
  // Domain D: Exploration & Curiosity (Negative)
  exploration_comfort_low: -2,
  curiosity_level_low: -2,
  uncertainty_anxiety: -2,
  uncertainty_paralyzing: -3,
  discovery_drive_low: -2,
  
  // Domain E: Initiative & Self-Direction (Positive)
  initiative_level_very_high: 3,
  self_direction_very_high: 3,
  research_initiative: 3,
  try_it_out_initiative: 3,
  problem_solving_strong: 3,
  motivation_internal: 2,
  autonomy_comfort_high: 2,
  
  // Domain E: Initiative & Self-Direction (Negative)
  initiative_level_low: -3,
  self_direction_low: -3,
  wait_for_guidance: -2,
  problem_solving_avoidance: -2,
  problem_solving_stress: -2,
  autonomy_comfort_low: -2,
  
  // Domain F: Social & Real-World Orientation (Positive)
  social_interest_very_high: 3,
  real_world_connection_high: 3,
  discussion_comfort_very_high: 3,
  impact_orientation_high: 3,
  value_clarity_high: 2,
  impact_value: 2,
  growth_value: 2,
  
  // Domain F: Social & Real-World Orientation (Negative)
  social_interest_low: -2,
  real_world_connection_low: -2,
  discussion_avoidance: -3,
  impact_orientation_low: -2,
  value_clarity_low: -2,
  unclear_values: -2,
  
  // Domain G: Structure & Discipline (Positive)
  structure_comfort_very_high: 3,
  routine_preference_high: 3,
  commitment_ability_very_high: 3,
  planning_style_ahead: 3,
  discipline_level_high: 3,
  
  // Domain G: Structure & Discipline (Negative)
  structure_comfort_low: -2,
  flexible_schedule_preference: -1,
  commitment_ability_low: -3,
  planning_style_procrastination: -2,
  planning_style_stress: -2,
  discipline_level_low: -2,
  
  // Domain H: Passion, Interests & Skills Focus (Positive)
  passion_identification_clear: 3,
  interest_clarity_high: 3,
  skills_focus_clear: 3,
  writing_passion: 3,
  reading_passion: 3,
  debating_passion: 3,
  organizing_passion: 3,
  creating_passion: 3,
  research_passion: 3,
  teaching_passion: 3,
  social_impact_passion: 3,
  policy_passion: 3,
  content_creation_passion: 3,
  academic_depth_passion: 3,
  skill_building_active: 3,
  creative_expression_high: 3,
  analytical_expression_high: 3,
  communication_skills_interest: 3,
  research_skills_interest: 3,
  leadership_skills_interest: 3,
  organizational_skills_interest: 3,
  
  // Domain H: Passion, Interests & Skills Focus (Negative)
  passion_identification_absent: -3,
  interest_clarity_very_low: -3,
  skills_focus_absent: -3,
  skill_building_avoidance: -3,
  creative_expression_low: -2,
  analytical_expression_low: -2,
};

// =====================================================
// DOMAIN BAND THRESHOLDS
// =====================================================

export function getDomainBand(score: number): BAY1DomainBand {
  if (score >= 75) return 'strong';
  if (score >= 55) return 'stable';
  if (score >= 40) return 'developing';
  if (score >= 25) return 'strained';
  return 'fragile';
}

export const DOMAIN_LABELS: Record<BAY1DomainId, string> = {
  interest_discovery: 'Interest Discovery & Orientation',
  learning_style: 'Learning Style & Academic Engagement',
  transition_adaptation: 'Transition & Adaptation',
  exploration_curiosity: 'Exploration & Curiosity',
  initiative_self_direction: 'Initiative & Self-Direction',
  social_orientation: 'Social & Real-World Orientation',
  structure_discipline: 'Structure & Discipline',
  passion_skills_focus: 'Passion, Interests & Skills Focus',
};

