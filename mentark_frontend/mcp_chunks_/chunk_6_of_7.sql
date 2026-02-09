INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_G', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_H', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_city_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q39_H', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_B', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_location_constraints'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_wrong_choice_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_waste_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_family_pressure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_paralysis'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_decision_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_failure_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q46_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_exam_confidence_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q47_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_financial_worry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
