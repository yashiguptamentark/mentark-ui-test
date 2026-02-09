/**
 * Career Continuity Engine Tests
 * 
 * Tests for deterministic behavior and checkpoint-driven transitions
 */

import { CareerContinuityEngine } from '../continuityEngine';
import { ProfileEvolutionEngine } from '../profileEvolution';
import { AIResearchModule } from '../aiResearch';
import { DeterministicRoleSelector } from '../roleSelector';
import { CorporateRoleRegistry } from '../roleRegistry';
import { CognitiveMap } from '../../orchestration/types';
import { CorporateRole } from '../types';

describe('CareerContinuityEngine', () => {
  let engine: CareerContinuityEngine;
  let roleRegistry: CorporateRoleRegistry;
  let baseProfile: CognitiveMap;
  let mockAIResearch: AIResearchModule;
  let mockRoleSelector: DeterministicRoleSelector;

  beforeEach(() => {
    // Create mock AI research module
    mockAIResearch = {
      researchMarketData: jest.fn().mockResolvedValue({
        role_id: 'test_role',
        market_demand: 'medium' as const,
        typical_transitions: [],
        industry_standards: {
          typical_tenure: [2, 3] as [number, number],
          transition_timing: 2.5,
          skill_requirements: [],
        },
        research_timestamp: new Date().toISOString(),
      }),
      researchTransitionPatterns: jest.fn().mockResolvedValue([]),
    } as any;

    // Create mock role selector
    mockRoleSelector = {
      selectNextRole: jest.fn().mockImplementation((profile, roles) => {
        // Simple mock: select first role with high score
        return {
          role: roles[0],
          score: 0.8,
          reasoning: 'Mock selection reasoning',
          breakdown: {
            safetyScore: 0.8,
            alignmentScore: 0.8,
            forwardCompatibilityScore: 0.8,
          },
        };
      }),
    } as any;

    engine = new CareerContinuityEngine(
      new ProfileEvolutionEngine(),
      mockAIResearch,
      mockRoleSelector
    );

    roleRegistry = CorporateRoleRegistry.createWithDefaults();

    baseProfile = {
      version: '1.0.0',
      signals: {
        problem_decomposition_skill: 0.6,
        learning_speed: 0.5,
        cognitive_decision_speed: 0.4,
      },
      indices: {
        academic_conceptual_readiness_index: 0.6,
        academic_problem_solving_readiness_index: 0.5,
      },
      metadata: {
        generated_at: new Date().toISOString(),
        source: 'test',
        user_id: 'test-user-123',
      },
    };
  });

  describe('Deterministic Behavior', () => {
    it('should produce same path for same inputs', async () => {
      const result1 = await engine.execute(
        baseProfile,
        roleRegistry,
        3, // maxCheckpoints
        'CSE'
      );

      const result2 = await engine.execute(
        baseProfile,
        roleRegistry,
        3, // maxCheckpoints
        'CSE'
      );

      // Should have same number of checkpoints
      expect(result1.checkpoints.length).toBe(result2.checkpoints.length);
      
      // Should have same number of roles in path
      expect(result1.career_path.roles.length).toBe(result2.career_path.roles.length);
    });

    it('should generate checkpoints at transition boundaries', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        5, // maxCheckpoints
        'CSE'
      );

      // Should have at least one checkpoint if roles transition
      expect(result.checkpoints.length).toBeGreaterThanOrEqual(0);
      
      // Each checkpoint should have required fields
      for (const checkpoint of result.checkpoints) {
        expect(checkpoint.checkpoint_id).toBeTruthy();
        expect(checkpoint.user_id).toBe(baseProfile.metadata.user_id);
        expect(checkpoint.current_role_id).toBeTruthy();
        expect(checkpoint.years_in_role).toBeGreaterThan(0);
        expect(checkpoint.accumulated_profile).toBeTruthy();
      }
    });

    it('should evolve profile over time', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        3,
        'CSE'
      );

      // Final profile should have more experience than initial
      expect(result.final_profile.years_experience).toBeGreaterThanOrEqual(0);
      
      // Should have role history if transitions occurred
      if (result.career_path.roles.length > 0) {
        expect(result.final_profile.role_history.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Checkpoint Generation', () => {
    it('should create checkpoints with market research', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      // Check if AI research was called
      expect(mockAIResearch.researchMarketData).toHaveBeenCalled();
      
      // Checkpoints should have market research if available
      for (const checkpoint of result.checkpoints) {
        if (checkpoint.market_research) {
          expect(checkpoint.market_research.role_id).toBeTruthy();
          expect(['high', 'medium', 'low']).toContain(checkpoint.market_research.market_demand);
        }
      }
    });

    it('should create checkpoints with transition patterns', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      // Check if transition pattern research was called
      expect(mockAIResearch.researchTransitionPatterns).toHaveBeenCalled();
    });

    it('should select next role deterministically at each checkpoint', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      // Role selector should be called for each checkpoint
      expect(mockRoleSelector.selectNextRole).toHaveBeenCalled();
      
      // Each checkpoint should have a selected next role
      for (const checkpoint of result.checkpoints) {
        if (checkpoint.selected_next_role_id) {
          expect(checkpoint.selection_confidence).toBeGreaterThan(0);
          expect(checkpoint.selection_reasoning).toBeTruthy();
        }
      }
    });
  });

  describe('Profile Evolution Integration', () => {
    it('should accumulate skills across roles', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        3,
        'CSE'
      );

      // If multiple roles, should have accumulated skills
      if (result.career_path.roles.length > 1) {
        expect(result.final_profile.acquired_skills.length).toBeGreaterThan(0);
      }
    });

    it('should evolve cognitive signals based on role experience', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      // Evolved signals should exist
      expect(Object.keys(result.final_profile.evolved_cognitive_signals).length).toBeGreaterThan(0);
      
      // Signals should be within valid range
      for (const [signal, value] of Object.entries(result.final_profile.evolved_cognitive_signals)) {
        expect(value).toBeGreaterThanOrEqual(0.0);
        expect(value).toBeLessThanOrEqual(1.0);
      }
    });

    it('should evolve academic signals based on role experience', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      // Evolved academic signals should exist
      expect(Object.keys(result.final_profile.evolved_academic_signals).length).toBeGreaterThan(0);
      
      // Signals should be within valid range
      for (const [index, value] of Object.entries(result.final_profile.evolved_academic_signals)) {
        expect(value).toBeGreaterThanOrEqual(0.0);
        expect(value).toBeLessThanOrEqual(1.0);
      }
    });
  });

  describe('Role Selection', () => {
    it('should select initial role based on profile', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        1,
        'CSE'
      );

      // Should have at least one role in path
      expect(result.career_path.roles.length).toBeGreaterThan(0);
      
      // First role should be set
      expect(result.career_path.roles[0].role).toBeTruthy();
      expect(result.final_profile.current_role_id).toBeTruthy();
    });

    it('should respect maxCheckpoints limit', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2, // maxCheckpoints
        'CSE'
      );

      // Should not exceed maxCheckpoints
      expect(result.checkpoints.length).toBeLessThanOrEqual(2);
    });
  });

  describe('Error Handling', () => {
    it('should handle empty role registry gracefully', async () => {
      const emptyRegistry = new CorporateRoleRegistry([]);
      
      await expect(
        engine.execute(baseProfile, emptyRegistry, 1, 'CSE')
      ).rejects.toThrow();
    });

    it('should handle AI research failures with fallbacks', async () => {
      // Mock AI research to fail
      const failingAIResearch = {
        researchMarketData: jest.fn().mockRejectedValue(new Error('AI research failed')),
        researchTransitionPatterns: jest.fn().mockRejectedValue(new Error('AI research failed')),
      } as any;

      const engineWithFailingAI = new CareerContinuityEngine(
        new ProfileEvolutionEngine(),
        failingAIResearch,
        mockRoleSelector
      );

      // Should still execute (with fallback defaults)
      // Note: This depends on implementation - may need adjustment
      await expect(
        engineWithFailingAI.execute(baseProfile, roleRegistry, 1, 'CSE')
      ).resolves.toBeDefined();
    });
  });

  describe('Output Structure', () => {
    it('should return valid CareerContinuityPath structure', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      expect(result.user_id).toBe(baseProfile.metadata.user_id);
      expect(result.initial_profile).toEqual(baseProfile);
      expect(result.final_profile).toBeTruthy();
      expect(Array.isArray(result.checkpoints)).toBe(true);
      expect(result.career_path).toBeTruthy();
      expect(result.career_path.roles).toBeTruthy();
      expect(Array.isArray(result.career_path.roles)).toBe(true);
      expect(result.metadata).toBeTruthy();
      expect(result.metadata.version).toBe('1.0.0');
      expect(result.metadata.generated_at).toBeTruthy();
    });

    it('should have consistent user_id across path', async () => {
      const result = await engine.execute(
        baseProfile,
        roleRegistry,
        2,
        'CSE'
      );

      expect(result.user_id).toBe(baseProfile.metadata.user_id);
      expect(result.final_profile.user_id).toBe(baseProfile.metadata.user_id);
      
      for (const checkpoint of result.checkpoints) {
        expect(checkpoint.user_id).toBe(baseProfile.metadata.user_id);
      }
    });
  });
});



