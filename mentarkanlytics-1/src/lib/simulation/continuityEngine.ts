/**
 * CAREER CONTINUITY ENGINE
 * 
 * Main engine that orchestrates checkpoint-driven transitions.
 * Generates one deterministic path with checkpoints.
 */

import { CognitiveMap } from '../orchestration/types';
import {
  AccumulatedProfile,
  CorporateRole,
  TransitionCheckpoint,
  CareerContinuityPath,
  RoleTenure,
} from './types';
import { ProfileEvolutionEngine } from './profileEvolution';
import { AIResearchModule } from './aiResearch';
import { DeterministicRoleSelector } from './roleSelector';
import { AlignmentRoleSelector, AlignmentStrategy } from './alignmentRoleSelector';
import { CorporateRoleRegistry } from './roleRegistry';
import { logger } from '../utils/logger';

export class CareerContinuityEngine {
  private profileEvolution: ProfileEvolutionEngine;
  private aiResearch: AIResearchModule;
  private roleSelector: DeterministicRoleSelector;
  private alignmentRoleSelector: AlignmentRoleSelector;
  
  constructor(
    profileEvolution?: ProfileEvolutionEngine,
    aiResearch?: AIResearchModule,
    roleSelector?: DeterministicRoleSelector
  ) {
    this.profileEvolution = profileEvolution || new ProfileEvolutionEngine();
    this.aiResearch = aiResearch || new AIResearchModule();
    this.roleSelector = roleSelector || new DeterministicRoleSelector();
    this.alignmentRoleSelector = new AlignmentRoleSelector();
  }
  
