-- =====================================================
-- MIGRATION 086: Map B.Sc. Biotechnology Year 2 Enhanced Options to Signals
-- Maps all 42 enhanced questions' options to Year 2 biotechnology-specific signals
-- =====================================================
-- 
-- This migration maps the new 42 questions (from migration 084) to the 45+ signals (from migration 085)
-- Uses the option_signal_map table with signal_id as UUID reference
-- =====================================================

-- =====================================================
-- SECTION A — SPECIALIZATION DISCOVERY (Q1–Q8)
-- =====================================================

-- Q1: Preferred biotechnology specialization area (Multi-select, up to 2)
-- Option A: Molecular Biology & Genetics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_molecular_biology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Biochemistry & Enzymology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Microbiology & Fermentation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_microbiology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Biotechnology Applications (Pharma, Agriculture)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Bioinformatics & Computational Biology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_computational_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Approach to complex biological systems
-- Option A: Understand the molecular mechanisms in detail
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Focus on practical applications and outcomes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Use computational tools to model and analyze
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_computational_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Learn enough to pass exams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Lab work preference
-- Option A: Designing and conducting independent experiments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Following protocols precisely and optimizing conditions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Analyzing data and interpreting results
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Minimal lab work, prefer theory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Career path orientation
-- Option A: Research & Academia (PhD, Postdoc)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Industry R&D (Pharma, Biotech companies)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Applied Biotechnology (Production, Quality Control)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Uncertain, exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Interdisciplinary interests (Multi-select, up to 2)
-- Option A: Biotechnology + Computer Science (Bioinformatics)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Biotechnology + Chemistry (Biochemistry)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Biotechnology + Engineering (Biomedical Engineering)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Biotechnology + Business (Biotech Entrepreneurship)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Pure Biotechnology focus
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Depth vs breadth preference
-- Option A: Deep dive into specific areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Broad overview of multiple areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Balance of depth and breadth
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Whatever is required for exams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Theoretical vs applied orientation
-- Option A: Strongly theoretical (understanding mechanisms)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Strongly applied (solving real-world problems)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Balanced (theory informs application)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Specialization clarity
-- Option A: Very clear, I know exactly what I want
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear, narrowed down to 2-3 areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, still exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not clear at all
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B — RESEARCH READINESS (Q9–Q15)
-- =====================================================

-- Q9: Research project experience
-- Option A: Yes, actively working on a project
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, completed a small project
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Interested but not started yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested in research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Professor/mentor interaction
-- Option A: Regularly, at least monthly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally, a few times per semester
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely, only when needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Never
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Scientific literature reading
-- Option A: Regularly, for interest and learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally, when required for assignments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely, find them difficult
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Never
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Research question formulation
-- Option A: Formulate research questions and hypotheses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look up existing research on it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Find it interesting but move on
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Don't think about it deeply
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Academic path commitment
-- Option A: Very committed, definitely pursuing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Likely, but exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, considering alternatives
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not planning higher studies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Scientific writing experience
-- Option A: Comfortable, have written multiple reports
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Some experience, improving
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Limited experience, find it challenging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Research enthusiasm (Multi-select, up to 2)
-- Option A: Discovering new knowledge
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Solving practical problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Working independently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Contributing to scientific community
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not particularly excited about research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C — ADVANCED FOUNDATIONS (Q16–Q20)
-- =====================================================

-- Q16: Advanced lab techniques comfort
-- Option A: Very comfortable, can perform independently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Comfortable with guidance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat familiar, need practice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not familiar
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Biochemistry and molecular biology depth
-- Option A: Strong, can explain complex mechanisms
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Good, understand most concepts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Adequate, some gaps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak, struggling with fundamentals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Data analysis and statistics
-- Option A: Very comfortable, use statistical tools
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Comfortable with basic analysis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat comfortable, learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Uncomfortable, avoid it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Bioinformatics tools familiarity
-- Option A: Very familiar, use regularly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_computational_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat familiar, used a few times
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Heard of them, not used
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not familiar
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Foundation strength self-assessment
-- Option A: Strong, confident in fundamentals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Good, minor gaps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Adequate, some areas need work
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak, significant gaps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D — SKILL BUILDING MOMENTUM (Q21–Q26)
-- =====================================================

-- Q21: Self-learning activity
-- Option A: Regularly, actively building skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally, when needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely, focus on coursework
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Never
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Coding/programming skills
-- Option A: Proficient, can write scripts independently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Basic, can modify existing code
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Beginner, learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No coding experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Internship/industry exposure
-- Option A: Yes, completed or currently in one
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Actively applying
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Planning to apply
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Skill investment level (Multi-select, up to 2)
-- Option A: Advanced lab techniques
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Bioinformatics and computational tools
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Scientific writing and communication
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Industry-specific skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not actively developing skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Portfolio/project building
-- Option A: Yes, actively maintaining one
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Started, but not consistent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Planning to start
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_C', id, 0.1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Skill building momentum
-- Option A: High, consistently learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate, occasional learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low, mostly coursework
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: None, just completing degree
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E — COMPETITIVE POSITIONING (Q27–Q32)
-- =====================================================

-- Q27: Exam preparation intensity
-- Option A: Very intensive, dedicated daily preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate, regular preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Light, occasional preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not preparing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Mock test performance
-- Option A: Consistently above average
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Around average
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Below average, improving
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't taken mock tests
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Top-tier program confidence
-- Option A: Very confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Strategic planning for exams
-- Option A: Yes, detailed plan with timeline
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, general plan
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Planning to create one
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_C', id, 0.1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No plan
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Stress resilience during exams
-- Option A: Handle it well, stay focused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Manageable, occasional stress
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Struggle with stress
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid stressful situations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Competitive readiness self-assessment
-- Option A: Very ready
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately ready
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat ready, need more preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not ready
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F — FINANCIAL & CAREER PLANNING (Q33–Q38)
-- =====================================================

-- Q33: Financial pressure level
-- Option A: No pressure, family can support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Some pressure, manageable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Significant pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: High pressure, need financial aid
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Family support for higher studies
-- Option A: Very supportive, encouraging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Supportive, with conditions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Neutral, no strong opinion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not supportive, prefer job
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Stipend acceptance
-- Option A: Yes, definitely
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, if program is good
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, depends on amount
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No, need better financial support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Career timeline patience
-- Option A: Very patient, committed to long-term
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately patient
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat impatient
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Want to start earning soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Masters vs Job decision (Multi-select, up to 2)
-- Option A: Interest in research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Financial considerations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Career advancement opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Family expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Uncertain, exploring both
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Job market awareness
-- Option A: Very aware, actively researching
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat aware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Limited awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not aware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION G — TRAJECTORY & RESILIENCE (Q39–Q42)
-- =====================================================

-- Q39: Academic performance satisfaction
-- Option A: Very satisfied
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Satisfied, could be better
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat dissatisfied
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very dissatisfied
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Biotechnology commitment
-- Option A: Very committed, no doubt
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Committed, but open to alternatives
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, considering other fields
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Planning to switch
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: Pivot consideration
-- Option A: No, staying in biotechnology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Briefly considered, decided to stay
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_B', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Actively considering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Definitely planning to pivot
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Long-term career vision
-- Option A: Very clear, have a specific path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear, general direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not clear at all
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

