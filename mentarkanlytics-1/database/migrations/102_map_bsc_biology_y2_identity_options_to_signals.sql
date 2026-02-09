-- Migration: 102_map_bsc_biology_y2_identity_options_to_signals.sql
-- Description: Map B.Sc Biology Year 2 Identity Questions (Q1-Q8) to signals
-- Replaces old generic cognitive/psychological mappings with Biology Y2-specific identity signals

-- First, ensure all required signals exist (create if they don't)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated)
VALUES
  ('specialization_clarity', 'psychological', 'Clarity about biology specialization area (Molecular Biology, Genetics, Ecology, Microbiology, etc.)', 1, FALSE),
  ('masters_planning', 'academic', 'Consideration or planning for Master''s level education', 1, FALSE),
  ('exam_preparation_intensity', 'academic', 'Intensity of preparation for competitive exams (GATE, CSIR-NET, JAM, etc.)', 1, FALSE),
  ('competitive_readiness', 'academic', 'Readiness for competitive exams and entrance tests', 1, FALSE),
  ('research_interest', 'academic', 'Interest in pursuing research-oriented careers or further studies', 1, FALSE),
  ('industry_interest', 'academic', 'Interest in working in the biotechnology or pharmaceutical industry', 1, FALSE),
  ('teaching_interest', 'academic', 'Interest in teaching or academic roles', 1, FALSE),
  ('tech_interest', 'academic', 'Interest in technology-related fields, including bioinformatics', 1, FALSE),
  ('research_engagement', 'academic', 'Level of engagement in research activities, internships, or projects', 1, FALSE),
  ('project_enthusiasm', 'psychological', 'Enthusiasm for research projects and internships', 1, FALSE),
  ('pcr_technique_comfort', 'academic', 'Comfort level with PCR and other advanced lab techniques', 1, FALSE),
  ('gel_electrophoresis_understanding', 'academic', 'Understanding and comfort with gel electrophoresis techniques', 1, FALSE),
  ('experimental_design_biology', 'academic', 'Ability to design and execute biological experiments', 1, FALSE),
  ('tech_pivot_readiness', 'psychological', 'Readiness and interest in pivoting to tech/data science fields', 1, FALSE),
  ('coding_proficiency', 'academic', 'Proficiency in coding and programming skills', 1, FALSE),
  ('pivot_consideration', 'psychological', 'Whether actively considering a career pivot', 1, FALSE),
  ('career_uncertainty', 'psychological', 'Level of uncertainty about career path and direction', 1, FALSE),
  ('industrial_orientation', 'academic', 'Orientation toward industrial/biotechnology applications', 1, FALSE),
  ('biology_commitment', 'psychological', 'Commitment to continuing in biology field', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Delete old mappings for Q1-Q8
DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y2_Q[1-8]_%';

-- ============================================================================
-- Q1: Specialization Clarity
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'biology_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q2: M.Sc Consideration
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q3: Competitive Exam Planning (MULTI-SELECT)
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_F', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_F', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q4: Research vs Industry Preference (MULTI-SELECT)
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'tech_pivot_readiness' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_F', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q5: Research Internships/Projects
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_D', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q6: Advanced Lab Techniques Comfort
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'pcr_technique_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'gel_electrophoresis_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_design_biology' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'pcr_technique_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'gel_electrophoresis_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'pcr_technique_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'pcr_technique_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q7: Tech Pivot Consideration (MULTI-SELECT)
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'tech_pivot_readiness' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'tech_pivot_readiness' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'tech_pivot_readiness' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'biology_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'biology_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q8: Primary Goal After B.Sc
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_C', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

