/**
 * BCA YEAR-2 ANALYTICS ENGINE
 * 
 * Computes Year-2 skill development & career trajectory analytics for BCA students.
 * Focus: Technical skill development, specialization clarity, project readiness, career path signals.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

import { BCAY1Signals, BCAY1Indices } from './bca-y1-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BCAY2Signals extends BCAY1Signals {
  // Year 2 may have additional signals, but for now we use the same
}

export interface BCAY2Indices {
  technical_depth: number;
  specialization_clarity: number;
  project_readiness: number;
  systems_integration: number;
  execution_consistency: number;
  learning_velocity: number;
  career_alignment: number;
  transition_readiness: number;
}

export type SpecializationArea =
  | 'web_development'
  | 'mobile_development'
  | 'data_science'
  | 'cloud_computing'
  | 'cybersecurity'
  | 'database_management'
  | 'software_engineering'
  | 'systems_administration'
  | 'exploring'
  | 'unsure';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface TechnicalSkill {
  skill: string;
  level: SkillLevel;
  relevance: number; // 0-1
  priority: 'high' | 'medium' | 'low';
}

export interface BCAY2Analytics {
  indices: BCAY2Indices;
  specialization_areas: SpecializationArea[];
  current_skills: TechnicalSkill[];
  project_readiness_score: {
    score: number; // 0-100
    band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
    gaps: string[];
  };
  career_path_clarity: {
    score: number; // 0-100
    band: 'clear' | 'forming' | 'scattered' | 'unclear';
    primary_path?: string;
    alignment_score: number;
  };
  skill_gaps: Array<{
    skill: string;
    priority: 'high' | 'medium' | 'low';
    reason: string;
  }>;
  learning_momentum: 'accelerating' | 'steady' | 'slowing';
  primary_insight: string;
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-2 indices from signals
 */
export function computeBCAY2Indices(signals: BCAY2Signals): BCAY2Indices {
  // Technical Depth: Based on analytical handling and application reasoning
  const technicalDepth = (
    (signals.analytical_handling || 0) * 0.5 +
    (signals.application_reasoning || 0) * 0.5
  );
  
  // Specialization Clarity: Based on systems thinking and directional clarity
  const specializationClarity = (
    (signals.systems_thinking || 0) * 0.4 +
    (signals.academic_directional_clarity || 0) * 0.3 +
    (signals.problem_decomposition || 0) * 0.3
  );
  
  // Project Readiness: Based on execution endurance and problem decomposition
  const projectReadiness = (
    (signals.execution_endurance || 0) * 0.5 +
    (signals.problem_decomposition || 0) * 0.3 +
    (signals.academic_execution_consistency || 0) * 0.2
  );
  
  // Systems Integration: Based on systems thinking and application reasoning
  const systemsIntegration = (
    (signals.systems_thinking || 0) * 0.6 +
    (signals.application_reasoning || 0) * 0.4
  );
  
  // Execution Consistency: Based on execution endurance
  const executionConsistency = signals.execution_endurance || 0;
  
  // Learning Velocity: Based on motivation and opportunity awareness
  const learningVelocity = (
    (signals.academic_motivation_source || 0) * 0.5 +
    (signals.academic_opportunity_awareness || 0) * 0.5
  );
  
  // Career Alignment: Based on directional clarity and opportunity awareness
  const careerAlignment = (
    (signals.academic_directional_clarity || 0) * 0.5 +
    (signals.academic_opportunity_awareness || 0) * 0.5
  );
  
  // Transition Readiness: Based on confidence and risk appetite
  const transitionReadiness = (
    (signals.academic_confidence_stability || 0) * 0.6 +
    (signals.academic_risk_appetite || 0) * 0.4
  );
  
  return {
    technical_depth: normalizeSignal(technicalDepth),
    specialization_clarity: normalizeSignal(specializationClarity),
    project_readiness: normalizeSignal(projectReadiness),
    systems_integration: normalizeSignal(systemsIntegration),
    execution_consistency: normalizeSignal(executionConsistency),
    learning_velocity: normalizeSignal(learningVelocity),
    career_alignment: normalizeSignal(careerAlignment),
    transition_readiness: normalizeSignal(transitionReadiness),
  };
}

/**
 * Compute project readiness score
 */
