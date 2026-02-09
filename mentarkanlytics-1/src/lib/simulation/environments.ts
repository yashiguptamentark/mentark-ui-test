/**
 * CAREER ENVIRONMENT DEFINITIONS
 * 
 * Predefined career environment archetypes and timeline phases.
 */

import { CareerEnvironmentArchetype, CareerTimelinePhase, StochasticEvent } from './types';

/**
 * Career Timeline Phases
 */
export const CAREER_TIMELINE_PHASES: Array<{
  phase: CareerTimelinePhase;
  years: [number, number];
  description: string;
}> = [
  {
    phase: 'early',
    years: [0, 2],
    description: 'Initial learning and adaptation phase',
  },
  {
    phase: 'mid',
    years: [3, 5],
    description: 'Skill development and specialization phase',
  },
  {
    phase: 'late_early',
    years: [6, 10],
    description: 'Advanced expertise and decision-making phase',
  },
];

/**
 * Stochastic Events
 * 
 * Predefined events that can occur during simulation.
 */
export const STOCHASTIC_EVENTS: StochasticEvent[] = [
  {
    event_id: 'market_shift',
    name: 'Market Shift',
    probability: 0.3,
    phase: 'mid',
    impact: {
      stress_index_delta: 0.2,
      engagement_level_delta: -0.1,
      learning_rate_delta: 0.15,
    },
  },
  {
    event_id: 'manager_change',
    name: 'Manager Change',
    probability: 0.4,
    phase: 'early',
    impact: {
      stress_index_delta: 0.15,
      engagement_level_delta: 0.1,
      satisfaction_level_delta: -0.1,
    },
  },
  {
    event_id: 'skill_obsolescence',
    name: 'Skill Obsolescence',
    probability: 0.25,
    phase: 'mid',
    impact: {
      stress_index_delta: 0.25,
      learning_rate_delta: 0.2,
      stagnation_risk_delta: 0.3,
    },
  },
  {
    event_id: 'opportunity_emergence',
    name: 'Opportunity Emergence',
    probability: 0.35,
    phase: 'late_early',
    impact: {
      engagement_level_delta: 0.15,
      satisfaction_level_delta: 0.2,
      pivot_pressure_delta: 0.25,
    },
  },
];

/**
 * Example Career Environments
 * 
 * These are archetypes, not specific job titles.
 */
export const EXAMPLE_ENVIRONMENTS: CareerEnvironmentArchetype[] = [
  {
    environment_id: 'high_structure_analytical',
    name: 'High Structure Analytical',
    description: 'Structured, analytical work with clear feedback and low ambiguity',
    cognitive_load_intensity: 0.7,
    ambiguity_tolerance_requirement: 0.2,
    feedback_frequency: 0.8,
    repetition_level: 0.6,
    skill_half_life: 0.4,
    decision_pressure: 0.5,
    social_vs_analytical_demand: 0.2,
    identity_lock_in_risk: 0.6,
    version: '1.0.0',
  },
  {
    environment_id: 'exploratory_creative',
    name: 'Exploratory Creative',
    description: 'Creative work with high ambiguity and variable feedback',
    cognitive_load_intensity: 0.6,
    ambiguity_tolerance_requirement: 0.8,
    feedback_frequency: 0.4,
    repetition_level: 0.2,
    skill_half_life: 0.3,
    decision_pressure: 0.7,
    social_vs_analytical_demand: 0.6,
    identity_lock_in_risk: 0.3,
    version: '1.0.0',
  },
  {
    environment_id: 'high_pressure_decision',
    name: 'High Pressure Decision-Making',
    description: 'Fast-paced environment with high decision pressure and frequent changes',
    cognitive_load_intensity: 0.9,
    ambiguity_tolerance_requirement: 0.7,
    feedback_frequency: 0.6,
    repetition_level: 0.3,
    skill_half_life: 0.5,
    decision_pressure: 0.9,
    social_vs_analytical_demand: 0.5,
    identity_lock_in_risk: 0.5,
    version: '1.0.0',
  },
];












