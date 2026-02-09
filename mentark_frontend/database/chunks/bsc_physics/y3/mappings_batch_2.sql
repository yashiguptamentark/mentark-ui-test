INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q06_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_identity_weak' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q06_opt3', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_identity_pride_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_late' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_intensity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_prep_not_started' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt4', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q07_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_not_considering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_prep_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_prep_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_prep_late' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_prep_not_started' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt4', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q08_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_not_considering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_confidence_top_tier' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_top' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_confidence_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_confidence_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt3', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_confidence_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt4', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_mock_performance_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q09_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_jam_uncertainty' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_confidence_top_tier' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_confidence_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_confidence_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt3', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_confidence_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt4', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q10_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_gate_uncertainty' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_prep_manageable' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_prep_challenging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt2', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_prep_overwhelming' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt3', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_time_pressure_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q11_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_prep_low_priority' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q12_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_retry_willingness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q12_opt1', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_physics_commitment_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q12_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_flexibility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q12_opt2', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q12_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_exam_to_job_pivot' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;