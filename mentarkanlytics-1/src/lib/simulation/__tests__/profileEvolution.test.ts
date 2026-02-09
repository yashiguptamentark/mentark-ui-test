/**
 * Profile Evolution Engine Tests
 * 
 * Tests for deterministic profile evolution behavior
 */

import { ProfileEvolutionEngine } from '../profileEvolution';
import { CognitiveMap } from '../../orchestration/types';
import { CorporateRole, RoleTenure, AccumulatedProfile } from '../types';

describe('ProfileEvolutionEngine', () => {
  let engine: ProfileEvolutionEngine;
  let baseProfile: CognitiveMap;

  beforeEach(() => {
    engine = new ProfileEvolutionEngine();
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

  describe('initializeProfile', () => {
    it('should initialize profile from cognitive map', () => {
      const profile = engine.initializeProfile(baseProfile, 'test-user-123');

      expect(profile.user_id).toBe('test-user-123');
      expect(profile.current_role_id).toBeNull();
      expect(profile.years_experience).toBe(0);
      expect(profile.acquired_skills).toEqual([]);
      expect(profile.role_history).toEqual([]);
      expect(profile.evolved_cognitive_signals).toEqual(baseProfile.signals);
      expect(profile.evolved_academic_signals).toEqual(baseProfile.indices);
    });

    it('should preserve all cognitive signals', () => {
      const profile = engine.initializeProfile(baseProfile);
      expect(Object.keys(profile.evolved_cognitive_signals)).toEqual(
        Object.keys(baseProfile.signals)
      );
    });

    it('should preserve all academic signals', () => {
      const profile = engine.initializeProfile(baseProfile);
      expect(Object.keys(profile.evolved_academic_signals)).toEqual(
        Object.keys(baseProfile.indices || {})
      );
    });
  });

  describe('evolveProfile', () => {
    const testRole: CorporateRole = {
      role_id: 'test_role_1',
      job_title: 'Software Engineer',
      industry: 'Technology',
      company_type: 'FAANG',
      cognitive_requirements: {},
      academic_requirements: {},
      skill_prerequisites: ['programming'],
      typical_tenure_years: [2, 3],
      transition_checkpoint: 2.5,
      next_role_preparation: {
        skills_developed: ['software development', 'code review'],
        cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
        academic_growth_areas: ['academic_conceptual_readiness_index'],
      },
      cognitive_load: 0.7,
      stress_risk: 0.5,
      learning_opportunity: 0.8,
      version: '1.0.0',
    };

    it('should add acquired skills to profile', () => {
      const roleTenure: RoleTenure = {
        role_id: testRole.role_id,
        job_title: testRole.job_title,
        start_year: 2020,
        end_year: 2022,
        skills_acquired: ['software development', 'code review'],
        cognitive_growth: {
          problem_decomposition_skill: 0.1,
        },
        academic_growth: {},
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      const evolved = engine.evolveProfile(baseProfile, roleTenure, testRole, initialProfile);

      expect(evolved.acquired_skills).toContain('software development');
      expect(evolved.acquired_skills).toContain('code review');
    });

    it('should evolve cognitive signals based on role tenure', () => {
      const roleTenure: RoleTenure = {
        role_id: testRole.role_id,
        job_title: testRole.job_title,
        start_year: 2020,
        end_year: 2022, // 2 years
        skills_acquired: [],
        cognitive_growth: {
          problem_decomposition_skill: 0.15,
          learning_speed: 0.1,
        },
        academic_growth: {},
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      const evolved = engine.evolveProfile(baseProfile, roleTenure, testRole, initialProfile);

      // Time multiplier: 2 years / 3 = 0.67
      // Expected: 0.6 + (0.15 * 0.67) = 0.6 + 0.1 = 0.7
      expect(evolved.evolved_cognitive_signals.problem_decomposition_skill).toBeCloseTo(0.7, 1);
    });

    it('should evolve academic signals based on role tenure', () => {
      const roleTenure: RoleTenure = {
        role_id: testRole.role_id,
        job_title: testRole.job_title,
        start_year: 2020,
        end_year: 2023, // 3 years (full multiplier)
        skills_acquired: [],
        cognitive_growth: {},
        academic_growth: {
          academic_conceptual_readiness_index: 0.2,
        },
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      const evolved = engine.evolveProfile(baseProfile, roleTenure, testRole, initialProfile);

      // Time multiplier: 1.0 (capped at 3 years)
      // Expected: 0.6 + (0.2 * 1.0) = 0.8
      expect(evolved.evolved_academic_signals.academic_conceptual_readiness_index).toBeCloseTo(0.8, 1);
    });

    it('should cap signal values at 1.0', () => {
      const roleTenure: RoleTenure = {
        role_id: testRole.role_id,
        job_title: testRole.job_title,
        start_year: 2020,
        end_year: 2025, // 5 years (beyond cap)
        skills_acquired: [],
        cognitive_growth: {
          problem_decomposition_skill: 0.5, // Large growth
        },
        academic_growth: {},
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      const evolved = engine.evolveProfile(baseProfile, roleTenure, testRole, initialProfile);

      // Should be capped at 1.0
      expect(evolved.evolved_cognitive_signals.problem_decomposition_skill).toBeLessThanOrEqual(1.0);
    });

    it('should cap signal values at 0.0 minimum', () => {
      const lowBaseProfile: CognitiveMap = {
        ...baseProfile,
        signals: {
          problem_decomposition_skill: 0.1,
        },
      };

      const roleTenure: RoleTenure = {
        role_id: testRole.role_id,
        job_title: testRole.job_title,
        start_year: 2020,
        end_year: 2022,
        skills_acquired: [],
        cognitive_growth: {
          problem_decomposition_skill: -0.2, // Negative growth
        },
        academic_growth: {},
      };

      const initialProfile = engine.initializeProfile(lowBaseProfile);
      const evolved = engine.evolveProfile(lowBaseProfile, roleTenure, testRole, initialProfile);

      // Should be capped at 0.0
      expect(evolved.evolved_cognitive_signals.problem_decomposition_skill).toBeGreaterThanOrEqual(0.0);
    });

    it('should apply growth from role definition if not in tenure', () => {
      const roleTenure: RoleTenure = {
        role_id: testRole.role_id,
        job_title: testRole.job_title,
        start_year: 2020,
        end_year: 2022,
        skills_acquired: [],
        cognitive_growth: {}, // No explicit growth
        academic_growth: {},
      };

      const initialProfile = engine.initializeProfile(baseProfile);
      const evolved = engine.evolveProfile(baseProfile, roleTenure, testRole, initialProfile);

      // Should still grow based on role's growth areas
      const originalValue = baseProfile.signals.problem_decomposition_skill;
      expect(evolved.evolved_cognitive_signals.problem_decomposition_skill).toBeGreaterThan(originalValue);
    });

    it('should accumulate skills across multiple roles', () => {
      const roleTenure1: RoleTenure = {
        role_id: 'role_1',
        job_title: 'Junior Engineer',
        start_year: 2020,
        end_year: 2022,
        skills_acquired: ['programming', 'testing'],
        cognitive_growth: {},
        academic_growth: {},
      };

      const roleTenure2: RoleTenure = {
        role_id: 'role_2',
        job_title: 'Senior Engineer',
        start_year: 2022,
        end_year: 2024,
        skills_acquired: ['architecture', 'mentoring'],
        cognitive_growth: {},
        academic_growth: {},
      };

      let profile = engine.initializeProfile(baseProfile);
      profile = engine.evolveProfile(baseProfile, roleTenure1, testRole, profile);
      profile = engine.evolveProfile(baseProfile, roleTenure2, testRole, profile);

      expect(profile.acquired_skills).toContain('programming');
      expect(profile.acquired_skills).toContain('testing');
      expect(profile.acquired_skills).toContain('architecture');
      expect(profile.acquired_skills).toContain('mentoring');
      expect(profile.role_history.length).toBe(2);
    });

    it('should calculate total years of experience correctly', () => {
      const roleTenure1: RoleTenure = {
        role_id: 'role_1',
        job_title: 'Junior Engineer',
        start_year: 2020,
        end_year: 2022, // 2 years
        skills_acquired: [],
        cognitive_growth: {},
        academic_growth: {},
      };

      const roleTenure2: RoleTenure = {
        role_id: 'role_2',
        job_title: 'Senior Engineer',
        start_year: 2022,
        end_year: 2025, // 3 years
        skills_acquired: [],
        cognitive_growth: {},
        academic_growth: {},
      };

      let profile = engine.initializeProfile(baseProfile);
      profile = engine.evolveProfile(baseProfile, roleTenure1, testRole, profile);
      profile = engine.evolveProfile(baseProfile, roleTenure2, testRole, profile);

      expect(profile.years_experience).toBe(5); // 2 + 3
    });
  });

  describe('createRoleTenure', () => {
    const testRole: CorporateRole = {
      role_id: 'test_role_1',
      job_title: 'Software Engineer',
      industry: 'Technology',
      company_type: 'FAANG',
      cognitive_requirements: {},
      academic_requirements: {},
      skill_prerequisites: [],
      typical_tenure_years: [2, 3],
      transition_checkpoint: 2.5,
      next_role_preparation: {
        skills_developed: ['software development'],
        cognitive_growth_areas: ['problem_decomposition_skill'],
        academic_growth_areas: ['academic_conceptual_readiness_index'],
      },
      cognitive_load: 0.7,
      stress_risk: 0.5,
      learning_opportunity: 0.8,
      version: '1.0.0',
    };

    it('should create role tenure with correct structure', () => {
      const profile = engine.initializeProfile(baseProfile);
      const tenure = engine.createRoleTenure(testRole, profile, 2020, 2022);

      expect(tenure.role_id).toBe(testRole.role_id);
      expect(tenure.job_title).toBe(testRole.job_title);
      expect(tenure.start_year).toBe(2020);
      expect(tenure.end_year).toBe(2022);
      expect(tenure.skills_acquired).toEqual(testRole.next_role_preparation.skills_developed);
    });

    it('should calculate cognitive growth based on tenure years', () => {
      const profile = engine.initializeProfile(baseProfile);
      const tenure = engine.createRoleTenure(testRole, profile, 2020, 2022); // 2 years

      // 2 years * 0.1 = 0.2, capped at 0.3
      expect(tenure.cognitive_growth.problem_decomposition_skill).toBeCloseTo(0.2, 1);
    });

    it('should cap growth at 0.3 per signal', () => {
      const profile = engine.initializeProfile(baseProfile);
      const tenure = engine.createRoleTenure(testRole, profile, 2020, 2025); // 5 years

      // Should be capped at 0.3
      expect(tenure.cognitive_growth.problem_decomposition_skill).toBeLessThanOrEqual(0.3);
    });
  });
});



