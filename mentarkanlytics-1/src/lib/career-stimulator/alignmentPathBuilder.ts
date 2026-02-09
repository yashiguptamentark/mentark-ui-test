/**
 * Alignment Path Builder
 * 
 * Determines which path to select based on:
 * - academic_signals
 * - cognitive_signals
 * - alignment (strong | moderate | exploratory)
 */

import { Alignment, Year, BranchCode } from './types';
import { getEligiblePaths, getPathDefinition, DomainDefinition, ProjectTypeDefinition, InternshipCategoryDefinition, JobPathDefinition } from './branchPathRegistry';

/**
 * Select path based on alignment logic
 * Ensures different paths are selected for different alignments
 */
export function selectPathForAlignment(
  branch: BranchCode,
  year: Year,
  alignment: Alignment,
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>
): string {
  const eligiblePathIds = getEligiblePaths(branch, year, alignment);
  
  if (eligiblePathIds.length === 0) {
    throw new Error(`No eligible paths found for branch: ${branch}, year: ${year}, alignment: ${alignment}`);
  }
  
  // If only one path available, all alignments will return the same (unavoidable)
  if (eligiblePathIds.length === 1) {
    return eligiblePathIds[0];
  }
  
  // Calculate all three alignments to ensure they're different
  const strongPathId = selectStrongAlignment(branch, year, eligiblePathIds, academic_signals, cognitive_signals);
  
  // For moderate, exclude strong path
  const moderateEligible = eligiblePathIds.filter(id => id !== strongPathId);
  const moderatePathId = moderateEligible.length > 0
    ? selectModerateAlignment(branch, year, moderateEligible, academic_signals, cognitive_signals)
    : eligiblePathIds.find(id => id !== strongPathId) || eligiblePathIds[0];
  
  // For exploratory, exclude both strong and moderate paths
  const exploratoryEligible = eligiblePathIds.filter(id => id !== strongPathId && id !== moderatePathId);
  const exploratoryPathId = exploratoryEligible.length > 0
    ? selectExploratoryAlignment(branch, year, exploratoryEligible, academic_signals, cognitive_signals)
    : eligiblePathIds.find(id => id !== strongPathId && id !== moderatePathId) || eligiblePathIds[0];
  
  // Return based on requested alignment
  switch (alignment) {
    case 'strong':
      return strongPathId;
    
    case 'moderate':
      return moderatePathId;
    
    case 'exploratory':
      return exploratoryPathId;
  }
}

/**
 * Strong alignment: Must match cognitive + academic signals
 */
function selectStrongAlignment(
  branch: BranchCode,
  year: Year,
  eligiblePathIds: string[],
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>
): string {
  let bestPathId = eligiblePathIds[0]; // Fallback to first path
  let bestScore = 0;
  
  for (const pathId of eligiblePathIds) {
    const pathDef = getPathDefinition(branch, year, pathId);
    
    let cognitiveMatchScore = 0;
    let academicMatchScore = 0;
    
    if (year === 1) {
      const domain = pathDef as DomainDefinition;
      // Count matching cognitive signals
      const matchingCognitive = domain.strong_alignment_cognitive_signals.filter(
        sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.5
      ).length;
      const totalCognitive = domain.strong_alignment_cognitive_signals.length || 1;
      cognitiveMatchScore = matchingCognitive / totalCognitive;
      
      // Count matching academic signals
      const matchingAcademic = domain.strong_alignment_academic_signals.filter(
        sig => academic_signals[sig] !== undefined && academic_signals[sig] > 0.5
      ).length;
      const totalAcademic = domain.strong_alignment_academic_signals.length || 1;
      academicMatchScore = matchingAcademic / totalAcademic;
    } else if (year === 2) {
      const project = pathDef as ProjectTypeDefinition;
      const matchingAcademic = project.strong_alignment_academic_signals.filter(
        sig => academic_signals[sig] !== undefined && academic_signals[sig] > 0.5
      ).length;
      const totalAcademic = project.strong_alignment_academic_signals.length || 1;
      academicMatchScore = matchingAcademic / totalAcademic;
      cognitiveMatchScore = 0.5; // Default cognitive match for projects
    } else if (year === 3) {
      const internship = pathDef as InternshipCategoryDefinition;
      const matchingCognitive = internship.strong_alignment_cognitive_signals.filter(
        sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.5
      ).length;
      const totalCognitive = internship.strong_alignment_cognitive_signals.length || 1;
      cognitiveMatchScore = matchingCognitive / totalCognitive;
      
      const matchingAcademic = internship.strong_alignment_academic_signals.filter(
        sig => academic_signals[sig] !== undefined && academic_signals[sig] > 0.5
      ).length;
      const totalAcademic = internship.strong_alignment_academic_signals.length || 1;
      academicMatchScore = matchingAcademic / totalAcademic;
    } else if (year === 4) {
      const jobPath = pathDef as JobPathDefinition;
      const matchingCognitive = jobPath.strong_alignment_cognitive_signals.filter(
        sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.5
      ).length;
      const totalCognitive = jobPath.strong_alignment_cognitive_signals.length || 1;
      cognitiveMatchScore = matchingCognitive / totalCognitive;
      
      const matchingAcademic = jobPath.strong_alignment_academic_signals.filter(
        sig => academic_signals[sig] !== undefined && academic_signals[sig] > 0.5
      ).length;
      const totalAcademic = jobPath.strong_alignment_academic_signals.length || 1;
      academicMatchScore = matchingAcademic / totalAcademic;
    }
    
    // Combined score: 50% cognitive + 50% academic
    const combinedScore = (cognitiveMatchScore * 0.5) + (academicMatchScore * 0.5);
    
    if (combinedScore > bestScore) {
      bestScore = combinedScore;
      bestPathId = pathId;
    }
  }
  
  return bestPathId;
}

