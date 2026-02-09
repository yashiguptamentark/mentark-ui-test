-- =====================================================
-- MIGRATION 089: Map B.Sc Biotechnology Year 3 Options to Signals
-- Maps all 50 enhanced questions' options to Year 3 signals
-- =====================================================
-- 
-- This migration creates option-to-signal mappings for all B.Sc Biotechnology Year 3 questions.
-- Each option maps to 1-3 signals with appropriate delta and weight values.
-- =====================================================

-- =====================================================
-- SECTION 1: SPECIALIZATION & RESEARCH DIRECTION (Q1-Q7)
-- =====================================================

-- Q1: Preferred biotechnology specialization areas (Multi-select, up to 2)
-- Option A: Molecular Biology & Genetics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_molecular_biology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Biochemistry & Enzymology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biochemistry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Microbiology & Fermentation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_microbiology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Applied Biotechnology (Pharma/Agriculture)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_applied_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Bioinformatics & Computational Biology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Environmental Biotechnology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_environmental_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Research vs industry clarity
-- Option A: Very clear about research path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Leaning towards research but open to industry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Leaning towards industry but open to research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very clear about industry path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Unclear or exploring both
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: PhD interest level
-- Option A: Very interested, actively planning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Interested, considering it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, depends on circumstances
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested, prefer other paths
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Subject fatigue/energy
-- Option A: More energized and interested
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Similar level of interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat fatigued but still engaged
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Feeling tired or disengaged
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Biotechnology identity strength
-- Option A: Very strongly, it's a core part of my identity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately, I enjoy it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat, it's just my degree
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not strongly, considering other paths
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Research project experience depth
-- Option A: Active research project with professor
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Completed research project(s)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Some exposure, no active project
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No research experience yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Industry application interest
-- Option A: Very interested, actively exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Interested, considering industry roles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately interested
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not very interested, prefer research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q8-Q13)
-- =====================================================

-- Q8: GATE Biotechnology preparation status
-- Option A: Started early, well-prepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_early_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Started recently, building momentum
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_medium_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Just started, catching up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_late_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not started yet, planning to
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not considering GATE
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: CSIR-NET Life Sciences preparation status
-- Option A: Started early, well-prepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_early_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Started recently, building momentum
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_medium_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Just started, catching up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not started yet, planning to
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not considering CSIR-NET
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Exam confidence level
-- Option A: Very confident, top-tier performance expected
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Confident, good performance expected
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately confident, average performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not very confident, uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Mock test performance
-- Option A: Top percentile consistently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Above average, improving
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Average, needs improvement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Below average or not taken mocks
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Exam preparation intensity
-- Option A: Very intense, daily dedicated hours
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate, regular study schedule
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Light, occasional preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not preparing or low priority
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Exam retry willingness
-- Option A: Definitely, will retry next year
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Probably, if circumstances allow
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, depends on results
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No, will explore other options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q14-Q18)
-- =====================================================

-- Q14: Postgraduate financial support level
-- Option A: High support, no financial concerns
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate support, manageable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_moderate_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low support, will need loans/stipends
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No support, significant financial constraints
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Loan burden assessment
-- Option A: Comfortable, manageable burden
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Acceptable, will manage
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Worried, significant burden
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not willing, prefer alternatives
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Income urgency level
-- Option A: Very urgent, need income soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat urgent, prefer earning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate, can wait for better opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not urgent, can pursue higher studies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Family financial pressure
-- Option A: Very high pressure to earn
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_pressure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low pressure, supportive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No pressure, full support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Financial risk tolerance
-- Option A: Very willing, high risk tolerance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately willing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low willingness, prefer stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not willing, need financial security
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =====================================================

-- Q19: Biotechnology commitment level
-- Option A: Very committed, long-term path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_committed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Committed, but open to related fields
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_committed_flexible'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Conditionally committed, depends on opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_conditional_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low commitment, exploring other paths
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Pivot openness
-- Option A: Very open, actively exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Open to related fields (Data Science, Tech)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat open, if opportunities arise
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not open, committed to biotechnology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Degree alignment satisfaction
-- Option A: Very well aligned
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately aligned
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat misaligned
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not aligned, considering other paths
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Biotechnology identity pride
-- Option A: Very proud, it's meaningful
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately proud
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat proud
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not particularly proud
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Long-term career vision clarity
-- Option A: Very clear, specific goals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_clear_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear, general direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Unclear, exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not clear, uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Commitment level to biotechnology path
-- Option A: Very committed, all-in
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_committed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Committed, but flexible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_committed_flexible'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately committed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low commitment, exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =====================================================

