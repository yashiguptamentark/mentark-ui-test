/**
 * AFFINITY VALIDATION
 * 
 * Validates inputs and outputs for affinity evaluation.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { AffinityOutput } from './types';

/**
 * Affinity Validator
 */
export class AffinityValidator {
  /**
   * Validate input
   * Note: simulation_outputs are optional - evaluation works without simulation
   */
  validateInput(input: {
    cognitive_map: CognitiveMap;
    simulation_outputs?: any[]; // Optional: not required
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

    // Simulation outputs are optional - no validation needed

    // Validate signal metadata (if provided)
    if (input.signal_metadata) {
      const stability = input.signal_metadata.signal_stability_index;
      if (typeof stability === 'number' && (stability < 0 || stability > 1)) {
        violations.push('Signal metadata stability_index out of range [0.0, 1.0]');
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
  validateOutput(output: AffinityOutput): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Validate structure
    if (!output.environment_id) {
      violations.push('Output missing environment_id');
    }
    if (!output.alignment_classification) {
      violations.push('Output missing alignment_classification');
    }

    // Validate alignment band
    const validBands = ['strong', 'moderate', 'exploratory'];
    if (!validBands.includes(output.alignment_classification.alignment_band)) {
      violations.push(`Invalid alignment_band: ${output.alignment_classification.alignment_band}`);
    }

    // Validate classification factors
    const factors = output.alignment_classification.classification_factors;
    if (factors.engagement_sustainability < 0 || factors.engagement_sustainability > 1) {
      violations.push('Classification factor engagement_sustainability out of range [0.0, 1.0]');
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












