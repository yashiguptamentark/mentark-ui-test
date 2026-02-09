-- Migration: Insert B.Sc Physics Year 3 Signal Mappings
-- Description: Maps question options to academic signals
-- Date: 2026-01-06

-- =============================================================================
-- SECTION 1: SUBJECT SPECIALIZATION CLARITY (Q1-Q6)
-- =============================================================================

-- Q1: Which advanced physics topics excite you most? (Multi-select)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Quantum Mechanics
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt1', 'bsc_physics_y3_theoretical_depth_interest', 0.8),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt1', 'bsc_physics_y3_theoretical_problem_solving', 0.7),
  
  -- Condensed Matter
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt2', 'bsc_physics_y3_experimental_solid_state', 0.8),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt2', 'bsc_physics_y3_industry_application_interest', 0.6),
  
  -- Astrophysics
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt3', 'bsc_physics_y3_theoretical_cosmology', 0.8),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt3', 'bsc_physics_y3_research_drive_high', 0.7),
  
  -- Nuclear Physics
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt4', 'bsc_physics_y3_experimental_nuclear', 0.8),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt4', 'bsc_physics_y3_research_drive_high', 0.6),
  
  -- Optics & Photonics
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt5', 'bsc_physics_y3_applied_optics', 0.8),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt5', 'bsc_physics_y3_industry_application_interest', 0.7),
  
  -- Computational Physics
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt6', 'bsc_physics_y3_computational_affinity', 0.9),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt6', 'bsc_physics_y3_computational_problem_solving', 0.8),
  
  -- Statistical Mechanics
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt7', 'bsc_physics_y3_theoretical_stat_mech', 0.8),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt7', 'bsc_physics_y3_theoretical_problem_solving', 0.7),
  
  -- None excite
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt8', 'bsc_physics_y3_subject_fatigue', 0.9),
  ('bsc_physics_y3_q01', 'bsc_physics_y3_q01_opt8', 'bsc_physics_y3_curiosity_without_commitment', 0.7);

-- Q2: When you think about your favorite physics area, you feel:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt1', 'bsc_physics_y3_research_drive_high', 0.9),
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt1', 'bsc_physics_y3_physics_commitment_very_high', 0.8),
  
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt2', 'bsc_physics_y3_industry_application_interest', 0.9),
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt2', 'bsc_physics_y3_applied_problem_solving', 0.7),
  
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt3', 'bsc_physics_y3_teaching_interest', 0.9),
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt3', 'bsc_physics_y3_vision_teaching', 0.7),
  
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt4', 'bsc_physics_y3_curiosity_without_commitment', 0.9),
  ('bsc_physics_y3_q02', 'bsc_physics_y3_q02_opt4', 'bsc_physics_y3_commitment_level_medium', 0.7);

-- Q3: Your specialization preference is:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q03', 'bsc_physics_y3_q03_opt1', 'bsc_physics_y3_specialization_clarity_high', 0.9),
  ('bsc_physics_y3_q03', 'bsc_physics_y3_q03_opt1', 'bsc_physics_y3_decision_clarity_high', 0.7),
  
  ('bsc_physics_y3_q03', 'bsc_physics_y3_q03_opt2', 'bsc_physics_y3_specialization_clarity_medium', 0.9),
  ('bsc_physics_y3_q03', 'bsc_physics_y3_q03_opt2', 'bsc_physics_y3_decision_clarity_medium', 0.7),
  
  ('bsc_physics_y3_q03', 'bsc_physics_y3_q03_opt3', 'bsc_physics_y3_specialization_clarity_low', 0.9),
  ('bsc_physics_y3_q03', 'bsc_physics_y3_q03_opt3', 'bsc_physics_y3_decision_clarity_low', 0.7);

-- Q4: In lab work, you prefer:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt1', 'bsc_physics_y3_experimental_innovation', 0.9),
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt1', 'bsc_physics_y3_research_drive_high', 0.7),
  
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt2', 'bsc_physics_y3_experimental_protocol_comfort', 0.9),
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt2', 'bsc_physics_y3_industry_application_interest', 0.6),
  
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt3', 'bsc_physics_y3_data_analysis_preference', 0.9),
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt3', 'bsc_physics_y3_skill_data_analysis', 0.7),
  
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt4', 'bsc_physics_y3_lab_avoidance', 0.9),
  ('bsc_physics_y3_q04', 'bsc_physics_y3_q04_opt4', 'bsc_physics_y3_theoretical_problem_solving', 0.6);

