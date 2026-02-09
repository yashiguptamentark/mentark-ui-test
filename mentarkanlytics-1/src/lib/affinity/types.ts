/**
 * AFFINITY EVALUATION TYPES
 * 
 * Types for Career Affinity Evaluation Module.
 * Consumes simulation trajectories and classifies environments.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { SimulationOutput } from '../simulation/types';

/**
 * Alignment Band
 */
export type AlignmentBand = 'strong' | 'moderate' | 'exploratory';

/**
 * Phase Pattern Metrics
 */
export interface PhasePatternMetrics {
  phase: 'early' | 'mid' | 'late_early';
  engagement_sustainability: number; // [0.0, 1.0]
  stress_resilience: number; // [0.0, 1.0]
  coherence: number; // [0.0, 1.0] - how well signals align with environment
}

/**
 * Pattern Aggregation
 */
export interface PatternAggregation {
  environment_id: string;
  phase_metrics: PhasePatternMetrics[];
  cross_phase_consistency: number; // [0.0, 1.0]
  overall_coherence: number; // [0.0, 1.0]
}

/**
 * Classification Factors
 */
export interface ClassificationFactors {
  engagement_sustainability: number; // [0.0, 1.0]
  stress_resilience: number; // [0.0, 1.0]
  early_phase_coherence: number; // [0.0, 1.0]
  mid_phase_coherence: number; // [0.0, 1.0]
  late_phase_coherence: number; // [0.0, 1.0]
  cross_phase_consistency: number; // [0.0, 1.0]
  exploration_indicators: {
    high_learning_potential: boolean;
    low_identity_lock_in: boolean;
    adaptive_pattern_evidence: boolean;
    variability_tolerance: boolean;
  };
}

/**
 * Affinity Output
 */
export interface AffinityOutput {
  environment_id: string;
  alignment_classification: {
    alignment_band: AlignmentBand;
    phase_alignments: {
      early: AlignmentBand;
      mid: AlignmentBand;
      late_early: AlignmentBand;
    };
    classification_factors: ClassificationFactors;
    uncertainty_indicators: string[];
  };
  metadata: {
    version: string;
    generated_at: string;
  };
}












