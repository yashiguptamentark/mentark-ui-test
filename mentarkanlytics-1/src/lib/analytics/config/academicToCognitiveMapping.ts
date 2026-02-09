/**
 * Academic to Cognitive Index Mapping
 * 
 * Defines which cognitive strengths support which academic skills.
 * This mapping is used for rule-based "skills to improve" suggestions.
 * 
 * Logic: If an academic skill is weak but supporting cognitive indices are strong,
 * it suggests the student has potential to improve that academic skill.
 */

export const ACADEMIC_TO_COGNITIVE_MAP: Record<string, string[]> = {
  academic_conceptual_readiness_index: [
    "cognitive_structuring_index",
    "exploratory_thinking_index",
    "abstract_reasoning_index",
  ],
  academic_problem_solving_readiness_index: [
    "decision_confidence_index",
    "cognitive_structuring_index",
    "analytical_thinking_index",
    "pattern_recognition_index",
  ],
  academic_learning_stability_index: [
    "stress_resilience_index",
    "learning_adaptability_index",
    "metacognitive_awareness_index",
  ],
  academic_practical_application_index: [
    "pattern_recognition_index",
    "creative_problem_solving_index",
    "abstract_reasoning_index",
  ],
  academic_feedback_and_adaptability_index: [
    "learning_adaptability_index",
    "metacognitive_awareness_index",
    "stress_resilience_index",
  ],
};

/**
 * Get supporting cognitive indices for an academic skill
 */
export function getSupportingCognitiveIndices(academicIndexName: string): string[] {
  return ACADEMIC_TO_COGNITIVE_MAP[academicIndexName] || [];
}





