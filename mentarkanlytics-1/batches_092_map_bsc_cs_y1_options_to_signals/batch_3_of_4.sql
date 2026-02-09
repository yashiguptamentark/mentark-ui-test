INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_D', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_D', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_B', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_time_pressure_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assignment_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_decision_delay_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_data_science_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_web_dev_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_C', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_startup_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_C', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_C', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_C', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_C', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_from_peers'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_from_peers'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
