/**
 * Academic Analysis Calculation Weights
 * 
 * Defines optimal weights for combining academic signals with cognitive signals
 * to calculate subject-wise and concept-wise scores.
 * 
 * Weights are based on academic research and best practices for engineering education assessment.
 */

/**
 * Weights for calculating overall subject score
 * These combine academic readiness indices with cognitive capabilities
 */
export const SUBJECT_SCORE_WEIGHTS = {
  // Academic signals (70% total)
  academic_problem_solving_readiness_index: 0.30,  // Problem-solving is critical for engineering
  academic_conceptual_readiness_index: 0.25,       // Conceptual understanding is foundational
  academic_practical_application_index: 0.15,      // Application ability is important
  
  // Cognitive signals (30% total)
  decision_confidence_index: 0.10,                 // Confidence affects performance
  analytical_thinking_index: 0.10,                 // Analytical skills support learning
  cognitive_structuring_index: 0.10,               // Structured thinking helps comprehension
};

/**
 * Weights for calculating concept-level scores
 * Concept scores break down subject performance into specific areas
 */
export const CONCEPT_SCORE_WEIGHTS = {
  // Understanding score (based on conceptual readiness)
  understanding: {
    academic_conceptual_readiness_index: 0.40,
    academic_learning_stability_index: 0.30,
    learning_adaptability_index: 0.30,
  },
  
  // Problem-solving score (for concept application)
  problemSolving: {
    academic_problem_solving_readiness_index: 0.50,
    analytical_thinking_index: 0.30,
    cognitive_structuring_index: 0.20,
  },
  
  // Decision-making score (for concept selection and strategy)
  decisionMaking: {
    decision_confidence_index: 0.40,
    academic_problem_solving_readiness_index: 0.30,
    exploratory_thinking_index: 0.30,
  },
};

/**
 * Combined concept score weights
 * How to combine understanding, problem-solving, and decision-making
 */
export const COMBINED_CONCEPT_WEIGHTS = {
  understanding: 0.40,      // Understanding is foundational
  problemSolving: 0.40,     // Problem-solving is equally important
  decisionMaking: 0.20,     // Decision-making supports the other two
};

/**
 * Difficulty adjustment factors
 * Adjust scores based on concept/subject difficulty
 */
export const DIFFICULTY_ADJUSTMENTS = {
  beginner: 1.0,        // No adjustment
  intermediate: 0.95,   // Slight penalty for intermediate
  advanced: 0.90,       // More penalty for advanced
};

/**
 * Calculate weighted subject score from academic and cognitive indices
 */
export function calculateSubjectScore(
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>
): number {
  let score = 0;
  
  // Add academic signal contributions
  for (const [indexName, weight] of Object.entries(SUBJECT_SCORE_WEIGHTS)) {
    const value = academicIndices[indexName] || cognitiveIndices[indexName] || 0;
    score += value * weight;
  }
  
  // Ensure score is in [0, 1] range
  return Math.max(0, Math.min(1, score));
}

/**
 * Calculate concept understanding score
 */
export function calculateConceptUnderstanding(
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>
): number {
  let score = 0;
  const weights = CONCEPT_SCORE_WEIGHTS.understanding;
  
  for (const [indexName, weight] of Object.entries(weights)) {
    const value = academicIndices[indexName] || cognitiveIndices[indexName] || 0;
    score += value * weight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Calculate concept problem-solving score
 */
export function calculateConceptProblemSolving(
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>
): number {
  let score = 0;
  const weights = CONCEPT_SCORE_WEIGHTS.problemSolving;
  
  for (const [indexName, weight] of Object.entries(weights)) {
    const value = academicIndices[indexName] || cognitiveIndices[indexName] || 0;
    score += value * weight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Calculate concept decision-making score
 */
export function calculateConceptDecisionMaking(
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>
): number {
  let score = 0;
  const weights = CONCEPT_SCORE_WEIGHTS.decisionMaking;
  
  for (const [indexName, weight] of Object.entries(weights)) {
    const value = academicIndices[indexName] || cognitiveIndices[indexName] || 0;
    score += value * weight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Calculate combined concept score
 */
export function calculateCombinedConceptScore(
  understanding: number,
  problemSolving: number,
  decisionMaking: number,
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner'
): number {
  const combined = (
    understanding * COMBINED_CONCEPT_WEIGHTS.understanding +
    problemSolving * COMBINED_CONCEPT_WEIGHTS.problemSolving +
    decisionMaking * COMBINED_CONCEPT_WEIGHTS.decisionMaking
  );
  
  // Apply difficulty adjustment
  const adjustment = DIFFICULTY_ADJUSTMENTS[difficultyLevel];
  
  return Math.max(0, Math.min(1, combined * adjustment));
}

/**
 * Get readiness level from score
 */
export function getReadinessLevel(score: number): 'beginner' | 'working' | 'strong' {
  if (score >= 0.7) return 'strong';
  if (score >= 0.4) return 'working';
  return 'beginner';
}




