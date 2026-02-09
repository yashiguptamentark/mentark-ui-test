/**
 * OUTPUT COMPOSITION TYPES
 * 
 * Types for Output Composition Layer.
 * Note: Simulation outputs are optional - composition works without simulation data.
 */

import { CognitiveMap, SignalMetadata } from '../orchestration/types';
import { AffinityOutput } from '../affinity/types';
import { ExplanationOutput } from '../explanation/types';
import { YearWiseOutput } from '../career-paths/yearWiseOutputTypes';

// Timeline phases type (can be from simulation or empty)
type TimelinePhase = {
  phase: 'early' | 'mid' | 'late_early';
  years: [number, number];
  state_values?: Record<string, number>;
};

/**
 * Phase Timeline Entry
 */
export interface PhaseTimelineEntry {
  phase: 'early' | 'mid' | 'late_early';
  years_range: [number, number];
  trajectory_count: number;
  environment_count: number;
  has_explanation: boolean;
}

/**
 * Presentation Structure
 */
export interface PresentationStructure {
  summary: {
    trajectories_count: number;
    environments_count: number;
    phases_analyzed: number;
    has_explanations: boolean;
  };
  trajectories_by_variant: {
    typical?: Array<{
      trajectory_id: string;
      career_environment_id: string;
      timeline_phases: TimelinePhase[];
    }>;
    strained?: Array<{
      trajectory_id: string;
      career_environment_id: string;
      timeline_phases: TimelinePhase[];
    }>;
    adaptive?: Array<{
      trajectory_id: string;
      career_environment_id: string;
      timeline_phases: TimelinePhase[];
    }>;
  };
  environments_by_alignment: {
    strong: AffinityOutput[];
    moderate: AffinityOutput[];
    exploratory: AffinityOutput[];
  };
  phase_timeline: PhaseTimelineEntry[];
}

/**
 * Composed Output
 */
export interface ComposedOutput {
  version: string;
  composition_metadata: {
    composed_at: string;
    source_versions: {
      simulation_version: string;
      affinity_versions: string[];
      explanation_version?: string;
      cognitive_map_version: string;
    };
  };
  request_metadata?: {
    session_id?: string;
    user_id?: string;
  };
  presentation: PresentationStructure;
  simulation_data: any[]; // Optional: simulation data not required
  affinity_data: AffinityOutput;
  explanation_data?: ExplanationOutput;
  year_wise_output?: YearWiseOutput; // Year-specific output (1-4)
}

/**
 * Composition Request
 */
export interface CompositionRequest {
  simulation_outputs?: any[]; // Optional: simulation data not required
  affinity_output: AffinityOutput; // Single output (backward compatibility)
  affinity_outputs?: AffinityOutput[]; // Array of outputs (new, preferred)
  explanation_output?: ExplanationOutput;
  cognitive_map: CognitiveMap;
  signal_metadata?: SignalMetadata;
  year_wise_output?: YearWiseOutput; // Year-specific output (1-4)
}












