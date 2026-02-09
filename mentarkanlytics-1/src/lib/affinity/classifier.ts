/**
 * ALIGNMENT CLASSIFIER
 * 
 * Classifies career environments into alignment bands using deterministic rules.
 */

import { PatternAggregation } from './types';
import { AlignmentBand, ClassificationFactors } from './types';
import { SimulationOutput } from '../simulation/types';

/**
 * Alignment Classifier
 */
export class AlignmentClassifier {
  private readonly STRONG_THRESHOLD = 0.7;
  private readonly MODERATE_THRESHOLD = 0.5;

  /**
   * Classify environment
   */
  classifyEnvironment(
    aggregation: PatternAggregation,
    trajectories: SimulationOutput[]
  ): {
    alignment_band: AlignmentBand;
    phase_alignments: { early: AlignmentBand; mid: AlignmentBand; late_early: AlignmentBand };
    classification_factors: ClassificationFactors;
    uncertainty_indicators: string[];
  } {
    // Calculate classification factors
    const factors = this.calculateClassificationFactors(aggregation, trajectories);

    // Classify overall alignment
    const alignmentBand = this.determineAlignmentBand(factors);

    // Classify each phase
    const phaseAlignments = {
      early: this.determinePhaseAlignment(aggregation.phase_metrics.find(m => m.phase === 'early')),
      mid: this.determinePhaseAlignment(aggregation.phase_metrics.find(m => m.phase === 'mid')),
      late_early: this.determinePhaseAlignment(aggregation.phase_metrics.find(m => m.phase === 'late_early')),
    };

    // Identify uncertainty indicators
    const uncertaintyIndicators = this.identifyUncertaintyIndicators(aggregation, factors);

    return {
      alignment_band: alignmentBand,
      phase_alignments: phaseAlignments,
      classification_factors: factors,
      uncertainty_indicators: uncertaintyIndicators,
    };
  }

  /**
   * Calculate classification factors
   */
  private calculateClassificationFactors(
    aggregation: PatternAggregation,
    trajectories: SimulationOutput[]
  ): ClassificationFactors {
    const earlyPhase = aggregation.phase_metrics.find(m => m.phase === 'early');
    const midPhase = aggregation.phase_metrics.find(m => m.phase === 'mid');
    const latePhase = aggregation.phase_metrics.find(m => m.phase === 'late_early');

    // Calculate exploration indicators
    const highLearningPotential = trajectories.some(t =>
      t.timeline_phases.some(p => p.state_values.learning_rate > 0.7)
    );

    const lowIdentityLockIn = trajectories.some(t =>
      t.timeline_phases.some(p => p.state_values.pivot_pressure < 0.4)
    );

    const adaptivePatternEvidence = trajectories.some(t => t.variant === 'adaptive');

    const variabilityTolerance = aggregation.cross_phase_consistency < 0.6; // Lower consistency = higher variability tolerance

    return {
      engagement_sustainability: aggregation.phase_metrics.reduce((sum, m) => sum + m.engagement_sustainability, 0) / aggregation.phase_metrics.length,
      stress_resilience: aggregation.phase_metrics.reduce((sum, m) => sum + m.stress_resilience, 0) / aggregation.phase_metrics.length,
      early_phase_coherence: earlyPhase?.coherence || 0.5,
      mid_phase_coherence: midPhase?.coherence || 0.5,
      late_phase_coherence: latePhase?.coherence || 0.5,
      cross_phase_consistency: aggregation.cross_phase_consistency,
      exploration_indicators: {
        high_learning_potential: highLearningPotential,
        low_identity_lock_in: lowIdentityLockIn,
        adaptive_pattern_evidence: adaptivePatternEvidence,
        variability_tolerance: variabilityTolerance,
      },
    };
  }

  /**
   * Determine alignment band
   */
  private determineAlignmentBand(factors: ClassificationFactors): AlignmentBand {
    const avgCoherence = (factors.early_phase_coherence + factors.mid_phase_coherence + factors.late_phase_coherence) / 3;
    const compositeScore = (
      factors.engagement_sustainability * 0.3 +
      factors.stress_resilience * 0.3 +
      avgCoherence * 0.2 +
      factors.cross_phase_consistency * 0.2
    );

    if (compositeScore >= this.STRONG_THRESHOLD) {
      return 'strong';
    } else if (compositeScore >= this.MODERATE_THRESHOLD) {
      return 'moderate';
    } else {
      return 'exploratory';
    }
  }

  /**
   * Determine phase alignment
   */
  private determinePhaseAlignment(phaseMetrics?: { engagement_sustainability: number; stress_resilience: number; coherence: number }): AlignmentBand {
    if (!phaseMetrics) return 'exploratory';

    const compositeScore = (
      phaseMetrics.engagement_sustainability * 0.4 +
      phaseMetrics.stress_resilience * 0.4 +
      phaseMetrics.coherence * 0.2
    );

    if (compositeScore >= this.STRONG_THRESHOLD) {
      return 'strong';
    } else if (compositeScore >= this.MODERATE_THRESHOLD) {
      return 'moderate';
    } else {
      return 'exploratory';
    }
  }

  /**
   * Identify uncertainty indicators
   */
  private identifyUncertaintyIndicators(
    aggregation: PatternAggregation,
    factors: ClassificationFactors
  ): string[] {
    const indicators: string[] = [];

    if (aggregation.cross_phase_consistency < 0.4) {
      indicators.push('high_variability_across_phases');
    }

    if (factors.engagement_sustainability < 0.4) {
      indicators.push('low_engagement_sustainability');
    }

    if (factors.stress_resilience < 0.4) {
      indicators.push('low_stress_resilience');
    }

    if (aggregation.overall_coherence < 0.4) {
      indicators.push('low_overall_coherence');
    }

    return indicators;
  }
}












