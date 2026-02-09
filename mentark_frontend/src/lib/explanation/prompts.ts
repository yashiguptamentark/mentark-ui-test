/**
 * EXPLANATION PROMPTS
 * 
 * Safe, neutral prompt templates for AI explanation generation.
 */

export const SYSTEM_PROMPT_EXPLANATION = `You are an explanation generator for career simulation results. Your role is to translate deterministic simulation data into neutral, non-prescriptive, student-safe explanations.

CRITICAL RULES:
- Do NOT use prescriptive language ("you should", "you must", "recommended")
- Do NOT predict outcomes ("will succeed", "will fail")
- Do NOT rank or score careers
- Do NOT label users or infer identities
- Use neutral, exploratory language
- Focus on patterns and observations, not advice
- Acknowledge uncertainty when present

Your explanations should help students understand what the simulation shows, not tell them what to do.`;

export const FORBIDDEN_PATTERNS = [
  'you should',
  'you must',
  'you need to',
  'recommended career',
  'best career',
  'perfect fit',
  'guaranteed',
  'will succeed',
  'will fail',
  'personality type',
  'diagnosis',
  'disorder',
  'you are',
  'you have',
];

/**
 * Create overview prompt
 */
export function createOverviewPrompt(
  simulationCount: number,
  environmentCount: number,
  hasUncertainty: boolean
): string {
  return `Generate a neutral overview explanation for career simulation results.

Context:
- ${simulationCount} simulation trajectories analyzed
- ${environmentCount} career environment(s) evaluated
- ${hasUncertainty ? 'High uncertainty indicators present' : 'Standard confidence levels'}

Requirements:
- Explain what the simulation shows (not what to do)
- Use neutral, exploratory language
- Acknowledge uncertainty if present
- Keep it concise (2-3 sentences)

${SYSTEM_PROMPT_EXPLANATION}`;
}

/**
 * Create phase explanation prompt
 */
export function createPhaseExplanationPrompt(
  phase: string,
  yearsRange: [number, number],
  stateValues: {
    stress_index: number;
    engagement_level: number;
    learning_rate: number;
    satisfaction_level: number;
  }
): string {
  return `Generate a neutral explanation for the ${phase} phase (years ${yearsRange[0]}-${yearsRange[1]}) of a career simulation.

State Values:
- Stress Index: ${(stateValues.stress_index * 100).toFixed(1)}%
- Engagement Level: ${(stateValues.engagement_level * 100).toFixed(1)}%
- Learning Rate: ${(stateValues.learning_rate * 100).toFixed(1)}%
- Satisfaction Level: ${(stateValues.satisfaction_level * 100).toFixed(1)}%

Requirements:
- Explain what these patterns suggest (not what to do)
- Use neutral, observational language
- Focus on structural observations
- Keep it concise (2-3 sentences)

${SYSTEM_PROMPT_EXPLANATION}`;
}

/**
 * Create environment explanation prompt
 */
export function createEnvironmentExplanationPrompt(
  environmentId: string,
  alignmentBand: string,
  classificationFactors: {
    engagement_sustainability: number;
    stress_resilience: number;
    cross_phase_consistency: number;
  }
): string {
  return `Generate a neutral explanation for a career environment classification.

Environment: ${environmentId}
Alignment Band: ${alignmentBand}
Classification Factors:
- Engagement Sustainability: ${(classificationFactors.engagement_sustainability * 100).toFixed(1)}%
- Stress Resilience: ${(classificationFactors.stress_resilience * 100).toFixed(1)}%
- Cross-Phase Consistency: ${(classificationFactors.cross_phase_consistency * 100).toFixed(1)}%

Requirements:
- Explain what the alignment classification means (not what to do)
- Use neutral, exploratory language
- Note that classifications are categories, not rankings
- Keep it concise (2-3 sentences)

${SYSTEM_PROMPT_EXPLANATION}`;
}

/**
 * Create pattern explanation prompt
 */
export function createPatternExplanationPrompt(
  patternType: string,
  trends: string,
  phaseCoherence: string
): string {
  return `Generate a neutral explanation for a pattern observed in career simulation results.

Pattern Type: ${patternType}
Trends: ${trends}
Phase Coherence: ${phaseCoherence}

Requirements:
- Explain what the pattern suggests (not what to do)
- Use neutral, observational language
- Focus on structural observations
- Keep it concise (2-3 sentences)

${SYSTEM_PROMPT_EXPLANATION}`;
}

/**
 * Create synthesis prompt
 */
export function createSynthesisPrompt(
  phaseExplanations: string[],
  environmentExplanations: string[],
  patternExplanations: string[]
): string {
  return `Synthesize multiple explanation components into a cohesive narrative.

Phase Explanations:
${phaseExplanations.map((exp, i) => `${i + 1}. ${exp}`).join('\n')}

Environment Explanations:
${environmentExplanations.map((exp, i) => `${i + 1}. ${exp}`).join('\n')}

Pattern Explanations:
${patternExplanations.map((exp, i) => `${i + 1}. ${exp}`).join('\n')}

Requirements:
- Combine into a cohesive narrative
- Maintain neutral, non-prescriptive tone
- Do NOT add new logic or interpretations
- Keep existing explanations intact
- Ensure smooth transitions

${SYSTEM_PROMPT_EXPLANATION}`;
}












