/**
 * Career Translation Adapter
 * 
 * Converts CareerTranslationOutput into ExplanationOutput format.
 * 
 * PURPOSE:
 * Bridge between CareerTranslator output (CareerTranslationOutput) and
 * ComposedOutput structure (which expects ExplanationOutput).
 * 
 * RULES:
 * - NO modification of content meaning
 * - NO alteration of scores or language
 * - NO AI logic
 * - Preserve all information
 * - Strict type safety
 * - Runtime validation
 */

import { CareerTranslationOutput } from '../../explanation/careerTranslationTypes';
import { ExplanationOutput, EnvironmentExplanation, PhaseExplanation, PatternExplanation } from '../../explanation/types';

/**
 * Adapter result
 */
export interface AdapterResult {
  success: boolean;
  explanationOutput?: ExplanationOutput;
  error?: {
    code: 'INVALID_INPUT' | 'MISSING_FIELD' | 'TYPE_MISMATCH';
    message: string;
    field?: string;
  };
}

/**
 * Convert CareerTranslationOutput to ExplanationOutput
 * 
 * @param translationOutput - CareerTranslationOutput from CareerTranslator
 * @returns AdapterResult with ExplanationOutput or error
 */
export function adaptCareerTranslationToExplanation(
  translationOutput: CareerTranslationOutput | unknown
): AdapterResult {
  // Runtime validation: Ensure input is valid CareerTranslationOutput
  const validationResult = validateCareerTranslationOutput(translationOutput);
  if (!validationResult.valid) {
    return {
      success: false,
      error: {
        code: validationResult.errorCode ?? 'INVALID_INPUT',
        message: validationResult.message ?? 'Invalid input',
        field: validationResult.field,
      },
    };
  }

  const input = translationOutput as CareerTranslationOutput;

  try {
    // 1. Convert dashboard_summary to overview
    const overview = buildOverview(input.dashboard_summary);

    // 2. Convert career_blocks to environment_explanations
    const environment_explanations = buildEnvironmentExplanations(input.career_blocks);

    // 3. Convert career_paths to phase_explanations
    const phase_explanations = buildPhaseExplanations(input.career_paths);

    // 4. Convert skill_insights and career_paths to pattern_explanations
    const pattern_explanations = buildPatternExplanations(input.skill_insights, input.career_paths);

    // 5. Safety annotations (empty - CareerTranslationOutput doesn't provide these)
    const safety_annotations: string[] = [];

    // 6. Build metadata
    const metadata = {
      version: input.metadata?.payload_version || '1.0.0',
      generated_at: input.metadata?.generated_at || new Date().toISOString(),
      ai_models_used: ['gpt-4o', 'gpt-4o-mini'], // Models used by CareerTranslator
    };

    // 7. Construct ExplanationOutput
    const explanationOutput: ExplanationOutput = {
      overview,
      phase_explanations,
      environment_explanations,
      pattern_explanations,
      safety_annotations,
      metadata,
    };

    return {
      success: true,
      explanationOutput,
    };
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'TYPE_MISMATCH',
        message: error instanceof Error ? error.message : 'Unknown error during adaptation',
      },
    };
  }
}

/**
 * Validate CareerTranslationOutput structure
 */
