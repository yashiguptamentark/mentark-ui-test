INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q36_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_work_env_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q36_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_work_env_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q37_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_mobility_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q37_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_mobility_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q37_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_mobility_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q37_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_mobility_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q38_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_metro_necessity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q38_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_metro_necessity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q38_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_metro_necessity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_mumbai' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_delhi' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_bangalore' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt4', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_hyderabad' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt5', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_pune' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt6', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_chennai' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt7', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_kolkata' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q39_opt8', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_city_preference_flexible' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q40_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_location_constraint_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q40_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_location_constraint_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q40_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_location_constraint_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q41_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q41_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q41_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q42_opt1', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_worry_exam_failure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q42_opt2', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_worry_financial' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q42_opt3', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_worry_wrong_choice' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q42_opt4', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_worry_time_waste' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q42_opt5', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_worry_family' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q42_opt6', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_worry_comparison' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q43_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q43_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q43_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q43_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q44_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_paralysis_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q44_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_paralysis_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q44_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_paralysis_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q45_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_support_system_strong' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q45_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_support_system_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q45_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_support_system_weak' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q46_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q46_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q46_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q46_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q46_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q47_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_top' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q47_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q47_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q47_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q47_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_unknown' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q48_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_computational' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;