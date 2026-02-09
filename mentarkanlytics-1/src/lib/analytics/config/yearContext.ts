/**
 * Year-Specific Context Configuration
 * 
 * Defines presentation-level guidance for each academic year.
 * This only affects ordering, highlighting, and messaging - NOT data computation.
 */

export interface YearContextConfig {
  year: 1 | 2 | 3 | 4;
  emphasis: string;
  focusAreas: string[];
  priorityIndices?: string[]; // Which indices to highlight/prioritize
}

export const YEAR_CONTEXT_CONFIGS: Record<number, YearContextConfig> = {
  1: {
    year: 1,
    emphasis: "Learning & Adjustment",
    focusAreas: [
      "Building foundational learning habits",
      "Developing study strategies",
      "Understanding your learning style",
    ],
    priorityIndices: [
      "academic_learning_stability_index",
      "learning_adaptability_index",
      "stress_resilience_index",
    ],
  },
  2: {
    year: 2,
    emphasis: "Skill Awareness & Exposure",
    focusAreas: [
      "Exploring different academic areas",
      "Identifying strengths and preferences",
      "Building specialized knowledge",
    ],
    priorityIndices: [
      "academic_conceptual_readiness_index",
      "exploratory_thinking_index",
      "academic_problem_solving_readiness_index",
    ],
  },
  3: {
    year: 3,
    emphasis: "Refinement & Specialization",
    focusAreas: [
      "Deepening expertise in chosen areas",
      "Applying knowledge to complex problems",
      "Preparing for advanced coursework",
    ],
    priorityIndices: [
      "academic_problem_solving_readiness_index",
      "academic_practical_application_index",
      "analytical_thinking_index",
    ],
  },
  4: {
    year: 4,
    emphasis: "Readiness & Application",
    focusAreas: [
      "Demonstrating mastery of concepts",
      "Applying knowledge to real-world contexts",
      "Preparing for professional challenges",
    ],
    priorityIndices: [
      "academic_practical_application_index",
      "academic_feedback_and_adaptability_index",
      "decision_confidence_index",
    ],
  },
};

/**
 * Get year-specific context configuration
 */
export function getYearContext(year: 1 | 2 | 3 | 4): YearContextConfig {
  return YEAR_CONTEXT_CONFIGS[year] || YEAR_CONTEXT_CONFIGS[1];
}





