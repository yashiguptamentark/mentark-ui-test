/**
 * ENGINEERING YEAR 1 ANALYTICS ENGINE
 * 
 * Computes Year 1 analytics for Engineering students (CSE, ME, ECE, EE).
 * Works with generic cognitive and academic indices from /api/analytics/page1
 * 
 * Year 1 Focus: Foundation building, exploration, adjustment, learning habits
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface EngineeringY1Signals {
  // Academic indices (from /api/analytics/page1)
  academic_readiness_index: number;
  conceptual_integration_index: number;
  problem_solving_flexibility_index: number;
  learning_stability_index: number;
  subject_mastery_index: number;
  
  // Cognitive indices (from /api/analytics/page1)
  cognitive_structuring_index: number;
  cognitive_flexibility_index: number;
  cognitive_depth_index: number;
  cognitive_speed_index: number;
  cognitive_persistence_index: number;
}

export interface EngineeringY1Analytics {
  indices: {
    academic_readiness: number;
    conceptual_integration: number;
    problem_solving: number;
    learning_stability: number;
    subject_mastery: number;
    cognitive_structuring: number;
    cognitive_flexibility: number;
    cognitive_depth: number;
    cognitive_speed: number;
    cognitive_persistence: number;
  };
  
  foundation_readiness: {
    score: number;
    band: 'strong' | 'building' | 'needs_work';
    priority_areas: string[];
    strengths: string[];
  };
  
  learning_adaptation: {
    score: number;
    band: 'advanced' | 'developing' | 'foundational';
    learning_style: 'conceptual' | 'experimental' | 'practice_driven' | 'balanced';
    recommendations: string[];
  };
  
  exploration_readiness: {
    score: number;
    band: 'high' | 'moderate' | 'low';
    branch_interest_clarity: number;
    career_awareness: number;
  };
  
  adjustment_status: {
    rhythm: 'settling_in' | 'still_adjusting' | 'overwhelmed';
    confidence_level: 'high' | 'moderate' | 'low';
    stress_management: 'effective' | 'moderate' | 'struggling';
  };
  
  early_career_signals: Array<{
    signal_id: string;
    name: string;
    score: number;
    interpretation: string;
  }>;
  
  primary_insight: {
    category: string;
    message: string;
    priority: 'high' | 'medium' | 'low';
  };
}

/**
 * Compute Engineering Year 1 analytics from generic indices
 */
export function computeEngineeringY1Analytics(
  signals: EngineeringY1Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE'
): EngineeringY1Analytics {
  // Extract indices from signals
  const indices = {
    academic_readiness: signals.academic_readiness_index || 0,
    conceptual_integration: signals.conceptual_integration_index || 0,
    problem_solving: signals.problem_solving_flexibility_index || 0,
    learning_stability: signals.learning_stability_index || 0,
    subject_mastery: signals.subject_mastery_index || 0,
    cognitive_structuring: signals.cognitive_structuring_index || 0,
    cognitive_flexibility: signals.cognitive_flexibility_index || 0,
    cognitive_depth: signals.cognitive_depth_index || 0,
    cognitive_speed: signals.cognitive_speed_index || 0,
    cognitive_persistence: signals.cognitive_persistence_index || 0,
  };
  
  // Compute foundation readiness
  const foundationReadiness = computeFoundationReadiness(indices);
  
  // Compute learning adaptation
  const learningAdaptation = computeLearningAdaptation(indices);
  
  // Compute exploration readiness
  const explorationReadiness = computeExplorationReadiness(indices);
  
  // Compute adjustment status
  const adjustmentStatus = computeAdjustmentStatus(indices);
  
  // Compute early career signals
  const earlyCareerSignals = computeEarlyCareerSignals(indices, branch);
  
  // Identify primary insight
  const primaryInsight = identifyPrimaryInsight(indices, foundationReadiness, adjustmentStatus);
  
  return {
    indices,
    foundation_readiness: foundationReadiness,
    learning_adaptation: learningAdaptation,
    exploration_readiness: explorationReadiness,
    adjustment_status: adjustmentStatus,
    early_career_signals: earlyCareerSignals,
    primary_insight: primaryInsight,
  };
}

/**
 * Compute foundation readiness
 */