-- Q5: When solving physics problems, you enjoy:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt1', 'bsc_physics_y3_theoretical_problem_solving', 0.9),
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt1', 'bsc_physics_y3_theoretical_depth_interest', 0.7),
  
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt2', 'bsc_physics_y3_computational_problem_solving', 0.9),
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt2', 'bsc_physics_y3_computational_affinity', 0.8),
  
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt3', 'bsc_physics_y3_experimental_problem_solving', 0.9),
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt3', 'bsc_physics_y3_experimental_innovation', 0.7),
  
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt4', 'bsc_physics_y3_applied_problem_solving', 0.9),
  ('bsc_physics_y3_q05', 'bsc_physics_y3_q05_opt4', 'bsc_physics_y3_industry_application_interest', 0.7);

-- Q6: Your physics identity feels:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q06', 'bsc_physics_y3_q06_opt1', 'bsc_physics_y3_physics_identity_strong', 0.9),
  ('bsc_physics_y3_q06', 'bsc_physics_y3_q06_opt1', 'bsc_physics_y3_physics_identity_pride_high', 0.8),
  
  ('bsc_physics_y3_q06', 'bsc_physics_y3_q06_opt2', 'bsc_physics_y3_physics_identity_moderate', 0.9),
  ('bsc_physics_y3_q06', 'bsc_physics_y3_q06_opt2', 'bsc_physics_y3_physics_identity_pride_medium', 0.7),
  
  ('bsc_physics_y3_q06', 'bsc_physics_y3_q06_opt3', 'bsc_physics_y3_physics_identity_weak', 0.9),
  ('bsc_physics_y3_q06', 'bsc_physics_y3_q06_opt3', 'bsc_physics_y3_physics_identity_pride_low', 0.8);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- =============================================================================

-- Q7: JAM preparation status:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt1', 'bsc_physics_y3_jam_prep_early', 0.9),
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt1', 'bsc_physics_y3_jam_prep_intensity_very_high', 0.7),
  
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt2', 'bsc_physics_y3_jam_prep_medium', 0.9),
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt2', 'bsc_physics_y3_jam_prep_intensity_high', 0.7),
  
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt3', 'bsc_physics_y3_jam_prep_late', 0.9),
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt3', 'bsc_physics_y3_jam_prep_intensity_medium', 0.7),
  
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt4', 'bsc_physics_y3_jam_prep_not_started', 0.9),
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt4', 'bsc_physics_y3_application_readiness_low', 0.6),
  
  ('bsc_physics_y3_q07', 'bsc_physics_y3_q07_opt5', 'bsc_physics_y3_jam_not_considering', 0.9);

-- Q8: GATE preparation status:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt1', 'bsc_physics_y3_gate_prep_early', 0.9),
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt1', 'bsc_physics_y3_application_readiness_high', 0.7),
  
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt2', 'bsc_physics_y3_gate_prep_medium', 0.9),
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt2', 'bsc_physics_y3_application_readiness_medium', 0.7),
  
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt3', 'bsc_physics_y3_gate_prep_late', 0.9),
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt3', 'bsc_physics_y3_application_readiness_low', 0.7),
  
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt4', 'bsc_physics_y3_gate_prep_not_started', 0.9),
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt4', 'bsc_physics_y3_application_readiness_low', 0.6),
  
  ('bsc_physics_y3_q08', 'bsc_physics_y3_q08_opt5', 'bsc_physics_y3_gate_not_considering', 0.9);

-- Q9: Your realistic JAM rank expectation:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt1', 'bsc_physics_y3_jam_confidence_top_tier', 0.9),
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt1', 'bsc_physics_y3_jam_mock_performance_top', 0.7),
  
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt2', 'bsc_physics_y3_jam_confidence_high', 0.9),
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt2', 'bsc_physics_y3_jam_mock_performance_high', 0.7),
  
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt3', 'bsc_physics_y3_jam_confidence_medium', 0.9),
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt3', 'bsc_physics_y3_jam_mock_performance_medium', 0.7),
  
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt4', 'bsc_physics_y3_jam_confidence_low', 0.9),
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt4', 'bsc_physics_y3_jam_mock_performance_low', 0.7),
  
  ('bsc_physics_y3_q09', 'bsc_physics_y3_q09_opt5', 'bsc_physics_y3_jam_uncertainty', 0.9);

-- Q10: Your realistic GATE rank expectation:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt1', 'bsc_physics_y3_gate_confidence_top_tier', 0.9),
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt1', 'bsc_physics_y3_application_readiness_high', 0.7),
  
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt2', 'bsc_physics_y3_gate_confidence_high', 0.9),
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt2', 'bsc_physics_y3_application_readiness_medium', 0.7),
  
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt3', 'bsc_physics_y3_gate_confidence_medium', 0.9),
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt3', 'bsc_physics_y3_application_readiness_medium', 0.6),
  
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt4', 'bsc_physics_y3_gate_confidence_low', 0.9),
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt4', 'bsc_physics_y3_application_readiness_low', 0.7),
  
  ('bsc_physics_y3_q10', 'bsc_physics_y3_q10_opt5', 'bsc_physics_y3_gate_uncertainty', 0.9);

