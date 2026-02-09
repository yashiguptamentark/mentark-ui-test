/**
 * Deterministic Role Selector Tests
 * 
 * Tests for safety checks, alignment scoring, and forward-compatibility
 */

import { DeterministicRoleSelector } from '../roleSelector';
import { AccumulatedProfile, CorporateRole, MarketResearchData, TransitionPattern } from '../types';

describe('DeterministicRoleSelector', () => {
  let selector: DeterministicRoleSelector;
  let baseProfile: AccumulatedProfile;

  beforeEach(() => {
    selector = new DeterministicRoleSelector();
    baseProfile = {
      user_id: 'test-user-123',
      current_role_id: null,
      years_experience: 0,
      acquired_skills: ['programming', 'data structures'],
      role_history: [],
      evolved_cognitive_signals: {
        problem_decomposition_skill: 0.7,
        learning_speed: 0.6,
        cognitive_decision_speed: 0.5,
      },
      evolved_academic_signals: {
        academic_conceptual_readiness_index: 0.7,
        academic_problem_solving_readiness_index: 0.6,
      },
      last_updated: new Date().toISOString(),
      version: '1.0.0',
    };
  });

  describe('Safety Checks', () => {
    it('should prioritize roles with low stress risk', () => {
      const safeRole: CorporateRole = {
        role_id: 'safe_role',
        job_title: 'Safe Role',
        industry: 'Technology',
        company_type: 'Enterprise',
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
        stress_risk: 0.2, // Low stress
        learning_opportunity: 0.6,
        version: '1.0.0',
      };

      const riskyRole: CorporateRole = {
        ...safeRole,
        role_id: 'risky_role',
        job_title: 'Risky Role',
        stress_risk: 0.9, // High stress
      };

      const result = selector.selectNextRole(
        baseProfile,
        [safeRole, riskyRole],
        new Map(),
        []
      );

      expect(result.role.role_id).toBe('safe_role');
      expect(result.breakdown.safetyScore).toBeGreaterThan(0.5);
    });

    it('should check cognitive sustainability', () => {
      const sustainableRole: CorporateRole = {
        role_id: 'sustainable_role',
        job_title: 'Sustainable Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {
          problem_decomposition_skill: 0.5, // User has 0.7
        },
        academic_requirements: {},
        skill_prerequisites: [],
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

      const unsustainableRole: CorporateRole = {
        ...sustainableRole,
        role_id: 'unsustainable_role',
        job_title: 'Unsustainable Role',
        cognitive_requirements: {
          problem_decomposition_skill: 0.9, // User has 0.7, doesn't meet
        },
      };

      const result = selector.selectNextRole(
        baseProfile,
        [sustainableRole, unsustainableRole],
        new Map(),
        []
      );

      expect(result.role.role_id).toBe('sustainable_role');
    });

    it('should check skill prerequisites', () => {
      const qualifiedRole: CorporateRole = {
        role_id: 'qualified_role',
        job_title: 'Qualified Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: ['programming', 'data structures'], // User has both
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

      const unqualifiedRole: CorporateRole = {
        ...qualifiedRole,
        role_id: 'unqualified_role',
        job_title: 'Unqualified Role',
        skill_prerequisites: ['programming', 'machine learning'], // User missing ML
      };

      const result = selector.selectNextRole(
        baseProfile,
        [qualifiedRole, unqualifiedRole],
        new Map(),
        []
      );

      expect(result.role.role_id).toBe('qualified_role');
    });

    it('should handle roles with no prerequisites as safe', () => {
      const noPrereqRole: CorporateRole = {
        role_id: 'no_prereq_role',
        job_title: 'No Prereq Role',
        industry: 'Technology',
        company_type: 'Startup',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [], // No prerequisites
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

      const result = selector.selectNextRole(
        baseProfile,
        [noPrereqRole],
        new Map(),
        []
      );

      expect(result.breakdown.safetyScore).toBeGreaterThan(0.8);
    });
  });

  describe('Alignment Scoring', () => {
    it('should prioritize roles with matching cognitive requirements', () => {
      const alignedRole: CorporateRole = {
        role_id: 'aligned_role',
        job_title: 'Aligned Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {
          problem_decomposition_skill: 0.7, // Matches user's 0.7
          learning_speed: 0.6, // Matches user's 0.6
        },
        academic_requirements: {},
        skill_prerequisites: [],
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

      const misalignedRole: CorporateRole = {
        ...alignedRole,
        role_id: 'misaligned_role',
        job_title: 'Misaligned Role',
        cognitive_requirements: {
          problem_decomposition_skill: 0.9, // User has 0.7
          learning_speed: 0.9, // User has 0.6
        },
      };

      const result = selector.selectNextRole(
        baseProfile,
        [alignedRole, misalignedRole],
        new Map(),
        []
      );

      expect(result.role.role_id).toBe('aligned_role');
      expect(result.breakdown.alignmentScore).toBeGreaterThan(0.7);
    });

    it('should consider academic requirements alignment', () => {
      const alignedRole: CorporateRole = {
        role_id: 'aligned_role',
        job_title: 'Aligned Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {
          academic_conceptual_readiness_index: 0.7, // Matches user's 0.7
        },
        skill_prerequisites: [],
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

      const result = selector.selectNextRole(
        baseProfile,
        [alignedRole],
        new Map(),
        []
      );

      expect(result.breakdown.alignmentScore).toBeGreaterThan(0.8);
    });

    it('should handle roles with no requirements as well-aligned', () => {
      const noReqRole: CorporateRole = {
        role_id: 'no_req_role',
        job_title: 'No Req Role',
        industry: 'Technology',
        company_type: 'Startup',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [],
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

      const result = selector.selectNextRole(
        baseProfile,
        [noReqRole],
        new Map(),
        []
      );

      expect(result.breakdown.alignmentScore).toBe(1.0);
    });
  });

  describe('Forward-Compatibility Scoring', () => {
    it('should prioritize roles with high learning opportunity', () => {
      const highLearningRole: CorporateRole = {
        role_id: 'high_learning_role',
        job_title: 'High Learning Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['advanced skills'],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.9, // High learning
        version: '1.0.0',
      };

      const lowLearningRole: CorporateRole = {
        ...highLearningRole,
        role_id: 'low_learning_role',
        job_title: 'Low Learning Role',
        learning_opportunity: 0.3, // Low learning
      };

      const result = selector.selectNextRole(
        baseProfile,
        [highLearningRole, lowLearningRole],
        new Map(),
        []
      );

      expect(result.role.role_id).toBe('high_learning_role');
    });

    it('should consider transition patterns for forward-compatibility', () => {
      const role1: CorporateRole = {
        role_id: 'role_1',
        job_title: 'Role 1',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: [],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['skill_a', 'skill_b'],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const role2: CorporateRole = {
        role_id: 'role_2',
        job_title: 'Role 2',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {},
        academic_requirements: {},
        skill_prerequisites: ['skill_a', 'skill_b'], // Requires skills from role1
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

      const transitionPattern: TransitionPattern = {
        from_role_id: 'role_1',
        to_role_id: 'role_2',
        frequency: 0.8, // High frequency transition
        typical_timing_years: 2.5,
        required_skills: ['skill_a', 'skill_b'],
        cognitive_shifts: {},
      };

      const result = selector.selectNextRole(
        baseProfile,
        [role1, role2],
        new Map(),
        [transitionPattern]
      );

      // Role1 should score higher on forward-compatibility
      expect(result.breakdown.forwardCompatibilityScore).toBeGreaterThan(0.5);
    });

    it('should consider market demand in forward-compatibility', () => {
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
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const highDemandResearch: MarketResearchData = {
        role_id: role.role_id,
        market_demand: 'high',
        typical_transitions: [],
        industry_standards: {
          typical_tenure: [2, 3],
          transition_timing: 2.5,
          skill_requirements: [],
        },
        research_timestamp: new Date().toISOString(),
      };

      const marketResearch = new Map([[role.role_id, highDemandResearch]]);
      const result = selector.selectNextRole(
        baseProfile,
        [role],
        marketResearch,
        []
      );

      expect(result.breakdown.forwardCompatibilityScore).toBeGreaterThan(0.5);
    });
  });

  describe('Weighted Scoring', () => {
    it('should apply correct weights to scoring components', () => {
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
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.5,
        stress_risk: 0.2, // Low stress = high safety
        learning_opportunity: 0.8, // High learning
        version: '1.0.0',
      };

      const result = selector.selectNextRole(
        baseProfile,
        [role],
        new Map(),
        []
      );

      // Verify weights are applied: Safety (40%) + Alignment (35%) + Forward-compatibility (25%)
      const expectedScore = 
        result.breakdown.safetyScore * 0.4 +
        result.breakdown.alignmentScore * 0.35 +
        result.breakdown.forwardCompatibilityScore * 0.25;

      expect(result.score).toBeCloseTo(expectedScore, 2);
    });

    it('should select highest scoring role', () => {
      const lowScoreRole: CorporateRole = {
        role_id: 'low_score_role',
        job_title: 'Low Score Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {
          problem_decomposition_skill: 0.9, // User has 0.7 - misaligned
        },
        academic_requirements: {},
        skill_prerequisites: ['missing_skill'], // User doesn't have
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: [],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.9,
        stress_risk: 0.8, // High stress
        learning_opportunity: 0.3, // Low learning
        version: '1.0.0',
      };

      const highScoreRole: CorporateRole = {
        role_id: 'high_score_role',
        job_title: 'High Score Role',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: {
          problem_decomposition_skill: 0.6, // User has 0.7 - aligned
        },
        academic_requirements: {},
        skill_prerequisites: ['programming'], // User has
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: [],
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.5,
        stress_risk: 0.2, // Low stress
        learning_opportunity: 0.9, // High learning
        version: '1.0.0',
      };

      const result = selector.selectNextRole(
        baseProfile,
        [lowScoreRole, highScoreRole],
        new Map(),
        []
      );

      expect(result.role.role_id).toBe('high_score_role');
      expect(result.score).toBeGreaterThan(0.6);
    });
  });

  describe('Deterministic Behavior', () => {
    it('should produce same result for same inputs', () => {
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
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const result1 = selector.selectNextRole(
        baseProfile,
        [role],
        new Map(),
        []
      );

      const result2 = selector.selectNextRole(
        baseProfile,
        [role],
        new Map(),
        []
      );

      expect(result1.role.role_id).toBe(result2.role.role_id);
      expect(result1.score).toBe(result2.score);
      expect(result1.breakdown).toEqual(result2.breakdown);
    });

    it('should generate reasoning for selection', () => {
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
          cognitive_growth_areas: [],
          academic_growth_areas: [],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.7,
        version: '1.0.0',
      };

      const result = selector.selectNextRole(
        baseProfile,
        [role],
        new Map(),
        []
      );

      expect(result.reasoning).toBeTruthy();
      expect(result.reasoning.length).toBeGreaterThan(0);
      expect(result.reasoning).toContain('score');
    });
  });
});



