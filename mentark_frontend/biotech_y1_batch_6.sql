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
