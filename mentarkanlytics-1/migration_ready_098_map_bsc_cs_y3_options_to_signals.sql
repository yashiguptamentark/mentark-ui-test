INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_E', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_F', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_F', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_G', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_G', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_D', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_D', id, 0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_E', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_E', id, 0.1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_F', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_F', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_A', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_D', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_E', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_E', id, -0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_E', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_D', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_E', id, 0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_F', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_D', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_E', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_F', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_off_campus_vs_campus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_off_campus_vs_campus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_B', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_off_campus_vs_campus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_E', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_F', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_F', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_B', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_E', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_E', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_A', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_E', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_E', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_E', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_D', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_E', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_F', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_E', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_F', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_G', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_D', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_E', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_E', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_F', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_A', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_D', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_C', id, 0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_A', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_E', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_A', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_D', id, 0.1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_E', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_B', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_A', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_D', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_E', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_A', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_B', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_C', id, 0, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_E', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_F', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_F', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_A', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_E', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_F', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_C', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_A', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_E', id, -0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_D', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_A', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_D', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_E', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_E', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_A', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_D', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_A', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_C', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;