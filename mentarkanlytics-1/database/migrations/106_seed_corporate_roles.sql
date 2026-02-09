-- =====================================================
-- MIGRATION 106: Seed Corporate Roles
-- Seeds the corporate_roles table with all default roles
-- =====================================================

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_junior_backend_engineer',
  'Junior Backend Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.6,"learning_speed":0.5}'::jsonb,
  '{"academic_conceptual_readiness_index":0.6}'::jsonb,
  ARRAY['programming', 'data structures', 'algorithms'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["backend development","API design","database design","code review"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.6,
  0.4,
  0.85,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_backend_engineer',
  'Backend Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.6,"cognitive_decision_speed":0.5}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.6}'::jsonb,
  ARRAY['backend development', 'API design', 'database design', 'system design'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["distributed systems","microservices","scalability","performance optimization"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_senior_backend_engineer',
  'Senior Backend Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.8,"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.7}'::jsonb,
  ARRAY['distributed systems', 'microservices', 'scalability', 'architecture'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["system architecture","technical leadership","mentoring","cross-functional collaboration"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.8,
  0.6,
  0.65,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_junior_frontend_engineer',
  'Junior Frontend Engineer',
  'Technology',
  'Startup',
  '{"problem_decomposition_skill":0.6,"learning_speed":0.55}'::jsonb,
  '{"academic_conceptual_readiness_index":0.6}'::jsonb,
  ARRAY['programming', 'HTML', 'CSS', 'JavaScript'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["frontend frameworks","responsive design","UI/UX principles","state management"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.6,
  0.4,
  0.85,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_frontend_engineer',
  'Frontend Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.65,"cognitive_decision_speed":0.5}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['frontend frameworks', 'responsive design', 'state management', 'testing'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["performance optimization","accessibility","component architecture","build tools"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_fullstack_engineer',
  'Full-Stack Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.75,"cognitive_decision_speed":0.65,"learning_speed":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['frontend development', 'backend development', 'full-stack architecture', 'API design'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["end-to-end systems","product thinking","user experience","technical product management"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.75,
  0.55,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_data_engineer',
  'Data Engineer',
  'Technology',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"learning_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['programming', 'data structures', 'databases', 'SQL'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["data pipelines","ETL processes","data modeling","cloud platforms"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_senior_data_engineer',
  'Senior Data Engineer',
  'Technology',
  'Enterprise',
  '{"problem_decomposition_skill":0.75,"cognitive_decision_speed":0.65,"learning_speed":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['data pipelines', 'ETL processes', 'data modeling', 'big data technologies'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["data architecture","data governance","ML pipelines","real-time processing"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.75,
  0.55,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_ml_engineer',
  'Machine Learning Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.8,"learning_speed":0.75,"cognitive_decision_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['data engineering', 'ML pipelines', 'statistics', 'python'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["model deployment","MLOps","model optimization","production ML systems"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.8,
  0.6,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_devops_engineer',
  'DevOps Engineer',
  'Technology',
  'Startup',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.6}'::jsonb,
  '{"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['software development', 'system design', 'cloud platforms', 'Linux'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["infrastructure as code","CI/CD","monitoring","automation"],"cognitive_growth_areas":["cognitive_decision_speed","problem_decomposition_skill"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_sre',
  'Site Reliability Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.75,"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.6}'::jsonb,
  '{"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['infrastructure as code', 'CI/CD', 'monitoring', 'incident response'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["reliability engineering","capacity planning","chaos engineering","on-call management"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_platform_engineer',
  'Platform Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.8,"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['reliability engineering', 'infrastructure design', 'developer experience', 'platform architecture'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["platform strategy","internal tooling","developer productivity","technical leadership"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.85,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_qa_engineer',
  'QA Engineer',
  'Technology',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"learning_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['testing', 'test planning', 'bug tracking', 'quality assurance'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["test automation","test frameworks","CI/CD integration","quality metrics"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_test_automation_engineer',
  'Test Automation Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.65,"cognitive_decision_speed":0.55}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.6}'::jsonb,
  ARRAY['test automation', 'test frameworks', 'programming', 'CI/CD'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["test architecture","performance testing","security testing","test strategy"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_tech_lead',
  'Technical Lead',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.8,"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['system design', 'architecture', 'mentoring', 'technical leadership', 'cross-functional collaboration'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["team leadership","architecture design","stakeholder management","strategic planning"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.85,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_engineering_manager',
  'Engineering Manager',
  'Technology',
  'FAANG',
  '{"cognitive_decision_speed":0.8,"problem_commitment_confidence":0.75,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['team leadership', 'stakeholder management', 'strategic planning', 'people management'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["organizational leadership","budget management","hiring","career development"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.7,
  0.65,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_product_engineer',
  'Product Engineer',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.75,"cognitive_exploratory_bias":0.65,"cognitive_decision_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['full-stack development', 'product thinking', 'user experience', 'data analysis'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["product strategy","user research","metrics analysis","stakeholder communication"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.75,
  0.55,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_product_manager',
  'Product Manager (Technical)',
  'Technology',
  'FAANG',
  '{"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.65,"cognitive_exploratory_bias":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['technical leadership', 'cross-functional collaboration', 'strategic thinking', 'product strategy'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["product vision","roadmap planning","stakeholder alignment","market analysis"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.75,
  0.6,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'cse_senior_product_manager',
  'Senior Product Manager',
  'Technology',
  'FAANG',
  '{"cognitive_decision_speed":0.8,"problem_commitment_confidence":0.75,"cognitive_exploratory_bias":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['product vision', 'roadmap planning', 'stakeholder alignment', 'team leadership'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["portfolio management","business strategy","executive communication","market leadership"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_hardware_engineer',
  'Hardware Engineer',
  'Electronics',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"learning_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['circuit design', 'electronics', 'PCB design', 'hardware testing'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["hardware architecture","component selection","signal integrity","thermal design"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_embedded_systems_engineer',
  'Embedded Systems Engineer',
  'Electronics',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.65,"cognitive_decision_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['hardware architecture', 'embedded programming', 'microcontrollers', 'real-time systems'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["firmware development","device drivers","low-level optimization","hardware-software integration"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_iot_engineer',
  'IoT Engineer',
  'Electronics',
  'Startup',
  '{"problem_decomposition_skill":0.75,"cognitive_decision_speed":0.65,"learning_speed":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75,"academic_problem_solving_readiness_index":0.7}'::jsonb,
  ARRAY['embedded systems', 'wireless protocols', 'cloud integration', 'sensor systems'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["IoT architecture","edge computing","data analytics","security"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.75,
  0.55,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_systems_architect',
  'Systems Architect',
  'Electronics',
  'Enterprise',
  '{"problem_decomposition_skill":0.8,"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['IoT architecture', 'system design', 'hardware-software integration', 'technical leadership'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["system architecture","technical strategy","cross-functional leadership","innovation"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.85,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'mech_design_engineer',
  'Design Engineer',
  'Manufacturing',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"learning_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['CAD', 'mechanical design', 'materials science', 'engineering principles'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["product design","prototyping","testing","manufacturing processes"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'mech_manufacturing_engineer',
  'Manufacturing Engineer',
  'Manufacturing',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['manufacturing processes', 'production systems', 'quality control', 'process optimization'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["lean manufacturing","automation","supply chain","project management"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'mech_quality_engineer',
  'Quality Engineer',
  'Manufacturing',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65}'::jsonb,
  '{"academic_problem_solving_readiness_index":0.7}'::jsonb,
  ARRAY['quality control', 'testing', 'statistical analysis', 'process improvement'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["quality systems","auditing","regulatory compliance","continuous improvement"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'mech_engineering_manager',
  'Engineering Manager',
  'Manufacturing',
  'Enterprise',
  '{"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['technical leadership', 'project management', 'team management', 'strategic planning'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["organizational leadership","budget management","stakeholder management","business strategy"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'comm_business_analyst',
  'Business Analyst',
  'Finance',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"cognitive_exploratory_bias":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['data analysis', 'business processes', 'requirements gathering', 'documentation'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["stakeholder management","process improvement","data modeling","business intelligence"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_exploratory_bias"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'comm_data_analyst',
  'Data Analyst',
  'Finance',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.65,"cognitive_exploratory_bias":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['data analysis', 'SQL', 'Excel', 'statistics', 'data visualization'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["advanced analytics","predictive modeling","business intelligence","data storytelling"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'comm_financial_analyst',
  'Financial Analyst',
  'Finance',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65,"cognitive_exploratory_bias":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['financial analysis', 'financial modeling', 'Excel', 'accounting principles'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["financial planning","budgeting","forecasting","risk analysis"],"cognitive_growth_areas":["cognitive_decision_speed","problem_commitment_confidence"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.55,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'comm_finance_manager',
  'Finance Manager',
  'Finance',
  'Enterprise',
  '{"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['financial planning', 'budgeting', 'team management', 'strategic planning'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["financial strategy","executive reporting","stakeholder management","business partnership"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_qa_qc_officer',
  'QA/QC Officer',
  'Pharmaceutical',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"learning_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['quality assurance', 'pharmaceutical testing', 'GMP compliance', 'documentation'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["quality systems","regulatory compliance","validation","process improvement"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_production_pharmacist',
  'Production Pharmacist',
  'Pharmaceutical',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['pharmaceutical manufacturing', 'GMP', 'process validation', 'quality control'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["production management","process optimization","regulatory affairs","team leadership"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_validation_executive',
  'Validation Executive',
  'Pharmaceutical',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65}'::jsonb,
  '{"academic_problem_solving_readiness_index":0.7}'::jsonb,
  ARRAY['process validation', 'equipment validation', 'regulatory compliance', 'documentation'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["validation strategy","regulatory requirements","risk assessment","project management"],"cognitive_growth_areas":["problem_commitment_confidence","decision_decisiveness"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_regulatory_affairs_executive',
  'Regulatory Affairs Executive',
  'Pharmaceutical',
  'Enterprise',
  '{"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.65,"cognitive_exploratory_bias":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['regulatory compliance', 'documentation', 'submission preparation', 'regulatory guidelines'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["regulatory strategy","submission management","stakeholder communication","compliance management"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.75,
  0.6,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_research_associate',
  'Research Associate',
  'Pharmaceutical',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.7,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75,"academic_problem_solving_readiness_index":0.7}'::jsonb,
  ARRAY['research methodology', 'laboratory techniques', 'data analysis', 'scientific documentation'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["research design","experimental planning","publication","scientific communication"],"cognitive_growth_areas":["cognitive_exploratory_bias","learning_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_clinical_research_associate',
  'Clinical Research Associate',
  'Pharmaceutical',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['clinical trials', 'GCP compliance', 'data management', 'protocol adherence'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["trial management","regulatory documentation","site management","data analysis"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.55,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_hospital_pharmacist',
  'Hospital Pharmacist',
  'Healthcare',
  'Enterprise',
  '{"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.65,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['pharmacy practice', 'patient counseling', 'medication management', 'clinical pharmacy'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["clinical expertise","medication therapy management","patient care","healthcare systems"],"cognitive_growth_areas":["cognitive_decision_speed","problem_commitment_confidence"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.6,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_supply_chain_coordinator',
  'Supply Chain Coordinator',
  'Pharmaceutical',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"cognitive_decision_speed":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['supply chain management', 'inventory management', 'logistics', 'vendor management'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["strategic sourcing","supply chain optimization","risk management","stakeholder coordination"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_regulatory_manager',
  'Regulatory Affairs Manager',
  'Pharmaceutical',
  'Enterprise',
  '{"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['regulatory strategy', 'submission management', 'team management', 'regulatory compliance'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["regulatory leadership","policy development","executive communication","strategic planning"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'pharm_production_manager',
  'Production Manager',
  'Pharmaceutical',
  'Enterprise',
  '{"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['production management', 'team leadership', 'GMP compliance', 'process optimization'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["operational excellence","budget management","strategic planning","quality leadership"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_power_systems_engineer',
  'Power Systems Engineer',
  'Electronics',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.65,"cognitive_decision_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7,"academic_problem_solving_readiness_index":0.65}'::jsonb,
  ARRAY['power systems', 'electrical design', 'power distribution', 'grid operations'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["power system analysis","renewable energy integration","grid modernization","system protection"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_control_systems_engineer',
  'Control Systems Engineer',
  'Electronics',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['control theory', 'automation', 'PLC programming', 'instrumentation'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["advanced control systems","process automation","system integration","technical leadership"],"cognitive_growth_areas":["problem_decomposition_skill","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'elec_renewable_energy_engineer',
  'Renewable Energy Engineer',
  'Electronics',
  'Enterprise',
  '{"problem_decomposition_skill":0.75,"cognitive_exploratory_bias":0.65,"learning_speed":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['renewable energy systems', 'power electronics', 'solar/wind systems', 'energy storage'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["sustainability engineering","energy management","project management","technical consulting"],"cognitive_growth_areas":["cognitive_exploratory_bias","problem_commitment_confidence"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.75,
  0.55,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'bba_management_trainee',
  'Management Trainee',
  'Business',
  'Enterprise',
  '{"problem_decomposition_skill":0.65,"learning_speed":0.65,"cognitive_exploratory_bias":0.6}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['business fundamentals', 'communication', 'analysis', 'teamwork'],
  ARRAY[1, 2],
  1.5,
  '{"skills_developed":["business operations","project management","stakeholder management","strategic thinking"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_exploratory_bias"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.85,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'bba_assistant_manager',
  'Assistant Manager',
  'Business',
  'Enterprise',
  '{"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.65,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['team management', 'operations management', 'project coordination', 'reporting'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["people management","process improvement","budget management","strategic planning"],"cognitive_growth_areas":["cognitive_decision_speed","problem_commitment_confidence"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.55,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'bba_operations_manager',
  'Operations Manager',
  'Business',
  'Enterprise',
  '{"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7,"cognitive_exploratory_bias":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['operations management', 'team leadership', 'process optimization', 'budget management'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["operational excellence","organizational leadership","strategic execution","business partnership"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.8,
  0.65,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'bsc_research_scientist',
  'Research Scientist',
  'Technology',
  'Enterprise',
  '{"problem_decomposition_skill":0.75,"learning_speed":0.7,"cognitive_exploratory_bias":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['scientific methodology', 'data analysis', 'laboratory techniques', 'research design'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["advanced research","publication","scientific communication","project leadership"],"cognitive_growth_areas":["cognitive_exploratory_bias","problem_commitment_confidence"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.75,
  0.5,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'math_quantitative_analyst',
  'Quantitative Analyst',
  'Finance',
  'Enterprise',
  '{"problem_decomposition_skill":0.8,"cognitive_decision_speed":0.7,"learning_speed":0.75}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.8}'::jsonb,
  ARRAY['mathematics', 'statistics', 'programming', 'financial modeling'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["quantitative modeling","risk analysis","algorithmic trading","data science"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.8,
  0.6,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'math_data_scientist',
  'Data Scientist',
  'Technology',
  'FAANG',
  '{"problem_decomposition_skill":0.8,"learning_speed":0.75,"cognitive_exploratory_bias":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.8,"academic_problem_solving_readiness_index":0.75}'::jsonb,
  ARRAY['statistics', 'machine learning', 'programming', 'data analysis'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["advanced ML","model deployment","MLOps","technical leadership"],"cognitive_growth_areas":["cognitive_exploratory_bias","problem_commitment_confidence"],"academic_growth_areas":["academic_problem_solving_readiness_index"]}'::jsonb,
  0.8,
  0.6,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'ba_research_associate',
  'Research Associate',
  'Consulting',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_exploratory_bias":0.7,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['research methodology', 'data collection', 'analysis', 'report writing'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["qualitative research","policy analysis","stakeholder engagement","project management"],"cognitive_growth_areas":["cognitive_exploratory_bias","problem_decomposition_skill"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'ba_policy_analyst',
  'Policy Analyst',
  'Consulting',
  'Enterprise',
  '{"cognitive_decision_speed":0.7,"problem_commitment_confidence":0.65,"cognitive_exploratory_bias":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['policy analysis', 'research', 'writing', 'stakeholder management'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["policy development","strategic planning","public engagement","leadership"],"cognitive_growth_areas":["cognitive_decision_speed","problem_commitment_confidence"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.75,
  0.55,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'arts_content_writer',
  'Content Writer',
  'Media',
  'Enterprise',
  '{"cognitive_exploratory_bias":0.7,"learning_speed":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.65}'::jsonb,
  ARRAY['writing', 'research', 'communication', 'editing'],
  ARRAY[2, 3],
  2.5,
  '{"skills_developed":["content strategy","SEO","digital marketing","brand communication"],"cognitive_growth_areas":["cognitive_exploratory_bias","learning_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.65,
  0.45,
  0.8,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'arts_media_planner',
  'Media Planner',
  'Media',
  'Enterprise',
  '{"problem_decomposition_skill":0.7,"cognitive_decision_speed":0.65,"cognitive_exploratory_bias":0.65}'::jsonb,
  '{"academic_conceptual_readiness_index":0.7}'::jsonb,
  ARRAY['media planning', 'analytics', 'campaign management', 'communication'],
  ARRAY[2, 4],
  3,
  '{"skills_developed":["strategic media planning","data analysis","client management","budget management"],"cognitive_growth_areas":["problem_decomposition_skill","cognitive_decision_speed"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.7,
  0.5,
  0.75,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();

INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  'arts_communications_manager',
  'Communications Manager',
  'Media',
  'Enterprise',
  '{"cognitive_decision_speed":0.75,"problem_commitment_confidence":0.7,"cognitive_exploratory_bias":0.7}'::jsonb,
  '{"academic_conceptual_readiness_index":0.75}'::jsonb,
  ARRAY['strategic communication', 'public relations', 'content strategy', 'team management'],
  ARRAY[3, 5],
  4,
  '{"skills_developed":["brand management","crisis communication","executive communication","strategic planning"],"cognitive_growth_areas":["cognitive_exploratory_bias","decision_decisiveness"],"academic_growth_areas":["academic_conceptual_readiness_index"]}'::jsonb,
  0.75,
  0.6,
  0.7,
  '1.0.0',
  true
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();