-- Q11: Exam preparation feels:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt1', 'bsc_physics_y3_exam_prep_manageable', 0.9),
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt1', 'bsc_physics_y3_time_pressure_low', 0.7),
  
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt2', 'bsc_physics_y3_exam_prep_challenging', 0.9),
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt2', 'bsc_physics_y3_time_pressure_medium', 0.7),
  
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt3', 'bsc_physics_y3_exam_prep_overwhelming', 0.9),
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt3', 'bsc_physics_y3_time_pressure_very_high', 0.8),
  
  ('bsc_physics_y3_q11', 'bsc_physics_y3_q11_opt4', 'bsc_physics_y3_exam_prep_low_priority', 0.9);

-- Q12: If you don't crack JAM/GATE, you would:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt1', 'bsc_physics_y3_exam_retry_willingness', 0.9),
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt1', 'bsc_physics_y3_physics_commitment_very_high', 0.7),
  
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt2', 'bsc_physics_y3_exam_flexibility', 0.9),
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt2', 'bsc_physics_y3_application_readiness_medium', 0.6),
  
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt3', 'bsc_physics_y3_exam_to_job_pivot', 0.9),
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt3', 'bsc_physics_y3_income_urgency_high', 0.7),
  
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt4', 'bsc_physics_y3_exam_alternative_openness', 0.9),
  ('bsc_physics_y3_q12', 'bsc_physics_y3_q12_opt4', 'bsc_physics_y3_commitment_level_medium', 0.7);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- =============================================================================

-- Q13-Q18 mappings (Financial Reality)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q13: Family financial support
  ('bsc_physics_y3_q13', 'bsc_physics_y3_q13_opt1', 'bsc_physics_y3_pg_support_high', 0.9),
  ('bsc_physics_y3_q13', 'bsc_physics_y3_q13_opt2', 'bsc_physics_y3_pg_support_medium', 0.9),
  ('bsc_physics_y3_q13', 'bsc_physics_y3_q13_opt3', 'bsc_physics_y3_pg_support_low', 0.9),
  ('bsc_physics_y3_q13', 'bsc_physics_y3_q13_opt4', 'bsc_physics_y3_pg_support_none', 0.9),
  ('bsc_physics_y3_q13', 'bsc_physics_y3_q13_opt4', 'bsc_physics_y3_income_urgency_very_high', 0.7),
  
  -- Q14: Education loans
  ('bsc_physics_y3_q14', 'bsc_physics_y3_q14_opt1', 'bsc_physics_y3_loan_burden_none', 0.9),
  ('bsc_physics_y3_q14', 'bsc_physics_y3_q14_opt2', 'bsc_physics_y3_loan_burden_low', 0.9),
  ('bsc_physics_y3_q14', 'bsc_physics_y3_q14_opt3', 'bsc_physics_y3_loan_burden_medium', 0.9),
  ('bsc_physics_y3_q14', 'bsc_physics_y3_q14_opt4', 'bsc_physics_y3_loan_burden_high', 0.9),
  ('bsc_physics_y3_q14', 'bsc_physics_y3_q14_opt4', 'bsc_physics_y3_income_urgency_high', 0.7),
  
  -- Q15: Financial independence urgency
  ('bsc_physics_y3_q15', 'bsc_physics_y3_q15_opt1', 'bsc_physics_y3_income_urgency_very_high', 0.9),
  ('bsc_physics_y3_q15', 'bsc_physics_y3_q15_opt2', 'bsc_physics_y3_income_urgency_high', 0.9),
  ('bsc_physics_y3_q15', 'bsc_physics_y3_q15_opt3', 'bsc_physics_y3_income_urgency_medium', 0.9),
  ('bsc_physics_y3_q15', 'bsc_physics_y3_q15_opt4', 'bsc_physics_y3_income_urgency_low', 0.9),
  
  -- Q16: Family expectations
  ('bsc_physics_y3_q16', 'bsc_physics_y3_q16_opt1', 'bsc_physics_y3_family_pressure_low', 0.9),
  ('bsc_physics_y3_q16', 'bsc_physics_y3_q16_opt2', 'bsc_physics_y3_family_pressure_medium', 0.9),
  ('bsc_physics_y3_q16', 'bsc_physics_y3_q16_opt3', 'bsc_physics_y3_family_pressure_high', 0.9),
  ('bsc_physics_y3_q16', 'bsc_physics_y3_q16_opt4', 'bsc_physics_y3_family_pressure_very_high', 0.9),
  
  -- Q17: Comparison with B.Tech friends
  ('bsc_physics_y3_q17', 'bsc_physics_y3_q17_opt1', 'bsc_physics_y3_comparison_resilience_high', 0.9),
  ('bsc_physics_y3_q17', 'bsc_physics_y3_q17_opt2', 'bsc_physics_y3_comparison_anxiety_medium', 0.9),
  ('bsc_physics_y3_q17', 'bsc_physics_y3_q17_opt3', 'bsc_physics_y3_comparison_anxiety_high', 0.9),
  ('bsc_physics_y3_q17', 'bsc_physics_y3_q17_opt4', 'bsc_physics_y3_comparison_regret', 0.9),
  
  -- Q18: Financial risk tolerance
  ('bsc_physics_y3_q18', 'bsc_physics_y3_q18_opt1', 'bsc_physics_y3_financial_risk_tolerance_high', 0.9),
  ('bsc_physics_y3_q18', 'bsc_physics_y3_q18_opt2', 'bsc_physics_y3_financial_risk_tolerance_medium', 0.9),
  ('bsc_physics_y3_q18', 'bsc_physics_y3_q18_opt3', 'bsc_physics_y3_financial_risk_tolerance_low', 0.9);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =============================================================================

