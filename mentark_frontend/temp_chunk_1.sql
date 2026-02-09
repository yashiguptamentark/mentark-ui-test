INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_E', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_F', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_G', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_G', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_B', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_B', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_B', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_B', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
