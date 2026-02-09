/**
 * OUTPUT COMPOSITION MODULE INTEGRATION
 * 
 * Interface for Orchestration Layer to interact with composition module.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { AffinityOutput } from '../affinity/types';
import { ExplanationOutput } from '../explanation/types';
import { OutputComposer } from './composer';
import { CompositionValidator } from './validation';
import { ComposedOutput } from './types';

/**
 * Output Composition Module
 * 
 * Works without simulation outputs - composes output from affinity and explanation data.
 */
export class OutputCompositionModule {
  private composer: OutputComposer;
  private validator: CompositionValidator;

  constructor() {
    this.composer = new OutputComposer();
    this.validator = new CompositionValidator();
  }

  /**
   * Execute output composition
   */
  execute(
    simulationOutputs: any[] = [], // Optional: not required for composition
    affinityOutput: AffinityOutput | AffinityOutput[],
    explanationOutput: ExplanationOutput | undefined,
    cognitiveMap: CognitiveMap,
    signalMetadata?: SignalMetadata,
    yearWiseOutput?: import('../career-paths/yearWiseOutputTypes').YearWiseOutput
  ): ComposedOutput {
    // Normalize affinity output to array
    const affinityOutputsArray = Array.isArray(affinityOutput) ? affinityOutput : [affinityOutput];
    
    // Use first affinity output for validation (backward compatibility)
    const firstAffinityOutput = affinityOutputsArray[0];
    
    // Validate inputs (simulation outputs are optional)
    const inputValidation = this.validator.validateInput({
      simulation_outputs: simulationOutputs,
      affinity_output: firstAffinityOutput,
      explanation_output: explanationOutput,
      cognitive_map: cognitiveMap,
      signal_metadata: signalMetadata,
    });

    if (!inputValidation.passed) {
      throw new Error(`Input validation failed: ${inputValidation.violations.join(', ')}`);
    }

    // Compose output with all affinity outputs
    const composed = this.composer.composeOutput({
      simulation_outputs: simulationOutputs,
      // Backward-compatible required field
      affinity_output: firstAffinityOutput,
      affinity_outputs: affinityOutputsArray,
      explanation_output: explanationOutput,
      cognitive_map: cognitiveMap,
      signal_metadata: signalMetadata,
      year_wise_output: yearWiseOutput,
    });

    // Validate output
    const outputValidation = this.validator.validateOutput(composed);
    if (!outputValidation.passed) {
      throw new Error(`Output validation failed: ${outputValidation.violations.join(', ')}`);
    }

    return composed;
  }
}