-- Q19-Q24 mappings (Career Commitment)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q19: See yourself as physicist in 10 years
  ('bsc_physics_y3_q19', 'bsc_physics_y3_q19_opt1', 'bsc_physics_y3_physics_commitment_very_high', 0.9),
  ('bsc_physics_y3_q19', 'bsc_physics_y3_q19_opt2', 'bsc_physics_y3_physics_commitment_high', 0.9),
  ('bsc_physics_y3_q19', 'bsc_physics_y3_q19_opt3', 'bsc_physics_y3_physics_commitment_conditional', 0.9),
  ('bsc_physics_y3_q19', 'bsc_physics_y3_q19_opt4', 'bsc_physics_y3_physics_commitment_low', 0.9),
  
  -- Q20: Pivot options (multi-select)
  ('bsc_physics_y3_q20', 'bsc_physics_y3_q20_opt1', 'bsc_physics_y3_pivot_data_science_openness', 0.8),
  ('bsc_physics_y3_q20', 'bsc_physics_y3_q20_opt2', 'bsc_physics_y3_pivot_tech_openness', 0.8),
  ('bsc_physics_y3_q20', 'bsc_physics_y3_q20_opt3', 'bsc_physics_y3_pivot_finance_openness', 0.8),
  ('bsc_physics_y3_q20', 'bsc_physics_y3_q20_opt4', 'bsc_physics_y3_pivot_business_openness', 0.8),
  ('bsc_physics_y3_q20', 'bsc_physics_y3_q20_opt5', 'bsc_physics_y3_pivot_teaching_openness', 0.8),
  ('bsc_physics_y3_q20', 'bsc_physics_y3_q20_opt6', 'bsc_physics_y3_pivot_resistance', 0.9),
  
  -- Q21: B.Sc Physics degree feels
  ('bsc_physics_y3_q21', 'bsc_physics_y3_q21_opt1', 'bsc_physics_y3_degree_alignment_high', 0.9),
  ('bsc_physics_y3_q21', 'bsc_physics_y3_q21_opt2', 'bsc_physics_y3_degree_alignment_medium', 0.9),
  ('bsc_physics_y3_q21', 'bsc_physics_y3_q21_opt3', 'bsc_physics_y3_degree_alignment_low', 0.9),
  ('bsc_physics_y3_q21', 'bsc_physics_y3_q21_opt4', 'bsc_physics_y3_degree_regret', 0.9),
  
  -- Q22: Proud saying "I'm a physics graduate"
  ('bsc_physics_y3_q22', 'bsc_physics_y3_q22_opt1', 'bsc_physics_y3_physics_identity_pride_high', 0.9),
  ('bsc_physics_y3_q22', 'bsc_physics_y3_q22_opt2', 'bsc_physics_y3_physics_identity_pride_medium', 0.9),
  ('bsc_physics_y3_q22', 'bsc_physics_y3_q22_opt3', 'bsc_physics_y3_physics_identity_pride_low', 0.9),
  
  -- Q23: Long-term career vision
  ('bsc_physics_y3_q23', 'bsc_physics_y3_q23_opt1', 'bsc_physics_y3_vision_research', 0.9),
  ('bsc_physics_y3_q23', 'bsc_physics_y3_q23_opt2', 'bsc_physics_y3_vision_industry_rd', 0.9),
  ('bsc_physics_y3_q23', 'bsc_physics_y3_q23_opt3', 'bsc_physics_y3_vision_tech', 0.9),
  ('bsc_physics_y3_q23', 'bsc_physics_y3_q23_opt4', 'bsc_physics_y3_vision_teaching', 0.9),
  ('bsc_physics_y3_q23', 'bsc_physics_y3_q23_opt5', 'bsc_physics_y3_vision_business', 0.9),
  ('bsc_physics_y3_q23', 'bsc_physics_y3_q23_opt6', 'bsc_physics_y3_vision_unclear', 0.9),
  
  -- Q24: Commitment to physics path
  ('bsc_physics_y3_q24', 'bsc_physics_y3_q24_opt1', 'bsc_physics_y3_commitment_level_very_high', 0.9),
  ('bsc_physics_y3_q24', 'bsc_physics_y3_q24_opt2', 'bsc_physics_y3_commitment_level_high', 0.9),
  ('bsc_physics_y3_q24', 'bsc_physics_y3_q24_opt3', 'bsc_physics_y3_commitment_level_medium', 0.9),
  ('bsc_physics_y3_q24', 'bsc_physics_y3_q24_opt4', 'bsc_physics_y3_commitment_level_low', 0.9);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =============================================================================

