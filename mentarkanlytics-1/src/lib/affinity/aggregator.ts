/**
 * PATTERN AGGREGATOR
 * 
 * Aggregates patterns from simulation trajectories across phases.
 */

import { SimulationOutput } from '../simulation/types';
import { PatternAggregation, PhasePatternMetrics } from './types';

/**
 * Pattern Aggregator
 */
export class PatternAggregator {
  /**
   * Aggregate patterns from trajectories
   */
  aggregatePatterns(trajectories: SimulationOutput[], environmentId: string): PatternAggregation {
    const phaseMetrics: PhasePatternMetrics[] = [];
    const phases: Array<'early' | 'mid' | 'late_early'> = ['early', 'mid', 'late_early'];

    // Aggregate metrics for each phase
    for (const phase of phases) {
      const phaseData = this.calculatePhaseMetrics(trajectories, phase);
      phaseMetrics.push(phaseData);
    }

    // Calculate cross-phase consistency
    const crossPhaseConsistency = this.calculateCoherence(phaseMetrics);

    // Calculate overall coherence
    const overallCoherence = phaseMetrics.reduce((sum, m) => sum + m.coherence, 0) / phaseMetrics.length;

    return {
      environment_id: environmentId,
      phase_metrics: phaseMetrics,
      cross_phase_consistency: crossPhaseConsistency,
      overall_coherence: overallCoherence,
    };
  }

  /**
   * Calculate metrics for a specific phase
   */
  private calculatePhaseMetrics(
    trajectories: SimulationOutput[],
    phase: 'early' | 'mid' | 'late_early'
  ): PhasePatternMetrics {
    const phaseTrajectories = trajectories
      .map(t => t.timeline_phases.find(p => p.phase === phase))
      .filter(p => p !== undefined);

    if (phaseTrajectories.length === 0) {
      return {
        phase,
        engagement_sustainability: 0.5,
        stress_resilience: 0.5,
        coherence: 0.5,
      };
    }

    // Calculate engagement sustainability (average engagement, weighted by low stress)
    const engagementValues = phaseTrajectories.map(p => p!.state_values.engagement_level);
    const stressValues = phaseTrajectories.map(p => p!.state_values.stress_index);
    const engagementSustainability = engagementValues.reduce((sum, eng, i) => {
      const stressPenalty = stressValues[i] * 0.3; // High stress reduces sustainability
      return sum + (eng * (1 - stressPenalty));
    }, 0) / phaseTrajectories.length;

    // Calculate stress resilience (inverse of stress, adjusted by engagement)
    const stressResilience = phaseTrajectories.reduce((sum, p) => {
      const stress = p!.state_values.stress_index;
      const engagement = p!.state_values.engagement_level;
      // Higher engagement helps resilience even with stress
      return sum + ((1 - stress) * 0.7 + engagement * 0.3);
    }, 0) / phaseTrajectories.length;

    // Calculate coherence (how well signals align - variance in engagement/stress)
    const engagementVariance = this.calculateVariance(engagementValues);
    const stressVariance = this.calculateVariance(stressValues);
    // Lower variance = higher coherence
    const coherence = 1.0 - Math.min(1.0, (engagementVariance + stressVariance) / 2);

    return {
      phase,
      engagement_sustainability: Math.max(0, Math.min(1, engagementSustainability)),
      stress_resilience: Math.max(0, Math.min(1, stressResilience)),
      coherence: Math.max(0, Math.min(1, coherence)),
    };
  }

  /**
   * Calculate coherence across phases
   */
  private calculateCoherence(phaseMetrics: PhasePatternMetrics[]): number {
    if (phaseMetrics.length < 2) return 1.0;

    // Measure consistency of engagement and stress across phases
    const engagementValues = phaseMetrics.map(m => m.engagement_sustainability);
    const stressValues = phaseMetrics.map(m => m.stress_resilience);

    const engagementVariance = this.calculateVariance(engagementValues);
    const stressVariance = this.calculateVariance(stressValues);

    // Lower variance = higher consistency
    return 1.0 - Math.min(1.0, (engagementVariance + stressVariance) / 2);
  }

  /**
   * Calculate variance
   */
  private calculateVariance(values: number[]): number {
    if (values.length === 0) return 0;
    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    const squaredDiffs = values.map(v => Math.pow(v - mean, 2));
    return squaredDiffs.reduce((sum, v) => sum + v, 0) / values.length;
  }
}












