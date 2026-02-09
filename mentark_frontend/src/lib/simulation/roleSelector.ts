/**
 * DETERMINISTIC ROLE SELECTOR
 * 
 * Deterministically selects one safe, forward-compatible role.
 * Weighted criteria: Safety (40%) + Alignment (35%) + Forward-compatibility (25%).
 * Pure deterministic logic, no AI.
 */

import { AccumulatedProfile, CorporateRole, MarketResearchData, TransitionPattern } from './types';

export interface RoleSelectionResult {
  role: CorporateRole;
  score: number;
  reasoning: string;
  breakdown: {
    safetyScore: number;
    alignmentScore: number;
    forwardCompatibilityScore: number;
  };
}

export class DeterministicRoleSelector {
  // Weight configuration
  private readonly SAFETY_WEIGHT = 0.4;
  private readonly ALIGNMENT_WEIGHT = 0.35;
  private readonly FORWARD_COMPATIBILITY_WEIGHT = 0.25;
  
  /**
   * Select one safe, forward-compatible role
   * Weighted criteria: Safety (40%) + Alignment (35%) + Forward-compatibility (25%)
   * 
   * @param excludeRoleIds - Role IDs to exclude (already in path history)
   * @param excludeJobTitles - Job titles to exclude (prevent duplicate job titles)
   */
  selectNextRole(
    accumulatedProfile: AccumulatedProfile,
    candidateRoles: CorporateRole[],
    marketResearch: Map<string, MarketResearchData>,
    transitionPatterns: TransitionPattern[],
    excludeRoleIds: string[] = [],
    excludeJobTitles: string[] = []
  ): RoleSelectionResult {
    if (candidateRoles.length === 0) {
      throw new Error('No candidate roles provided for selection');
    }
    
    // Filter out excluded roles (duplicate prevention)
    let filteredRoles = candidateRoles.filter(role => {
      // Exclude by role ID
      if (excludeRoleIds.includes(role.role_id)) {
        return false;
      }
      
      // Exclude by job title (prevent same job title appearing twice)
      const normalizedTitle = role.job_title.toLowerCase().trim();
      if (excludeJobTitles.some(excluded => excluded.toLowerCase().trim() === normalizedTitle)) {
        return false;
      }
      
      return true;
    });
    
    // If all roles were filtered out, log warning and use original list
    if (filteredRoles.length === 0) {
      console.warn('[DeterministicRoleSelector] All candidate roles were excluded. Using original list.');
      filteredRoles = candidateRoles;
    }
    
    const scores = filteredRoles.map(role => {
      // 1. Safety Score (40% weight)
      const safetyScore = this.calculateSafetyScore(role, accumulatedProfile);
      
      // 2. Alignment Score (35% weight)
      const alignmentScore = this.calculateAlignmentScore(role, accumulatedProfile);
      
      // 3. Forward-Compatibility Score (25% weight)
      const forwardCompatibilityScore = this.calculateForwardCompatibilityScore(
        role,
        candidateRoles,
        transitionPatterns,
        marketResearch
      );
      
      // Weighted combination
      const totalScore = 
        safetyScore * this.SAFETY_WEIGHT +
        alignmentScore * this.ALIGNMENT_WEIGHT +
        forwardCompatibilityScore * this.FORWARD_COMPATIBILITY_WEIGHT;
      
      return {
        role,
        score: totalScore,
        breakdown: {
          safetyScore,
          alignmentScore,
          forwardCompatibilityScore,
        },
      };
    });
    
    // Select highest scoring role
    const selected = scores.reduce((best, current) => 
      current.score > best.score ? current : best
    );
    
    // Generate deterministic reasoning
    const reasoning = this.generateReasoning(
      selected.role,
      selected.score,
      selected.breakdown,
      accumulatedProfile
    );
    
    return {
      role: selected.role,
      score: selected.score,
      reasoning,
      breakdown: selected.breakdown,
    };
  }
  
