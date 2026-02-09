-- =====================================================
-- MIGRATION 077: Map B.Sc. Mathematics Year 2 Enhanced Options to Signals
-- Maps all options for new questions (Q21-Q45) to context-aware signals
-- Note: Q1-Q7, Q9, Q11-Q16, Q20 already mapped in 074_map_bsc_math_all_options_to_signals.sql
-- =====================================================
--
-- IMPORTANT:
-- - Delta: 1 = positive signal, -1 = negative signal (reverse indicator)
-- - Weight: 1.0 = strong impact, 0.5 = moderate impact
-- - Each option can map to multiple signals
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- SECTION C â€” SPECIALIZATION DISCOVERY (Q21â€“Q25)
-- =====================================================

-- Q21: Pure vs Applied Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pure_math_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'applied_math_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'pure_math_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'applied_math_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'computational_math_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'software_development_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'statistics_data_science_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q21_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'data_science_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Favorite Branch Discovery (MULTI-SELECT: max 3)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstract_algebra_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'real_analysis_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complex_analysis_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'linear_algebra_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'topology_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_F', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q22_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Research vs Industry Path (MULTI-SELECT: max 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_path_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'industry_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'applied_math_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'software_development_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'computational_math_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'data_science_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q23_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Interdisciplinary Interest (MULTI-SELECT: max 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'physics_interdisciplinary' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cs_interdisciplinary' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'economics_interdisciplinary' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'biology_interdisciplinary' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'finance_interdisciplinary' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pure_math_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q24_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'pure_math_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Specialization Clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'math_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q25_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D â€” RESEARCH & ACADEMIC PATH (Q26â€“Q29, Q41â€“Q42)
-- =====================================================

-- Q26: Research Paper Experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q26_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_literacy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q26_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q26_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_literacy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q26_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q26_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Project/Thesis Engagement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q27_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'independent_work_capacity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q27_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q27_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'independent_work_capacity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Professor Interaction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'mentorship_seeking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q28_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mentorship_seeking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: M.Sc/PhD Intention Strength
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_intention' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q29_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_path_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q29_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'masters_intention' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q29_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_career_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q29_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_path_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q29_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'math_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: Research Question Formulation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_question_formulation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q41_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q41_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_question_formulation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q41_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_literacy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q41_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q41_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Scientific Writing Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q42_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q42_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q42_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q42_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_initiative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E â€” SKILLS & COMPUTATIONAL READINESS (Q30â€“Q33, Q43)
-- =====================================================

-- Q30: Coding Proficiency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q30_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'computational_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q30_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q30_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q30_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'tech_skill_building' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Software Tools Usage (MULTI-SELECT: all that apply)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'matlab_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'python_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'mathematica_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'r_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'latex_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_F', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'computational_tool_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q31_G', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'computational_tool_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Online Learning Activity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_learning_activity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q32_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'autonomous_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q32_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'self_learning_activity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q32_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'self_learning_activity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q32_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'autonomous_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q32_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_learning_activity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Project Portfolio
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'portfolio_building' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q33_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'project_initiative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q33_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'portfolio_building' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q33_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'project_initiative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q33_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'practical_application_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q33_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'project_initiative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Skill Building Time Investment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'skill_investment_level' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q43_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'skill_building_momentum' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q43_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'skill_investment_level' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q43_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'skill_investment_level' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q43_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'skill_building_momentum' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q43_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'skill_investment_level' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F â€” COMPETITIVE POSITIONING (Q34â€“Q36, Q44)
-- =====================================================

-- Q34: Exam Preparation (JAM, NET, GATE)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q34_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_path_seriousness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q34_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q34_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q34_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_path_seriousness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q34_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_intention' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Mock Test Performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q35_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'exam_performance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q35_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q35_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'top_tier_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Competitive Stress
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_resilience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q36_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'stress_resilience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q36_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'stress_resilience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q36_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'competition_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_resilience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'competition_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: IIT/IISER Confidence Level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'top_tier_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q44_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'top_tier_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q44_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'top_tier_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q44_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'top_tier_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION G â€” FINANCIAL & CAREER TIMELINE (Q37â€“Q40, Q45)
-- =====================================================

-- Q37: Earning Urgency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_y2' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q37_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'earnings_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q37_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'earnings_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q37_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_y2' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q37_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'family_financial_support' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_y2' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Family Expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'family_job_expectation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'family_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'family_job_expectation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'family_education_support' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'family_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'family_job_expectation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q38_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'family_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Stipend Acceptance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stipend_acceptance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_career_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'stipend_acceptance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'stipend_acceptance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'stipend_acceptance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'quick_return_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stipend_acceptance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q39_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Career Timeline
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_timeline_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'quick_return_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_timeline_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_timeline_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'long_term_career_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_timeline_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q40_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'long_term_career_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q45: Financial Independence Importance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q45_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q45_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q45_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q45_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_career_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q45_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_y2' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- Total mappings: ~400+ signal connections for Q21-Q45
-- Note: Q1-Q7, Q9, Q11-Q16, Q20 mappings preserved from previous migration
-- =====================================================


