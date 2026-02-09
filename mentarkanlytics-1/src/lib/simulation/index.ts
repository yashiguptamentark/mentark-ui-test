/**
 * SIMULATION LAYER - PUBLIC API
 */

export { SimulationEngine } from './engine';
export { CareerSimulationModule } from './integration';
export { SimulationValidator } from './validation';
export { EXAMPLE_ENVIRONMENTS, CAREER_TIMELINE_PHASES, STOCHASTIC_EVENTS } from './environments';

// Export types
export type {
  CareerEnvironmentArchetype,
  CareerTimelinePhase,
  PhaseStateValues,
  StochasticEvent,
  SimulationTrajectory,
  SimulationOutput,
  DecisionPoint,
} from './types';