  /**
   * Calculate safety score
   * Checks: cognitive sustainability, stress risk, skill prerequisites
   */
  private calculateSafetyScore(
    role: CorporateRole,
    profile: AccumulatedProfile
  ): number {
    // 1. Cognitive sustainability (check if role's cognitive load is sustainable)
    const cognitiveSafety = this.checkCognitiveSustainability(
      role,
      profile.evolved_cognitive_signals
    );
    
    // 2. Stress risk (lower is better)
    const stressSafety = 1.0 - role.stress_risk;
    
    // 3. Skill prerequisites met
    const skillSafety = this.checkSkillPrerequisites(
      role,
      profile.acquired_skills
    );
    
    // Average of three safety factors
    return (cognitiveSafety + stressSafety + skillSafety) / 3.0;
  }
  
  /**
   * Check cognitive sustainability
   */
  private checkCognitiveSustainability(
    role: CorporateRole,
    cognitiveSignals: Record<string, number>
  ): number {
    // Check if user's cognitive signals meet role's cognitive load requirements
    // Higher cognitive load requires higher cognitive capabilities
    
    const requiredSignals = Object.keys(role.cognitive_requirements);
    if (requiredSignals.length === 0) {
      // No specific requirements, assume safe
      return 1.0;
    }
    
    let metRequirements = 0;
    for (const signalName of requiredSignals) {
      const userValue = cognitiveSignals[signalName] || 0.5;
      const requiredValue = role.cognitive_requirements[signalName];
      if (userValue >= requiredValue) {
        metRequirements++;
      }
    }
    
    return metRequirements / requiredSignals.length;
  }
  
  /**
   * Check skill prerequisites
   */
  private checkSkillPrerequisites(
    role: CorporateRole,
    acquiredSkills: string[]
  ): number {
    if (role.skill_prerequisites.length === 0) {
      // No prerequisites, assume safe
      return 1.0;
    }
    
    const skillSet = new Set(acquiredSkills.map(s => s.toLowerCase()));
    const metPrerequisites = role.skill_prerequisites.filter(prereq =>
      skillSet.has(prereq.toLowerCase())
    );
    
    return metPrerequisites.length / role.skill_prerequisites.length;
  }
  
  /**
   * Calculate alignment score
   * Checks: cognitive requirements alignment, academic requirements alignment
   */
  private calculateAlignmentScore(
    role: CorporateRole,
    profile: AccumulatedProfile
  ): number {
    // 1. Cognitive requirements alignment
    const cognitiveAlignment = this.checkRequirementsAlignment(
      role.cognitive_requirements,
      profile.evolved_cognitive_signals
    );
    
    // 2. Academic requirements alignment
    const academicAlignment = this.checkRequirementsAlignment(
      role.academic_requirements,
      profile.evolved_academic_signals
    );
    
    // Average of cognitive and academic alignment
    return (cognitiveAlignment + academicAlignment) / 2.0;
  }
  
  /**
   * Check requirements alignment
   */
  private checkRequirementsAlignment(
    requirements: Record<string, number>,
    profileValues: Record<string, number>
  ): number {
    if (Object.keys(requirements).length === 0) {
      // No requirements, assume good alignment
      return 1.0;
    }
    
    let totalAlignment = 0;
    let count = 0;
    
    for (const [key, requiredValue] of Object.entries(requirements)) {
      const profileValue = profileValues[key] || 0.5;
      
      // Alignment: how close profile value is to required value
      // Perfect alignment = 1.0, poor alignment = 0.0
      const alignment = 1.0 - Math.abs(profileValue - requiredValue);
      totalAlignment += Math.max(0.0, alignment);
      count++;
    }
    
    return count > 0 ? totalAlignment / count : 1.0;
  }
  
  /**
   * Calculate forward-compatibility score
   * Checks: future role readiness, learning opportunity
   */
  private calculateForwardCompatibilityScore(
    role: CorporateRole,
    candidateRoles: CorporateRole[],
    patterns: TransitionPattern[],
    marketResearch: Map<string, MarketResearchData>
  ): number {
    // 1. Future role readiness (check if role prepares for future transitions)
    const futureRoleReadiness = this.checkFutureRoleReadiness(
      role,
      candidateRoles,
      patterns
    );
    
    // 2. Learning opportunity (from role definition)
    const learningScore = role.learning_opportunity;
    
    // 3. Market demand (from research)
    const marketScore = this.getMarketScore(role, marketResearch);
    
    // Average of three factors
    return (futureRoleReadiness + learningScore + marketScore) / 3.0;
  }
  
