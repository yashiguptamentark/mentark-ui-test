/**
 * COMPOSITION VALIDATION
 * 
 * Validates the integrity of composed output.
 */

import { ComposedOutput, CompositionRequest } from './types';

/**
 * Composition Validator
 */
export class CompositionValidator {
  /**
   * Validate input
   */
  validateInput(request: CompositionRequest): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Simulation outputs are optional - no validation needed
    // (composition works without simulation data)

    // Validate affinity output(s) - check both single and array forms
    const affinityOutputs = request.affinity_outputs || (request.affinity_output ? [request.affinity_output] : []);
    if (affinityOutputs.length === 0) {
      violations.push('Affinity output(s) missing or empty. At least one affinity evaluation is required.');
    } else {
      // Validate each affinity output structure
      for (let i = 0; i < affinityOutputs.length; i++) {
        const ao = affinityOutputs[i];
        if (!ao) {
          violations.push(`Affinity output ${i} is null/undefined`);
        } else {
          if (!ao.environment_id) {
            violations.push(`Affinity output ${i} missing environment_id`);
          }
          if (!ao.metadata || !ao.metadata.version) {
            violations.push(`Affinity output ${i} missing metadata.version`);
          }
          if (!ao.alignment_classification || !ao.alignment_classification.alignment_band) {
            violations.push(`Affinity output ${i} missing alignment_classification.alignment_band`);
          }
        }
      }
    }

    // Validate cognitive map
    if (!request.cognitive_map || !request.cognitive_map.version) {
      violations.push('Cognitive map missing or invalid');
    }

    return {
      passed: violations.length === 0,
      violations,
    };
  }

  /**
   * Validate output
   */
  validateOutput(output: ComposedOutput): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Validate version
    if (!output.version) {
      violations.push('Output missing version');
    }

    // Validate composition metadata
    if (!output.composition_metadata || !output.composition_metadata.composed_at) {
      violations.push('Output missing composition metadata');
    }

    // Validate source versions
    if (!output.composition_metadata.source_versions) {
      violations.push('Output missing source versions');
    }

    // Validate presentation structure
    if (!output.presentation) {
      violations.push('Output missing presentation structure');
    }

    // Simulation data is optional - no validation needed
    // (composition works without simulation data)

    // Validate affinity data
    if (!output.affinity_data) {
      violations.push('Output missing affinity data');
    }

    // Verify version preservation (only if simulation data exists)
    if (output.simulation_data && output.simulation_data.length > 0) {
      const simVersion = output.simulation_data[0].metadata.version;
      if (output.composition_metadata.source_versions.simulation_version !== simVersion) {
        violations.push('Simulation version mismatch');
      }
    }

    return {
      passed: violations.length === 0,
      violations,
    };
  }
}












