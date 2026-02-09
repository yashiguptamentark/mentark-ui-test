/**
 * AFFINITY EVALUATOR
 * 
 * Orchestrates aggregation and classification for career environments.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { SimulationOutput } from '../simulation/types';
import { PatternAggregator } from './aggregator';
import { AlignmentClassifier } from './classifier';
import { AffinityOutput } from './types';

/**
 * Affinity Evaluator
 */
export class AffinityEvaluator {
  private aggregator: PatternAggregator;
  private classifier: AlignmentClassifier;

  constructor() {
    this.aggregator = new PatternAggregator();
    this.classifier = new AlignmentClassifier();
  }

  /**
   * Evaluate single environment
   */
  evaluateSingleEnvironment(
    cognitiveMap: CognitiveMap,
    trajectories: SimulationOutput[],
    environmentId: string,
    signalMetadata?: SignalMetadata
  ): AffinityOutput {
    // Aggregate patterns
    const aggregation = this.aggregator.aggregatePatterns(trajectories, environmentId);

    // Classify environment
    const classification = this.classifier.classifyEnvironment(aggregation, trajectories);

    return {
      environment_id: environmentId,
      alignment_classification: classification,
      metadata: {
        version: '1.0.0',
        generated_at: new Date().toISOString(),
      },
    };
  }

  /**
   * Evaluate multiple environments
   */
  evaluateMultipleEnvironments(
    cognitiveMap: CognitiveMap,
    environmentTrajectories: Array<{ environmentId: string; trajectories: SimulationOutput[] }>,
    signalMetadata?: SignalMetadata
  ): AffinityOutput[] {
    return environmentTrajectories.map(({ environmentId, trajectories }) =>
      this.evaluateSingleEnvironment(cognitiveMap, trajectories, environmentId, signalMetadata)
    );
  }

  /**
   * Evaluate directly from cognitive map (without simulation outputs)
   * Creates default environments and evaluates them based on cognitive signals
   */
  evaluateFromCognitiveMap(
    cognitiveMap: CognitiveMap,
    signalMetadata?: SignalMetadata
  ): AffinityOutput[] {
    // Define default environment IDs for evaluation
    const defaultEnvironments = ['strong_aligned', 'moderate_aligned', 'exploratory'];
    
    return defaultEnvironments.map(environmentId => {
      // Calculate alignment based on cognitive map signals
      const signals = cognitiveMap.signals;
      const signalValues = Object.values(signals);
      const avgSignalValue = signalValues.length > 0 
        ? signalValues.reduce((sum, val) => sum + val, 0) / signalValues.length 
        : 0.5;
      
      // Calculate classification factors from cognitive map
      const factors = {
        engagement_sustainability: Math.min(1.0, Math.max(0.0, avgSignalValue + 0.1)),
        stress_resilience: Math.min(1.0, Math.max(0.0, avgSignalValue + 0.05)),
        early_phase_coherence: Math.min(1.0, Math.max(0.0, avgSignalValue)),
        mid_phase_coherence: Math.min(1.0, Math.max(0.0, avgSignalValue)),
        late_phase_coherence: Math.min(1.0, Math.max(0.0, avgSignalValue)),
        cross_phase_consistency: Math.min(1.0, Math.max(0.0, avgSignalValue + 0.1)),
        exploration_indicators: {
          high_learning_potential: avgSignalValue > 0.6,
          low_identity_lock_in: avgSignalValue < 0.7,
          adaptive_pattern_evidence: true,
          variability_tolerance: avgSignalValue < 0.8,
        },
      };

      // Determine alignment band based on environment ID and factors
      let alignmentBand: 'strong' | 'moderate' | 'exploratory';
      if (environmentId === 'strong_aligned') {
        alignmentBand = 'strong';
      } else if (environmentId === 'moderate_aligned') {
        alignmentBand = 'moderate';
      } else {
        alignmentBand = 'exploratory';
      }

      // Adjust based on actual signal values
      const compositeScore = (
        factors.engagement_sustainability * 0.3 +
        factors.stress_resilience * 0.3 +
        (factors.early_phase_coherence + factors.mid_phase_coherence + factors.late_phase_coherence) / 3 * 0.2 +
        factors.cross_phase_consistency * 0.2
      );

      if (compositeScore >= 0.7) {
        alignmentBand = 'strong';
      } else if (compositeScore >= 0.5) {
        alignmentBand = 'moderate';
      } else {
        alignmentBand = 'exploratory';
      }

      return {
        environment_id: environmentId,
        alignment_classification: {
          alignment_band: alignmentBand,
          phase_alignments: {
            early: alignmentBand,
            mid: alignmentBand,
            late_early: alignmentBand,
          },
          classification_factors: factors,
          uncertainty_indicators: compositeScore < 0.4 ? ['low_signal_confidence'] : [],
        },
        metadata: {
          version: '1.0.0',
          generated_at: new Date().toISOString(),
        },
      };
    });
  }
}