  /**
   * Check future role readiness
   */
  private checkFutureRoleReadiness(
    role: CorporateRole,
    candidateRoles: CorporateRole[],
    patterns: TransitionPattern[]
  ): number {
    // Check if this role has good transition patterns to future roles
    const rolePatterns = patterns.filter(p => p.from_role_id === role.role_id);
    
    if (rolePatterns.length === 0) {
      // No patterns found, assume moderate readiness
      return 0.5;
    }
    
    // Average frequency of transitions (higher = better)
    const avgFrequency = rolePatterns.reduce((sum, p) => sum + p.frequency, 0) / rolePatterns.length;
    
    // Check if role develops skills needed for future roles
    const skillsDeveloped = new Set(role.next_role_preparation.skills_developed);
    let futureRoleCompatibility = 0;
    let count = 0;
    
    for (const pattern of rolePatterns) {
      const toRole = candidateRoles.find(r => r.role_id === pattern.to_role_id);
      if (toRole) {
        const requiredSkills = new Set(pattern.required_skills);
        const skillsMet = [...requiredSkills].filter(s => skillsDeveloped.has(s)).length;
        const compatibility = requiredSkills.size > 0 
          ? skillsMet / requiredSkills.size 
          : 0.5;
        futureRoleCompatibility += compatibility;
        count++;
      }
    }
    
    const skillCompatibility = count > 0 ? futureRoleCompatibility / count : 0.5;
    
    // Combine frequency and skill compatibility
    return (avgFrequency * 0.6 + skillCompatibility * 0.4);
  }
  
  /**
   * Get market score from research
   */
  private getMarketScore(
    role: CorporateRole,
    marketResearch: Map<string, MarketResearchData>
  ): number {
    const research = marketResearch.get(role.role_id);
    if (!research) {
      return 0.5; // Default moderate score
    }
    
    // Map market demand to score
    const demandScores = {
      high: 1.0,
      medium: 0.6,
      low: 0.3,
    };
    
    return demandScores[research.market_demand] || 0.5;
  }
  
  /**
   * Generate deterministic reasoning
   */
  private generateReasoning(
    role: CorporateRole,
    totalScore: number,
    breakdown: { safetyScore: number; alignmentScore: number; forwardCompatibilityScore: number },
    profile: AccumulatedProfile
  ): string {
    const reasons: string[] = [];
    
    // Safety reasoning
    if (breakdown.safetyScore >= 0.8) {
      reasons.push(`High safety score (${(breakdown.safetyScore * 100).toFixed(0)}%): Role is cognitively sustainable with low stress risk`);
    } else if (breakdown.safetyScore >= 0.6) {
      reasons.push(`Moderate safety score (${(breakdown.safetyScore * 100).toFixed(0)}%): Role is generally safe with manageable requirements`);
    } else {
      reasons.push(`Safety considerations: Role requires careful evaluation of cognitive fit`);
    }
    
    // Alignment reasoning
    if (breakdown.alignmentScore >= 0.8) {
      reasons.push(`Strong alignment (${(breakdown.alignmentScore * 100).toFixed(0)}%): Profile matches role requirements well`);
    } else if (breakdown.alignmentScore >= 0.6) {
      reasons.push(`Moderate alignment (${(breakdown.alignmentScore * 100).toFixed(0)}%): Profile aligns with most role requirements`);
    } else {
      reasons.push(`Alignment considerations: Some adaptation may be needed`);
    }
    
    // Forward-compatibility reasoning
    if (breakdown.forwardCompatibilityScore >= 0.8) {
      reasons.push(`High forward-compatibility (${(breakdown.forwardCompatibilityScore * 100).toFixed(0)}%): Role prepares well for future transitions`);
    } else if (breakdown.forwardCompatibilityScore >= 0.6) {
      reasons.push(`Moderate forward-compatibility (${(breakdown.forwardCompatibilityScore * 100).toFixed(0)}%): Role provides reasonable preparation for future roles`);
    } else {
      reasons.push(`Forward-compatibility: Role provides some preparation for future transitions`);
    }
    
    // Overall score
    reasons.push(`Overall selection score: ${(totalScore * 100).toFixed(0)}%`);
    
    return reasons.join('. ') + '.';
  }
}

