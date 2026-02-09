/**
 * BBA YEAR-1 ANALYTICS ENGINE
 * 
 * Computes Year-1 foundation & adjustment analytics for BBA students.
 * Focus: Foundation formation, adjustment rhythm, learning orientation, early career signals.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BBAY1Signals {
  academic_execution_consistency: number;
  academic_directional_clarity: number;
  academic_confidence_stability: number;
  academic_risk_appetite: number;
  academic_constraint_sensitivity: number;
  academic_motivation_source: number;
  academic_analytical_operational_fit: number;
  academic_opportunity_awareness: number;
}

export interface BBAY1Indices {
  routine_formation: number;
  learning_engagement: number;
  consistency_seed: number;
  autonomy_comfort: number;
  confidence_formation: number;
  curiosity_openness: number;
  reflection_habit: number;
  exploration_readiness: number;
}

export type AdjustmentRhythm = 'settling_in' | 'still_adjusting' | 'overwhelmed';
export type LearningOrientation = 'active' | 'mixed' | 'passive';
export type AlignmentLevel = 'strong' | 'moderate' | 'exploratory';

export type BBAY1CareerPathId = 
  | 'corporate_management'
  | 'marketing_brand_roles'
  | 'sales_growth'
  | 'consulting_advisory'
  | 'startup_early_stage'
  | 'operations_program_mgmt'
  | 'hr_management'
  | 'safe_corporate';

export interface BBAY1CareerPathResult {
  path_id: BBAY1CareerPathId;
  fit_score: number;
  alignment: AlignmentLevel;
  blocked: boolean;
  why_fit: string[];
  what_demands: string[];
  what_to_watch: string[];
}

export interface BBAY1Analytics {
  indices: BBAY1Indices;
  adjustment_rhythm: AdjustmentRhythm;
  learning_orientation: LearningOrientation;
  career_path_signals: Record<string, number>;
  career_paths: BBAY1CareerPathResult[];
  primary_insight: string;
  habit_seeds: string;
  exploration_comfort: string;
  confidence_formation: string; // Description string, not the index
  interest_diversity: string;
  engagement_readiness: string;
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
 * Year-1 weights: Focus on foundation formation patterns
 */
export function computeBBAY1Indices(signals: BBAY1Signals): BBAY1Indices {
  // Routine Formation: Based on execution consistency and directional clarity
  const routineFormation = (
    signals.academic_execution_consistency * 0.6 +
    signals.academic_directional_clarity * 0.4
  );
  
  // Learning Engagement: Based on motivation source and opportunity awareness
  const learningEngagement = (
    signals.academic_motivation_source * 0.5 +
    signals.academic_opportunity_awareness * 0.5
  );
  
  // Consistency Seed: Based on execution consistency
  const consistencySeed = signals.academic_execution_consistency;
  
  // Autonomy Comfort: Based on confidence stability and risk appetite
  const autonomyComfort = (
    signals.academic_confidence_stability * 0.6 +
    signals.academic_risk_appetite * 0.4
  );
  
  // Confidence Formation: Based on confidence stability
  const confidenceFormation = signals.academic_confidence_stability;
  
  // Curiosity Openness: Based on opportunity awareness and risk appetite
  const curiosityOpenness = (
    signals.academic_opportunity_awareness * 0.6 +
    signals.academic_risk_appetite * 0.4
  );
  
  // Reflection Habit: Based on directional clarity and analytical fit
  const reflectionHabit = (
    signals.academic_directional_clarity * 0.7 +
    signals.academic_analytical_operational_fit * 0.3
  );
  
  // Exploration Readiness: Based on opportunity awareness, risk appetite, and motivation
  const explorationReadiness = (
    signals.academic_opportunity_awareness * 0.4 +
    signals.academic_risk_appetite * 0.3 +
    signals.academic_motivation_source * 0.3
  );
  
  return {
    routine_formation: normalizeSignal(routineFormation),
    learning_engagement: normalizeSignal(learningEngagement),
    consistency_seed: normalizeSignal(consistencySeed),
    autonomy_comfort: normalizeSignal(autonomyComfort),
    confidence_formation: normalizeSignal(confidenceFormation),
    curiosity_openness: normalizeSignal(curiosityOpenness),
    reflection_habit: normalizeSignal(reflectionHabit),
    exploration_readiness: normalizeSignal(explorationReadiness),
  };
}

