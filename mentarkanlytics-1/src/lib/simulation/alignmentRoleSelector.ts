/**
 * ALIGNMENT-BASED ROLE SELECTOR STRATEGIES
 * 
 * Wrapper strategies that adjust role selection weights based on alignment type.
 * Uses DeterministicRoleSelector with different weight configurations.
 */

import { DeterministicRoleSelector, RoleSelectionResult } from './roleSelector';
import { AccumulatedProfile, CorporateRole, MarketResearchData, TransitionPattern } from './types';

export type AlignmentStrategy = 'strong' | 'moderate' | 'exploratory';

/**
 * Alignment-based role selector
 * Adjusts selection weights based on alignment strategy
 */
export class AlignmentRoleSelector {
  private baseSelector: DeterministicRoleSelector;
  
  constructor() {
    this.baseSelector = new DeterministicRoleSelector();
  }

  /**
   * Select next role with alignment strategy
   */
  selectNextRole(
    accumulatedProfile: AccumulatedProfile,
    candidateRoles: CorporateRole[],
    marketResearch: Map<string, MarketResearchData>,
    transitionPatterns: TransitionPattern[],
    alignmentStrategy: AlignmentStrategy,
    excludeRoleIds: string[] = [],
    excludeJobTitles: string[] = []
  ): RoleSelectionResult {
    // Adjust candidate roles based on strategy before selection
    const filteredCandidates = this.filterCandidatesByStrategy(
      candidateRoles,
      accumulatedProfile,
      alignmentStrategy
    );

    // Use base selector with strategy-adjusted candidates
    return this.baseSelector.selectNextRole(
      accumulatedProfile,
      filteredCandidates.length > 0 ? filteredCandidates : candidateRoles,
      marketResearch,
      transitionPatterns,
      excludeRoleIds,
      excludeJobTitles
    );
  }

  /**
   * Filter candidate roles based on alignment strategy
   */
  private filterCandidatesByStrategy(
    candidateRoles: CorporateRole[],
    profile: AccumulatedProfile,
    strategy: AlignmentStrategy
  ): CorporateRole[] {
    switch (strategy) {
      case 'strong':
        return this.filterForStrongAlignment(candidateRoles, profile);
      case 'moderate':
        return this.filterForModerateAlignment(candidateRoles, profile);
      case 'exploratory':
        return this.filterForExploratoryAlignment(candidateRoles, profile);
      default:
        return candidateRoles;
    }
  }

  /**
   * Strong alignment: Prioritize roles with high cognitive/academic alignment
   */
  private filterForStrongAlignment(
    candidates: CorporateRole[],
    profile: AccumulatedProfile
  ): CorporateRole[] {
    // Score roles by alignment match
    const scored = candidates.map(role => {
      const cognitiveMatch = this.calculateCognitiveMatch(role, profile.evolved_cognitive_signals, 0.5);
      const academicMatch = this.calculateAcademicMatch(role, profile.evolved_academic_signals, 0.5);
      const alignmentScore = (cognitiveMatch * 0.5) + (academicMatch * 0.5);
      
      return { role, score: alignmentScore };
    });

    // Sort by alignment score (descending) and return top candidates
    scored.sort((a, b) => b.score - a.score);
    
    // Return top 60% of candidates (prioritize high alignment)
    const topCount = Math.max(1, Math.floor(candidates.length * 0.6));
    return scored.slice(0, topCount).map(item => item.role);
  }

  /**
   * Moderate alignment: Prioritize roles that improve weak academic areas
   */
  private filterForModerateAlignment(
    candidates: CorporateRole[],
    profile: AccumulatedProfile
  ): CorporateRole[] {
    // Identify weak academic signals
    const weakAcademicSignals = Object.entries(profile.evolved_academic_signals)
      .filter(([_, score]) => score < 0.5)
      .map(([name, _]) => name);

    // Score roles by improvement potential
    const scored = candidates.map(role => {
      const cognitiveMatch = this.calculateCognitiveMatch(role, profile.evolved_cognitive_signals, 0.4);
      const academicImprovement = this.calculateAcademicImprovement(role, weakAcademicSignals);
      const learningOpportunity = role.learning_opportunity;
      
      // Combined: 30% cognitive + 40% improvement + 30% learning
      const improvementScore = (cognitiveMatch * 0.3) + (academicImprovement * 0.4) + (learningOpportunity * 0.3);
      
      return { role, score: improvementScore };
    });

    // Sort by improvement score (descending)
    scored.sort((a, b) => b.score - a.score);
    
    // Return top 70% of candidates (broader than strong)
    const topCount = Math.max(1, Math.floor(candidates.length * 0.7));
    return scored.slice(0, topCount).map(item => item.role);
  }

