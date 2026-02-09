/**
 * CORPORATE ROLE REGISTRY
 * 
 * Loads and manages corporate role definitions.
 * Filters roles by branch/industry.
 */

import { CorporateRole } from './types';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { logger } from '@/lib/utils/logger';

export type BranchCode = 'CSE' | 'Electronics' | 'Mechanical' | 'Commerce' | 'Pharmacy' | 'Electrical' | 'BBA' | 'BSC' | 'MATH' | 'BA' | 'Arts';

export class CorporateRoleRegistry {
  private roles: Map<string, CorporateRole>;
  private rolesByIndustry: Map<string, CorporateRole[]>;
  
  constructor(roles: CorporateRole[] = []) {
    this.roles = new Map(roles.map(r => [r.role_id, r]));
    this.rolesByIndustry = new Map();
    
    // Index by industry
    for (const role of roles) {
      const industryRoles = this.rolesByIndustry.get(role.industry) || [];
      industryRoles.push(role);
      this.rolesByIndustry.set(role.industry, industryRoles);
    }
  }
  
  /**
   * Load roles from data source
   * For now, returns empty array - roles should be loaded from database or config
   */
  /**
   * Load roles from database or configuration
   * 
   * Loads corporate roles from the database table `corporate_roles`.
   * Falls back to hardcoded roles if database is unavailable or empty.
   * 
   * @returns Array of corporate roles
   */
  static async load(): Promise<CorporateRole[]> {
    // If Supabase is not configured, use defaults
    if (!supabaseAdmin) {
      logger.warn('[roleRegistry] Supabase not available, using default roles');
      return this.generateAllRoles();
    }

    try {
      // Query active roles from database
      const { data, error } = await supabaseAdmin
        .from('corporate_roles')
        .select('*')
        .eq('is_active', true)
        .order('role_id');

      if (error) {
        logger.error('[roleRegistry] Database query failed', error, {
          action: 'Falling back to default roles',
        });
        return this.generateAllRoles(); // Fallback to defaults
      }

      if (!data || data.length === 0) {
        logger.warn('[roleRegistry] No roles found in database, using default roles', {
          action: 'Consider seeding corporate_roles table',
        });
        return this.generateAllRoles(); // Fallback to defaults
      }

      // Transform database rows to CorporateRole objects
      const roles: CorporateRole[] = data.map((row: any) => ({
        role_id: row.role_id,
        job_title: row.job_title,
        industry: row.industry,
        company_type: row.company_type,
        cognitive_requirements: row.cognitive_requirements as Record<string, number>,
        academic_requirements: row.academic_requirements as Record<string, number>,
        skill_prerequisites: row.skill_prerequisites as string[],
        typical_tenure_years: row.typical_tenure_years as [number, number],
        transition_checkpoint: Number(row.transition_checkpoint),
        next_role_preparation: row.next_role_preparation as {
          skills_developed: string[];
          cognitive_growth_areas: string[];
          academic_growth_areas: string[];
        },
        cognitive_load: Number(row.cognitive_load),
        stress_risk: Number(row.stress_risk),
        learning_opportunity: Number(row.learning_opportunity),
        version: row.version || '1.0.0',
      }));

      logger.info('[roleRegistry] Loaded roles from database', {
        count: roles.length,
      });

      return roles;
    } catch (error) {
      logger.error('[roleRegistry] Error loading roles from database', error, {
        action: 'Falling back to default roles',
      });
      return this.generateAllRoles(); // Safe fallback
    }
  }
  
  /**
   * Create registry with default roles for testing/development
   * @deprecated Use `createFromDatabase()` instead to load from database
   */
  static createWithDefaults(): CorporateRoleRegistry {
    const defaultRoles: CorporateRole[] = this.generateAllRoles();
    return new CorporateRoleRegistry(defaultRoles);
  }

  /**
   * Create registry by loading roles from database
   * Falls back to default roles if database is unavailable or empty
   */
  static async createFromDatabase(): Promise<CorporateRoleRegistry> {
    const roles = await this.load();
    return new CorporateRoleRegistry(roles);
  }
  
