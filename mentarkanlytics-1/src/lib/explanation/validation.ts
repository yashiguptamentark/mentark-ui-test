/**
 * EXPLANATION VALIDATION
 * 
 * Validates inputs and outputs for AI explanation module.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { SimulationOutput } from '../simulation/types';
import { AffinityOutput } from '../affinity/types';
import { ExplanationOutput, ExplanationRequest } from './types';
import { FORBIDDEN_PATTERNS } from './prompts';

/**
 * Explanation Validator
 */
export class ExplanationValidator {
  /**
   * Validate input
   */
  validateInput(input: {
    simulation_outputs: SimulationOutput[];
    affinity_output: AffinityOutput;
    cognitive_map: CognitiveMap;
    signal_metadata?: SignalMetadata;
    allowed_ai_roles: Array<'explanation' | 'summarization' | 'tone_adjustment'>;
  }): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Validate simulation outputs
    if (!input.simulation_outputs || input.simulation_outputs.length === 0) {
      violations.push('Simulation outputs missing or empty');
    }

    // Validate affinity output
    if (!input.affinity_output || !input.affinity_output.environment_id) {
      violations.push('Affinity output missing or invalid');
    }

    // Validate cognitive map
    if (!input.cognitive_map || !input.cognitive_map.version) {
      violations.push('Cognitive map missing or invalid');
    }

    // Validate allowed AI roles
    if (!input.allowed_ai_roles || input.allowed_ai_roles.length === 0) {
      violations.push('Allowed AI roles missing or empty');
    }

    return {
      passed: violations.length === 0,
      violations,
    };
  }

  /**
   * Validate output
   */
  validateOutput(output: ExplanationOutput): { passed: boolean; violations: string[] } {
    const violations: string[] = [];

    // Validate structure
    if (!output.overview) {
      violations.push('Output missing overview');
    }

    // Check for forbidden patterns
    const allText = [
      output.overview,
      ...output.phase_explanations.map(e => e.explanation),
      ...output.environment_explanations.map(e => e.explanation),
      ...output.pattern_explanations.map(e => e.explanation),
    ].join(' ').toLowerCase();

    for (const pattern of FORBIDDEN_PATTERNS) {
      if (allText.includes(pattern)) {
        violations.push(`Forbidden pattern detected: ${pattern}`);
      }
    }

    // Validate metadata
    if (!output.metadata || !output.metadata.version) {
      violations.push('Output missing metadata version');
    }

    return {
      passed: violations.length === 0,
      violations,
    };
  }
}












