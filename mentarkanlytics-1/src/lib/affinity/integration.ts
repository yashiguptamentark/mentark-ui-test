/**
 * AFFINITY MODULE INTEGRATION
 * 
 * Interface for Orchestration Layer to interact with affinity evaluation.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { AffinityEvaluator } from './evaluator';
import { AffinityValidator } from './validation';
import { AffinityOutput } from './types';

/**
 * Career Affinity Module
 * 
 * Works without simulation outputs - uses cognitive map directly for evaluation.
 */
export class CareerAffinityModule {
  private evaluator: AffinityEvaluator;
  private validator: AffinityValidator;

  constructor() {
    this.evaluator = new AffinityEvaluator();
    this.validator = new AffinityValidator();
  }

  /**
   * Execute affinity evaluation
   * 
   * Evaluates career environments based on cognitive map signals.
   * Returns array of affinity outputs classified into alignment bands (strong/moderate/exploratory).
   */
  execute(
    cognitiveMap: CognitiveMap,
    simulationOutputs: any[] = [], // Optional: not required for evaluation
    signalMetadata?: SignalMetadata
  ): AffinityOutput[] {
    // Validate inputs (simulation outputs are optional)
    const inputValidation = this.validator.validateInput({
      cognitive_map: cognitiveMap,
      simulation_outputs: simulationOutputs,
      signal_metadata: signalMetadata,
    });

    if (!inputValidation.passed) {
      throw new Error(`Input validation failed: ${inputValidation.violations.join(', ')}`);
    }

    // Evaluate directly from cognitive map (no simulation dependency)
    const affinityOutputs = this.evaluator.evaluateFromCognitiveMap(
      cognitiveMap,
      signalMetadata
    );

    // Validate all outputs
    for (const affinityOutput of affinityOutputs) {
      const outputValidation = this.validator.validateOutput(affinityOutput);
      if (!outputValidation.passed) {
        throw new Error(`Output validation failed for environment ${affinityOutput.environment_id}: ${outputValidation.violations.join(', ')}`);
      }
    }

    // Return array of affinity outputs
    // Downstream steps will group them by alignment band
    return affinityOutputs;
  }
}












