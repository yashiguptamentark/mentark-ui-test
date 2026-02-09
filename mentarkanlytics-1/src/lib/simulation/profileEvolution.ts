/**
 * PROFILE EVOLUTION ENGINE
 * 
 * Evolves cognitive/academic profile based on accumulated experience.
 * Hybrid approach: skills-based + time-based + role-based evolution.
 */

import { CognitiveMap } from '../orchestration/types';
import { AccumulatedProfile, RoleTenure, CorporateRole } from './types';

export class ProfileEvolutionEngine {
  /**
   * Evolve profile after role tenure
   * Hybrid approach: skills-based + time-based + role-based
   */
  evolveProfile(
    baseProfile: CognitiveMap,
    roleTenure: RoleTenure,
    role: CorporateRole,
    existingProfile?: AccumulatedProfile
  ): AccumulatedProfile {
    // 1. Skills-based: Add acquired skills
    const existingSkills = existingProfile?.acquired_skills || [];
    const acquiredSkills = [...new Set([...existingSkills, ...roleTenure.skills_acquired])];
    
    // 2. Time-based: Gradual improvement over tenure
    const tenureYears = roleTenure.end_year 
      ? roleTenure.end_year - roleTenure.start_year
      : new Date().getFullYear() - roleTenure.start_year;
    const timeMultiplier = Math.min(1.0, tenureYears / 3.0); // Cap at 3 years for full effect
    
    // 3. Role-based: Improve signals based on role's growth areas
    const baseCognitive = existingProfile?.evolved_cognitive_signals || baseProfile.signals;
    const baseAcademic = existingProfile?.evolved_academic_signals || baseProfile.indices || {};
    
    const evolvedCognitive = { ...baseCognitive };
    const evolvedAcademic = { ...baseAcademic };
    
    // Apply cognitive growth from role tenure
    for (const [signal, delta] of Object.entries(roleTenure.cognitive_growth)) {
      const currentValue = evolvedCognitive[signal] || 0.5;
      const improvement = delta * timeMultiplier;
      evolvedCognitive[signal] = Math.min(1.0, Math.max(0.0, currentValue + improvement));
    }
    
    // Apply academic growth from role tenure
    for (const [index, delta] of Object.entries(roleTenure.academic_growth)) {
      const currentValue = evolvedAcademic[index] || 0.5;
      const improvement = delta * timeMultiplier;
      evolvedAcademic[index] = Math.min(1.0, Math.max(0.0, currentValue + improvement));
    }
    
    // Also apply growth from role's defined growth areas (if not already in tenure)
    for (const signalName of role.next_role_preparation.cognitive_growth_areas) {
      if (!(signalName in roleTenure.cognitive_growth)) {
        const currentValue = evolvedCognitive[signalName] || 0.5;
        // Default growth: 0.05 per year, capped
        const improvement = 0.05 * timeMultiplier;
        evolvedCognitive[signalName] = Math.min(1.0, Math.max(0.0, currentValue + improvement));
      }
    }
    
    for (const indexName of role.next_role_preparation.academic_growth_areas) {
      if (!(indexName in roleTenure.academic_growth)) {
        const currentValue = evolvedAcademic[indexName] || 0.5;
        // Default growth: 0.05 per year, capped
        const improvement = 0.05 * timeMultiplier;
        evolvedAcademic[indexName] = Math.min(1.0, Math.max(0.0, currentValue + improvement));
      }
    }
    
    // Update role history
    const roleHistory = existingProfile?.role_history || [];
    const updatedRoleHistory = [...roleHistory, roleTenure];
    
    // Calculate total years of experience
    const totalYearsExperience = existingProfile?.years_experience || 0;
    const newYearsExperience = totalYearsExperience + tenureYears;
    
    const userId = existingProfile?.user_id || (baseProfile.metadata as any)?.user_id || '';
    
    return {
      user_id: userId,
      current_role_id: role.role_id,
      years_experience: newYearsExperience,
      acquired_skills: acquiredSkills,
      role_history: updatedRoleHistory,
      evolved_cognitive_signals: evolvedCognitive,
      evolved_academic_signals: evolvedAcademic,
      last_updated: new Date().toISOString(),
      version: '1.0.0',
    };
  }
  
  /**
   * Initialize profile from base cognitive map
   */
  initializeProfile(cognitiveMap: CognitiveMap, userId?: string): AccumulatedProfile {
    return {
      user_id: userId || cognitiveMap.metadata?.user_id || '',
      current_role_id: null,
      years_experience: 0,
      acquired_skills: [],
      role_history: [],
      evolved_cognitive_signals: { ...cognitiveMap.signals },
      evolved_academic_signals: { ...(cognitiveMap.indices || {}) },
      last_updated: new Date().toISOString(),
      version: '1.0.0',
    };
  }
  
  /**
   * Create role tenure record from role and profile
   */
  createRoleTenure(
    role: CorporateRole,
    profile: AccumulatedProfile,
    startYear: number,
    endYear: number | null = null
  ): RoleTenure {
    // Calculate cognitive growth based on role's growth areas
    const cognitiveGrowth: Record<string, number> = {};
    for (const signalName of role.next_role_preparation.cognitive_growth_areas) {
      // Default growth: 0.1 per year in this role
      const tenureYears = endYear 
        ? endYear - startYear
        : new Date().getFullYear() - startYear;
      cognitiveGrowth[signalName] = Math.min(0.3, 0.1 * tenureYears); // Cap at 0.3 total
    }
    
    // Calculate academic growth based on role's growth areas
    const academicGrowth: Record<string, number> = {};
    for (const indexName of role.next_role_preparation.academic_growth_areas) {
      const tenureYears = endYear 
        ? endYear - startYear
        : new Date().getFullYear() - startYear;
      academicGrowth[indexName] = Math.min(0.3, 0.1 * tenureYears); // Cap at 0.3 total
    }
    
    return {
      role_id: role.role_id,
      job_title: role.job_title,
      start_year: startYear,
      end_year: endYear,
      skills_acquired: [...role.next_role_preparation.skills_developed],
      cognitive_growth: cognitiveGrowth,
      academic_growth: academicGrowth,
    };
  }
}

