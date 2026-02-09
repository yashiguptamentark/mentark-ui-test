/**
 * EXPLANATION SYNTHESIZER
 * 
 * Combines multiple explanations into cohesive narrative.
 * Does NOT add new logic or interpretations.
 */

import {
  PhaseExplanation,
  EnvironmentExplanation,
  PatternExplanation,
  SynthesisOutput,
} from './types';

/**
 * Explanation Synthesizer
 */
export class ExplanationSynthesizer {
  /**
   * Synthesize explanations
   */
  synthesizeExplanations(
    overview: string,
    phaseExplanations: PhaseExplanation[],
    environmentExplanations: EnvironmentExplanation[],
    patternExplanations: PatternExplanation[]
  ): SynthesisOutput {
    // Combine explanations without modification
    // This is a structural combination, not interpretation

    const safetyAnnotations: string[] = [
      'These explanations are based on simulation patterns, not individual predictions.',
      'Classifications are categories, not rankings or scores.',
      'Results show typical patterns, not guaranteed outcomes.',
    ];

    // Add uncertainty annotations if present
    for (const envExp of environmentExplanations) {
      if (envExp.uncertainty_notes.length > 0) {
        safetyAnnotations.push(`Uncertainty indicators present for ${envExp.environment_id}.`);
      }
    }

    return {
      overview,
      phase_explanations: phaseExplanations,
      environment_explanations: environmentExplanations,
      pattern_explanations: patternExplanations,
      safety_annotations: safetyAnnotations,
    };
  }
}












