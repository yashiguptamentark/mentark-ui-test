/**
 * SIMULATION CORE ENGINE
 * 
 * Pure simulation engine - deterministic logic with bounded stochastic variation.
 */

import {
  CareerEnvironmentArchetype,
  SimulationTrajectory,
  PhaseStateValues,
  CareerTimelinePhase,
  StochasticEvent,
  ExecutionPlan,
} from './types';
import { CognitiveMap } from '../orchestration/types';
import { CAREER_TIMELINE_PHASES, STOCHASTIC_EVENTS } from './environments';

/**
 * Seeded Random Number Generator
 * Ensures deterministic outputs with same seed
 */
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  nextInRange(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
}

/**
 * Simulation Engine
 */
export class SimulationEngine {
  /**
   * Execute simulation
   */
  execute(
    cognitiveMap: CognitiveMap,
    environment: CareerEnvironmentArchetype,
    executionPlan: ExecutionPlan,
    seed: number,
    signalMetadata?: { signal_stability_index?: number; response_consistency_score?: number }
  ): SimulationTrajectory[] {
    const random = new SeededRandom(seed);
    const depthLimit = executionPlan.constraints.max_depth || 5;
    const trajectories: SimulationTrajectory[] = [];

    // Generate multiple trajectory variants
    const variants: Array<'typical' | 'strained' | 'adaptive'> = ['typical', 'strained', 'adaptive'];

    for (const variant of variants) {
      const trajectory = this.runSingleTrajectory(
        cognitiveMap,
        environment,
        variant,
        random,
        depthLimit,
        signalMetadata
      );
      trajectories.push(trajectory);
    }

    return trajectories;
  }

  /**
   * Run single trajectory
   */
  private runSingleTrajectory(
    cognitiveMap: CognitiveMap,
    environment: CareerEnvironmentArchetype,
    variant: 'typical' | 'strained' | 'adaptive',
    random: SeededRandom,
    depthLimit: number,
    signalMetadata?: { signal_stability_index?: number; response_consistency_score?: number }
  ): SimulationTrajectory {
    const trajectoryId = `traj_${Date.now()}_${variant}_${random.next().toString(36).substr(2, 9)}`;
    const timelinePhases: SimulationTrajectory['timeline_phases'] = [];

    // Adjust base values based on variant
    const variantMultiplier = {
      typical: 1.0,
      strained: 1.2, // Higher stress, lower engagement
      adaptive: 0.9, // Lower stress, higher engagement
    }[variant];

    // Process each phase
    for (const phaseDef of CAREER_TIMELINE_PHASES) {
      const phaseState = this.calculatePhaseState(
        cognitiveMap,
        environment,
        phaseDef.phase,
        variantMultiplier,
        random,
        signalMetadata
      );

      // Apply stochastic events (if they occur)
      const events = this.applyStochasticEvents(phaseDef.phase, random, phaseState);

      // Calculate uncertainty band based on signal metadata
      const uncertaintyBand = this.calculateUncertaintyBand(signalMetadata, phaseState);

      timelinePhases.push({
        phase: phaseDef.phase,
        years: phaseDef.years,
        state_values: phaseState,
        decision_points: this.generateDecisionPoints(phaseDef.phase, phaseDef.years, random, phaseState),
        stress_flags: this.generateStressFlags(phaseState),
        uncertainty_band: uncertaintyBand,
      });
    }

    return {
      trajectory_id: trajectoryId,
      variant,
      career_environment_id: environment.environment_id,
      timeline_phases: timelinePhases,
      metadata: {
        seed: random['seed'],
        generated_at: new Date().toISOString(),
      },
    };
  }

  /**
   * Calculate phase state values
   */
  private calculatePhaseState(
    cognitiveMap: CognitiveMap,
    environment: CareerEnvironmentArchetype,
    phase: CareerTimelinePhase,
    variantMultiplier: number,
    random: SeededRandom,
    signalMetadata?: { signal_stability_index?: number; response_consistency_score?: number }
  ): PhaseStateValues {
    // Extract relevant signals from cognitive map
    const stressTolerance = cognitiveMap.signals['stress_pressure_tolerance'] || 0.5;
    const ambiguityTolerance = cognitiveMap.signals['cognitive_ambiguity_tolerance'] || 0.5;
    const learningSpeed = cognitiveMap.signals['learning_speed'] || 0.5;
    const engagementDrive = cognitiveMap.signals['motivation_intrinsic_drive'] || 0.5;

    // Calculate base values based on environment and cognitive map alignment
    const cognitiveLoadAlignment = 1.0 - Math.abs(environment.cognitive_load_intensity - (cognitiveMap.signals['cognitive_structure_preference'] || 0.5));
    const ambiguityAlignment = Math.abs(environment.ambiguity_tolerance_requirement - ambiguityTolerance);

    // Stress index: based on environment pressure vs tolerance
    const stressIndex = Math.min(1.0, Math.max(0.0,
      (environment.decision_pressure * 0.4 + environment.cognitive_load_intensity * 0.3) * variantMultiplier -
      stressTolerance * 0.3 + random.nextInRange(-0.1, 0.1)
    ));

    // Engagement level: based on alignment and intrinsic drive
    const engagementLevel = Math.min(1.0, Math.max(0.0,
      (cognitiveLoadAlignment * 0.4 + (1.0 - ambiguityAlignment) * 0.3 + engagementDrive * 0.3) * variantMultiplier +
      random.nextInRange(-0.1, 0.1)
    ));

    // Learning rate: based on learning speed and environment feedback
    const learningRate = Math.min(1.0, Math.max(0.0,
      (learningSpeed * 0.5 + environment.feedback_frequency * 0.3 + (1.0 - environment.repetition_level) * 0.2) +
      random.nextInRange(-0.1, 0.1)
    ));

    // Stagnation risk: based on skill half-life and learning rate
    const stagnationRisk = Math.min(1.0, Math.max(0.0,
      environment.skill_half_life * 0.5 + (1.0 - learningRate) * 0.5 +
      random.nextInRange(-0.05, 0.05)
    ));

    // Pivot pressure: based on identity lock-in and satisfaction
    const pivotPressure = Math.min(1.0, Math.max(0.0,
      environment.identity_lock_in_risk * 0.4 + (1.0 - engagementLevel) * 0.4 +
      random.nextInRange(-0.1, 0.1)
    ));

    // Satisfaction level: composite of engagement and stress
    const satisfactionLevel = Math.min(1.0, Math.max(0.0,
      engagementLevel * 0.6 - stressIndex * 0.4 + random.nextInRange(-0.1, 0.1)
    ));

    return {
      stress_index: stressIndex,
      engagement_level: engagementLevel,
      learning_rate: learningRate,
      stagnation_risk: stagnationRisk,
      pivot_pressure: pivotPressure,
      satisfaction_level: satisfactionLevel,
    };
  }

