/**
 * Deterministic Behavior Tests
 * 
 * Tests to ensure same inputs always produce same outputs
 */

import { ProfileEvolutionEngine } from '../profileEvolution';
import { DeterministicRoleSelector } from '../roleSelector';
import { CorporateRoleRegistry } from '../roleRegistry';
import { CognitiveMap } from '../../orchestration/types';
import { AccumulatedProfile, CorporateRole, RoleTenure } from '../types';

describe('Deterministic Behavior', () => {
  describe('Profile Evolution Determinism', () => {
    it('should produce identical results for same inputs', () => {
      const engine = new ProfileEvolutionEngine();
      
      const baseProfile: CognitiveMap = {
        version: '1.0.0',
        signals: {
          problem_decomposition_skill: 0.6,
          learning_speed: 0.5,
        },
        indices: {
          academic_conceptual_readiness_index: 0.6,
        },
        metadata: {
          generated_at: new Date().toISOString(),
          source: 'test',
          user_id: 'test-user',
        },
      };

      const role: CorporateRole = {
        role_id: 'test_role',
        job_title: 'Test Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['skill1'],
          cognitive_growth_areas: ['problem_decomposition_skill'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const roleTenure: RoleTenure = {
        role_id: role.role_id,
        job_title: role.job_title,
        start_year: 2020,
        end_year: 2022,
        skills_acquired: ['skill1'],
        cognitive_growth: {
          problem_decomposition_skill: 0.1,
        },
        academic_growth: {
          academic_conceptual_readiness_index: 0.1,
        },
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      
      const result1 = engine.evolveProfile(baseProfile, roleTenure, role, initialProfile);
      const result2 = engine.evolveProfile(baseProfile, roleTenure, role, initialProfile);

      // Should be identical
      expect(result1.evolved_cognitive_signals).toEqual(result2.evolved_cognitive_signals);
      expect(result1.evolved_academic_signals).toEqual(result2.evolved_academic_signals);
      expect(result1.acquired_skills).toEqual(result2.acquired_skills);
      expect(result1.years_experience).toBe(result2.years_experience);
    });

    it('should produce deterministic results across multiple evolutions', () => {
      const engine = new ProfileEvolutionEngine();
      
      const baseProfile: CognitiveMap = {
        version: '1.0.0',
        signals: { problem_decomposition_skill: 0.5 },
        indices: { academic_conceptual_readiness_index: 0.5 },
        metadata: {
          generated_at: new Date().toISOString(),
          source: 'test',
          user_id: 'test-user',
        },
      };

      const role: CorporateRole = {
        role_id: 'test_role',
        job_title: 'Test Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['skill1'],
          cognitive_growth_areas: ['problem_decomposition_skill'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const roleTenure: RoleTenure = {
        role_id: role.role_id,
        job_title: role.job_title,
        start_year: 2020,
        end_year: 2022,
        skills_acquired: ['skill1'],
        cognitive_growth: { problem_decomposition_skill: 0.1 },
        academic_growth: { academic_conceptual_readiness_index: 0.1 },
      };

      let profile1 = engine.initializeProfile(baseProfile);
      let profile2 = engine.initializeProfile(baseProfile);

      // Evolve both profiles identically
      profile1 = engine.evolveProfile(baseProfile, roleTenure, role, profile1);
      profile2 = engine.evolveProfile(baseProfile, roleTenure, role, profile2);

      // Should still be identical
      expect(profile1.evolved_cognitive_signals).toEqual(profile2.evolved_cognitive_signals);
    });
  });

  describe('Role Selection Determinism', () => {
    it('should select same role for same inputs', () => {
      const selector = new DeterministicRoleSelector();
      
      const profile: AccumulatedProfile = {
        user_id: 'test-user',
        current_role_id: null,
        years_experience: 0,
        acquired_skills: ['programming'],
        role_history: [],
        evolved_cognitive_signals: {
          problem_decomposition_skill: 0.7,
        },
        evolved_academic_signals: {
          academic_conceptual_readiness_index: 0.7,
        },
        last_updated: new Date().toISOString(),
        version: '1.0.0',
      };

      const role: CorporateRole = {
        role_id: 'test_role',
        job_title: 'Test Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: ['programming'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: [],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const result1 = selector.selectNextRole(profile, [role], new Map(), []);
      const result2 = selector.selectNextRole(profile, [role], new Map(), []);

      expect(result1.role.role_id).toBe(result2.role.role_id);
      expect(result1.score).toBe(result2.score);
      expect(result1.breakdown).toEqual(result2.breakdown);
    });

    it('should produce same scores for same candidate roles', () => {
      const selector = new DeterministicRoleSelector();
      
      const profile: AccumulatedProfile = {
        user_id: 'test-user',
        current_role_id: null,
        years_experience: 0,
        acquired_skills: ['programming'],
        role_history: [],
        evolved_cognitive_signals: {
          problem_decomposition_skill: 0.7,
        },
        evolved_academic_signals: {},
        last_updated: new Date().toISOString(),
        version: '1.0.0',
      };

      const role1: CorporateRole = {
        role_id: 'role_1',
        job_title: 'Role 1',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: ['programming'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: [],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.5,
        stress_risk: 0.3,
        learning_opportunity: 0.8,
        version: '1.0.0',
      };

      const role2: CorporateRole = {
        role_id: 'role_2',
        job_title: 'Role 2',
        industry: 'Technology',
        company_type: 'Startup',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: ['programming'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: [],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.6,
        version: '1.0.0',
      };

      const result1 = selector.selectNextRole(profile, [role1, role2], new Map(), []);
      const result2 = selector.selectNextRole(profile, [role1, role2], new Map(), []);

      // Should select same role
      expect(result1.role.role_id).toBe(result2.role.role_id);
      
      // Scores should be identical
      expect(result1.score).toBe(result2.score);
    });
  });

  describe('Registry Determinism', () => {
    it('should return same roles in same order', () => {
      const registry = CorporateRoleRegistry.createWithDefaults();
      
      const roles1 = registry.getAllRoles();
      const roles2 = registry.getAllRoles();

      expect(roles1.length).toBe(roles2.length);
      expect(roles1.map(r => r.role_id)).toEqual(roles2.map(r => r.role_id));
    });

    it('should filter roles consistently by branch', () => {
      const registry = CorporateRoleRegistry.createWithDefaults();
      
      const cseRoles1 = registry.getRolesForBranch('CSE');
      const cseRoles2 = registry.getRolesForBranch('CSE');

      expect(cseRoles1.length).toBe(cseRoles2.length);
      expect(cseRoles1.map(r => r.role_id)).toEqual(cseRoles2.map(r => r.role_id));
    });
  });

  describe('No Randomness', () => {
    it('should not use random values in profile evolution', () => {
      const engine = new ProfileEvolutionEngine();
      
      const baseProfile: CognitiveMap = {
        version: '1.0.0',
        signals: { problem_decomposition_skill: 0.5 },
        indices: {},
        metadata: {
          generated_at: new Date().toISOString(),
          source: 'test',
          user_id: 'test-user',
        },
      };

      const role: CorporateRole = {
        role_id: 'test_role',
        job_title: 'Test Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: [],
          cognitive_growth_areas: ['problem_decomposition_skill'],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const roleTenure: RoleTenure = {
        role_id: role.role_id,
        job_title: role.job_title,
        start_year: 2020,
        end_year: 2022,
        skills_acquired: [],
        cognitive_growth: {},
        academic_growth: {},
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      const result1 = engine.evolveProfile(baseProfile, roleTenure, role, initialProfile);
      const result2 = engine.evolveProfile(baseProfile, roleTenure, role, initialProfile);

      // Should be exactly the same (no randomness)
      expect(result1.evolved_cognitive_signals.problem_decomposition_skill).toBe(
        result2.evolved_cognitive_signals.problem_decomposition_skill
      );
    });
  });
});