function validateCareerTranslationOutput(
  input: unknown
): {
  valid: boolean;
  errorCode?: 'INVALID_INPUT' | 'MISSING_FIELD' | 'TYPE_MISMATCH';
  message?: string;
  field?: string;
} {
  // Check if input exists
  if (!input || typeof input !== 'object') {
    return {
      valid: false,
      errorCode: 'INVALID_INPUT',
      message: 'Input is not an object',
    };
  }

  const obj = input as Record<string, unknown>;

  // Validate dashboard_summary
  if (!obj.dashboard_summary || typeof obj.dashboard_summary !== 'object') {
    return {
      valid: false,
      errorCode: 'MISSING_FIELD',
      message: 'dashboard_summary is missing or invalid',
      field: 'dashboard_summary',
    };
  }

  const dashboardSummary = obj.dashboard_summary as Record<string, unknown>;
  if (
    typeof dashboardSummary.cognitive_tendencies !== 'string' ||
    typeof dashboardSummary.academic_readiness !== 'string' ||
    typeof dashboardSummary.learning_patterns !== 'string'
  ) {
    return {
      valid: false,
      errorCode: 'MISSING_FIELD',
      message: 'dashboard_summary missing required fields',
      field: 'dashboard_summary',
    };
  }

  // Validate career_blocks
  if (!obj.career_blocks || typeof obj.career_blocks !== 'object') {
    return {
      valid: false,
      errorCode: 'MISSING_FIELD',
      message: 'career_blocks is missing or invalid',
      field: 'career_blocks',
    };
  }

  const careerBlocks = obj.career_blocks as Record<string, unknown>;
  const requiredBlocks = ['strong', 'moderate', 'exploratory'];
  for (const blockKey of requiredBlocks) {
    if (!careerBlocks[blockKey] || typeof careerBlocks[blockKey] !== 'object') {
      return {
        valid: false,
        errorCode: 'MISSING_FIELD',
        message: `career_blocks.${blockKey} is missing or invalid`,
        field: `career_blocks.${blockKey}`,
      };
    }
  }

  // Validate career_paths
  if (!obj.career_paths || typeof obj.career_paths !== 'object') {
    return {
      valid: false,
      errorCode: 'MISSING_FIELD',
      message: 'career_paths is missing or invalid',
      field: 'career_paths',
    };
  }

  const careerPaths = obj.career_paths as Record<string, unknown>;
  for (const pathKey of requiredBlocks) {
    if (!Array.isArray(careerPaths[pathKey])) {
      return {
        valid: false,
        errorCode: 'MISSING_FIELD',
        message: `career_paths.${pathKey} is missing or not an array`,
        field: `career_paths.${pathKey}`,
      };
    }
  }

  // Validate skill_insights
  if (!obj.skill_insights || typeof obj.skill_insights !== 'object') {
    return {
      valid: false,
      errorCode: 'MISSING_FIELD',
      message: 'skill_insights is missing or invalid',
      field: 'skill_insights',
    };
  }

  return { valid: true };
}

/**
 * Build overview from dashboard_summary
 */
function buildOverview(dashboardSummary: {
  cognitive_tendencies: string;
  academic_readiness: string;
  learning_patterns: string;
}): string {
  // Combine all dashboard summary fields into a cohesive overview
  const parts: string[] = [];

  if (dashboardSummary.cognitive_tendencies) {
    parts.push(dashboardSummary.cognitive_tendencies);
  }
  if (dashboardSummary.academic_readiness) {
    parts.push(dashboardSummary.academic_readiness);
  }
  if (dashboardSummary.learning_patterns) {
    parts.push(dashboardSummary.learning_patterns);
  }

  return parts.join(' ') || 'Cognitive and academic profile information.';
}

/**
 * Build environment_explanations from career_blocks
 */