  /**
   * Generate comprehensive set of 50+ roles across all branches
   * 
   * @internal Used for defaults and seeding
   */
  static generateAllRoles(): CorporateRole[] {
    return [
      // ========== CSE / TECHNOLOGY ROLES ==========
      
      // Backend Engineering Path
      {
        role_id: 'cse_junior_backend_engineer',
        job_title: 'Junior Backend Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.6, learning_speed: 0.5 },
        academic_requirements: { academic_conceptual_readiness_index: 0.6 },
        skill_prerequisites: ['programming', 'data structures', 'algorithms'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['backend development', 'API design', 'database design', 'code review'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.85,
        version: '1.0.0',
      },
      {
        role_id: 'cse_backend_engineer',
        job_title: 'Backend Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.6, cognitive_decision_speed: 0.5 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.6 },
        skill_prerequisites: ['backend development', 'API design', 'database design', 'system design'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['distributed systems', 'microservices', 'scalability', 'performance optimization'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'cse_senior_backend_engineer',
        job_title: 'Senior Backend Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.8, cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.7 },
        skill_prerequisites: ['distributed systems', 'microservices', 'scalability', 'architecture'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['system architecture', 'technical leadership', 'mentoring', 'cross-functional collaboration'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.6,
        learning_opportunity: 0.65,
        version: '1.0.0',
      },
      
      // Frontend Engineering Path
      {
        role_id: 'cse_junior_frontend_engineer',
        job_title: 'Junior Frontend Engineer',
        industry: 'Technology',
        company_type: 'Startup',
        cognitive_requirements: { problem_decomposition_skill: 0.6, learning_speed: 0.55 },
        academic_requirements: { academic_conceptual_readiness_index: 0.6 },
        skill_prerequisites: ['programming', 'HTML', 'CSS', 'JavaScript'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['frontend frameworks', 'responsive design', 'UI/UX principles', 'state management'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.6,
        stress_risk: 0.4,
        learning_opportunity: 0.85,
        version: '1.0.0',
      },
      {
        role_id: 'cse_frontend_engineer',
        job_title: 'Frontend Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.65, cognitive_decision_speed: 0.5 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['frontend frameworks', 'responsive design', 'state management', 'testing'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['performance optimization', 'accessibility', 'component architecture', 'build tools'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'cse_fullstack_engineer',
        job_title: 'Full-Stack Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.75, cognitive_decision_speed: 0.65, learning_speed: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['frontend development', 'backend development', 'full-stack architecture', 'API design'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['end-to-end systems', 'product thinking', 'user experience', 'technical product management'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.55,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      
      // Data Engineering Path
      {
        role_id: 'cse_data_engineer',
        job_title: 'Data Engineer',
        industry: 'Technology',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, learning_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['programming', 'data structures', 'databases', 'SQL'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['data pipelines', 'ETL processes', 'data modeling', 'cloud platforms'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'cse_senior_data_engineer',
        job_title: 'Senior Data Engineer',
        industry: 'Technology',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.75, cognitive_decision_speed: 0.65, learning_speed: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['data pipelines', 'ETL processes', 'data modeling', 'big data technologies'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['data architecture', 'data governance', 'ML pipelines', 'real-time processing'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.55,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      {
        role_id: 'cse_ml_engineer',
        job_title: 'Machine Learning Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.8, learning_speed: 0.75, cognitive_decision_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['data engineering', 'ML pipelines', 'statistics', 'python'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['model deployment', 'MLOps', 'model optimization', 'production ML systems'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.6,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      
      // DevOps/SRE Path
      {
        role_id: 'cse_devops_engineer',
        job_title: 'DevOps Engineer',
        industry: 'Technology',
        company_type: 'Startup',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.6 },
        academic_requirements: { academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['software development', 'system design', 'cloud platforms', 'Linux'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['infrastructure as code', 'CI/CD', 'monitoring', 'automation'],
          cognitive_growth_areas: ['cognitive_decision_speed', 'problem_decomposition_skill'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'cse_sre',
        job_title: 'Site Reliability Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.75, cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.6 },
        academic_requirements: { academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['infrastructure as code', 'CI/CD', 'monitoring', 'incident response'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['reliability engineering', 'capacity planning', 'chaos engineering', 'on-call management'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      {
        role_id: 'cse_platform_engineer',
        job_title: 'Platform Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.8, cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['reliability engineering', 'infrastructure design', 'developer experience', 'platform architecture'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['platform strategy', 'internal tooling', 'developer productivity', 'technical leadership'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.85,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // QA/Testing Path
      {
        role_id: 'cse_qa_engineer',
        job_title: 'QA Engineer',
        industry: 'Technology',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, learning_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['testing', 'test planning', 'bug tracking', 'quality assurance'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['test automation', 'test frameworks', 'CI/CD integration', 'quality metrics'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'cse_test_automation_engineer',
        job_title: 'Test Automation Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.65, cognitive_decision_speed: 0.55 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.6 },
        skill_prerequisites: ['test automation', 'test frameworks', 'programming', 'CI/CD'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['test architecture', 'performance testing', 'security testing', 'test strategy'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      
      // Leadership Path
      {
        role_id: 'cse_tech_lead',
        job_title: 'Technical Lead',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.8, cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['system design', 'architecture', 'mentoring', 'technical leadership', 'cross-functional collaboration'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['team leadership', 'architecture design', 'stakeholder management', 'strategic planning'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.85,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      {
        role_id: 'cse_engineering_manager',
        job_title: 'Engineering Manager',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { cognitive_decision_speed: 0.8, problem_commitment_confidence: 0.75, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['team leadership', 'stakeholder management', 'strategic planning', 'people management'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['organizational leadership', 'budget management', 'hiring', 'career development'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.7,
        learning_opportunity: 0.65,
        version: '1.0.0',
      },
      
      // Product Path
      {
        role_id: 'cse_product_engineer',
        job_title: 'Product Engineer',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.75, cognitive_exploratory_bias: 0.65, cognitive_decision_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['full-stack development', 'product thinking', 'user experience', 'data analysis'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['product strategy', 'user research', 'metrics analysis', 'stakeholder communication'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.55,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'cse_product_manager',
        job_title: 'Product Manager (Technical)',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.65, cognitive_exploratory_bias: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['technical leadership', 'cross-functional collaboration', 'strategic thinking', 'product strategy'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['product vision', 'roadmap planning', 'stakeholder alignment', 'market analysis'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.6,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'cse_senior_product_manager',
        job_title: 'Senior Product Manager',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { cognitive_decision_speed: 0.8, problem_commitment_confidence: 0.75, cognitive_exploratory_bias: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['product vision', 'roadmap planning', 'stakeholder alignment', 'team leadership'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['portfolio management', 'business strategy', 'executive communication', 'market leadership'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // ========== ELECTRONICS ROLES ==========
      {
        role_id: 'elec_hardware_engineer',
        job_title: 'Hardware Engineer',
        industry: 'Electronics',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, learning_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['circuit design', 'electronics', 'PCB design', 'hardware testing'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['hardware architecture', 'component selection', 'signal integrity', 'thermal design'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'elec_embedded_systems_engineer',
        job_title: 'Embedded Systems Engineer',
        industry: 'Electronics',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.65, cognitive_decision_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['hardware architecture', 'embedded programming', 'microcontrollers', 'real-time systems'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['firmware development', 'device drivers', 'low-level optimization', 'hardware-software integration'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'elec_iot_engineer',
        job_title: 'IoT Engineer',
        industry: 'Electronics',
        company_type: 'Startup',
        cognitive_requirements: { problem_decomposition_skill: 0.75, cognitive_decision_speed: 0.65, learning_speed: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75, academic_problem_solving_readiness_index: 0.7 },
        skill_prerequisites: ['embedded systems', 'wireless protocols', 'cloud integration', 'sensor systems'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['IoT architecture', 'edge computing', 'data analytics', 'security'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.55,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'elec_systems_architect',
        job_title: 'Systems Architect',
        industry: 'Electronics',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.8, cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['IoT architecture', 'system design', 'hardware-software integration', 'technical leadership'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['system architecture', 'technical strategy', 'cross-functional leadership', 'innovation'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.85,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // ========== MECHANICAL ROLES ==========
      {
        role_id: 'mech_design_engineer',
        job_title: 'Design Engineer',
        industry: 'Manufacturing',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, learning_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['CAD', 'mechanical design', 'materials science', 'engineering principles'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['product design', 'prototyping', 'testing', 'manufacturing processes'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'mech_manufacturing_engineer',
        job_title: 'Manufacturing Engineer',
        industry: 'Manufacturing',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['manufacturing processes', 'production systems', 'quality control', 'process optimization'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['lean manufacturing', 'automation', 'supply chain', 'project management'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'mech_quality_engineer',
        job_title: 'Quality Engineer',
        industry: 'Manufacturing',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65 },
        academic_requirements: { academic_problem_solving_readiness_index: 0.7 },
        skill_prerequisites: ['quality control', 'testing', 'statistical analysis', 'process improvement'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['quality systems', 'auditing', 'regulatory compliance', 'continuous improvement'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'mech_engineering_manager',
        job_title: 'Engineering Manager',
        industry: 'Manufacturing',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['technical leadership', 'project management', 'team management', 'strategic planning'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['organizational leadership', 'budget management', 'stakeholder management', 'business strategy'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // ========== COMMERCE ROLES ==========
      {
        role_id: 'comm_business_analyst',
        job_title: 'Business Analyst',
        industry: 'Finance',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, cognitive_exploratory_bias: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['data analysis', 'business processes', 'requirements gathering', 'documentation'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['stakeholder management', 'process improvement', 'data modeling', 'business intelligence'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_exploratory_bias'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'comm_data_analyst',
        job_title: 'Data Analyst',
        industry: 'Finance',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.65, cognitive_exploratory_bias: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['data analysis', 'SQL', 'Excel', 'statistics', 'data visualization'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['advanced analytics', 'predictive modeling', 'business intelligence', 'data storytelling'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'comm_financial_analyst',
        job_title: 'Financial Analyst',
        industry: 'Finance',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65, cognitive_exploratory_bias: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['financial analysis', 'financial modeling', 'Excel', 'accounting principles'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['financial planning', 'budgeting', 'forecasting', 'risk analysis'],
          cognitive_growth_areas: ['cognitive_decision_speed', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.55,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'comm_finance_manager',
        job_title: 'Finance Manager',
        industry: 'Finance',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['financial planning', 'budgeting', 'team management', 'strategic planning'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['financial strategy', 'executive reporting', 'stakeholder management', 'business partnership'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // ========== PHARMACY ROLES ==========
      {
        role_id: 'pharm_qa_qc_officer',
        job_title: 'QA/QC Officer',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, learning_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['quality assurance', 'pharmaceutical testing', 'GMP compliance', 'documentation'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['quality systems', 'regulatory compliance', 'validation', 'process improvement'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_production_pharmacist',
        job_title: 'Production Pharmacist',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['pharmaceutical manufacturing', 'GMP', 'process validation', 'quality control'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['production management', 'process optimization', 'regulatory affairs', 'team leadership'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_validation_executive',
        job_title: 'Validation Executive',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65 },
        academic_requirements: { academic_problem_solving_readiness_index: 0.7 },
        skill_prerequisites: ['process validation', 'equipment validation', 'regulatory compliance', 'documentation'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['validation strategy', 'regulatory requirements', 'risk assessment', 'project management'],
          cognitive_growth_areas: ['problem_commitment_confidence', 'decision_decisiveness'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_regulatory_affairs_executive',
        job_title: 'Regulatory Affairs Executive',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.65, cognitive_exploratory_bias: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['regulatory compliance', 'documentation', 'submission preparation', 'regulatory guidelines'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['regulatory strategy', 'submission management', 'stakeholder communication', 'compliance management'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.6,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_research_associate',
        job_title: 'Research Associate',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.7, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75, academic_problem_solving_readiness_index: 0.7 },
        skill_prerequisites: ['research methodology', 'laboratory techniques', 'data analysis', 'scientific documentation'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['research design', 'experimental planning', 'publication', 'scientific communication'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'learning_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_clinical_research_associate',
        job_title: 'Clinical Research Associate',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['clinical trials', 'GCP compliance', 'data management', 'protocol adherence'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['trial management', 'regulatory documentation', 'site management', 'data analysis'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.55,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_hospital_pharmacist',
        job_title: 'Hospital Pharmacist',
        industry: 'Healthcare',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.65, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['pharmacy practice', 'patient counseling', 'medication management', 'clinical pharmacy'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['clinical expertise', 'medication therapy management', 'patient care', 'healthcare systems'],
          cognitive_growth_areas: ['cognitive_decision_speed', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.6,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_supply_chain_coordinator',
        job_title: 'Supply Chain Coordinator',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, cognitive_decision_speed: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['supply chain management', 'inventory management', 'logistics', 'vendor management'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['strategic sourcing', 'supply chain optimization', 'risk management', 'stakeholder coordination'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_regulatory_manager',
        job_title: 'Regulatory Affairs Manager',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['regulatory strategy', 'submission management', 'team management', 'regulatory compliance'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['regulatory leadership', 'policy development', 'executive communication', 'strategic planning'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      {
        role_id: 'pharm_production_manager',
        job_title: 'Production Manager',
        industry: 'Pharmaceutical',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['production management', 'team leadership', 'GMP compliance', 'process optimization'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['operational excellence', 'budget management', 'strategic planning', 'quality leadership'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // ========== ELECTRICAL ENGINEERING ROLES ==========
      {
        role_id: 'elec_power_systems_engineer',
        job_title: 'Power Systems Engineer',
        industry: 'Electronics',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.65, cognitive_decision_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7, academic_problem_solving_readiness_index: 0.65 },
        skill_prerequisites: ['power systems', 'electrical design', 'power distribution', 'grid operations'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['power system analysis', 'renewable energy integration', 'grid modernization', 'system protection'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'elec_control_systems_engineer',
        job_title: 'Control Systems Engineer',
        industry: 'Electronics',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['control theory', 'automation', 'PLC programming', 'instrumentation'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['advanced control systems', 'process automation', 'system integration', 'technical leadership'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'elec_renewable_energy_engineer',
        job_title: 'Renewable Energy Engineer',
        industry: 'Electronics',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.75, cognitive_exploratory_bias: 0.65, learning_speed: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['renewable energy systems', 'power electronics', 'solar/wind systems', 'energy storage'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['sustainability engineering', 'energy management', 'project management', 'technical consulting'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.55,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      
      // ========== BBA / MANAGEMENT ROLES ==========
      // Note: BBA shares many roles with Commerce, but these are BBA-specific
      {
        role_id: 'bba_management_trainee',
        job_title: 'Management Trainee',
        industry: 'Business',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.65, learning_speed: 0.65, cognitive_exploratory_bias: 0.6 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['business fundamentals', 'communication', 'analysis', 'teamwork'],
        typical_tenure_years: [1, 2],
        transition_checkpoint: 1.5,
        next_role_preparation: {
          skills_developed: ['business operations', 'project management', 'stakeholder management', 'strategic thinking'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_exploratory_bias'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.85,
        version: '1.0.0',
      },
      {
        role_id: 'bba_assistant_manager',
        job_title: 'Assistant Manager',
        industry: 'Business',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.65, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['team management', 'operations management', 'project coordination', 'reporting'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['people management', 'process improvement', 'budget management', 'strategic planning'],
          cognitive_growth_areas: ['cognitive_decision_speed', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.55,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'bba_operations_manager',
        job_title: 'Operations Manager',
        industry: 'Business',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7, cognitive_exploratory_bias: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['operations management', 'team leadership', 'process optimization', 'budget management'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['operational excellence', 'organizational leadership', 'strategic execution', 'business partnership'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.65,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
      
      // ========== BSC (SCIENCE) ROLES ==========
      // B.Sc. Computer Science uses Technology roles (already covered)
      // B.Sc. Biotechnology uses Pharmaceutical/Healthcare roles (already covered)
      // Adding some BSC-specific roles
      {
        role_id: 'bsc_research_scientist',
        job_title: 'Research Scientist',
        industry: 'Technology',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.75, learning_speed: 0.7, cognitive_exploratory_bias: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['scientific methodology', 'data analysis', 'laboratory techniques', 'research design'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['advanced research', 'publication', 'scientific communication', 'project leadership'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.5,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      
      // ========== MATH ROLES ==========
      {
        role_id: 'math_quantitative_analyst',
        job_title: 'Quantitative Analyst',
        industry: 'Finance',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.8, cognitive_decision_speed: 0.7, learning_speed: 0.75 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.8 },
        skill_prerequisites: ['mathematics', 'statistics', 'programming', 'financial modeling'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['quantitative modeling', 'risk analysis', 'algorithmic trading', 'data science'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.6,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'math_data_scientist',
        job_title: 'Data Scientist',
        industry: 'Technology',
        company_type: 'FAANG',
        cognitive_requirements: { problem_decomposition_skill: 0.8, learning_speed: 0.75, cognitive_exploratory_bias: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.8, academic_problem_solving_readiness_index: 0.75 },
        skill_prerequisites: ['statistics', 'machine learning', 'programming', 'data analysis'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['advanced ML', 'model deployment', 'MLOps', 'technical leadership'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_problem_solving_readiness_index'],
        },
        cognitive_load: 0.8,
        stress_risk: 0.6,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      
      // ========== BA (ARTS) ROLES ==========
      {
        role_id: 'ba_research_associate',
        job_title: 'Research Associate',
        industry: 'Consulting',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_exploratory_bias: 0.7, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['research methodology', 'data collection', 'analysis', 'report writing'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['qualitative research', 'policy analysis', 'stakeholder engagement', 'project management'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'problem_decomposition_skill'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'ba_policy_analyst',
        job_title: 'Policy Analyst',
        industry: 'Consulting',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.7, problem_commitment_confidence: 0.65, cognitive_exploratory_bias: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['policy analysis', 'research', 'writing', 'stakeholder management'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['policy development', 'strategic planning', 'public engagement', 'leadership'],
          cognitive_growth_areas: ['cognitive_decision_speed', 'problem_commitment_confidence'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.55,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      
      // ========== ARTS (MASS COMM) ROLES ==========
      {
        role_id: 'arts_content_writer',
        job_title: 'Content Writer',
        industry: 'Media',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_exploratory_bias: 0.7, learning_speed: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.65 },
        skill_prerequisites: ['writing', 'research', 'communication', 'editing'],
        typical_tenure_years: [2, 3],
        transition_checkpoint: 2.5,
        next_role_preparation: {
          skills_developed: ['content strategy', 'SEO', 'digital marketing', 'brand communication'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'learning_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.65,
        stress_risk: 0.45,
        learning_opportunity: 0.8,
        version: '1.0.0',
      },
      {
        role_id: 'arts_media_planner',
        job_title: 'Media Planner',
        industry: 'Media',
        company_type: 'Enterprise',
        cognitive_requirements: { problem_decomposition_skill: 0.7, cognitive_decision_speed: 0.65, cognitive_exploratory_bias: 0.65 },
        academic_requirements: { academic_conceptual_readiness_index: 0.7 },
        skill_prerequisites: ['media planning', 'analytics', 'campaign management', 'communication'],
        typical_tenure_years: [2, 4],
        transition_checkpoint: 3.0,
        next_role_preparation: {
          skills_developed: ['strategic media planning', 'data analysis', 'client management', 'budget management'],
          cognitive_growth_areas: ['problem_decomposition_skill', 'cognitive_decision_speed'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.7,
        stress_risk: 0.5,
        learning_opportunity: 0.75,
        version: '1.0.0',
      },
      {
        role_id: 'arts_communications_manager',
        job_title: 'Communications Manager',
        industry: 'Media',
        company_type: 'Enterprise',
        cognitive_requirements: { cognitive_decision_speed: 0.75, problem_commitment_confidence: 0.7, cognitive_exploratory_bias: 0.7 },
        academic_requirements: { academic_conceptual_readiness_index: 0.75 },
        skill_prerequisites: ['strategic communication', 'public relations', 'content strategy', 'team management'],
        typical_tenure_years: [3, 5],
        transition_checkpoint: 4.0,
        next_role_preparation: {
          skills_developed: ['brand management', 'crisis communication', 'executive communication', 'strategic planning'],
          cognitive_growth_areas: ['cognitive_exploratory_bias', 'decision_decisiveness'],
          academic_growth_areas: ['academic_conceptual_readiness_index'],
        },
        cognitive_load: 0.75,
        stress_risk: 0.6,
        learning_opportunity: 0.7,
        version: '1.0.0',
      },
    ];
  }
  
  /**
   * Get all roles
   */
  getAllRoles(): CorporateRole[] {
    return Array.from(this.roles.values());
  }
  
  /**
   * Get role by ID
   */
  getRole(roleId: string): CorporateRole | undefined {
    return this.roles.get(roleId);
  }
  
  /**
   * Get roles for branch/industry
   */
  getRolesForBranch(branch: BranchCode): CorporateRole[] {
    // Map branch codes to industries
    const industryMap: Record<BranchCode, string[]> = {
      'CSE': ['Technology', 'Software', 'IT'],
      'Electronics': ['Electronics', 'Hardware', 'Semiconductors'],
      'Mechanical': ['Manufacturing', 'Automotive', 'Aerospace'],
      'Commerce': ['Finance', 'Consulting', 'Business'],
      'Pharmacy': ['Pharmaceutical', 'Healthcare'],
      'Electrical': ['Electronics', 'Manufacturing', 'Technology'], // Power systems, control systems, renewable energy
      'BBA': ['Business', 'Finance', 'Consulting'], // Management and business operations
      'BSC': ['Technology', 'Software', 'IT', 'Pharmaceutical', 'Healthcare'], // Computer Science and Biotechnology
      'MATH': ['Technology', 'Finance', 'Consulting'], // Quantitative analysis, data science
      'BA': ['Consulting', 'Business', 'Media'], // Research, policy analysis, communications
      'Arts': ['Media', 'Business', 'Consulting'], // Mass communication, content, media planning
    };
    
    const industries = industryMap[branch] || [];
    const roles: CorporateRole[] = [];
    
    for (const industry of industries) {
      const industryRoles = this.rolesByIndustry.get(industry) || [];
      roles.push(...industryRoles);
    }
    
    return roles;
  }
  
  /**
   * Get roles by industry
   */
  getRolesByIndustry(industry: string): CorporateRole[] {
    return this.rolesByIndustry.get(industry) || [];
  }
  
  /**
   * Get candidate roles for transition (excluding current role)
   * Returns diverse, realistic progression options
   */
  getCandidateRoles(currentRole: CorporateRole, excludeCurrent: boolean = true): CorporateRole[] {
    const allRoles = this.getAllRoles();
    
    let candidates = allRoles;
    
    if (excludeCurrent) {
      candidates = candidates.filter(r => r.role_id !== currentRole.role_id);
    }
    
    // Filter by industry progression patterns
    // Prefer roles in same industry or related industries
    const sameIndustry = candidates.filter(r => r.industry === currentRole.industry);
    const relatedIndustry = candidates.filter(r => {
      // Related industries for progression
      const relatedMap: Record<string, string[]> = {
        'Technology': ['Software', 'IT'],
        'Electronics': ['Hardware', 'Semiconductors'],
        'Manufacturing': ['Automotive', 'Aerospace'],
        'Finance': ['Consulting', 'Business'],
        'Pharmaceutical': ['Healthcare'], // Pharmaceutical and Healthcare are related
        'Healthcare': ['Pharmaceutical'], // Healthcare and Pharmaceutical are related
        'Business': ['Finance', 'Consulting'],
        'Consulting': ['Finance', 'Business'],
        'Media': ['Business', 'Consulting'],
      };
      return relatedMap[currentRole.industry]?.includes(r.industry) || false;
    });
    
    // Prioritize roles that represent progression (higher cognitive load, more skills)
    const progressionRoles = candidates.filter(r => {
      // Check if role represents progression
      const hasProgression = r.cognitive_load > currentRole.cognitive_load ||
                            r.skill_prerequisites.length > currentRole.skill_prerequisites.length ||
                            r.learning_opportunity > currentRole.learning_opportunity;
      
      // Check for progression keywords in title
      const currentTitle = currentRole.job_title.toLowerCase();
      const nextTitle = r.job_title.toLowerCase();
      const progressionKeywords = ['senior', 'lead', 'principal', 'manager', 'director', 'architect', 'head'];
      const hasProgressionKeyword = progressionKeywords.some(keyword => 
        nextTitle.includes(keyword) && !currentTitle.includes(keyword)
      );
      
      return hasProgression || hasProgressionKeyword;
    });
    
    // Combine: same industry first, then related, then progression roles
    const prioritized = [
      ...sameIndustry,
      ...relatedIndustry.filter(r => !sameIndustry.includes(r)),
      ...progressionRoles.filter(r => !sameIndustry.includes(r) && !relatedIndustry.includes(r)),
    ];
    
    // If we have prioritized roles, use them
    // If no prioritized roles but we have same-industry roles, use those
    if (prioritized.length > 0) {
      return prioritized;
    } else if (sameIndustry.length > 0) {
      return sameIndustry;
    }
    // Last resort: return all candidates (will be filtered by branch in continuity engine)
    return candidates;
  }
  
  /**
   * Add role to registry
   */
  addRole(role: CorporateRole): void {
    this.roles.set(role.role_id, role);
    
    const industryRoles = this.rolesByIndustry.get(role.industry) || [];
    industryRoles.push(role);
    this.rolesByIndustry.set(role.industry, industryRoles);
  }
  
  /**
   * Remove role from registry
   */
  removeRole(roleId: string): boolean {
    const role = this.roles.get(roleId);
    if (!role) return false;
    
    this.roles.delete(roleId);
    
    const industryRoles = this.rolesByIndustry.get(role.industry) || [];
    const index = industryRoles.findIndex(r => r.role_id === roleId);
    if (index >= 0) {
      industryRoles.splice(index, 1);
      this.rolesByIndustry.set(role.industry, industryRoles);
    }
    
    return true;
  }
}

