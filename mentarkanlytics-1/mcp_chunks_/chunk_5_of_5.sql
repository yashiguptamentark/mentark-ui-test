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