/**
 * Moderate alignment: Cognitive fit OK, academic gaps allowed
 * Prefer paths that help improve weak areas, but with lower cognitive match requirements
 * NOTE: eligiblePathIds should already exclude strong path (passed from caller)
 */
function selectModerateAlignment(
  branch: BranchCode,
  year: Year,
  eligiblePathIds: string[],
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>
): string {
  // Identify weak academic signals (< 0.5)
  const weakAcademicSignals = Object.entries(academic_signals)
    .filter(([_, score]) => score < 0.5)
    .map(([name, _]) => name);
  
  let bestPathId = eligiblePathIds[0]; // Fallback
  let bestScore = 0;
  
  for (const pathId of eligiblePathIds) {
    
    const pathDef = getPathDefinition(branch, year, pathId);
    
    let cognitiveMatchScore = 0;
    let academicImprovementScore = 0;
    
    if (year === 1) {
      const domain = pathDef as DomainDefinition;
      // Cognitive match: 40% weight (lower than strong)
      const matchingCognitive = domain.strong_alignment_cognitive_signals.filter(
        sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.4 // Lower threshold
      ).length;
      const totalCognitive = domain.strong_alignment_cognitive_signals.length || 1;
      cognitiveMatchScore = matchingCognitive / totalCognitive;
      
      // Academic improvement: 60% weight (higher - focus on improving weak areas)
      const improvingWeak = domain.moderate_alignment_requires_weak_academic.filter(
        sig => weakAcademicSignals.includes(sig)
      ).length;
      const totalWeak = domain.moderate_alignment_requires_weak_academic.length || 1;
      academicImprovementScore = totalWeak > 0 ? improvingWeak / totalWeak : 0.5;
    } else if (year === 2) {
      const project = pathDef as ProjectTypeDefinition;
      // Projects that improve weak academic areas - higher weight
      const improvingWeak = project.moderate_alignment_improves_weak_academic.filter(
        sig => weakAcademicSignals.includes(sig)
      ).length;
      const totalWeak = project.moderate_alignment_improves_weak_academic.length || 1;
      academicImprovementScore = totalWeak > 0 ? improvingWeak / totalWeak : 0.3;
      cognitiveMatchScore = 0.4; // Lower cognitive match for moderate
    } else if (year === 3) {
      const internship = pathDef as InternshipCategoryDefinition;
      // Cognitive match: 40% weight (lower threshold)
      const matchingCognitive = internship.strong_alignment_cognitive_signals.filter(
        sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.4
      ).length;
      const totalCognitive = internship.strong_alignment_cognitive_signals.length || 1;
      cognitiveMatchScore = matchingCognitive / totalCognitive;
      
      // Stretch skills (may be weak): 60% weight
      const stretchSkills = internship.moderate_alignment_stretch_skills.filter(
        sig => weakAcademicSignals.includes(sig)
      ).length;
      const totalStretch = internship.moderate_alignment_stretch_skills.length || 1;
      academicImprovementScore = totalStretch > 0 ? stretchSkills / totalStretch : 0.3;
    } else if (year === 4) {
      const jobPath = pathDef as JobPathDefinition;
      // Cognitive match: 40% weight (lower threshold)
      const matchingCognitive = jobPath.strong_alignment_cognitive_signals.filter(
        sig => cognitive_signals[sig] !== undefined && cognitive_signals[sig] > 0.4
      ).length;
      const totalCognitive = jobPath.strong_alignment_cognitive_signals.length || 1;
      cognitiveMatchScore = matchingCognitive / totalCognitive;
      
      // Adjacent skills (may be weak): 60% weight
      const adjacentSkills = jobPath.moderate_alignment_adjacent_skills.filter(
        sig => weakAcademicSignals.includes(sig)
      ).length;
      const totalAdjacent = jobPath.moderate_alignment_adjacent_skills.length || 1;
      academicImprovementScore = totalAdjacent > 0 ? adjacentSkills / totalAdjacent : 0.3;
    }
    
    // Combined score: 40% cognitive + 60% academic improvement (flipped from strong)
    const combinedScore = (cognitiveMatchScore * 0.4) + (academicImprovementScore * 0.6);
    
    if (combinedScore > bestScore) {
      bestScore = combinedScore;
      bestPathId = pathId;
    }
  }
  
  return bestPathId;
}

