INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q23_opt6', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_vision_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q24_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_commitment_level_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q24_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_commitment_level_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q24_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_commitment_level_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q24_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_commitment_level_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q25_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_strength_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q25_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_strength_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q25_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_portfolio_strength_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q26_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_coding_proficiency_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q26_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_coding_proficiency_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q26_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_coding_proficiency_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q26_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_coding_proficiency_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q27_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_internship_experience_yes' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q27_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_internship_attempted' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q27_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_internship_planned' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q27_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_internship_not_considering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q28_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_experience_yes' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q28_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_exposure_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q28_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_exposure_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q29_opt1', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_skill_coding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q29_opt2', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_skill_data_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q29_opt3', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_skill_scientific_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q29_opt4', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_skill_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q29_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_skill_building_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q30_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q30_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q30_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q31_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_interest_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q31_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q31_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q31_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q32_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_interest_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q32_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q32_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q32_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q33_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_phd_interest_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q33_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_phd_interest_conditional' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q33_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_phd_interest_uncertain' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q33_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_phd_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q34_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_job_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q34_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_job_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q34_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_industry_job_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q35_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_vs_industry_research' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q35_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_vs_industry_research_leaning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q35_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_vs_industry_industry_leaning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q35_opt4', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_vs_industry_industry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q35_opt5', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_research_vs_industry_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q36_opt1', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_work_env_academic' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q36_opt2', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_work_env_industry_rd' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'bsc_physics_y3_q36_opt3', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_physics_y3_work_env_tech' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;