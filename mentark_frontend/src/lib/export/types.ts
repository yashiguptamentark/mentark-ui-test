/**
 * EXPORT LAYER TYPES
 */

import { ComposedOutput } from '../composition/types';

export type ExportFormat = 'pdf' | 'counselor_view';

export interface ExportRequest {
  composed_output: ComposedOutput;
  format: ExportFormat;
  options?: ExportOptions;
}

export interface ExportOptions {
  include_metadata?: boolean;
  include_safety_annotations?: boolean;
}

export interface PDFExportResult {
  success: boolean;
  pdf_data?: string;
  error?: string;
  metadata: { format: 'pdf'; generated_at: string };
}

export interface CounselorViewContent {
  metadata: {
    generated_at: string;
    version: string;
    source_versions: {
      simulation_version: string;
      affinity_versions: string[];
      explanation_version?: string;
      cognitive_map_version: string;
    };
  };
  summary: {
    trajectories_count: number;
    environments_count: number;
    phases_analyzed: number;
    has_explanations: boolean;
  };
  environments: {
    strong: Array<{
      environment_id: string;
      alignment_band: 'strong';
      classification_factors: unknown;
    }>;
    moderate: Array<{
      environment_id: string;
      alignment_band: 'moderate';
      classification_factors: unknown;
    }>;
    exploratory: Array<{
      environment_id: string;
      alignment_band: 'exploratory';
      classification_factors: unknown;
    }>;
  };
  trajectories: {
    typical: unknown[];
    strained: unknown[];
    adaptive: unknown[];
  };
  phase_timeline: Array<{
    phase: 'early' | 'mid' | 'late_early';
    years_range: [number, number];
    trajectory_count: number;
    environment_count: number;
    has_explanation: boolean;
  }>;
  explanations?: {
    environment_explanations?: unknown[];
    trajectory_explanations?: unknown[];
    safety_annotations?: string[];
  };
}

export interface CounselorViewResult {
  success: boolean;
  content: CounselorViewContent;
  error?: string;
  metadata: { format: 'counselor_view'; generated_at: string };
}


