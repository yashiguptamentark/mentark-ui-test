/**
 * SIMULATION VALIDATION
 * 
 * Validates inputs and outputs for simulation engine.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { CareerEnvironmentArchetype, SimulationOutput, ExecutionPlan } from './types';

/**
 * Simulation Validator
 */
export class SimulationValidator {
  /**
   * Validate input
   */
  validateInput(input: {
    cognitive_map: CognitiveMap;
    environment: CareerEnvironmentArchetype;
    execution_plan: ExecutionPlan;
    signal_metadata?: SignalMetadata;
  }): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Validate cognitive map
    if (!input.cognitive_map.version) {
      violations.push('Cognitive map missing version');
    }
    if (!input.cognitive_map.signals || Object.keys(input.cognitive_map.signals).length === 0) {
      violations.push('Cognitive map missing or empty signals');
    }

    // Validate environment
    if (!input.environment.environment_id) {
      violations.push('Environment missing environment_id');
    }
    if (input.environment.cognitive_load_intensity < 0 || input.environment.cognitive_load_intensity > 1) {
      violations.push('Environment cognitive_load_intensity out of range [0.0, 1.0]');
    }

    // Validate execution plan
    if (!input.execution_plan.plan_id) {
      violations.push('Execution plan missing plan_id');
    }

    // Validate signal metadata (if provided)
    if (input.signal_metadata) {
      const stability = input.signal_metadata.signal_stability_index;
      const consistency = input.signal_metadata.response_consistency_score;
      if (typeof stability === 'number' && (stability < 0 || stability > 1)) {
        violations.push('Signal metadata stability_index out of range [0.0, 1.0]');
      }
      if (typeof consistency === 'number' && (consistency < 0 || consistency > 1)) {
        violations.push('Signal metadata consistency_score out of range [0.0, 1.0]');
      }
    }

    return {
      passed: violations.length === 0,
      violations,
    };
  }

  /**
   * Validate output
   */
  validateOutput(output: SimulationOutput): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Validate structure
    if (!output.trajectory_id) {
      violations.push('Output missing trajectory_id');
    }
    if (!output.career_environment_id) {
      violations.push('Output missing career_environment_id');
    }
    if (!output.timeline_phases || output.timeline_phases.length === 0) {
      violations.push('Output missing or empty timeline_phases');
    }

    // Validate phase values
    for (const phase of output.timeline_phases) {
      const state = phase.state_values;
      if (state.stress_index < 0 || state.stress_index > 1) {
        violations.push(`Phase ${phase.phase} stress_index out of range [0.0, 1.0]`);
      }
      if (state.engagement_level < 0 || state.engagement_level > 1) {
        violations.push(`Phase ${phase.phase} engagement_level out of range [0.0, 1.0]`);
      }
      if (state.learning_rate < 0 || state.learning_rate > 1) {
        violations.push(`Phase ${phase.phase} learning_rate out of range [0.0, 1.0]`);
      }
    }

    // Validate metadata
    if (!output.metadata.version) {
      violations.push('Output missing metadata version');
    }

    return {
      passed: violations.length === 0,
      violations,
    };
  }
}












