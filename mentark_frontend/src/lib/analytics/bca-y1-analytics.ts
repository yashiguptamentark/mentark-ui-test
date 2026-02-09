/**
 * BCA YEAR-1 ANALYTICS ENGINE
 * 
 * Computes Year-1 foundation & programming readiness analytics for BCA students.
 * Focus: Programming foundation, problem-solving approach, learning orientation, early career signals.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BCAY1Signals {
  problem_decomposition: number;
  programming_logic_entry: number;
  analytical_handling: number;
  application_reasoning: number;
  systems_thinking: number;
  execution_endurance: number;
  // Common academic signals (if available)
  academic_execution_consistency?: number;
  academic_directional_clarity?: number;
  academic_confidence_stability?: number;
  academic_risk_appetite?: number;
  academic_constraint_sensitivity?: number;
  academic_motivation_source?: number;
  academic_opportunity_awareness?: number;
}

export interface BCAY1Indices {
  programming_foundation: number;
  problem_solving_approach: number;
  logical_thinking: number;
  systems_understanding: number;
  execution_consistency: number;
  learning_engagement: number;
  confidence_formation: number;
  exploration_readiness: number;
}

export type ProgrammingOrientation = 'structured' | 'exploratory' | 'mixed' | 'unclear';
export type LearningOrientation = 'active' | 'mixed' | 'passive';

export interface BCAY1Analytics {
  indices: BCAY1Indices;
  programming_orientation: ProgrammingOrientation;
  learning_orientation: LearningOrientation;
  career_path_signals: Record<string, number>;
  primary_insight: string;
  foundation_strength: string;
  problem_solving_style: string;
  systems_awareness: string;
  execution_pattern: string;
  exploration_comfort: string;
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

/**
 * Normalize signals to 0-1 scale
 */
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-1 foundation indices from signals
 * Year-1 weights: Focus on programming foundation patterns
 */
export function computeBCAY1Indices(signals: BCAY1Signals): BCAY1Indices {
  // Programming Foundation: Based on programming logic entry and problem decomposition
  const programmingFoundation = (
    (signals.programming_logic_entry || 0) * 0.5 +
    (signals.problem_decomposition || 0) * 0.5
  );
  
  // Problem Solving Approach: Based on problem decomposition and analytical handling
  const problemSolvingApproach = (
    (signals.problem_decomposition || 0) * 0.6 +
    (signals.analytical_handling || 0) * 0.4
  );
  
  // Logical Thinking: Based on programming logic entry and analytical handling
  const logicalThinking = (
    (signals.programming_logic_entry || 0) * 0.5 +
    (signals.analytical_handling || 0) * 0.5
  );
  
  // Systems Understanding: Based on systems thinking and application reasoning
  const systemsUnderstanding = (
    (signals.systems_thinking || 0) * 0.6 +
    (signals.application_reasoning || 0) * 0.4
  );
  
  // Execution Consistency: Based on execution endurance and academic execution consistency
  const executionConsistency = (
    (signals.execution_endurance || 0) * 0.7 +
    (signals.academic_execution_consistency || 0) * 0.3
  );
  
  // Learning Engagement: Based on motivation source and opportunity awareness
  const learningEngagement = (
    (signals.academic_motivation_source || 0) * 0.5 +
    (signals.academic_opportunity_awareness || 0) * 0.5
  );
  
  // Confidence Formation: Based on confidence stability
  const confidenceFormation = signals.academic_confidence_stability || 0;
  
  // Exploration Readiness: Based on opportunity awareness and risk appetite
  const explorationReadiness = (
    (signals.academic_opportunity_awareness || 0) * 0.6 +
    (signals.academic_risk_appetite || 0) * 0.4
  );
  
  return {
    programming_foundation: normalizeSignal(programmingFoundation),
    problem_solving_approach: normalizeSignal(problemSolvingApproach),
    logical_thinking: normalizeSignal(logicalThinking),
    systems_understanding: normalizeSignal(systemsUnderstanding),
    execution_consistency: normalizeSignal(executionConsistency),
    learning_engagement: normalizeSignal(learningEngagement),
    confidence_formation: normalizeSignal(confidenceFormation),
    exploration_readiness: normalizeSignal(explorationReadiness),
  };
}

/**
 * Compute programming orientation from indices
 */
export function computeProgrammingOrientation(indices: BCAY1Indices): ProgrammingOrientation {
  const structuredScore = (
    indices.programming_foundation * 0.4 +
    indices.problem_solving_approach * 0.3 +
    indices.logical_thinking * 0.3
  );
  
  const exploratoryScore = (
    indices.exploration_readiness * 0.5 +
    indices.learning_engagement * 0.3 +
    indices.systems_understanding * 0.2
  );
  
  if (structuredScore >= 0.7 && exploratoryScore < 0.5) {
    return 'structured';
  } else if (exploratoryScore >= 0.7 && structuredScore < 0.5) {
    return 'exploratory';
  } else if (structuredScore >= 0.5 && exploratoryScore >= 0.5) {
    return 'mixed';
  } else {
    return 'unclear';
  }
}

/**
 * Compute learning orientation from indices
 */
export function computeLearningOrientation(indices: BCAY1Indices): LearningOrientation {
  const engagementScore = (
    indices.learning_engagement * 0.5 +
    indices.exploration_readiness * 0.3 +
    indices.execution_consistency * 0.2
  );
  
  if (engagementScore >= 0.7) {
    return 'active';
  } else if (engagementScore >= 0.4) {
    return 'mixed';
  } else {
    return 'passive';
  }
}

