/**
 * AI EXPLANATION TYPES
 * 
 * Types for AI Explanation & Synthesis Layer.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { SimulationOutput } from '../simulation/types';
import { AffinityOutput } from '../affinity/types';

/**
 * Explanation Request
 */
export interface ExplanationRequest {
  simulation_outputs: SimulationOutput[];
  affinity_output: AffinityOutput;
  cognitive_map: CognitiveMap;
  signal_metadata?: SignalMetadata;
  allowed_ai_roles: Array<'explanation' | 'summarization' | 'tone_adjustment'>;
}

/**
 * Phase Explanation
 */
export interface PhaseExplanation {
  phase: 'early' | 'mid' | 'late_early';
  years_range: [number, number];
  explanation: string;
  structural_observations: string[];
}

/**
 * Environment Explanation
 */
export interface EnvironmentExplanation {
  environment_id: string;
  alignment_band: 'strong' | 'moderate' | 'exploratory';
  explanation: string;
  pattern_summary?: string;
  uncertainty_notes: string[];
}

/**
 * Pattern Explanation
 */
export interface PatternExplanation {
  pattern_type: string;
  explanation: string;
  trends: string;
  phase_coherence: string;
}

/**
 * Synthesis Output
 */
export interface SynthesisOutput {
  overview: string;
  phase_explanations: PhaseExplanation[];
  environment_explanations: EnvironmentExplanation[];
  pattern_explanations: PatternExplanation[];
  safety_annotations: string[];
}

/**
 * Explanation Output
 */
export interface ExplanationOutput {
  overview: string;
  phase_explanations: PhaseExplanation[];
  environment_explanations: EnvironmentExplanation[];
  pattern_explanations: PatternExplanation[];
  safety_annotations: string[];
  metadata: {
    version: string;
    generated_at: string;
    ai_models_used: string[];
  };
}

/**
 * Explanation Constraints
 */
export interface ExplanationConstraints {
  forbidden_patterns: string[];
  required_tone: 'neutral' | 'supportive' | 'exploratory';
  max_length?: number;
}