-- Q25-Q30 mappings (Application Readiness)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q25: Physics projects/portfolio
  ('bsc_physics_y3_q25', 'bsc_physics_y3_q25_opt1', 'bsc_physics_y3_portfolio_strength_high', 0.9),
  ('bsc_physics_y3_q25', 'bsc_physics_y3_q25_opt2', 'bsc_physics_y3_portfolio_strength_medium', 0.9),
  ('bsc_physics_y3_q25', 'bsc_physics_y3_q25_opt3', 'bsc_physics_y3_portfolio_strength_low', 0.9),
  
  -- Q26: Coding skills level
  ('bsc_physics_y3_q26', 'bsc_physics_y3_q26_opt1', 'bsc_physics_y3_coding_proficiency_high', 0.9),
  ('bsc_physics_y3_q26', 'bsc_physics_y3_q26_opt2', 'bsc_physics_y3_coding_proficiency_medium', 0.9),
  ('bsc_physics_y3_q26', 'bsc_physics_y3_q26_opt3', 'bsc_physics_y3_coding_proficiency_low', 0.9),
  ('bsc_physics_y3_q26', 'bsc_physics_y3_q26_opt4', 'bsc_physics_y3_coding_proficiency_none', 0.9),
  
  -- Q27: Internship/industry exposure
  ('bsc_physics_y3_q27', 'bsc_physics_y3_q27_opt1', 'bsc_physics_y3_internship_experience_yes', 0.9),
  ('bsc_physics_y3_q27', 'bsc_physics_y3_q27_opt2', 'bsc_physics_y3_internship_attempted', 0.9),
  ('bsc_physics_y3_q27', 'bsc_physics_y3_q27_opt3', 'bsc_physics_y3_internship_planned', 0.9),
  ('bsc_physics_y3_q27', 'bsc_physics_y3_q27_opt4', 'bsc_physics_y3_internship_not_considering', 0.9),
  
  -- Q28: Research experience
  ('bsc_physics_y3_q28', 'bsc_physics_y3_q28_opt1', 'bsc_physics_y3_research_experience_yes', 0.9),
  ('bsc_physics_y3_q28', 'bsc_physics_y3_q28_opt2', 'bsc_physics_y3_research_exposure_medium', 0.9),
  ('bsc_physics_y3_q28', 'bsc_physics_y3_q28_opt3', 'bsc_physics_y3_research_exposure_none', 0.9),
  
  -- Q29: Skills built outside syllabus (multi-select)
  ('bsc_physics_y3_q29', 'bsc_physics_y3_q29_opt1', 'bsc_physics_y3_skill_coding', 0.8),
  ('bsc_physics_y3_q29', 'bsc_physics_y3_q29_opt2', 'bsc_physics_y3_skill_data_analysis', 0.8),
  ('bsc_physics_y3_q29', 'bsc_physics_y3_q29_opt3', 'bsc_physics_y3_skill_scientific_writing', 0.8),
  ('bsc_physics_y3_q29', 'bsc_physics_y3_q29_opt4', 'bsc_physics_y3_skill_teaching', 0.8),
  ('bsc_physics_y3_q29', 'bsc_physics_y3_q29_opt5', 'bsc_physics_y3_skill_building_low', 0.9),
  
  -- Q30: Application readiness
  ('bsc_physics_y3_q30', 'bsc_physics_y3_q30_opt1', 'bsc_physics_y3_application_readiness_high', 0.9),
  ('bsc_physics_y3_q30', 'bsc_physics_y3_q30_opt2', 'bsc_physics_y3_application_readiness_medium', 0.9),
  ('bsc_physics_y3_q30', 'bsc_physics_y3_q30_opt3', 'bsc_physics_y3_application_readiness_low', 0.9);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =============================================================================