export function computeProjectReadiness(
  indices: BCAY2Indices,
  userResponses?: Record<string, string | string[]>
): BCAY2Analytics['project_readiness_score'] {
  const baseScore = Math.round(indices.project_readiness * 70);
  const executionBonus = Math.round(indices.execution_consistency * 20);
  const systemsBonus = Math.round(indices.systems_integration * 10);
  
  const totalScore = Math.min(100, baseScore + executionBonus + systemsBonus);
  
  let band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
  if (totalScore >= 75) {
    band = 'ready';
  } else if (totalScore >= 60) {
    band = 'almost_ready';
  } else if (totalScore >= 40) {
    band = 'needs_work';
  } else {
    band = 'early_stage';
  }
  
  const gaps: string[] = [];
  if (indices.project_readiness < 0.5) {
    gaps.push('Project planning and execution');
  }
  if (indices.execution_consistency < 0.5) {
    gaps.push('Consistent execution');
  }
  if (indices.systems_integration < 0.5) {
    gaps.push('Systems integration understanding');
  }
  
  return {
    score: totalScore,
    band,
    gaps,
  };
}

/**
 * Compute career path clarity
 */
export function computeCareerPathClarity(
  indices: BCAY2Indices,
  specializationAreas: SpecializationArea[]
): BCAY2Analytics['career_path_clarity'] {
  const filteredAreas = specializationAreas.filter(a => a !== 'exploring' && a !== 'unsure');
  
  if (filteredAreas.length === 0) {
    return {
      score: Math.round(indices.specialization_clarity * 30),
      band: 'unclear',
      alignment_score: 0,
    };
  }
  
  if (filteredAreas.length > 3) {
    return {
      score: Math.round(indices.specialization_clarity * 50),
      band: 'scattered',
      alignment_score: 0.3,
    };
  }
  
  const primaryPath = filteredAreas[0];
  const alignmentScore = indices.career_alignment;
  const clarityScore = Math.round(
    (indices.specialization_clarity * 60 + alignmentScore * 40)
  );
  
  let band: 'clear' | 'forming' | 'scattered' | 'unclear';
  if (clarityScore >= 70) {
    band = 'clear';
  } else if (clarityScore >= 50) {
    band = 'forming';
  } else if (clarityScore >= 30) {
    band = 'scattered';
  } else {
    band = 'unclear';
  }
  
  return {
    score: clarityScore,
    band,
    primary_path: primaryPath,
    alignment_score: alignmentScore,
  };
}

/**
 * Compute learning momentum
 */
function computeLearningMomentum(indices: BCAY2Indices): 'accelerating' | 'steady' | 'slowing' {
  const score = (
    indices.learning_velocity * 0.5 +
    indices.execution_consistency * 0.3 +
    indices.technical_depth * 0.2
  );
  
  if (score >= 0.65) return 'accelerating';
  if (score >= 0.45) return 'steady';
  return 'slowing';
}

/**
 * Main analytics computation function
 */
export function computeBCAY2Analytics(
  signals: BCAY2Signals,
  userResponses?: Record<string, string | string[]>
): BCAY2Analytics {
  const indices = computeBCAY2Indices(signals);
  
  // Extract specialization areas from responses (if available)
  const specializationAreas: SpecializationArea[] = ['exploring']; // Default
  if (userResponses) {
    // This would parse user responses to extract specialization preferences
    // For now, we use a default
  }
  
  // Compute project readiness
  const projectReadiness = computeProjectReadiness(indices, userResponses);
  
  // Compute career path clarity
  const careerPathClarity = computeCareerPathClarity(indices, specializationAreas);
  
  // Compute skill gaps (simplified)
  const skillGaps: Array<{ skill: string; priority: 'high' | 'medium' | 'low'; reason: string }> = [];
  if (indices.technical_depth < 0.5) {
    skillGaps.push({ skill: 'Technical Depth', priority: 'high', reason: 'Core technical skills need development' });
  }
  if (indices.systems_integration < 0.5) {
    skillGaps.push({ skill: 'Systems Integration', priority: 'medium', reason: 'Understanding of system layers needs improvement' });
  }
  if (indices.execution_consistency < 0.5) {
    skillGaps.push({ skill: 'Execution Consistency', priority: 'high', reason: 'Consistent project execution needs work' });
  }
  
  // Compute learning momentum
  const learningMomentum = computeLearningMomentum(indices);
  
  // Compute primary insight
  let primaryInsight = 'developing_skills';
  if (indices.technical_depth >= 0.7 && indices.project_readiness >= 0.7) {
    primaryInsight = 'strong_technical_foundation';
  } else if (indices.specialization_clarity < 0.4) {
    primaryInsight = 'specialization_uncertainty';
  } else if (indices.learning_velocity >= 0.7) {
    primaryInsight = 'rapid_learner';
  }
  
  return {
    indices,
    specialization_areas: specializationAreas,
    current_skills: [], // Would be populated from user responses
    project_readiness_score: projectReadiness,
    career_path_clarity: careerPathClarity,
    skill_gaps: skillGaps,
    learning_momentum: learningMomentum,
    primary_insight: primaryInsight,
  };
}

