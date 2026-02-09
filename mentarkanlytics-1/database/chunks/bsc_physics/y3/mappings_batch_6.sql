INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q48_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_experimental' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q48_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_theoretical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q48_opt4', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_data_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q48_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q49_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_github_active' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q49_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_github_some' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q49_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_github_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q50_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q50_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q50_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;