-- Q31-Q36 mappings (Research vs Industry)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q31: Research work feels
  ('bsc_physics_y3_q31', 'bsc_physics_y3_q31_opt1', 'bsc_physics_y3_research_interest_very_high', 0.9),
  ('bsc_physics_y3_q31', 'bsc_physics_y3_q31_opt2', 'bsc_physics_y3_research_interest_high', 0.9),
  ('bsc_physics_y3_q31', 'bsc_physics_y3_q31_opt3', 'bsc_physics_y3_research_interest_medium', 0.9),
  ('bsc_physics_y3_q31', 'bsc_physics_y3_q31_opt4', 'bsc_physics_y3_research_interest_low', 0.9),
  
  -- Q32: Industry R&D work feels
  ('bsc_physics_y3_q32', 'bsc_physics_y3_q32_opt1', 'bsc_physics_y3_industry_interest_very_high', 0.9),
  ('bsc_physics_y3_q32', 'bsc_physics_y3_q32_opt2', 'bsc_physics_y3_industry_interest_high', 0.9),
  ('bsc_physics_y3_q32', 'bsc_physics_y3_q32_opt3', 'bsc_physics_y3_industry_interest_medium', 0.9),
  ('bsc_physics_y3_q32', 'bsc_physics_y3_q32_opt4', 'bsc_physics_y3_industry_interest_low', 0.9),
  
  -- Q33: PhD path feels
  ('bsc_physics_y3_q33', 'bsc_physics_y3_q33_opt1', 'bsc_physics_y3_phd_interest_very_high', 0.9),
  ('bsc_physics_y3_q33', 'bsc_physics_y3_q33_opt2', 'bsc_physics_y3_phd_interest_conditional', 0.9),
  ('bsc_physics_y3_q33', 'bsc_physics_y3_q33_opt3', 'bsc_physics_y3_phd_interest_uncertain', 0.9),
  ('bsc_physics_y3_q33', 'bsc_physics_y3_q33_opt4', 'bsc_physics_y3_phd_interest_low', 0.9),
  
  -- Q34: Industry job feels
  ('bsc_physics_y3_q34', 'bsc_physics_y3_q34_opt1', 'bsc_physics_y3_industry_job_interest_high', 0.9),
  ('bsc_physics_y3_q34', 'bsc_physics_y3_q34_opt2', 'bsc_physics_y3_industry_job_interest_medium', 0.9),
  ('bsc_physics_y3_q34', 'bsc_physics_y3_q34_opt3', 'bsc_physics_y3_industry_job_interest_low', 0.9),
  
  -- Q35: Research vs Industry preference
  ('bsc_physics_y3_q35', 'bsc_physics_y3_q35_opt1', 'bsc_physics_y3_research_vs_industry_research', 0.9),
  ('bsc_physics_y3_q35', 'bsc_physics_y3_q35_opt2', 'bsc_physics_y3_research_vs_industry_research_leaning', 0.9),
  ('bsc_physics_y3_q35', 'bsc_physics_y3_q35_opt3', 'bsc_physics_y3_research_vs_industry_industry_leaning', 0.9),
  ('bsc_physics_y3_q35', 'bsc_physics_y3_q35_opt4', 'bsc_physics_y3_research_vs_industry_industry', 0.9),
  ('bsc_physics_y3_q35', 'bsc_physics_y3_q35_opt5', 'bsc_physics_y3_research_vs_industry_unclear', 0.9),
  
  -- Q36: Work environment preference
  ('bsc_physics_y3_q36', 'bsc_physics_y3_q36_opt1', 'bsc_physics_y3_work_env_academic', 0.9),
  ('bsc_physics_y3_q36', 'bsc_physics_y3_q36_opt2', 'bsc_physics_y3_work_env_industry_rd', 0.9),
  ('bsc_physics_y3_q36', 'bsc_physics_y3_q36_opt3', 'bsc_physics_y3_work_env_tech', 0.9),
  ('bsc_physics_y3_q36', 'bsc_physics_y3_q36_opt4', 'bsc_physics_y3_work_env_teaching', 0.9),
  ('bsc_physics_y3_q36', 'bsc_physics_y3_q36_opt5', 'bsc_physics_y3_work_env_unclear', 0.9);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =============================================================================

