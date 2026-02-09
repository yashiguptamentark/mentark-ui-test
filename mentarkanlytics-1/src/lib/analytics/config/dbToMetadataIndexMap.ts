/**
 * Database to Metadata Index Name Mapping
 * 
 * Maps database index names (human-readable strings with spaces) to INDEX_METADATA keys (snake_case).
 * NO logic, NO calculations - pure static mapping.
 */

export const DB_TO_METADATA_INDEX_MAP: Record<string, string> = {
  // Cognitive Indices
  "Cognitive Structuring Index": "cognitive_structuring_index",
  "Exploratory Thinking Index": "exploratory_thinking_index",
  "Decision Confidence Index": "decision_confidence_index",
  "Stress Resilience Index": "stress_resilience_index",
  "Learning Adaptability Index": "learning_adaptability_index",
  "Pattern Recognition Index": "pattern_recognition_index",
  "Abstract Reasoning Index": "abstract_reasoning_index",
  "Creative Problem Solving Index": "creative_problem_solving_index",
  "Analytical Thinking Index": "analytical_thinking_index",
  "Metacognitive Awareness Index": "metacognitive_awareness_index",
  "Focus Sustainability Index": "focus_sustainability_index",
  "Motivation Stability Index": "motivation_stability_index",
  "Emotional Recovery Index": "emotional_recovery_index",
  "Risk Navigation Index": "risk_navigation_index",
  "Communication Expression Index": "communication_expression_index",
  
  // Academic Indices (these use snake_case in DB already, but mapping for consistency)
  "academic_conceptual_readiness_index": "academic_conceptual_readiness_index",
  "academic_problem_solving_readiness_index": "academic_problem_solving_readiness_index",
  "academic_learning_stability_index": "academic_learning_stability_index",
  "academic_practical_application_index": "academic_practical_application_index",
  "academic_feedback_and_adaptability_index": "academic_feedback_and_adaptability_index",
};








