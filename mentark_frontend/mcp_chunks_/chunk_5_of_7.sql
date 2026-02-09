INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q32_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_B', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_C', id, 0.3, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q33_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_phd_interest_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q34_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q35_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_interest_intensity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_industry_rd'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_startup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_industry_job_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_work_env_teaching'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q36_E', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_very_high_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_high_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_C', id, 0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_moderate_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_D', id, 0.2, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_geographic_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_low_mobility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q38_B', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y3_metro_necessity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