-- Q37-Q40 mappings (Geographic & Mobility)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q37: Location flexibility
  ('bsc_physics_y3_q37', 'bsc_physics_y3_q37_opt1', 'bsc_physics_y3_mobility_very_high', 0.9),
  ('bsc_physics_y3_q37', 'bsc_physics_y3_q37_opt2', 'bsc_physics_y3_mobility_high', 0.9),
  ('bsc_physics_y3_q37', 'bsc_physics_y3_q37_opt3', 'bsc_physics_y3_mobility_medium', 0.9),
  ('bsc_physics_y3_q37', 'bsc_physics_y3_q37_opt4', 'bsc_physics_y3_mobility_low', 0.9),
  
  -- Q38: Metro city necessity
  ('bsc_physics_y3_q38', 'bsc_physics_y3_q38_opt1', 'bsc_physics_y3_metro_necessity_high', 0.9),
  ('bsc_physics_y3_q38', 'bsc_physics_y3_q38_opt2', 'bsc_physics_y3_metro_necessity_medium', 0.9),
  ('bsc_physics_y3_q38', 'bsc_physics_y3_q38_opt3', 'bsc_physics_y3_metro_necessity_low', 0.9),
  
  -- Q39: Preferred cities (multi-select)
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt1', 'bsc_physics_y3_city_preference_mumbai', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt2', 'bsc_physics_y3_city_preference_delhi', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt3', 'bsc_physics_y3_city_preference_bangalore', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt4', 'bsc_physics_y3_city_preference_hyderabad', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt5', 'bsc_physics_y3_city_preference_pune', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt6', 'bsc_physics_y3_city_preference_chennai', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt7', 'bsc_physics_y3_city_preference_kolkata', 0.7),
  ('bsc_physics_y3_q39', 'bsc_physics_y3_q39_opt8', 'bsc_physics_y3_city_preference_flexible', 0.7),
  
  -- Q40: Location constraints impact
  ('bsc_physics_y3_q40', 'bsc_physics_y3_q40_opt1', 'bsc_physics_y3_location_constraint_none', 0.9),
  ('bsc_physics_y3_q40', 'bsc_physics_y3_q40_opt2', 'bsc_physics_y3_location_constraint_low', 0.9),
  ('bsc_physics_y3_q40', 'bsc_physics_y3_q40_opt3', 'bsc_physics_y3_location_constraint_high', 0.9);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (Q41-Q45)
-- =============================================================================

-- Q41-Q45 mappings (Pressure & Decision)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q41: Decision-making clarity
  ('bsc_physics_y3_q41', 'bsc_physics_y3_q41_opt1', 'bsc_physics_y3_decision_clarity_high', 0.9),
  ('bsc_physics_y3_q41', 'bsc_physics_y3_q41_opt2', 'bsc_physics_y3_decision_clarity_medium', 0.9),
  ('bsc_physics_y3_q41', 'bsc_physics_y3_q41_opt3', 'bsc_physics_y3_decision_clarity_low', 0.9),
  
  -- Q42: Biggest worries (multi-select)
  ('bsc_physics_y3_q42', 'bsc_physics_y3_q42_opt1', 'bsc_physics_y3_worry_exam_failure', 0.8),
  ('bsc_physics_y3_q42', 'bsc_physics_y3_q42_opt2', 'bsc_physics_y3_worry_financial', 0.8),
  ('bsc_physics_y3_q42', 'bsc_physics_y3_q42_opt3', 'bsc_physics_y3_worry_wrong_choice', 0.8),
  ('bsc_physics_y3_q42', 'bsc_physics_y3_q42_opt4', 'bsc_physics_y3_worry_time_waste', 0.8),
  ('bsc_physics_y3_q42', 'bsc_physics_y3_q42_opt5', 'bsc_physics_y3_worry_family', 0.8),
  ('bsc_physics_y3_q42', 'bsc_physics_y3_q42_opt6', 'bsc_physics_y3_worry_comparison', 0.8),
  
  -- Q43: Time pressure feels
  ('bsc_physics_y3_q43', 'bsc_physics_y3_q43_opt1', 'bsc_physics_y3_time_pressure_low', 0.9),
  ('bsc_physics_y3_q43', 'bsc_physics_y3_q43_opt2', 'bsc_physics_y3_time_pressure_medium', 0.9),
  ('bsc_physics_y3_q43', 'bsc_physics_y3_q43_opt3', 'bsc_physics_y3_time_pressure_high', 0.9),
  ('bsc_physics_y3_q43', 'bsc_physics_y3_q43_opt4', 'bsc_physics_y3_time_pressure_very_high', 0.9),
  
  -- Q44: Decision paralysis level
  ('bsc_physics_y3_q44', 'bsc_physics_y3_q44_opt1', 'bsc_physics_y3_decision_paralysis_low', 0.9),
  ('bsc_physics_y3_q44', 'bsc_physics_y3_q44_opt2', 'bsc_physics_y3_decision_paralysis_medium', 0.9),
  ('bsc_physics_y3_q44', 'bsc_physics_y3_q44_opt3', 'bsc_physics_y3_decision_paralysis_high', 0.9),
  
  -- Q45: Support system
  ('bsc_physics_y3_q45', 'bsc_physics_y3_q45_opt1', 'bsc_physics_y3_support_system_strong', 0.9),
  ('bsc_physics_y3_q45', 'bsc_physics_y3_q45_opt2', 'bsc_physics_y3_support_system_medium', 0.9),
  ('bsc_physics_y3_q45', 'bsc_physics_y3_q45_opt3', 'bsc_physics_y3_support_system_weak', 0.9);

