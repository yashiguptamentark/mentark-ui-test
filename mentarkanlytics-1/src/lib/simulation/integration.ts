/**
 * SIMULATION MODULE INTEGRATION
 * 
 * Interface for Orchestration Layer to interact with simulation engine.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { CareerEnvironmentArchetype, SimulationOutput, ExecutionPlan } from './types';
import { SimulationEngine } from './engine';
import { SimulationValidator } from './validation';

/**
 * Career Simulation Module
 */
export class CareerSimulationModule {
  private engine: SimulationEngine;
  private validator: SimulationValidator;

  constructor() {
    this.engine = new SimulationEngine();
    this.validator = new SimulationValidator();
  }

  /**
   * Execute simulation
   */
  execute(
    cognitiveMap: CognitiveMap,
    environment: CareerEnvironmentArchetype,
    executionPlan: ExecutionPlan,
    signalMetadata?: SignalMetadata,
    seed?: number
  ): SimulationOutput[] {
    // Validate inputs
    const inputValidation = this.validator.validateInput({
      cognitive_map: cognitiveMap,
      environment,
      execution_plan: executionPlan,
      signal_metadata: signalMetadata,
    });

    if (!inputValidation.passed) {
      throw new Error(`Input validation failed: ${inputValidation.violations.join(', ')}`);
    }

    // Execute simulation
    const trajectories = this.engine.execute(
      cognitiveMap,
      environment,
      executionPlan,
      seed || Date.now(),
      signalMetadata
    );

    // Convert trajectories to simulation outputs
    const outputs: SimulationOutput[] = trajectories.map(trajectory => ({
      trajectory_id: trajectory.trajectory_id,
      career_environment_id: trajectory.career_environment_id,
      variant: trajectory.variant,
      timeline_phases: trajectory.timeline_phases,
      probability_bands: this.calculateProbabilityBands(trajectory),
      metadata: {
        seed: trajectory.metadata.seed,
        version: '1.0.0',
        generated_at: trajectory.metadata.generated_at,
        execution_bounds: {
          depth_limit: executionPlan.constraints.max_depth,
          timeout_ms: executionPlan.constraints.max_timeout_ms,
        },
      },
    }));

    // Validate outputs
    for (const output of outputs) {
      const outputValidation = this.validator.validateOutput(output);
      if (!outputValidation.passed) {
        throw new Error(`Output validation failed: ${outputValidation.violations.join(', ')}`);
      }
    }

    return outputs;
  }

  /**
   * Calculate probability bands from trajectory
   */
  private calculateProbabilityBands(trajectory: { timeline_phases: Array<{ state_values: { stress_index: number; engagement_level: number; satisfaction_level: number } }> }): SimulationOutput['probability_bands'] {
    const stressValues: number[] = [];
    const engagementValues: number[] = [];
    const satisfactionValues: number[] = [];

    for (const phase of trajectory.timeline_phases) {
      stressValues.push(phase.state_values.stress_index);
      engagementValues.push(phase.state_values.engagement_level);
      satisfactionValues.push(phase.state_values.satisfaction_level);
    }

    const getMinMax = (values: number[]): [number, number] => {
      const min = Math.min(...values);
      const max = Math.max(...values);
      const range = max - min;
      return [Math.max(0, min - range * 0.1), Math.min(1, max + range * 0.1)];
    };

    return {
      stress_index: getMinMax(stressValues),
      engagement_level: getMinMax(engagementValues),
      satisfaction_level: getMinMax(satisfactionValues),
    };
  }
}