-- Q25: Portfolio/project strength (Multi-select, up to 2)
-- Option A: Research projects with publications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Lab/experimental projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_lab_experimental_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Bioinformatics/computational projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_bioinformatics_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Industry/internship projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Academic coursework projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_E', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: No significant projects yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_F', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Coding/programming proficiency
-- Option A: High proficiency, comfortable coding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate proficiency, basic skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low proficiency, beginner level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No coding experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Internship experience status
-- Option A: Completed multiple internships
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Completed one internship
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Currently interning or applying
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No internship experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Research experience depth
-- Option A: Deep, active research with publications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate, research projects completed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Some exposure, limited depth
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No research experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Skill building activities (Multi-select, up to 3)
-- Option A: Learning programming/bioinformatics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Building portfolio projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Taking online courses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Participating in competitions/hackathons
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Networking and industry connections
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Not actively building skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_F', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Application readiness self-assessment
-- Option A: Very ready, well-prepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately ready, building up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not very ready, need more preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not ready, significant gaps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =====================================================

-- Q31: Research interest intensity
-- Option A: Very high, passionate about research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: High, strong interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low interest, prefer other paths
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Industry job interest level
-- Option A: Very interested, actively pursuing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Interested, considering industry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately interested
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not very interested, prefer research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: PhD interest clarity
-- Option A: Very clear, definitely pursuing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Conditional, depends on opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested in PhD
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Industry job interest strength
-- Option A: Very strong, primary goal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Strong, actively considering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate, open to it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak, prefer research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Research vs industry preference clarity
-- Option A: Very clear, strongly prefer research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Clear, leaning towards research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Clear, leaning towards industry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very clear, strongly prefer industry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Unclear, exploring both
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Preferred work environment (Multi-select, up to 2)
-- Option A: Academic research labs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Industry R&D labs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_industry_rd'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Tech/biotech startups
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_startup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Teaching/education
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_teaching'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Unclear or flexible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =====================================================

-- Q37: Geographic mobility level
-- Option A: Very willing, anywhere in India/abroad
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Willing, prefer certain regions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate willingness, limited mobility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_moderate_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low willingness, prefer staying local
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Metro city necessity
-- Option A: Very necessary, must be in metro
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Preferable, but flexible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not necessary, open to any location
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Prefer non-metro cities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Preferred cities (Multi-select, up to 3)
-- Option A: Mumbai
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Delhi/NCR
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Bangalore
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Hyderabad
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Pune
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Chennai
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option G: Kolkata
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_G', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option H: Flexible, any city
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_H', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_H', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Location constraints
-- Option A: No constraints, fully flexible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Low constraints, some preferences
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate constraints, limited options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: High constraints, must stay local
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 8: DECISION ANXIETY & PRESSURE (Q41-Q50)
-- =====================================================

-- Q41: Decision clarity level
-- Option A: Very clear, confident decisions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear, general direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Unclear, still exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very unclear, decision paralysis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Primary worries (Multi-select, up to 2)
-- Option A: Exam failure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Financial constraints
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Making wrong career choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Wasting time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Family pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_pressure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Comparison with peers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Time pressure level
-- Option A: Very high pressure, urgent decisions needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: High pressure, time-sensitive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low pressure, can take time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: Decision paralysis level
-- Option A: High, struggle to make decisions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate, sometimes stuck
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low, can make decisions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very low, decisive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q45: Support system strength
-- Option A: Very strong, excellent support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Weak support, mostly alone
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No support system
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q46: Exam failure worry
-- Option A: Very worried, major concern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not worried, confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q47: Financial worry
-- Option A: Very worried, major concern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not worried, manageable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q48: Wrong choice worry
-- Option A: Very worried, major concern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not worried, confident in choices
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q49: Time waste worry
-- Option A: Very worried, major concern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not worried, time is fine
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q50: Comparison anxiety
-- Option A: Very worried, constant comparison
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not worried, focus on own path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