-- =============================================================================
-- ENHANCED ANALYTICS MAPPINGS (Q46-Q50)
-- =============================================================================

-- Q46-Q50 mappings (Enhanced Analytics)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  -- Q46: JAM preparation intensity
  ('bsc_physics_y3_q46', 'bsc_physics_y3_q46_opt1', 'bsc_physics_y3_jam_prep_intensity_very_high', 0.9),
  ('bsc_physics_y3_q46', 'bsc_physics_y3_q46_opt2', 'bsc_physics_y3_jam_prep_intensity_high', 0.9),
  ('bsc_physics_y3_q46', 'bsc_physics_y3_q46_opt3', 'bsc_physics_y3_jam_prep_intensity_medium', 0.9),
  ('bsc_physics_y3_q46', 'bsc_physics_y3_q46_opt4', 'bsc_physics_y3_jam_prep_intensity_low', 0.9),
  ('bsc_physics_y3_q46', 'bsc_physics_y3_q46_opt5', 'bsc_physics_y3_jam_prep_intensity_none', 0.9),
  
  -- Q47: JAM mock test performance
  ('bsc_physics_y3_q47', 'bsc_physics_y3_q47_opt1', 'bsc_physics_y3_jam_mock_performance_top', 0.9),
  ('bsc_physics_y3_q47', 'bsc_physics_y3_q47_opt2', 'bsc_physics_y3_jam_mock_performance_high', 0.9),
  ('bsc_physics_y3_q47', 'bsc_physics_y3_q47_opt3', 'bsc_physics_y3_jam_mock_performance_medium', 0.9),
  ('bsc_physics_y3_q47', 'bsc_physics_y3_q47_opt4', 'bsc_physics_y3_jam_mock_performance_low', 0.9),
  ('bsc_physics_y3_q47', 'bsc_physics_y3_q47_opt5', 'bsc_physics_y3_jam_mock_performance_unknown', 0.9),
  
  -- Q48: Projects completed (multi-select)
  ('bsc_physics_y3_q48', 'bsc_physics_y3_q48_opt1', 'bsc_physics_y3_portfolio_computational', 0.7),
  ('bsc_physics_y3_q48', 'bsc_physics_y3_q48_opt2', 'bsc_physics_y3_portfolio_experimental', 0.7),
  ('bsc_physics_y3_q48', 'bsc_physics_y3_q48_opt3', 'bsc_physics_y3_portfolio_theoretical', 0.7),
  ('bsc_physics_y3_q48', 'bsc_physics_y3_q48_opt4', 'bsc_physics_y3_portfolio_data_analysis', 0.7),
  ('bsc_physics_y3_q48', 'bsc_physics_y3_q48_opt5', 'bsc_physics_y3_portfolio_none', 0.9),
  
  -- Q49: GitHub/portfolio presence
  ('bsc_physics_y3_q49', 'bsc_physics_y3_q49_opt1', 'bsc_physics_y3_portfolio_github_active', 0.9),
  ('bsc_physics_y3_q49', 'bsc_physics_y3_q49_opt2', 'bsc_physics_y3_portfolio_github_some', 0.9),
  ('bsc_physics_y3_q49', 'bsc_physics_y3_q49_opt3', 'bsc_physics_y3_portfolio_github_none', 0.9),
  
  -- Q50: Clarity on next step
  ('bsc_physics_y3_q50', 'bsc_physics_y3_q50_opt1', 'bsc_physics_y3_decision_clarity_high', 0.9),
  ('bsc_physics_y3_q50', 'bsc_physics_y3_q50_opt2', 'bsc_physics_y3_decision_clarity_medium', 0.9),
  ('bsc_physics_y3_q50', 'bsc_physics_y3_q50_opt3', 'bsc_physics_y3_decision_clarity_low', 0.9);

