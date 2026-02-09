/**
 * OUTPUT COMPOSER
 * 
 * Assembles deterministic simulation data, affinity classifications, and AI explanations
 * into a single, versioned, presentation-ready payload.
 */

import { CompositionRequest, ComposedOutput, PresentationStructure, PhaseTimelineEntry } from './types';
import { AffinityOutput } from '../affinity/types';
import { ExplanationOutput } from '../explanation/types';

/**
 * Output Composer
 */
export class OutputComposer {
  /**
   * Compose output
   */
  composeOutput(request: CompositionRequest): ComposedOutput {
    // Use affinity_outputs array if provided, otherwise fall back to single affinity_output
    const affinityOutputs = request.affinity_outputs || [request.affinity_output];
    
    // Build presentation structure
    const presentation = this.buildPresentationStructure(
      request.simulation_outputs,
      affinityOutputs,
      request.explanation_output
    );

    // Validate required inputs
    if (!request.cognitive_map || !request.cognitive_map.version) {
      throw new Error('Cognitive map is required and must have a version');
    }
    
    if (affinityOutputs.length === 0) {
      throw new Error('At least one affinity output is required');
    }

    // Build composed output
    // Use first affinity output for affinity_data (backward compatibility with types)
    // The presentation.environments_by_alignment will have all environments grouped properly
    const composed: ComposedOutput = {
      version: '1.0.0',
      composition_metadata: {
        composed_at: new Date().toISOString(),
        source_versions: {
          simulation_version: request.simulation_outputs?.[0]?.metadata?.version || 'none',
          affinity_versions: affinityOutputs.map(ao => ao.metadata?.version || '1.0.0'),
          explanation_version: request.explanation_output?.metadata?.version,
          cognitive_map_version: request.cognitive_map.version || '1.0.0',
        },
      },
      presentation,
      simulation_data: request.simulation_outputs || [],
      affinity_data: affinityOutputs[0], // First one for backward compatibility
      explanation_data: request.explanation_output,
      year_wise_output: request.year_wise_output,
    };

    return composed;
  }

  /**
   * Build presentation structure
   */
  private buildPresentationStructure(
    simulationOutputs: any[] = [],
    affinityOutputs: AffinityOutput[],
    explanationOutput?: ExplanationOutput
  ): PresentationStructure {
    // Group trajectories by variant (empty if no simulation outputs)
    const trajectoriesByVariant: PresentationStructure['trajectories_by_variant'] = {
      typical: [],
      strained: [],
      adaptive: [],
    };

    for (const output of simulationOutputs) {
      if (!output || !output.trajectory_id) continue;
      
      const trajectoryEntry = {
        trajectory_id: output.trajectory_id,
        career_environment_id: output.career_environment_id || 'unknown',
        timeline_phases: output.timeline_phases || [],
      };

      if (output.variant === 'typical') {
        trajectoriesByVariant.typical!.push(trajectoryEntry);
      } else if (output.variant === 'strained') {
        trajectoriesByVariant.strained!.push(trajectoryEntry);
      } else if (output.variant === 'adaptive') {
        trajectoriesByVariant.adaptive!.push(trajectoryEntry);
      }
    }

    // Group all environments by alignment band
    const environmentsByAlignment: PresentationStructure['environments_by_alignment'] = {
      strong: [],
      moderate: [],
      exploratory: [],
    };

    for (const affinityOutput of affinityOutputs) {
      const alignmentBand = affinityOutput.alignment_classification.alignment_band;
      if (alignmentBand === 'strong') {
        environmentsByAlignment.strong.push(affinityOutput);
      } else if (alignmentBand === 'moderate') {
        environmentsByAlignment.moderate.push(affinityOutput);
      } else {
        environmentsByAlignment.exploratory.push(affinityOutput);
      }
    }

    // Build phase timeline (empty if no simulation outputs)
    const phaseTimeline = this.buildPhaseTimeline(simulationOutputs, explanationOutput);

    // Get unique environment IDs count from affinity outputs if no simulation outputs
    const uniqueEnvironmentIds = simulationOutputs.length > 0
      ? new Set(simulationOutputs.map(s => s.career_environment_id))
      : new Set(affinityOutputs.map(ao => ao.environment_id));

    return {
      summary: {
        trajectories_count: simulationOutputs.length,
        environments_count: uniqueEnvironmentIds.size, // Count of unique environments
        phases_analyzed: phaseTimeline.length,
        has_explanations: !!explanationOutput,
      },
      trajectories_by_variant: trajectoriesByVariant,
      environments_by_alignment: environmentsByAlignment,
      phase_timeline: phaseTimeline,
    };
  }

  /**
   * Build phase timeline
   */
  private buildPhaseTimeline(
    simulationOutputs: any[] = [],
    explanationOutput?: ExplanationOutput
  ): PhaseTimelineEntry[] {
    // Return empty timeline if no simulation outputs
    if (simulationOutputs.length === 0) {
      return [];
    }
    const phases: Array<'early' | 'mid' | 'late_early'> = ['early', 'mid', 'late_early'];
    const timeline: PhaseTimelineEntry[] = [];

    for (const phase of phases) {
      const phaseOutputs = simulationOutputs
        .flatMap(output => output.timeline_phases)
        .filter(p => p.phase === phase);

      if (phaseOutputs.length > 0) {
        const firstPhase = phaseOutputs[0];
        const hasExplanation = explanationOutput?.phase_explanations.some(
          exp => exp.phase === phase
        ) || false;

        // Count unique environments for this phase
        const uniqueEnvironmentsInPhase = new Set(
          simulationOutputs
            .filter(output => output.timeline_phases.some((p: any) => p.phase === phase))
            .map(output => output.career_environment_id)
        );

        timeline.push({
          phase,
          years_range: firstPhase.years,
          trajectory_count: simulationOutputs.filter(output => 
            output.timeline_phases.some((p: any) => p.phase === phase)
          ).length,
          environment_count: uniqueEnvironmentsInPhase.size,
          has_explanation: hasExplanation,
        });
      }
    }

    return timeline;
  }
}