function buildEnvironmentExplanations(careerBlocks: {
  strong: {
    environment_description: string;
    typical_working_style: string;
    learning_pressure_pace: string;
    uncertainty_level: string;
  };
  moderate: {
    environment_description: string;
    typical_working_style: string;
    learning_pressure_pace: string;
    uncertainty_level: string;
  };
  exploratory: {
    environment_description: string;
    typical_working_style: string;
    learning_pressure_pace: string;
    uncertainty_level: string;
  };
}): EnvironmentExplanation[] {
  const explanations: EnvironmentExplanation[] = [];

  // Convert each alignment band's career_block to EnvironmentExplanation
  const alignmentBands: Array<'strong' | 'moderate' | 'exploratory'> = ['strong', 'moderate', 'exploratory'];

  for (const alignmentBand of alignmentBands) {
    const block = careerBlocks[alignmentBand];

    // Combine block fields into explanation text
    const explanationParts: string[] = [];
    if (block.environment_description) {
      explanationParts.push(block.environment_description);
    }
    if (block.typical_working_style) {
      explanationParts.push(`Working style: ${block.typical_working_style}`);
    }
    if (block.learning_pressure_pace) {
      explanationParts.push(`Learning: ${block.learning_pressure_pace}`);
    }

    // Extract uncertainty notes from uncertainty_level
    const uncertainty_notes: string[] = [];
    if (block.uncertainty_level) {
      uncertainty_notes.push(block.uncertainty_level);
    }

    // Use typical_working_style as pattern_summary
    const pattern_summary = block.typical_working_style || undefined;

    explanations.push({
      environment_id: `career_environment_${alignmentBand}`, // Generate deterministic ID
      alignment_band: alignmentBand,
      explanation: explanationParts.join(' '),
      pattern_summary,
      uncertainty_notes,
    });
  }

  return explanations;
}

/**
 * Build phase_explanations from career_paths
 * 
 * Maps career path stages to timeline phases (early/mid/late_early)
 */
function buildPhaseExplanations(careerPaths: {
  strong: Array<{
    typical_role_title: string;
    role_description: string;
    tool_stack: string[];
    cognitive_skills_used: string[];
    academic_skills_strengthened: string[];
    soft_skills_developed: string[];
  }>;
  moderate: Array<{
    typical_role_title: string;
    role_description: string;
    tool_stack: string[];
    cognitive_skills_used: string[];
    academic_skills_strengthened: string[];
    soft_skills_developed: string[];
  }>;
  exploratory: Array<{
    typical_role_title: string;
    role_description: string;
    tool_stack: string[];
    cognitive_skills_used: string[];
    academic_skills_strengthened: string[];
    soft_skills_developed: string[];
  }>;
}): PhaseExplanation[] {
  const phaseExplanations: PhaseExplanation[] = [];

  // Define phase mappings (typical career progression)
  const phases: Array<{ phase: 'early' | 'mid' | 'late_early'; years_range: [number, number] }> = [
    { phase: 'early', years_range: [0, 2] },      // 0-2 years
    { phase: 'mid', years_range: [2, 5] },        // 2-5 years
    { phase: 'late_early', years_range: [5, 8] }, // 5-8 years
  ];

  // For each phase, extract relevant information from all career paths
  for (const { phase, years_range } of phases) {
    // Collect role information from all alignment bands for this phase
    const stageIndex = phase === 'early' ? 0 : phase === 'mid' ? 1 : 2; // Map phase to stage index

    const roleDescriptions: string[] = [];
    const structuralObservations: string[] = [];

    // Extract from strong path
    if (careerPaths.strong[stageIndex]) {
      const stage = careerPaths.strong[stageIndex];
      if (stage.typical_role_title) {
        roleDescriptions.push(`${stage.typical_role_title}: ${stage.role_description || ''}`);
      }
      if (stage.tool_stack && stage.tool_stack.length > 0) {
        structuralObservations.push(`Tools: ${stage.tool_stack.join(', ')}`);
      }
    }

    // Extract from moderate path (if different from strong)
    if (careerPaths.moderate[stageIndex] && careerPaths.moderate[stageIndex].typical_role_title !== careerPaths.strong[stageIndex]?.typical_role_title) {
      const stage = careerPaths.moderate[stageIndex];
      if (stage.typical_role_title) {
        roleDescriptions.push(`${stage.typical_role_title}: ${stage.role_description || ''}`);
      }
    }

    // Extract from exploratory path (if different)
    if (careerPaths.exploratory[stageIndex] && 
        careerPaths.exploratory[stageIndex].typical_role_title !== careerPaths.strong[stageIndex]?.typical_role_title &&
        careerPaths.exploratory[stageIndex].typical_role_title !== careerPaths.moderate[stageIndex]?.typical_role_title) {
      const stage = careerPaths.exploratory[stageIndex];
      if (stage.typical_role_title) {
        roleDescriptions.push(`${stage.typical_role_title}: ${stage.role_description || ''}`);
      }
    }

    // Build explanation text
    const explanation = roleDescriptions.length > 0
      ? roleDescriptions.join(' | ')
      : `Career progression phase covering years ${years_range[0]}-${years_range[1]}.`;

    phaseExplanations.push({
      phase,
      years_range,
      explanation,
      structural_observations: structuralObservations.length > 0 ? structuralObservations : [],
    });
  }

  return phaseExplanations;
}