  /**
   * Apply stochastic events
   */
  private applyStochasticEvents(
    phase: CareerTimelinePhase,
    random: SeededRandom,
    currentState: PhaseStateValues
  ): StochasticEvent[] {
    const applicableEvents = STOCHASTIC_EVENTS.filter(event => event.phase === phase);
    const occurredEvents: StochasticEvent[] = [];

    for (const event of applicableEvents) {
      if (random.next() < event.probability) {
        occurredEvents.push(event);
        // Apply impact
        if (event.impact.stress_index_delta) {
          currentState.stress_index = Math.min(1.0, Math.max(0.0, currentState.stress_index + event.impact.stress_index_delta));
        }
        if (event.impact.engagement_level_delta) {
          currentState.engagement_level = Math.min(1.0, Math.max(0.0, currentState.engagement_level + event.impact.engagement_level_delta));
        }
        if (event.impact.learning_rate_delta) {
          currentState.learning_rate = Math.min(1.0, Math.max(0.0, currentState.learning_rate + event.impact.learning_rate_delta));
        }
        if (event.impact.satisfaction_level_delta) {
          currentState.satisfaction_level = Math.min(1.0, Math.max(0.0, currentState.satisfaction_level + event.impact.satisfaction_level_delta));
        }
        if (event.impact.stagnation_risk_delta) {
          currentState.stagnation_risk = Math.min(1.0, Math.max(0.0, currentState.stagnation_risk + event.impact.stagnation_risk_delta));
        }
        if (event.impact.pivot_pressure_delta) {
          currentState.pivot_pressure = Math.min(1.0, Math.max(0.0, currentState.pivot_pressure + event.impact.pivot_pressure_delta));
        }
      }
    }

    return occurredEvents;
  }

  /**
   * Calculate uncertainty band
   */
  private calculateUncertaintyBand(
    signalMetadata?: { signal_stability_index?: number; response_consistency_score?: number },
    phaseState?: PhaseStateValues
  ): [number, number] {
    if (!signalMetadata) {
      return [0.1, 0.2]; // Default uncertainty
    }

    const stability = signalMetadata.signal_stability_index || 0.5;
    const consistency = signalMetadata.response_consistency_score || 0.5;
    const confidence = (stability + consistency) / 2;

    // Lower confidence = higher uncertainty
    const baseUncertainty = 1.0 - confidence;
    const minUncertainty = baseUncertainty * 0.5;
    const maxUncertainty = baseUncertainty * 1.5;

    return [Math.min(0.5, minUncertainty), Math.min(0.5, maxUncertainty)];
  }

  /**
   * Generate decision points
   */
  private generateDecisionPoints(
    phase: CareerTimelinePhase,
    years: [number, number],
    random: SeededRandom,
    phaseState: PhaseStateValues
  ): import('./types').DecisionPoint[] {
    const decisionPoints: import('./types').DecisionPoint[] = [];

    // Generate decision points based on phase and state
    if (phaseState.pivot_pressure > 0.6) {
      decisionPoints.push({
        year: Math.floor(years[0] + (years[1] - years[0]) * random.next()),
        type: 'pivot',
        description: 'Career pivot consideration',
        probability_band: [phaseState.pivot_pressure - 0.2, phaseState.pivot_pressure + 0.2],
      });
    }

    if (phaseState.stagnation_risk > 0.5) {
      decisionPoints.push({
        year: Math.floor(years[0] + (years[1] - years[0]) * random.next()),
        type: 'specialization',
        description: 'Specialization opportunity',
        probability_band: [0.3, 0.7],
      });
    }

    return decisionPoints;
  }

  /**
   * Generate stress flags
   */
  private generateStressFlags(phaseState: PhaseStateValues): string[] {
    const flags: string[] = [];

    if (phaseState.stress_index > 0.7) {
      flags.push('high_stress');
    }
    if (phaseState.stagnation_risk > 0.6) {
      flags.push('stagnation_risk');
    }
    if (phaseState.engagement_level < 0.4) {
      flags.push('low_engagement');
    }

    return flags;
  }
}












