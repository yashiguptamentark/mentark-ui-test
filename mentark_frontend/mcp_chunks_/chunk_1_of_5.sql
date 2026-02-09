INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_molecular_biology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_microbiology_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_computational_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_computational_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_biotech_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_path_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_interdisciplinary_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