  /**
   * Execute career continuity simulation
   * Generates one deterministic path with checkpoints
   * 
   * @param alignmentStrategy - Optional alignment strategy ('strong', 'moderate', 'exploratory')
   *                            When provided, uses alignment-based role selection
   */
  async execute(
    initialProfile: CognitiveMap,
    roleRegistry: CorporateRoleRegistry,
    maxCheckpoints: number = 5,
    branch?: string,
    alignmentStrategy?: AlignmentStrategy
  ): Promise<CareerContinuityPath> {
    // Initialize profile
    const userId = (initialProfile.metadata as any)?.user_id || '';
    let accumulatedProfile = this.profileEvolution.initializeProfile(initialProfile, userId);
    
    const checkpoints: TransitionCheckpoint[] = [];
    let currentRole: CorporateRole | null = null;
    const roleHistory: Array<{ role: CorporateRole; tenure: RoleTenure; checkpoint?: TransitionCheckpoint }> = [];
    
    // Start with initial role selection
    currentRole = await this.selectInitialRole(accumulatedProfile, roleRegistry, branch, alignmentStrategy);
    
    if (!currentRole) {
      throw new Error('No suitable initial role found');
    }
    
    accumulatedProfile.current_role_id = currentRole.role_id;
    const startYear = new Date().getFullYear();
    let currentYear = startYear;
    
    // Simulate checkpoints
    let checkpointCount = 0;
    const maxIterations = maxCheckpoints * 10; // Safety limit
    let iterations = 0;
    
    while (checkpointCount < maxCheckpoints && iterations < maxIterations) {
      iterations++;
      
      // Check if transition needed
      const yearsInRole = this.calculateYearsInRole(currentRole, accumulatedProfile, startYear, currentYear);
      
      if (yearsInRole >= currentRole.transition_checkpoint) {
        // Create checkpoint
        const checkpoint = await this.createCheckpoint(
          accumulatedProfile,
          currentRole,
          roleRegistry,
          yearsInRole,
          branch
        );
        
        // Select next role (deterministic)
        // Filter candidate roles by branch if branch is provided
        let candidateRoles = roleRegistry.getCandidateRoles(currentRole);
        if (branch) {
          // Filter to only include roles from the same branch/industry
          const branchRoles = roleRegistry.getRolesForBranch(branch as any);
          const branchRoleIds = new Set(branchRoles.map(r => r.role_id));
          candidateRoles = candidateRoles.filter(r => branchRoleIds.has(r.role_id));
        }
        if (candidateRoles.length === 0) {
          // No more candidate roles, end simulation
          break;
        }
        
        // Build exclusion lists to prevent duplicates
        const excludeRoleIds = roleHistory.map(r => r.role.role_id);
        const excludeJobTitles = roleHistory.map(r => r.role.job_title);
        
        const marketResearchMap = new Map();
        if (checkpoint.market_research) {
          marketResearchMap.set(currentRole.role_id, checkpoint.market_research);
        }
        
        // Use alignment-based selector if strategy provided, otherwise use base selector
        const selection = alignmentStrategy
          ? this.alignmentRoleSelector.selectNextRole(
              accumulatedProfile,
              candidateRoles,
              marketResearchMap,
              checkpoint.transition_patterns || [],
              alignmentStrategy,
              excludeRoleIds,
              excludeJobTitles
            )
          : this.roleSelector.selectNextRole(
              accumulatedProfile,
              candidateRoles,
              marketResearchMap,
              checkpoint.transition_patterns || [],
              excludeRoleIds,
              excludeJobTitles
            );
        
        // Validate that selected role is different from current role
        if (selection.role.role_id === currentRole.role_id) {
          logger.warn(`[CareerContinuityEngine] Selected role ${selection.role.role_id} is same as current role. Ending simulation.`);
          break;
        }
        
        // Create role tenure record
        const roleTenure = this.profileEvolution.createRoleTenure(
          currentRole,
          accumulatedProfile,
          currentYear - yearsInRole,
          currentYear
        );
        
        // Update profile with role tenure
        accumulatedProfile = this.profileEvolution.evolveProfile(
          initialProfile,
          roleTenure,
          currentRole,
          accumulatedProfile
        );
        
        // Update checkpoint with selection
        checkpoint.selected_next_role_id = selection.role.role_id;
        checkpoint.selection_confidence = selection.score;
        checkpoint.selection_reasoning = selection.reasoning;
        
        checkpoints.push(checkpoint);
        roleHistory.push({
          role: currentRole,
          tenure: roleTenure,
          checkpoint,
        });
        
        // Validate transition makes sense (not backwards progression)
        const isProgression = this.validateProgression(currentRole, selection.role);
        if (!isProgression) {
          logger.warn(`[CareerContinuityEngine] Transition from ${currentRole.job_title} to ${selection.role.job_title} may not represent progression. Continuing anyway.`);
        }
        
        // Move to next role
        currentRole = selection.role;
        accumulatedProfile.current_role_id = currentRole.role_id;
        currentYear += 0.5; // Small increment for next role start
        checkpointCount++;
      } else {
        // Continue in current role (simulate time passage)
        currentYear += 0.5; // Simulate 6 months
        accumulatedProfile.years_experience += 0.5;
      }
    }
    
    // Add final role to history if still in a role
    if (currentRole && roleHistory.length === 0 || roleHistory[roleHistory.length - 1]?.role.role_id !== currentRole.role_id) {
      const finalTenure = this.profileEvolution.createRoleTenure(
        currentRole,
        accumulatedProfile,
        currentYear - this.calculateYearsInRole(currentRole, accumulatedProfile, startYear, currentYear),
        null // Current role
      );
      roleHistory.push({
        role: currentRole,
        tenure: finalTenure,
      });
    }
    
    return {
      user_id: userId,
      initial_profile: initialProfile,
      final_profile: accumulatedProfile,
      checkpoints,
      career_path: {
        roles: roleHistory,
      },
      metadata: {
        version: '1.0.0',
        generated_at: new Date().toISOString(),
      },
    };
  }
  
  /**
   * Select initial role based on profile
   */
  private async selectInitialRole(
    profile: AccumulatedProfile,
    roleRegistry: CorporateRoleRegistry,
    branch?: string,
    alignmentStrategy?: AlignmentStrategy
  ): Promise<CorporateRole | null> {
    // Get candidate roles (filter by branch if provided)
    const candidateRoles = branch
      ? roleRegistry.getRolesForBranch(branch as any)
      : roleRegistry.getAllRoles();
    
    if (candidateRoles.length === 0) {
      return null;
    }
    
    // Use alignment-based selector if strategy provided, otherwise use base selector
    // For initial selection, use empty market research and patterns
    const selection = alignmentStrategy
      ? this.alignmentRoleSelector.selectNextRole(
          profile,
          candidateRoles,
          new Map(),
          [],
          alignmentStrategy
        )
      : this.roleSelector.selectNextRole(
          profile,
          candidateRoles,
          new Map(),
          []
        );
    
    return selection.role;
  }
  
