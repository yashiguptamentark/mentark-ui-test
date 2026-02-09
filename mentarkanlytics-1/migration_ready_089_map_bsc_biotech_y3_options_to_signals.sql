INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_molecular_biology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biochemistry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_microbiology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_applied_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_environmental_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q1_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q2_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_subject_fatigue'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q4_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_application_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_early_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_medium_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_late_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_gate_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_early_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_medium_prep'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_csir_net_prep_status'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q11_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q12_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_retry_willingness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_moderate_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pg_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_financial_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q15_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_loan_burden_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q16_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_income_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_pressure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q17_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q18_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_risk_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_committed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_committed_flexible'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_conditional_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_degree_alignment_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_pivot_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q22_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_biotechnology_identity_pride'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_clear_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q23_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_long_term_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_committed'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_committed_flexible'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_overall_commitment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_lab_experimental_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_bioinformatics_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_portfolio'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_E', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q25_F', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q26_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q27_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_internship_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q28_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_experience_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_coding_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q29_F', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_skill_building_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q30_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_application_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q31_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_industry_rd'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_startup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_teaching'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_moderate_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_G', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_H', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_H', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_pressure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q48_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q49_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q50_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;