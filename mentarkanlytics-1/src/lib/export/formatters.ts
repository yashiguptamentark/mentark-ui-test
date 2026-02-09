/**
 * EXPORT FORMATTERS
 * 
 * Formatting utilities for export layer.
 * Formats the Output Composition payload for different export formats.
 */

import { ComposedOutput } from '../composition/types';
import { CounselorViewContent } from './types';

/**
 * Format composed output for counselor view
 */
export function formatCounselorView(composedOutput: ComposedOutput): CounselorViewContent {
  const { presentation, explanation_data, composition_metadata } = composedOutput;
  const envs = presentation.environments_by_alignment;

  return {
    metadata: {
      generated_at: composition_metadata.composed_at,
      version: composedOutput.version,
      source_versions: composition_metadata.source_versions,
    },
    summary: {
      trajectories_count: presentation.summary.trajectories_count,
      environments_count: presentation.summary.environments_count,
      phases_analyzed: presentation.summary.phases_analyzed,
      has_explanations: presentation.summary.has_explanations,
    },
    environments: {
      strong: (envs.strong || []).map(e => ({
        environment_id: e.environment_id,
        alignment_band: 'strong' as const,
        classification_factors: e.alignment_classification.classification_factors,
      })),
      moderate: (envs.moderate || []).map(e => ({
        environment_id: e.environment_id,
        alignment_band: 'moderate' as const,
        classification_factors: e.alignment_classification.classification_factors,
      })),
      exploratory: (envs.exploratory || []).map(e => ({
        environment_id: e.environment_id,
        alignment_band: 'exploratory' as const,
        classification_factors: e.alignment_classification.classification_factors,
      })),
    },
    trajectories: {
      typical: presentation.trajectories_by_variant.typical || [],
      strained: presentation.trajectories_by_variant.strained || [],
      adaptive: presentation.trajectories_by_variant.adaptive || [],
    },
    phase_timeline: presentation.phase_timeline,
    explanations: explanation_data ? {
      environment_explanations: explanation_data.environment_explanations || [],
      // Backward-compatible field name (counselor view expects "trajectory_explanations").
      // We map the available phase explanations here.
      trajectory_explanations: explanation_data.phase_explanations || [],
      safety_annotations: explanation_data.safety_annotations || [],
    } : undefined,
  };
}

/**
 * Format composed output for PDF export
 * Returns structured data that can be rendered to PDF
 */
export function formatForPDF(composedOutput: ComposedOutput): {
  title: string;
  metadata: {
    version: string;
    generated_at: string;
  };
  sections: Array<{
    title: string;
    content: unknown;
  }>;
} {
  const { presentation, explanation_data, composition_metadata } = composedOutput;
  const envs = presentation.environments_by_alignment;

  return {
    title: 'Career Path Simulation Report',
    metadata: {
      version: composedOutput.version,
      generated_at: composition_metadata.composed_at,
    },
    sections: [
      {
        title: 'Summary',
        content: presentation.summary,
      },
      {
        title: 'Environments by Alignment',
        content: {
          strong: envs.strong?.length || 0,
          moderate: envs.moderate?.length || 0,
          exploratory: envs.exploratory?.length || 0,
        },
      },
      {
        title: 'Trajectories',
        content: {
          typical_count: presentation.trajectories_by_variant.typical?.length || 0,
          strained_count: presentation.trajectories_by_variant.strained?.length || 0,
          adaptive_count: presentation.trajectories_by_variant.adaptive?.length || 0,
        },
      },
      {
        title: 'Phase Timeline',
        content: presentation.phase_timeline,
      },
      ...(explanation_data ? [{
        title: 'Explanations',
        content: {
          environment_count: explanation_data.environment_explanations?.length || 0,
          trajectory_count: explanation_data.phase_explanations?.length || 0,
          safety_annotations: explanation_data.safety_annotations || [],
        },
      }] : []),
    ],
  };
}











