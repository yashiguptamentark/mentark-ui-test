/**
 * Index Name Mapping
 * 
 * Maps full database index names to simplified names for AI consumption.
 * This is a pure static mapping - no computation, no logic.
 */

/**
 * Psychological indices mapping
 * Maps: database_index_name -> simplified_name
 * Database uses format: "Cognitive Structuring Index" (with spaces and title case)
 */
export const PSYCH_INDEX_MAP: Record<string, string> = {
  "Cognitive Structuring Index": "problem_solving",
  "Stress Resilience Index": "stress_resilience",
  "Learning Adaptability Index": "learning_adaptability",
  "Decision Confidence Index": "decision_confidence",
  // Add other cognitive indices if needed
  "Exploratory Thinking Index": "exploratory_thinking",
  "Pattern Recognition Index": "pattern_recognition",
  "Abstract Reasoning Index": "abstract_reasoning",
  "Creative Problem Solving Index": "creative_problem_solving",
  "Analytical Thinking Index": "analytical_thinking",
  "Metacognitive Awareness Index": "metacognitive_awareness",
  // Legacy snake_case format (for backward compatibility)
  cognitive_structuring_index: "problem_solving",
  stress_resilience_index: "stress_resilience",
  learning_adaptability_index: "learning_adaptability",
  decision_confidence_index: "decision_confidence",
};

/**
 * Academic indices mapping
 * Maps: database_index_name -> simplified_name
 */
export const ACADEMIC_INDEX_MAP: Record<string, string> = {
  academic_conceptual_readiness_index: "conceptual_readiness",
  academic_problem_solving_readiness_index: "problem_solving_readiness",
  academic_practical_application_index: "practical_application",
  academic_learning_stability_index: "learning_stability",
  academic_feedback_and_adaptability_index: "feedback_adaptability",
};

/**
 * Reverse mapping: simplified_name -> database_index_name
 * For validation and lookup
 */
export const REVERSE_PSYCH_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(PSYCH_INDEX_MAP).map(([k, v]) => [v, k])
);

export const REVERSE_ACADEMIC_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(ACADEMIC_INDEX_MAP).map(([k, v]) => [v, k])
);




