/**
 * EXPLANATION GENERATOR
 * 
 * Uses AI Gateway to generate explanations from deterministic outputs.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { SimulationOutput } from '../simulation/types';
import { AffinityOutput } from '../affinity/types';
import {
  PhaseExplanation,
  EnvironmentExplanation,
  PatternExplanation,
  ExplanationOutput,
} from './types';
import {
  createOverviewPrompt,
  createPhaseExplanationPrompt,
  createEnvironmentExplanationPrompt,
  createPatternExplanationPrompt,
} from './prompts';

/**
 * Explanation Generator
 */
export class ExplanationGenerator {
  private aiGateway: AIGateway;

  constructor() {
    this.aiGateway = new AIGateway();
  }

  /**
   * Generate overview
   */
  async generateOverview(
    simulationCount: number,
    environmentCount: number,
    hasUncertainty: boolean
  ): Promise<string> {
    const prompt = createOverviewPrompt(simulationCount, environmentCount, hasUncertainty);

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      constraints: {
        forbidden_patterns: ['you should', 'you must', 'recommended', 'best career'],
      },
    });

    if (response.success && response.content) {
      return response.content;
    }

    // Fallback template
    return `This simulation analyzed ${simulationCount} career trajectory variant(s) across ${environmentCount} environment(s). The results show patterns in how careers typically unfold over time.${hasUncertainty ? ' Note that there are higher uncertainty indicators present in these results.' : ''}`;
  }

  /**
   * Generate phase explanation
   */
  async generatePhaseExplanation(
    phase: 'early' | 'mid' | 'late_early',
    yearsRange: [number, number],
    stateValues: {
      stress_index: number;
      engagement_level: number;
      learning_rate: number;
      satisfaction_level: number;
    }
  ): Promise<PhaseExplanation> {
    const prompt = createPhaseExplanationPrompt(phase, yearsRange, stateValues);

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      constraints: {
        forbidden_patterns: ['you should', 'you must', 'recommended'],
      },
    });

    const explanation = response.success && response.content
      ? response.content
      : `The ${phase} phase (years ${yearsRange[0]}-${yearsRange[1]}) shows engagement at ${(stateValues.engagement_level * 100).toFixed(1)}% and stress at ${(stateValues.stress_index * 100).toFixed(1)}%.`;

    return {
      phase,
      years_range: yearsRange,
      explanation,
      structural_observations: this.extractStructuralObservations(stateValues),
    };
  }

  /**
   * Generate environment explanation
   */
  async generateEnvironmentExplanation(
    affinityOutput: AffinityOutput
  ): Promise<EnvironmentExplanation> {
    const prompt = createEnvironmentExplanationPrompt(
      affinityOutput.environment_id,
      affinityOutput.alignment_classification.alignment_band,
      affinityOutput.alignment_classification.classification_factors
    );

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      constraints: {
        forbidden_patterns: ['you should', 'you must', 'recommended', 'best career'],
      },
    });

    const explanation = response.success && response.content
      ? response.content
      : `This environment shows ${affinityOutput.alignment_classification.alignment_band} alignment based on engagement sustainability and stress resilience patterns.`;

    return {
      environment_id: affinityOutput.environment_id,
      alignment_band: affinityOutput.alignment_classification.alignment_band,
      explanation,
      pattern_summary: this.generatePatternSummary(affinityOutput),
      uncertainty_notes: affinityOutput.alignment_classification.uncertainty_indicators,
    };
  }

  /**
   * Generate pattern explanation
   */
  async generatePatternExplanation(
    patternType: string,
    trends: string,
    phaseCoherence: string
  ): Promise<PatternExplanation> {
    const prompt = createPatternExplanationPrompt(patternType, trends, phaseCoherence);

    const response = await this.aiGateway.callAI({
      role: 'explanation',
      prompt,
      constraints: {
        forbidden_patterns: ['you should', 'you must', 'recommended'],
      },
    });

    const explanation = response.success && response.content
      ? response.content
      : `The ${patternType} pattern shows ${trends} with ${phaseCoherence} phase coherence.`;

    return {
      pattern_type: patternType,
      explanation,
      trends,
      phase_coherence: phaseCoherence,
    };
  }

  /**
   * Extract structural observations
   */
  private extractStructuralObservations(stateValues: {
    stress_index: number;
    engagement_level: number;
    learning_rate: number;
    satisfaction_level: number;
  }): string[] {
    const observations: string[] = [];

    if (stateValues.stress_index > 0.7) {
      observations.push('Higher stress levels observed');
    }
    if (stateValues.engagement_level > 0.7) {
      observations.push('High engagement maintained');
    }
    if (stateValues.learning_rate > 0.7) {
      observations.push('Strong learning velocity');
    }
    if (stateValues.satisfaction_level < 0.4) {
      observations.push('Lower satisfaction indicators');
    }

    return observations;
  }

  /**
   * Generate pattern summary
   */
  private generatePatternSummary(affinityOutput: AffinityOutput): string {
    const factors = affinityOutput.alignment_classification.classification_factors;
    return `Engagement sustainability: ${(factors.engagement_sustainability * 100).toFixed(1)}%, Stress resilience: ${(factors.stress_resilience * 100).toFixed(1)}%, Cross-phase consistency: ${(factors.cross_phase_consistency * 100).toFixed(1)}%`;
  }
}