/**
 * Build pattern_explanations from skill_insights and career_paths
 */
function buildPatternExplanations(
  skillInsights: {
    skills_commonly_built: string;
    existing_strengths_support: string;
    potential_friction: string;
    learning_pressure_description: string;
  },
  careerPaths: {
    strong: Array<{
      cognitive_skills_used: string[];
      academic_skills_strengthened: string[];
      soft_skills_developed: string[];
    }>;
    moderate: Array<{
      cognitive_skills_used: string[];
      academic_skills_strengthened: string[];
      soft_skills_developed: string[];
    }>;
    exploratory: Array<{
      cognitive_skills_used: string[];
      academic_skills_strengthened: string[];
      soft_skills_developed: string[];
    }>;
  }
): PatternExplanation[] {
  const patternExplanations: PatternExplanation[] = [];

  // Extract unique skills across all paths
  const allCognitiveSkills = new Set<string>();
  const allAcademicSkills = new Set<string>();
  const allSoftSkills = new Set<string>();

  for (const alignmentBand of ['strong', 'moderate', 'exploratory'] as const) {
    for (const stage of careerPaths[alignmentBand]) {
      if (Array.isArray(stage.cognitive_skills_used)) {
        stage.cognitive_skills_used.forEach(skill => allCognitiveSkills.add(skill));
      }
      if (Array.isArray(stage.academic_skills_strengthened)) {
        stage.academic_skills_strengthened.forEach(skill => allAcademicSkills.add(skill));
      }
      if (Array.isArray(stage.soft_skills_developed)) {
        stage.soft_skills_developed.forEach(skill => allSoftSkills.add(skill));
      }
    }
  }

  // Pattern 1: Skills Development Pattern
  if (skillInsights.skills_commonly_built) {
    patternExplanations.push({
      pattern_type: 'skills_development',
      explanation: skillInsights.skills_commonly_built,
      trends: Array.from(allCognitiveSkills).concat(Array.from(allAcademicSkills)).join(', ') || 'Various cognitive and academic skills',
      phase_coherence: 'Skills develop progressively across career phases',
    });
  }

  // Pattern 2: Strengths Support Pattern
  if (skillInsights.existing_strengths_support) {
    patternExplanations.push({
      pattern_type: 'strengths_utilization',
      explanation: skillInsights.existing_strengths_support,
      trends: Array.from(allSoftSkills).join(', ') || 'Interpersonal and adaptive skills',
      phase_coherence: 'Existing strengths provide foundation for career development',
    });
  }

  // Pattern 3: Friction Points Pattern
  if (skillInsights.potential_friction) {
    patternExplanations.push({
      pattern_type: 'friction_points',
      explanation: skillInsights.potential_friction,
      trends: skillInsights.learning_pressure_description || 'Learning pressure varies by environment',
      phase_coherence: 'Friction points may emerge at different career phases',
    });
  }

  // Pattern 4: Learning Pressure Pattern
  if (skillInsights.learning_pressure_description) {
    patternExplanations.push({
      pattern_type: 'learning_adaptation',
      explanation: skillInsights.learning_pressure_description,
      trends: 'Adaptive learning patterns across environments',
      phase_coherence: 'Learning pressure adapts to career phase requirements',
    });
  }

  return patternExplanations;
}

