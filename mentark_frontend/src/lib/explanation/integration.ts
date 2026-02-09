/**
 * AI EXPLANATION MODULE INTEGRATION
 * 
 * Interface for Orchestration Layer to interact with AI explanation module.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { SimulationOutput } from '../simulation/types';
import { AffinityOutput } from '../affinity/types';
import { ExplanationGenerator } from './generator';
import { ExplanationSynthesizer } from './synthesis';
import { ExplanationValidator } from './validation';
import { ExplanationOutput } from './types';

/**
 * AI Explanation Module
 */
export class AIExplanationModule {
  private generator: ExplanationGenerator;
  private synthesizer: ExplanationSynthesizer;
  private validator: ExplanationValidator;

  constructor() {
    this.generator = new ExplanationGenerator();
    this.synthesizer = new ExplanationSynthesizer();
    this.validator = new ExplanationValidator();
  }

  /**
   * Execute explanation generation
   */
  async execute(
    simulationOutputs: SimulationOutput[],
    affinityOutput: AffinityOutput,
    cognitiveMap: CognitiveMap,
    signalMetadata?: SignalMetadata,
    allowedAIRoles: Array<'explanation' | 'summarization' | 'tone_adjustment'> = ['explanation']
  ): Promise<ExplanationOutput> {
    // Validate inputs
    const inputValidation = this.validator.validateInput({
      simulation_outputs: simulationOutputs,
      affinity_output: affinityOutput,
      cognitive_map: cognitiveMap,
      signal_metadata: signalMetadata,
      allowed_ai_roles: allowedAIRoles,
    });

    if (!inputValidation.passed) {
      throw new Error(`Input validation failed: ${inputValidation.violations.join(', ')}`);
    }

    // Check if AI is allowed
    if (!allowedAIRoles.includes('explanation')) {
      throw new Error('AI explanation not allowed for this execution');
    }

    // Generate overview
    const hasUncertainty = affinityOutput.alignment_classification.uncertainty_indicators.length > 0;
    const overview = await this.generator.generateOverview(
      simulationOutputs.length,
      1, // environment count
      hasUncertainty
    );

    // Generate phase explanations
    const phaseExplanations = await Promise.all(
      simulationOutputs[0]?.timeline_phases.map(async (phase) => {
        return await this.generator.generatePhaseExplanation(
          phase.phase,
          phase.years,
          phase.state_values
        );
      }) || []
    );

    // Generate environment explanations
    const environmentExplanation = await this.generator.generateEnvironmentExplanation(affinityOutput);

    // Generate pattern explanations (if needed)
    const patternExplanations: Array<{
      pattern_type: string;
      explanation: string;
      trends: string;
      phase_coherence: string;
    }> = [];

    // Synthesize explanations
    const synthesis = this.synthesizer.synthesizeExplanations(
      overview,
      phaseExplanations,
      [environmentExplanation],
      patternExplanations
    );

    // Build output
    const output: ExplanationOutput = {
      ...synthesis,
      metadata: {
        version: '1.0.0',
        generated_at: new Date().toISOString(),
        ai_models_used: ['openai'], // Would be actual models used
      },
    };

    // Validate output
    const outputValidation = this.validator.validateOutput(output);
    if (!outputValidation.passed) {
      throw new Error(`Output validation failed: ${outputValidation.violations.join(', ')}`);
    }

    return output;
  }
}