/**
 * Compute adjustment rhythm based on indices
 */
export function computeAdjustmentRhythm(indices: BBAY1Indices): AdjustmentRhythm {
  const avgScore = (
    indices.routine_formation +
    indices.learning_engagement +
    indices.confidence_formation
  ) / 3;
  
  if (avgScore >= 0.7) {
    return 'settling_in';
  } else if (avgScore >= 0.4) {
    return 'still_adjusting';
  } else {
    return 'overwhelmed';
  }
}

/**
 * Compute learning orientation based on indices
 */
export function computeLearningOrientation(indices: BBAY1Indices): LearningOrientation {
  const engagementScore = (
    indices.learning_engagement * 0.5 +
    indices.curiosity_openness * 0.3 +
    indices.exploration_readiness * 0.2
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
 * Get blocker signals for each career path
 */
function getPathBlockers(pathId: BBAY1CareerPathId): (keyof BBAY1Indices | keyof BBAY1Signals)[] {
  const blockers: Record<BBAY1CareerPathId, (keyof BBAY1Indices | keyof BBAY1Signals)[]> = {
    corporate_management: ['autonomy_comfort'], // High autonomy preference blocks corporate structure
    marketing_brand_roles: [], // No strong blockers
    sales_growth: ['confidence_formation'], // Low confidence blocks sales
    consulting_advisory: ['reflection_habit', 'academic_analytical_operational_fit'], // Low analytical blocks consulting
    startup_early_stage: ['academic_risk_appetite', 'autonomy_comfort'], // Low risk appetite and autonomy block startup
    operations_program_mgmt: ['routine_formation'], // Low routine blocks operations
    hr_management: ['learning_engagement'], // Low engagement blocks HR
    safe_corporate: ['academic_risk_appetite'], // High risk appetite blocks safe corporate
  };
  
  return blockers[pathId] || [];
}

/**
 * Check if a path is blocked based on indices and signals
 */
function isPathBlocked(
  pathId: BBAY1CareerPathId,
  indices: BBAY1Indices,
  signals: BBAY1Signals
): boolean {
  const blockers = getPathBlockers(pathId);
  
  for (const blocker of blockers) {
    let value: number;
    
    if (blocker in indices) {
      value = indices[blocker as keyof BBAY1Indices];
    } else {
      value = normalizeSignal(signals[blocker as keyof BBAY1Signals]);
    }
    
    // Block if value is very low (< 0.3)
    if (value < 0.3) {
      return true;
    }
  }
  
  return false;
}

/**
 * Get why_fit reasons for a path
 */
function getWhyFit(
  pathId: BBAY1CareerPathId,
  indices: BBAY1Indices,
  signals: BBAY1Signals
): string[] {
  const reasons: string[] = [];
  
  switch (pathId) {
    case 'corporate_management':
      if (indices.routine_formation >= 0.6) reasons.push('Strong routine formation supports structured corporate environments');
      if (indices.confidence_formation >= 0.6) reasons.push('Growing confidence helps in corporate leadership roles');
      if (normalizeSignal(signals.academic_analytical_operational_fit) >= 0.6) reasons.push('Analytical thinking aligns with corporate problem-solving');
      break;
    case 'marketing_brand_roles':
      if (indices.curiosity_openness >= 0.6) reasons.push('High curiosity supports creative marketing exploration');
      if (indices.exploration_readiness >= 0.6) reasons.push('Exploration readiness helps in dynamic marketing environments');
      if (normalizeSignal(signals.academic_opportunity_awareness) >= 0.6) reasons.push('Opportunity awareness aligns with marketing opportunities');
      break;
    case 'sales_growth':
      if (indices.confidence_formation >= 0.6) reasons.push('Confidence formation supports client-facing sales roles');
      if (indices.autonomy_comfort >= 0.6) reasons.push('Autonomy comfort helps in independent sales work');
      if (normalizeSignal(signals.academic_risk_appetite) >= 0.6) reasons.push('Risk appetite aligns with performance-based sales');
      break;
    case 'consulting_advisory':
      if (indices.reflection_habit >= 0.6) reasons.push('Reflection habit supports analytical consulting work');
      if (normalizeSignal(signals.academic_analytical_operational_fit) >= 0.6) reasons.push('Analytical fit aligns with consulting problem-solving');
      if (normalizeSignal(signals.academic_directional_clarity) >= 0.6) reasons.push('Directional clarity helps in strategic consulting');
      break;
    case 'startup_early_stage':
      if (indices.autonomy_comfort >= 0.6) reasons.push('Autonomy comfort supports startup independence');
      if (indices.exploration_readiness >= 0.6) reasons.push('Exploration readiness helps in fast-paced startup environments');
      if (normalizeSignal(signals.academic_risk_appetite) >= 0.6) reasons.push('Risk appetite aligns with startup uncertainty');
      break;
    case 'operations_program_mgmt':
      if (indices.routine_formation >= 0.6) reasons.push('Strong routine formation supports operations management');
      if (indices.consistency_seed >= 0.6) reasons.push('Consistency seed helps in process-oriented operations');
      if (normalizeSignal(signals.academic_execution_consistency) >= 0.6) reasons.push('Execution consistency aligns with operations demands');
      break;
    case 'hr_management':
      if (indices.learning_engagement >= 0.6) reasons.push('Learning engagement supports HR development focus');
      if (indices.reflection_habit >= 0.6) reasons.push('Reflection habit helps in understanding people dynamics');
      if (indices.confidence_formation >= 0.6) reasons.push('Confidence formation supports HR communication');
      break;
    case 'safe_corporate':
      if (indices.routine_formation >= 0.6) reasons.push('Routine formation supports stable corporate environments');
      if (indices.consistency_seed >= 0.6) reasons.push('Consistency seed aligns with predictable corporate roles');
      if (normalizeSignal(signals.academic_risk_appetite) < 0.4) reasons.push('Lower risk appetite aligns with stable corporate paths');
      break;
  }
  
  return reasons.length > 0 ? reasons : ['Your profile shows exploratory fit with this path. Continue exploring to build clarity.'];
}

/**
 * Get what_to_watch warnings for a path
 */
function getWhatToWatch(
  pathId: BBAY1CareerPathId,
  indices: BBAY1Indices,
  signals: BBAY1Signals
): string[] {
  const warnings: string[] = [];
  
  switch (pathId) {
    case 'corporate_management':
      if (indices.autonomy_comfort < 0.4) warnings.push('Corporate environments may feel restrictive if you prefer high autonomy');
      if (indices.routine_formation < 0.4) warnings.push('Corporate roles require consistent routines and discipline');
      break;
    case 'marketing_brand_roles':
      if (normalizeSignal(signals.academic_opportunity_awareness) < 0.4) warnings.push('Marketing requires staying aware of trends and opportunities');
      if (indices.curiosity_openness < 0.4) warnings.push('Marketing benefits from curiosity and creative exploration');
      break;
    case 'sales_growth':
      if (indices.confidence_formation < 0.4) warnings.push('Sales roles require confidence in client interactions');
      if (normalizeSignal(signals.academic_risk_appetite) < 0.4) warnings.push('Sales often involves performance-based risk and uncertainty');
      break;
    case 'consulting_advisory':
      if (indices.reflection_habit < 0.4) warnings.push('Consulting requires deep analytical reflection');
      if (normalizeSignal(signals.academic_analytical_operational_fit) < 0.4) warnings.push('Consulting demands strong analytical thinking');
      break;
    case 'startup_early_stage':
      if (normalizeSignal(signals.academic_risk_appetite) < 0.4) warnings.push('Startups involve significant financial and career risk');
      if (indices.autonomy_comfort < 0.4) warnings.push('Startups require high autonomy and independent work');
      break;
    case 'operations_program_mgmt':
      if (indices.routine_formation < 0.4) warnings.push('Operations roles require strong routine and process discipline');
      if (indices.consistency_seed < 0.4) warnings.push('Operations management demands consistent execution');
      break;
    case 'hr_management':
      if (indices.learning_engagement < 0.4) warnings.push('HR requires engagement with people development and learning');
      if (indices.reflection_habit < 0.4) warnings.push('HR benefits from reflection on people dynamics');
      break;
    case 'safe_corporate':
      if (normalizeSignal(signals.academic_risk_appetite) >= 0.7) warnings.push('Safe corporate paths may feel limiting if you prefer risk and growth');
      if (indices.exploration_readiness >= 0.7) warnings.push('Stable corporate roles may feel restrictive if you prefer exploration');
      break;
  }
  
  return warnings;
}

/**
 * Determine alignment level from fit score
 */
function determineAlignment(fitScore: number, blocked: boolean): AlignmentLevel {
  if (blocked) return 'exploratory';
  if (fitScore >= 0.7) return 'strong';
  if (fitScore >= 0.5) return 'moderate';
  return 'exploratory';
}

/**
 * Compute career path results with alignment, blockers, and structured content
 */
export function computeCareerPathResults(
  indices: BBAY1Indices,
  signals: BBAY1Signals
): BBAY1CareerPathResult[] {
  const careerPaths: BBAY1CareerPathId[] = [
    'corporate_management',
    'marketing_brand_roles',
    'sales_growth',
    'consulting_advisory',
    'startup_early_stage',
    'operations_program_mgmt',
    'hr_management',
    'safe_corporate',
  ];
  
  const results: BBAY1CareerPathResult[] = [];
  
  for (const pathId of careerPaths) {
    let fitScore = 0;
    
    // Calculate fit score (same logic as before)
    if (pathId === 'corporate_management') {
      fitScore = (
        indices.routine_formation * 0.3 +
        indices.confidence_formation * 0.3 +
        normalizeSignal(signals.academic_analytical_operational_fit) * 0.4
      );
    } else if (pathId === 'marketing_brand_roles') {
      fitScore = (
        indices.curiosity_openness * 0.4 +
        indices.exploration_readiness * 0.3 +
        normalizeSignal(signals.academic_opportunity_awareness) * 0.3
      );
    } else if (pathId === 'sales_growth') {
      fitScore = (
        indices.confidence_formation * 0.4 +
        indices.autonomy_comfort * 0.3 +
        normalizeSignal(signals.academic_risk_appetite) * 0.3
      );
    } else if (pathId === 'consulting_advisory') {
      fitScore = (
        indices.reflection_habit * 0.4 +
        normalizeSignal(signals.academic_analytical_operational_fit) * 0.4 +
        normalizeSignal(signals.academic_directional_clarity) * 0.2
      );
    } else if (pathId === 'startup_early_stage') {
      fitScore = (
        indices.autonomy_comfort * 0.4 +
        indices.exploration_readiness * 0.3 +
        normalizeSignal(signals.academic_risk_appetite) * 0.3
      );
    } else if (pathId === 'operations_program_mgmt') {
      fitScore = (
        indices.routine_formation * 0.5 +
        indices.consistency_seed * 0.3 +
        normalizeSignal(signals.academic_execution_consistency) * 0.2
      );
    } else if (pathId === 'hr_management') {
      fitScore = (
        indices.learning_engagement * 0.4 +
        indices.reflection_habit * 0.3 +
        indices.confidence_formation * 0.3
      );
    } else if (pathId === 'safe_corporate') {
      fitScore = (
        indices.routine_formation * 0.4 +
        indices.consistency_seed * 0.4 +
        (1 - normalizeSignal(signals.academic_risk_appetite)) * 0.2
      );
    }
    
    fitScore = Math.max(0, Math.min(1, fitScore));
    
    // Check blockers
    const blocked = isPathBlocked(pathId, indices, signals);
    
    // Determine alignment
    const alignment = determineAlignment(fitScore, blocked);
    
    // Get structured content
    const whyFit = getWhyFit(pathId, indices, signals);
    const whatToWatch = getWhatToWatch(pathId, indices, signals);
    
    results.push({
      path_id: pathId,
      fit_score: fitScore,
      alignment,
      blocked,
      why_fit: whyFit,
      what_demands: getPathDemands(pathId),
      what_to_watch: whatToWatch,
    });
  }
  
  // Sort by fit score (descending)
  results.sort((a, b) => b.fit_score - a.fit_score);
  
  return results;
}

/**
 * Get what_demands requirements for each path
 */
function getPathDemands(pathId: BBAY1CareerPathId): string[] {
  const demands: Record<BBAY1CareerPathId, string[]> = {
    corporate_management: [
      'Build consistent routines and discipline',
      'Develop analytical and problem-solving skills',
      'Explore corporate internships and business exposure',
      'Build confidence in structured environments',
    ],
    marketing_brand_roles: [
      'Explore creative projects and content creation',
      'Develop curiosity about consumer behavior',
      'Build portfolio of marketing-related work',
      'Stay aware of trends and opportunities',
    ],
    sales_growth: [
      'Build confidence in client interactions',
      'Develop comfort with risk and uncertainty',
      'Explore sales internships or projects',
      'Build autonomy and independent work skills',
    ],
    consulting_advisory: [
      'Develop analytical and reflection habits',
      'Build problem-solving and strategic thinking',
      'Explore case studies and business analysis',
      'Develop clear directional thinking',
    ],
    startup_early_stage: [
      'Build comfort with risk and uncertainty',
      'Develop autonomy and independent initiative',
      'Explore startup internships or projects',
      'Build exploration and adaptability skills',
    ],
    operations_program_mgmt: [
      'Build strong routines and consistency',
      'Develop process-oriented thinking',
      'Explore operations internships or projects',
      'Build execution and discipline skills',
    ],
    hr_management: [
      'Develop learning engagement and curiosity',
      'Build reflection habits about people dynamics',
      'Explore HR-related internships or projects',
      'Build confidence in people interactions',
    ],
    safe_corporate: [
      'Build consistent routines and stability',
      'Develop comfort with structured environments',
      'Explore corporate internships in stable roles',
      'Build consistency and reliability',
    ],
  };
  
  return demands[pathId] || [];
}

/**
 * Compute career path signals (backward compatibility - returns old format)
 */
export function computeCareerPathSignals(
  indices: BBAY1Indices,
  signals: BBAY1Signals
): Record<string, number> {
  const results = computeCareerPathResults(indices, signals);
  const pathSignals: Record<string, number> = {};
  
  for (const result of results) {
    pathSignals[result.path_id] = result.fit_score;
  }
  
  return pathSignals;
}

/**
 * Compute primary insight based on indices and adjustment pattern
 */
export function computePrimaryInsight(
  indices: BBAY1Indices,
  adjustmentRhythm: AdjustmentRhythm,
  learningOrientation: LearningOrientation
): string {
  // High routine + high engagement = strong foundation
  if (indices.routine_formation >= 0.7 && indices.learning_engagement >= 0.7) {
    return 'strong_foundation_forming';
  }
  
  // Low routine + low confidence = adjustment challenges
  if (indices.routine_formation < 0.4 && indices.confidence_formation < 0.4) {
    return 'adjustment_challenges';
  }
  
  // High exploration + high curiosity = exploration phase
  if (indices.exploration_readiness >= 0.7 && indices.curiosity_openness >= 0.7) {
    return 'exploration_phase';
  }
  
  // High reflection + high autonomy = independent learner
  if (indices.reflection_habit >= 0.7 && indices.autonomy_comfort >= 0.7) {
    return 'independent_learner';
  }
  
  // Mixed patterns = developing foundation
  return 'developing_foundation';
}

/**
 * Compute habit seeds description
 */
export function computeHabitSeeds(indices: BBAY1Indices): string {
  if (indices.routine_formation >= 0.7 && indices.consistency_seed >= 0.7) {
    return 'strong_habit_seeds';
  } else if (indices.routine_formation >= 0.5) {
    return 'habit_seeds_forming';
  } else {
    return 'habit_seeds_early';
  }
}

/**
 * Compute exploration comfort
 */
export function computeExplorationComfort(indices: BBAY1Indices): string {
  const explorationScore = (indices.curiosity_openness + indices.exploration_readiness) / 2;
  
  if (explorationScore >= 0.7) {
    return 'high_exploration_comfort';
  } else if (explorationScore >= 0.4) {
    return 'moderate_exploration_comfort';
  } else {
    return 'low_exploration_comfort';
  }
}

/**
 * Compute confidence formation description
 */
export function computeConfidenceFormationDesc(indices: BBAY1Indices): string {
  if (indices.confidence_formation >= 0.7) {
    return 'confidence_stable';
  } else if (indices.confidence_formation >= 0.4) {
    return 'confidence_forming';
  } else {
    return 'confidence_developing';
  }
}

/**
 * Compute interest diversity
 */
export function computeInterestDiversity(indices: BBAY1Indices): string {
  const diversityScore = (
    indices.curiosity_openness * 0.5 +
    indices.exploration_readiness * 0.5
  );
  
  if (diversityScore >= 0.7) {
    return 'high_interest_diversity';
  } else if (diversityScore >= 0.4) {
    return 'moderate_interest_diversity';
  } else {
    return 'focused_interests';
  }
}

/**
 * Compute engagement readiness
 */
export function computeEngagementReadiness(indices: BBAY1Indices): string {
  const readinessScore = (
    indices.learning_engagement * 0.5 +
    indices.exploration_readiness * 0.3 +
    indices.confidence_formation * 0.2
  );
  
  if (readinessScore >= 0.7) {
    return 'high_engagement_readiness';
  } else if (readinessScore >= 0.4) {
    return 'moderate_engagement_readiness';
  } else {
    return 'developing_engagement';
  }
}

/**
 * Main analytics computation function
 */
export function computeBBAY1Analytics(
  signals: BBAY1Signals,
  userResponses?: Record<string, string | string[]>
): BBAY1Analytics {
  // #region agent log
  fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba-y1-analytics.ts:368',message:'computeBBAY1Analytics entry',data:{signals,userResponsesCount:userResponses?Object.keys(userResponses).length:0},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
  
  const indices = computeBBAY1Indices(signals);
  // #region agent log
  fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba-y1-analytics.ts:373',message:'Indices computed',data:{indicesKeys:Object.keys(indices),indices},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
  
  const adjustmentRhythm = computeAdjustmentRhythm(indices);
  const learningOrientation = computeLearningOrientation(indices);
  const careerPathSignals = computeCareerPathSignals(indices, signals);
  const careerPaths = computeCareerPathResults(indices, signals);
  const primaryInsight = computePrimaryInsight(indices, adjustmentRhythm, learningOrientation);

  const result = {
    indices,
    adjustment_rhythm: adjustmentRhythm,
    learning_orientation: learningOrientation,
    career_path_signals: careerPathSignals,
    career_paths: careerPaths,
    primary_insight: primaryInsight,
    habit_seeds: computeHabitSeeds(indices),
    exploration_comfort: computeExplorationComfort(indices),
    confidence_formation: computeConfidenceFormationDesc(indices),
    interest_diversity: computeInterestDiversity(indices),
    engagement_readiness: computeEngagementReadiness(indices),
  };
  
  // #region agent log
  fetch('http://127.0.0.1:7244/ingest/0238afda-637f-40ba-bfd3-391ee59394d6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'bba-y1-analytics.ts:389',message:'computeBBAY1Analytics exit',data:{resultKeys:Object.keys(result),hasAllFields:!!result.indices&&!!result.adjustment_rhythm&&!!result.learning_orientation},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
  
  return result;
}