function computeFoundationReadiness(
  indices: EngineeringY1Analytics['indices']
): EngineeringY1Analytics['foundation_readiness'] {
  const score = (
    indices.academic_readiness * 0.3 +
    indices.learning_stability * 0.3 +
    indices.conceptual_integration * 0.2 +
    indices.subject_mastery * 0.2
  );
  
  let band: 'strong' | 'building' | 'needs_work';
  if (score >= 0.7) band = 'strong';
  else if (score >= 0.5) band = 'building';
  else band = 'needs_work';
  
  const priorityAreas: string[] = [];
  const strengths: string[] = [];
  
  if (indices.academic_readiness < 0.5) {
    priorityAreas.push('Build stronger academic foundation');
  } else {
    strengths.push('Strong academic readiness');
  }
  
  if (indices.learning_stability < 0.5) {
    priorityAreas.push('Develop consistent learning habits');
  } else {
    strengths.push('Stable learning patterns');
  }
  
  if (indices.conceptual_integration < 0.5) {
    priorityAreas.push('Improve concept integration');
  } else {
    strengths.push('Good conceptual understanding');
  }
  
  return {
    score,
    band,
    priority_areas: priorityAreas,
    strengths: strengths.length > 0 ? strengths : ['Building foundation'],
  };
}

/**
 * Compute learning adaptation
 */
function computeLearningAdaptation(
  indices: EngineeringY1Analytics['indices']
): EngineeringY1Analytics['learning_adaptation'] {
  const score = (
    indices.cognitive_flexibility * 0.3 +
    indices.cognitive_persistence * 0.3 +
    indices.learning_stability * 0.2 +
    indices.problem_solving * 0.2
  );
  
  let band: 'advanced' | 'developing' | 'foundational';
  if (score >= 0.7) band = 'advanced';
  else if (score >= 0.5) band = 'developing';
  else band = 'foundational';
  
  // Determine learning style
  const conceptualScore = indices.cognitive_depth + indices.conceptual_integration;
  const experimentalScore = indices.cognitive_flexibility + indices.problem_solving;
  const practiceScore = indices.cognitive_persistence + indices.learning_stability;
  
  let learningStyle: 'conceptual' | 'experimental' | 'practice_driven' | 'balanced';
  if (conceptualScore > experimentalScore && conceptualScore > practiceScore) {
    learningStyle = 'conceptual';
  } else if (experimentalScore > practiceScore) {
    learningStyle = 'experimental';
  } else if (practiceScore > conceptualScore && practiceScore > experimentalScore) {
    learningStyle = 'practice_driven';
  } else {
    learningStyle = 'balanced';
  }
  
  const recommendations: string[] = [];
  if (indices.cognitive_flexibility < 0.5) {
    recommendations.push('Try different learning approaches');
  }
  if (indices.cognitive_persistence < 0.5) {
    recommendations.push('Build persistence through regular practice');
  }
  if (indices.learning_stability < 0.5) {
    recommendations.push('Establish consistent study routines');
  }
  
  return {
    score,
    band,
    learning_style: learningStyle,
    recommendations: recommendations.length > 0 ? recommendations : ['Continue current approach'],
  };
}

/**
 * Compute exploration readiness
 */
function computeExplorationReadiness(
  indices: EngineeringY1Analytics['indices']
): EngineeringY1Analytics['exploration_readiness'] {
  const score = (
    indices.cognitive_flexibility * 0.4 +
    indices.cognitive_speed * 0.3 +
    indices.academic_readiness * 0.3
  );
  
  let band: 'high' | 'moderate' | 'low';
  if (score >= 0.7) band = 'high';
  else if (score >= 0.5) band = 'moderate';
  else band = 'low';
  
  const branchInterestClarity = indices.cognitive_structuring;
  const careerAwareness = indices.academic_readiness;
  
  return {
    score,
    band,
    branch_interest_clarity: branchInterestClarity,
    career_awareness: careerAwareness,
  };
}

/**
 * Compute adjustment status
 */