/**
 * Compute career path signals from indices and signals
 */
export function computeCareerPathSignals(
  indices: BCAY1Indices,
  signals: BCAY1Signals
): Record<string, number> {
  return {
    software_development: (
      indices.programming_foundation * 0.4 +
      indices.problem_solving_approach * 0.3 +
      indices.logical_thinking * 0.3
    ),
    systems_administration: (
      indices.systems_understanding * 0.5 +
      indices.execution_consistency * 0.3 +
      indices.problem_solving_approach * 0.2
    ),
    database_management: (
      indices.systems_understanding * 0.4 +
      indices.logical_thinking * 0.3 +
      indices.programming_foundation * 0.3
    ),
    web_development: (
      indices.programming_foundation * 0.4 +
      indices.learning_engagement * 0.3 +
      indices.exploration_readiness * 0.3
    ),
    data_analytics: (
      (signals.analytical_handling || 0) * 0.4 +
      indices.problem_solving_approach * 0.3 +
      indices.logical_thinking * 0.3
    ),
    further_studies: (
      indices.learning_engagement * 0.5 +
      indices.exploration_readiness * 0.3 +
      indices.confidence_formation * 0.2
    ),
  };
}

/**
 * Compute primary insight from indices
 */
export function computePrimaryInsight(
  indices: BCAY1Indices,
  programmingOrientation: ProgrammingOrientation,
  learningOrientation: LearningOrientation
): string {
  if (indices.programming_foundation >= 0.7 && indices.problem_solving_approach >= 0.7) {
    return 'strong_foundation';
  } else if (indices.programming_foundation < 0.4) {
    return 'foundation_gap';
  } else if (indices.execution_consistency < 0.4) {
    return 'consistency_challenge';
  } else if (indices.learning_engagement >= 0.7 && learningOrientation === 'active') {
    return 'active_learner';
  } else if (programmingOrientation === 'unclear') {
    return 'orientation_uncertainty';
  } else {
    return 'developing_foundation';
  }
}

/**
 * Compute foundation strength description
 */
export function computeFoundationStrength(indices: BCAY1Indices): string {
  const avgScore = (
    indices.programming_foundation +
    indices.problem_solving_approach +
    indices.logical_thinking
  ) / 3;
  
  if (avgScore >= 0.7) {
    return 'strong_foundation';
  } else if (avgScore >= 0.5) {
    return 'moderate_foundation';
  } else {
    return 'developing_foundation';
  }
}

/**
 * Compute problem solving style description
 */
export function computeProblemSolvingStyle(indices: BCAY1Indices): string {
  if (indices.problem_solving_approach >= 0.7 && indices.logical_thinking >= 0.7) {
    return 'systematic_approach';
  } else if (indices.exploration_readiness >= 0.7) {
    return 'exploratory_approach';
  } else if (indices.problem_solving_approach < 0.4) {
    return 'needs_structure';
  } else {
    return 'mixed_approach';
  }
}

/**
 * Compute systems awareness description
 */
export function computeSystemsAwareness(indices: BCAY1Indices): string {
  if (indices.systems_understanding >= 0.7) {
    return 'strong_systems_awareness';
  } else if (indices.systems_understanding >= 0.5) {
    return 'developing_systems_awareness';
  } else {
    return 'limited_systems_awareness';
  }
}

/**
 * Compute execution pattern description
 */
export function computeExecutionPattern(indices: BCAY1Indices): string {
  if (indices.execution_consistency >= 0.7) {
    return 'consistent_execution';
  } else if (indices.execution_consistency >= 0.5) {
    return 'moderate_consistency';
  } else {
    return 'inconsistent_execution';
  }
}

/**
 * Compute exploration comfort description
 */
export function computeExplorationComfort(indices: BCAY1Indices): string {
  const explorationScore = (
    indices.exploration_readiness * 0.6 +
    indices.learning_engagement * 0.4
  );
  
  if (explorationScore >= 0.7) {
    return 'high_exploration_comfort';
  } else if (explorationScore >= 0.4) {
    return 'moderate_exploration_comfort';
  } else {
    return 'low_exploration_comfort';
  }
}

/**
 * Main analytics computation function
 */
export function computeBCAY1Analytics(
  signals: BCAY1Signals,
  userResponses?: Record<string, string | string[]>
): BCAY1Analytics {
  // Compute indices
  const indices = computeBCAY1Indices(signals);
  
  // Compute orientations
  const programmingOrientation = computeProgrammingOrientation(indices);
  const learningOrientation = computeLearningOrientation(indices);
  
  // Compute career path signals
  const careerPathSignals = computeCareerPathSignals(indices, signals);
  
  // Compute primary insight
  const primaryInsight = computePrimaryInsight(indices, programmingOrientation, learningOrientation);
  
  // Compute descriptive strings
  const foundationStrength = computeFoundationStrength(indices);
  const problemSolvingStyle = computeProblemSolvingStyle(indices);
  const systemsAwareness = computeSystemsAwareness(indices);
  const executionPattern = computeExecutionPattern(indices);
  const explorationComfort = computeExplorationComfort(indices);
  
  return {
    indices,
    programming_orientation: programmingOrientation,
    learning_orientation: learningOrientation,
    career_path_signals: careerPathSignals,
    primary_insight: primaryInsight,
    foundation_strength: foundationStrength,
    problem_solving_style: problemSolvingStyle,
    systems_awareness: systemsAwareness,
    execution_pattern: executionPattern,
    exploration_comfort: explorationComfort,
  };
}

