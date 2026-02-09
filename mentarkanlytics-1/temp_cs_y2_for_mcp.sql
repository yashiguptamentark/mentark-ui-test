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
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_B', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_C', id, 0.1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_C', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_C', id, 0.2, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_leetcode_hackerrank_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_E', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_C', id, 0.2, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_C', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_B', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_B', id, 0, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_D', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_C', id, 0.4, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_A', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_B', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_C', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_A', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;