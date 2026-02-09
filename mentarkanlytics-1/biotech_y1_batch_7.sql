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