function computeAdjustmentStatus(
  indices: EngineeringY1Analytics['indices']
): EngineeringY1Analytics['adjustment_status'] {
  const adjustmentScore = (
    indices.learning_stability * 0.4 +
    indices.cognitive_persistence * 0.3 +
    indices.academic_readiness * 0.3
  );
  
  let rhythm: 'settling_in' | 'still_adjusting' | 'overwhelmed';
  if (adjustmentScore >= 0.7) rhythm = 'settling_in';
  else if (adjustmentScore >= 0.5) rhythm = 'still_adjusting';
  else rhythm = 'overwhelmed';
  
  const confidenceLevel = indices.cognitive_persistence;
  let confidence: 'high' | 'moderate' | 'low';
  if (confidenceLevel >= 0.7) confidence = 'high';
  else if (confidenceLevel >= 0.5) confidence = 'moderate';
  else confidence = 'low';
  
  const stressScore = 1 - indices.learning_stability;
  let stressManagement: 'effective' | 'moderate' | 'struggling';
  if (stressScore < 0.3) stressManagement = 'effective';
  else if (stressScore < 0.5) stressManagement = 'moderate';
  else stressManagement = 'struggling';
  
  return {
    rhythm,
    confidence_level: confidence,
    stress_management: stressManagement,
  };
}

/**
 * Compute early career signals
 */
function computeEarlyCareerSignals(
  indices: EngineeringY1Analytics['indices'],
  branch: 'CSE' | 'ME' | 'ECE' | 'EE'
): EngineeringY1Analytics['early_career_signals'] {
  const signals: EngineeringY1Analytics['early_career_signals'] = [];
  
  // Technical interest signal
  signals.push({
    signal_id: 'technical_interest',
    name: 'Technical Interest',
    score: indices.academic_readiness,
    interpretation: indices.academic_readiness > 0.7 
      ? 'Strong interest in technical subjects'
      : indices.academic_readiness > 0.5
      ? 'Moderate technical interest'
      : 'Technical interest needs development',
  });
  
  // Problem-solving signal
  signals.push({
    signal_id: 'problem_solving',
    name: 'Problem-Solving Aptitude',
    score: indices.problem_solving,
    interpretation: indices.problem_solving > 0.7
      ? 'Strong problem-solving skills'
      : indices.problem_solving > 0.5
      ? 'Developing problem-solving skills'
      : 'Problem-solving needs practice',
  });
  
  // Learning adaptability signal
  signals.push({
    signal_id: 'learning_adaptability',
    name: 'Learning Adaptability',
    score: indices.cognitive_flexibility,
    interpretation: indices.cognitive_flexibility > 0.7
      ? 'Highly adaptable learner'
      : indices.cognitive_flexibility > 0.5
      ? 'Moderately adaptable'
      : 'Learning adaptability needs improvement',
  });
  
  // Persistence signal
  signals.push({
    signal_id: 'persistence',
    name: 'Learning Persistence',
    score: indices.cognitive_persistence,
    interpretation: indices.cognitive_persistence > 0.7
      ? 'Strong persistence and resilience'
      : indices.cognitive_persistence > 0.5
      ? 'Moderate persistence'
      : 'Persistence needs development',
  });
  
  return signals;
}

/**
 * Identify primary insight
 */
function identifyPrimaryInsight(
  indices: EngineeringY1Analytics['indices'],
  foundationReadiness: EngineeringY1Analytics['foundation_readiness'],
  adjustmentStatus: EngineeringY1Analytics['adjustment_status']
): EngineeringY1Analytics['primary_insight'] {
  // Priority 1: Adjustment issues
  if (adjustmentStatus.rhythm === 'overwhelmed') {
    return {
      category: 'Adjustment Support',
      message: 'You may be feeling overwhelmed. Focus on building consistent study habits and managing workload effectively.',
      priority: 'high',
    };
  }
  
  // Priority 2: Foundation gaps
  if (foundationReadiness.band === 'needs_work') {
    return {
      category: 'Foundation Building',
      message: 'Focus on strengthening your academic foundation. Consistent practice and concept clarity will help.',
      priority: 'high',
    };
  }
  
  // Priority 3: Learning adaptation
  if (indices.learning_stability < 0.5) {
    return {
      category: 'Learning Habits',
      message: 'Develop consistent learning routines. Stability in your study approach will improve outcomes.',
      priority: 'medium',
    };
  }
  
  // Default: Positive reinforcement
  return {
    category: 'Foundation Building',
    message: 'You\'re building a strong foundation. Continue exploring different areas and developing your skills.',
    priority: 'low',
  };
}
