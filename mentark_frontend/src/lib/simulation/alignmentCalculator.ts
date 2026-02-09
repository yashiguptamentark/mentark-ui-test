/**
 * ALIGNMENT CALCULATOR
 * 
 * Calculates alignment scores for career paths based on cognitive and academic signals.
 * Reuses logic from career-stimulator alignmentPathBuilder.ts
 */

import { CareerContinuityPath, CorporateRole } from './types';

/**
 * Calculate strong alignment score for a career path
 * High match between path roles' cognitive/academic requirements and user's signals
 */
export function calculateStrongAlignmentScore(
  path: CareerContinuityPath,
  cognitiveSignals: Record<string, number>,
  academicSignals: Record<string, number>
): number {
  if (path.career_path.roles.length === 0) {
    return 0.0;
  }

  const roleScores: number[] = [];

  for (const roleEntry of path.career_path.roles) {
    const role = roleEntry.role;
    
    // Calculate cognitive match
    const cognitiveMatch = calculateCognitiveMatch(role, cognitiveSignals, 0.5);
    
    // Calculate academic match
    const academicMatch = calculateAcademicMatch(role, academicSignals, 0.5);
    
    // Combined score: 50% cognitive + 50% academic
    const roleScore = (cognitiveMatch * 0.5) + (academicMatch * 0.5);
    roleScores.push(roleScore);
  }

  // Average across all roles
  return roleScores.reduce((sum, score) => sum + score, 0) / roleScores.length;
}

/**
 * Calculate moderate alignment score for a career path
 * Cognitive fit OK, but focuses on improving weak academic areas
 */
export function calculateModerateAlignmentScore(
  path: CareerContinuityPath,
  cognitiveSignals: Record<string, number>,
  academicSignals: Record<string, number>
): number {
  if (path.career_path.roles.length === 0) {
    return 0.0;
  }

  // Identify weak academic signals (< 0.5)
  const weakAcademicSignals = Object.entries(academicSignals)
    .filter(([_, score]) => score < 0.5)
    .map(([name, _]) => name);

  const roleScores: number[] = [];

  for (const roleEntry of path.career_path.roles) {
    const role = roleEntry.role;
    
    // Cognitive match: Lower threshold (0.4), weight 40%
    const cognitiveMatch = calculateCognitiveMatch(role, cognitiveSignals, 0.4);
    
    // Academic improvement: Focus on roles that improve weak areas, weight 60%
    const academicImprovement = calculateAcademicImprovement(role, weakAcademicSignals);
    
    // Combined score: 40% cognitive + 60% academic improvement
    const roleScore = (cognitiveMatch * 0.4) + (academicImprovement * 0.6);
    roleScores.push(roleScore);
  }

  // Average across all roles
  return roleScores.reduce((sum, score) => sum + score, 0) / roleScores.length;
}

/**
 * Calculate exploratory alignment score for a career path
 * Lower academic signals OR high exploratory thinking cognitive signal
 */
export function calculateExploratoryAlignmentScore(
  path: CareerContinuityPath,
  cognitiveSignals: Record<string, number>,
  academicSignals: Record<string, number>
): number {
  if (path.career_path.roles.length === 0) {
    return 0.0;
  }

  // Calculate average academic signal
  const academicValues = Object.values(academicSignals);
  const avgAcademic = academicValues.length > 0
    ? academicValues.reduce((a, b) => a + b, 0) / academicValues.length
    : 0.5;

  // Get exploratory thinking cognitive signal
  const exploratoryThinking = cognitiveSignals['cognitive_exploratory_bias'] || 
                              cognitiveSignals['exploratory_thinking'] || 
                              cognitiveSignals['curiosity'] || 
                              0.0;

  const roleScores: number[] = [];

  for (const roleEntry of path.career_path.roles) {
    const role = roleEntry.role;
    
    // Check if role has exploratory characteristics
    // - Lower cognitive load (more accessible)
    // - Higher learning opportunity (more exploratory)
    // - Lower stress risk (safer to explore)
    const hasLowerRequirements = role.cognitive_load < 0.7 && 
                                 Object.keys(role.cognitive_requirements).length < 4;
    const hasHighLearning = role.learning_opportunity > 0.7;
    const hasLowStress = role.stress_risk < 0.5;
    
    let exploratoryRoleScore = 0.0;
    if (hasLowerRequirements && hasHighLearning) {
      exploratoryRoleScore = 1.0;
    } else if (hasLowerRequirements || hasHighLearning) {
      exploratoryRoleScore = 0.7;
    } else if (hasLowStress) {
      exploratoryRoleScore = 0.5;
    } else {
      exploratoryRoleScore = 0.3;
    }
    
    roleScores.push(exploratoryRoleScore);
  }

  // Average role scores
  const avgRoleScore = roleScores.reduce((sum, score) => sum + score, 0) / roleScores.length;
  
  // Combined score: 80% exploratory role score + 20% exploratory thinking signal
  const combinedScore = (avgRoleScore * 0.8) + (exploratoryThinking * 0.2);
  
  // Boost score if average academic is low (exploratory paths for low academic)
  if (avgAcademic < 0.5) {
    return Math.min(1.0, combinedScore + 0.2);
  }
  
  return combinedScore;
}

