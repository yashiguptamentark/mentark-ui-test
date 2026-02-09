INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt1', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_depth_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt2', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_experimental_solid_state' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt2', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_application_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt3', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_cosmology' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt4', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_experimental_nuclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt4', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt5', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_applied_optics' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt5', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_application_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt6', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_computational_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt6', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_computational_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt7', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_stat_mech' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt7', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt8', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_subject_fatigue' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q01_opt8', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_curiosity_without_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt1', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_commitment_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_application_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_applied_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_teaching_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_vision_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_curiosity_without_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q02_opt4', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_commitment_level_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q03_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_specialization_clarity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q03_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q03_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_specialization_clarity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q03_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q03_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_specialization_clarity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q03_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_decision_clarity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_experimental_innovation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_experimental_protocol_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt2', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_application_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_data_analysis_preference' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_skill_data_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_lab_avoidance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q04_opt4', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_theoretical_depth_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_computational_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt2', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_computational_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_experimental_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_experimental_innovation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_applied_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q05_opt4', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_application_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q06_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_identity_strong' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q06_opt1', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_identity_pride_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q06_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_identity_moderate' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q06_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_identity_pride_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;