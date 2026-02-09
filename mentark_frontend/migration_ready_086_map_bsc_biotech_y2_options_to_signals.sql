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
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_professor_mentor_interaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_literature_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_question_formulation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_theoretical_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_engagement_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q15_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biochemistry_molecular_bio_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_data_analysis_statistics_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_computational_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_foundation_strength_self_assessment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_coding_programming_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q23_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_internship_industry_exposure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_advanced_lab_techniques_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_bioinformatics_tools_familiarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_scientific_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_applied_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q24_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_C', id, 0.1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q25_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_skill_building_momentum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_exam_preparation_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q28_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_mock_test_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_top_tier_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_C', id, 0.1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stress_resilience_exams'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_competitive_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q33_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_stipend_acceptance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_career_timeline_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_path_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_research_enthusiasm'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_financial_pressure_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_family_support_higher_studies'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_masters_vs_job_decision_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q37_E', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_C', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_job_market_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_B', id, -0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q41_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_biotechnology_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_C', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_long_term_career_vision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q42_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y2_trajectory_health'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;