/**
 * Exploratory alignment: Low academic signal OR curiosity-driven
 * NOTE: eligiblePathIds should already exclude strong and moderate paths (passed from caller)
 */
function selectExploratoryAlignment(
  branch: BranchCode,
  year: Year,
  eligiblePathIds: string[],
  academic_signals: Record<string, number>,
  cognitive_signals: Record<string, number>
): string {
  // Calculate average academic signal
  const academicValues = Object.values(academic_signals);
  const avgAcademic = academicValues.length > 0
    ? academicValues.reduce((a, b) => a + b, 0) / academicValues.length
    : 0.5;
  
  let bestPathId = eligiblePathIds[0]; // Fallback
  let bestScore = 0;
  
  for (const pathId of eligiblePathIds) {
    
    const pathDef = getPathDefinition(branch, year, pathId);
    
    let exploratoryScore = 0;
    
    if (year === 1) {
      const domain = pathDef as DomainDefinition;
      // Prefer paths marked as suitable for low academic signals
      if (domain.exploratory_alignment_requires_low_academic) {
        // If user has low academic signals, this is perfect
        exploratoryScore = avgAcademic < 0.5 ? 1.0 : 0.8;
      } else {
        // Still eligible but lower priority
        exploratoryScore = 0.4;
      }
    } else if (year === 2) {
      const project = pathDef as ProjectTypeDefinition;
      // Prefer broad beginner projects
      if (project.exploratory_alignment_broad_beginner) {
        exploratoryScore = 1.0;
      } else {
        exploratoryScore = 0.3;
      }
    } else if (year === 3) {
      const internship = pathDef as InternshipCategoryDefinition;
      // Prefer exposure-focused internships
      if (internship.exploratory_alignment_exposure_focused) {
        exploratoryScore = 1.0;
      } else {
        exploratoryScore = 0.3;
      }
    } else if (year === 4) {
      const jobPath = pathDef as JobPathDefinition;
      // Prefer generalist safe paths
      if (jobPath.exploratory_alignment_generalist_safe) {
        exploratoryScore = 1.0;
      } else {
        exploratoryScore = 0.3;
      }
    }
    
    // Also consider exploratory thinking cognitive signal
    const exploratoryThinking = cognitive_signals['exploratory_thinking'] || cognitive_signals['curiosity'] || 0;
    const combinedScore = (exploratoryScore * 0.8) + (exploratoryThinking * 0.2);
    
    if (combinedScore > bestScore) {
      bestScore = combinedScore;
      bestPathId = pathId;
    }
  }
  
  return bestPathId;
}