  /**
   * Exploratory alignment: Prioritize roles with lower requirements, broader learning
   */
  private filterForExploratoryAlignment(
    candidates: CorporateRole[],
    profile: AccumulatedProfile
  ): CorporateRole[] {
    // Score roles by exploratory characteristics
    const scored = candidates.map(role => {
      const hasLowerRequirements = role.cognitive_load < 0.7 && 
                                   Object.keys(role.cognitive_requirements).length < 4;
      const hasHighLearning = role.learning_opportunity > 0.7;
      const hasLowStress = role.stress_risk < 0.5;
      const hasBroadSkills = role.next_role_preparation.skills_developed.length > 3;
      
      let exploratoryScore = 0.0;
      if (hasLowerRequirements && hasHighLearning) {
        exploratoryScore = 1.0;
      } else if (hasLowerRequirements || hasHighLearning) {
        exploratoryScore = 0.8;
      } else if (hasLowStress && hasBroadSkills) {
        exploratoryScore = 0.6;
      } else if (hasLowStress || hasBroadSkills) {
        exploratoryScore = 0.4;
      } else {
        exploratoryScore = 0.2;
      }
      
      return { role, score: exploratoryScore };
    });

    // Sort by exploratory score (descending)
    scored.sort((a, b) => b.score - a.score);
    
    // Return top 80% of candidates (broadest selection)
    const topCount = Math.max(1, Math.floor(candidates.length * 0.8));
    return scored.slice(0, topCount).map(item => item.role);
  }

  /**
   * Helper: Calculate cognitive match
   */
  private calculateCognitiveMatch(
    role: CorporateRole,
    cognitiveSignals: Record<string, number>,
    threshold: number
  ): number {
    const requiredSignals = Object.keys(role.cognitive_requirements);
    if (requiredSignals.length === 0) {
      return 0.5;
    }

    const matchingSignals = requiredSignals.filter(
      sig => cognitiveSignals[sig] !== undefined && cognitiveSignals[sig] >= threshold
    ).length;

    return matchingSignals / requiredSignals.length;
  }

  /**
   * Helper: Calculate academic match
   */
  private calculateAcademicMatch(
    role: CorporateRole,
    academicSignals: Record<string, number>,
    threshold: number
  ): number {
    const requiredSignals = Object.keys(role.academic_requirements);
    if (requiredSignals.length === 0) {
      return 0.5;
    }

    const matchingSignals = requiredSignals.filter(
      sig => academicSignals[sig] !== undefined && academicSignals[sig] >= threshold
    ).length;

    return matchingSignals / requiredSignals.length;
  }

  /**
   * Helper: Calculate academic improvement potential
   */
  private calculateAcademicImprovement(
    role: CorporateRole,
    weakAcademicSignals: string[]
  ): number {
    if (weakAcademicSignals.length === 0) {
      return 0.5;
    }

    const growthAreas = role.next_role_preparation.academic_growth_areas || [];
    const improvingWeak = growthAreas.filter(area => weakAcademicSignals.includes(area)).length;
    
    const roleAcademicReqs = Object.keys(role.academic_requirements);
    const hasLowerReqs = roleAcademicReqs.length === 0 || 
                         roleAcademicReqs.every(req => weakAcademicSignals.includes(req));

    if (improvingWeak > 0) {
      return Math.min(1.0, improvingWeak / weakAcademicSignals.length + 0.3);
    } else if (hasLowerReqs) {
      return 0.5;
    } else {
      return 0.3;
    }
  }
}


