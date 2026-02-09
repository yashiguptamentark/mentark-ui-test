/**
 * COUNSELOR VIEW GENERATOR
 * 
 * Generates counselor-friendly views of the composed output.
 * Formats data for counselor review without adding interpretation.
 */

import { ComposedOutput } from '../composition/types';
import { CounselorViewContent } from './types';
import { formatCounselorView } from './formatters';

/**
 * Generate counselor view from composed output
 */
export function generateCounselorView(composedOutput: ComposedOutput): CounselorViewContent {
  return formatCounselorView(composedOutput);
}

/**
 * Convert counselor view to JSON string
 */
export function counselorViewToJSON(counselorView: CounselorViewContent): string {
  return JSON.stringify(counselorView, null, 2);
}

/**
 * Convert counselor view to plain text format
 */
export function counselorViewToText(counselorView: CounselorViewContent): string {
  const lines: string[] = [];
  
  lines.push('='.repeat(60));
  lines.push('CAREER PATH SIMULATION - COUNSELOR VIEW');
  lines.push('='.repeat(60));
  lines.push('');
  
  // Metadata
  lines.push('METADATA:');
  lines.push(`  Generated: ${new Date(counselorView.metadata.generated_at).toLocaleString()}`);
  lines.push(`  Version: ${counselorView.metadata.version}`);
  lines.push('');
  
  // Summary
  lines.push('SUMMARY:');
  lines.push(`  Trajectories: ${counselorView.summary.trajectories_count}`);
  lines.push(`  Environments: ${counselorView.summary.environments_count}`);
  lines.push(`  Phases Analyzed: ${counselorView.summary.phases_analyzed}`);
  lines.push(`  Has Explanations: ${counselorView.summary.has_explanations ? 'Yes' : 'No'}`);
  lines.push('');
  
  // Environments
  lines.push('ENVIRONMENTS BY ALIGNMENT:');
  lines.push(`  Strong: ${counselorView.environments.strong.length}`);
  counselorView.environments.strong.forEach(env => {
    lines.push(`    - ${env.environment_id} (${env.alignment_band})`);
  });
  lines.push(`  Moderate: ${counselorView.environments.moderate.length}`);
  counselorView.environments.moderate.forEach(env => {
    lines.push(`    - ${env.environment_id} (${env.alignment_band})`);
  });
  lines.push(`  Exploratory: ${counselorView.environments.exploratory.length}`);
  counselorView.environments.exploratory.forEach(env => {
    lines.push(`    - ${env.environment_id} (${env.alignment_band})`);
  });
  lines.push('');
  
  // Trajectories
  lines.push('TRAJECTORIES:');
  lines.push(`  Typical: ${counselorView.trajectories.typical.length}`);
  lines.push(`  Strained: ${counselorView.trajectories.strained.length}`);
  lines.push(`  Adaptive: ${counselorView.trajectories.adaptive.length}`);
  lines.push('');
  
  // Phase Timeline
  lines.push('PHASE TIMELINE:');
  counselorView.phase_timeline.forEach(phase => {
    lines.push(`  ${phase.phase}: Years ${phase.years_range[0]}-${phase.years_range[1]}, ${phase.trajectory_count} trajectories`);
  });
  lines.push('');
  
  // Explanations (if available)
  if (counselorView.explanations) {
    lines.push('EXPLANATIONS:');
    if (counselorView.explanations.environment_explanations) {
      lines.push(`  Environment Explanations: ${counselorView.explanations.environment_explanations.length}`);
    }
    if (counselorView.explanations.trajectory_explanations) {
      lines.push(`  Trajectory Explanations: ${counselorView.explanations.trajectory_explanations.length}`);
    }
    if (counselorView.explanations.safety_annotations && counselorView.explanations.safety_annotations.length > 0) {
      lines.push('  Safety Annotations:');
      counselorView.explanations.safety_annotations.forEach(annotation => {
        lines.push(`    - ${annotation}`);
      });
    }
  }
  
  lines.push('');
  lines.push('='.repeat(60));
  
  return lines.join('\n');
}