/**
 * Categorize a career path into strong/moderate/exploratory
 */
export function categorizePath(
  path: CareerContinuityPath,
  cognitiveSignals: Record<string, number>,
  academicSignals: Record<string, number>
): 'strong' | 'moderate' | 'exploratory' {
  const strongScore = calculateStrongAlignmentScore(path, cognitiveSignals, academicSignals);
  const moderateScore = calculateModerateAlignmentScore(path, cognitiveSignals, academicSignals);
  const exploratoryScore = calculateExploratoryAlignmentScore(path, cognitiveSignals, academicSignals);

  // Determine category based on highest score
  // But apply thresholds to ensure meaningful categorization
  if (strongScore >= 0.7) {
    return 'strong';
  } else if (moderateScore >= 0.5 && moderateScore >= exploratoryScore) {
    return 'moderate';
  } else if (exploratoryScore >= 0.6) {
    return 'exploratory';
  } else if (moderateScore >= 0.4) {
    return 'moderate';
  } else {
    return 'exploratory';
  }
}

/**
 * Helper: Calculate cognitive match for a role
 */
function calculateCognitiveMatch(
  role: CorporateRole,
  cognitiveSignals: Record<string, number>,
  threshold: number
): number {
  const requiredSignals = Object.keys(role.cognitive_requirements);
  if (requiredSignals.length === 0) {
    return 0.5; // Neutral if no requirements
  }

  const matchingSignals = requiredSignals.filter(
    sig => cognitiveSignals[sig] !== undefined && cognitiveSignals[sig] >= threshold
  ).length;

  return matchingSignals / requiredSignals.length;
}

/**
 * Helper: Calculate academic match for a role
 */
function calculateAcademicMatch(
  role: CorporateRole,
  academicSignals: Record<string, number>,
  threshold: number
): number {
  const requiredSignals = Object.keys(role.academic_requirements);
  if (requiredSignals.length === 0) {
    return 0.5; // Neutral if no requirements
  }

  const matchingSignals = requiredSignals.filter(
    sig => academicSignals[sig] !== undefined && academicSignals[sig] >= threshold
  ).length;

  return matchingSignals / requiredSignals.length;
}

/**
 * Helper: Calculate academic improvement score
 * Measures how well the role helps improve weak academic areas
 */
function calculateAcademicImprovement(
  role: CorporateRole,
  weakAcademicSignals: string[]
): number {
  if (weakAcademicSignals.length === 0) {
    return 0.5; // Neutral if no weak areas
  }

  // Check if role's growth areas match weak academic signals
  const growthAreas = role.next_role_preparation.academic_growth_areas || [];
  const improvingWeak = growthAreas.filter(area => weakAcademicSignals.includes(area)).length;
  
  // Also check if role has lower academic requirements (easier to enter)
  const roleAcademicReqs = Object.keys(role.academic_requirements);
  const hasLowerReqs = roleAcademicReqs.length === 0 || 
                       roleAcademicReqs.every(req => weakAcademicSignals.includes(req));

  let improvementScore = 0.0;
  if (improvingWeak > 0) {
    improvementScore = Math.min(1.0, improvingWeak / weakAcademicSignals.length + 0.3);
  } else if (hasLowerReqs) {
    improvementScore = 0.5;
  } else {
    improvementScore = 0.3;
  }

  return improvementScore;
}


