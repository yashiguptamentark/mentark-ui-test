/**
 * EXPLANATION LAYER - PUBLIC API
 */

export { ExplanationGenerator } from './generator';
export { ExplanationSynthesizer } from './synthesis';
export { AIExplanationModule } from './integration';
export { ExplanationValidator } from './validation';

// Export types
export type {
  ExplanationRequest,
  ExplanationOutput,
  PhaseExplanation,
  EnvironmentExplanation,
  PatternExplanation,
  SynthesisOutput,
  ExplanationConstraints,
} from './types';












