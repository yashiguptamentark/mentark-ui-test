INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_example_based_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_manual_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intellectual_endurance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_example_based_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_workload_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_workload_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_workload_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intellectual_endurance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_B', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_instrument_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_data_recording'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_D', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_C', id, 0.3, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intellectual_endurance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_B', id, 0, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_C', id, -0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_B', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_C', id, -0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_D', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_structure_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_structure_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_D', id, 0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_enzyme_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_enzyme_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_D', id, 0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_metabolism_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_B', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_metabolism_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_metabolism_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_structure_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_data_recording'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_B', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_data_recording'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_B', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_microbiology_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_microbiology_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_C', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_safety_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_safety_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_safety_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_C', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_division_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_division_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_division_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_instrument_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_example_based_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_B', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_C', id, 0.3, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_B', id, 0.3, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_D', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_B', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_D', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_scientific_curiosity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_nature_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_C', id, 0.3, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_D', id, -0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_scientific_curiosity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_creative_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_C', id, 0.2, 0.4, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_D', id, -0.5, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_pharmaceutical_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_agricultural_biotech_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_C', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_medical_diagnostics_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_D', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_environmental_biotech_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_E', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_teaching_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_G', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_G', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_A', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_B', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_B', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;