  /**
   * Create checkpoint
   */
  private async createCheckpoint(
    profile: AccumulatedProfile,
    currentRole: CorporateRole,
    roleRegistry: CorporateRoleRegistry,
    yearsInRole: number,
    branch?: string
  ): Promise<TransitionCheckpoint> {
    // Use AI to research market data and transition patterns
    // IMPORTANT: AI research is optional and must never break the deterministic simulation.
    // If AI research fails (network, missing keys, mocked failures in tests), continue with fallbacks.
    let marketResearch;
    try {
      marketResearch = await this.aiResearch.researchMarketData(currentRole);
    } catch (error) {
      logger.warn('[CareerContinuityEngine] Market research failed, continuing without market research', { error: error instanceof Error ? error.message : String(error) });
      marketResearch = undefined;
    }
    let candidateRoles = roleRegistry.getCandidateRoles(currentRole);
    // Filter by branch if provided
    if (branch) {
      const branchRoles = roleRegistry.getRolesForBranch(branch as any);
      const branchRoleIds = new Set(branchRoles.map(r => r.role_id));
      candidateRoles = candidateRoles.filter(r => branchRoleIds.has(r.role_id));
    }
    let transitionPatterns;
    try {
      transitionPatterns = await this.aiResearch.researchTransitionPatterns(currentRole, candidateRoles);
    } catch (error) {
      logger.warn('[CareerContinuityEngine] Transition pattern research failed, continuing without patterns', { error: error instanceof Error ? error.message : String(error) });
      transitionPatterns = undefined;
    }
    
    return {
      checkpoint_id: `checkpoint_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      user_id: profile.user_id,
      current_role_id: currentRole.role_id,
      years_in_role: yearsInRole,
      accumulated_profile: profile,
      market_research: marketResearch,
      transition_patterns: transitionPatterns,
      selected_next_role_id: null, // Will be set by selector
      selection_confidence: 0.0,
      selection_reasoning: '',
      timestamp: new Date().toISOString(),
    };
  }
  
  /**
   * Calculate years in role
   */
  private calculateYearsInRole(
    role: CorporateRole,
    profile: AccumulatedProfile,
    startYear: number,
    currentYear: number
  ): number {
    // Find role in history
    const roleHistoryEntry = profile.role_history.find(r => r.role_id === role.role_id);
    
    if (roleHistoryEntry) {
      const endYear = roleHistoryEntry.end_year || currentYear;
      return endYear - roleHistoryEntry.start_year;
    }
    
    // If not in history, calculate from start year
    return currentYear - startYear;
  }
  
  /**
   * Build career path from checkpoints
   */
  private buildCareerPath(checkpoints: TransitionCheckpoint[]): CareerContinuityPath['career_path'] {
    // This is already built in execute method
    return { roles: [] };
  }
  
  /**
   * Validate that transition represents career progression
   * Checks if new role has higher cognitive load, more skills, or represents growth
   */
  private validateProgression(currentRole: CorporateRole, nextRole: CorporateRole): boolean {
    // Check if next role has higher cognitive load (indicates progression)
    if (nextRole.cognitive_load > currentRole.cognitive_load) {
      return true;
    }
    
    // Check if next role requires more skills (indicates progression)
    if (nextRole.skill_prerequisites.length > currentRole.skill_prerequisites.length) {
      return true;
    }
    
    // Check if next role has higher learning opportunity (indicates growth)
    if (nextRole.learning_opportunity > currentRole.learning_opportunity) {
      return true;
    }
    
    // Check job title progression (Senior, Lead, Manager, etc.)
    const currentTitle = currentRole.job_title.toLowerCase();
    const nextTitle = nextRole.job_title.toLowerCase();
    
    const progressionKeywords = ['senior', 'lead', 'principal', 'manager', 'director', 'architect', 'head'];
    const hasProgressionKeyword = progressionKeywords.some(keyword => 
      nextTitle.includes(keyword) && !currentTitle.includes(keyword)
    );
    
    if (hasProgressionKeyword) {
      return true;
    }
    
    // If none of the above, still allow (might be lateral move or specialization)
    return true;
  }
}

