-- Migration: Insert B.Sc Mathematics Year 3 Signal Mappings
-- Description: Maps question options to academic signals
-- Date: 2026-01-06
-- Note: Uses question_signal_mappings table (signal_id as string, not UUID)
--       Following Physics Y3 pattern for consistency

-- =============================================================================
-- SECTION 1: MATHEMATICAL SPECIALIZATION CLARITY (Q1-Q6)
-- =============================================================================

-- Q1: Which advanced math topics excite you most? (Multi-select, up to 3)
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT1', 'bsc_math_y3_pure_math_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT1', 'bsc_math_y3_specialization_clarity_high', 0.6),
  
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT2', 'bsc_math_y3_applied_math_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT2', 'bsc_math_y3_industry_application_interest', 0.7),
  
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT3', 'bsc_math_y3_statistics_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT3', 'bsc_math_y3_statistical_analysis_preference', 0.7),
  
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT4', 'bsc_math_y3_computational_math_interest', 0.9),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT4', 'bsc_math_y3_computational_preference', 0.8),
  
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT5', 'bsc_math_y3_finance_math_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT5', 'bsc_math_y3_industry_application_interest', 0.7),
  
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT6', 'bsc_math_y3_mathematical_physics_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT6', 'bsc_math_y3_research_drive_high', 0.6),
  
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT7', 'bsc_math_y3_discrete_math_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT8', 'bsc_math_y3_differential_geometry_interest', 0.8),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT9', 'bsc_math_y3_subject_fatigue', 0.9),
  ('BSC_MATH_Y3_Q1', 'BSC_MATH_Y3_Q1_OPT9', 'bsc_math_y3_curiosity_without_commitment', 0.7);

-- Q2: When you think about your favorite math area, you feel:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT1', 'bsc_math_y3_research_drive_high', 0.9),
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT1', 'bsc_math_y3_math_commitment_very_high', 0.8),
  
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT2', 'bsc_math_y3_industry_application_interest', 0.9),
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT2', 'bsc_math_y3_applied_modeling_preference', 0.7),
  
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT3', 'bsc_math_y3_teaching_interest_y3', 0.9),
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT3', 'bsc_math_y3_vision_teaching', 0.7),
  
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT4', 'bsc_math_y3_curiosity_without_commitment', 0.9),
  ('BSC_MATH_Y3_Q2', 'BSC_MATH_Y3_Q2_OPT4', 'bsc_math_y3_commitment_level_medium', 0.7);

-- Q3: Your specialization preference is:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q3', 'BSC_MATH_Y3_Q3_OPT1', 'bsc_math_y3_specialization_clarity_high', 0.9),
  ('BSC_MATH_Y3_Q3', 'BSC_MATH_Y3_Q3_OPT1', 'bsc_math_y3_decision_clarity_high', 0.7),
  
  ('BSC_MATH_Y3_Q3', 'BSC_MATH_Y3_Q3_OPT2', 'bsc_math_y3_specialization_clarity_medium', 0.9),
  ('BSC_MATH_Y3_Q3', 'BSC_MATH_Y3_Q3_OPT2', 'bsc_math_y3_decision_clarity_medium', 0.7),
  
  ('BSC_MATH_Y3_Q3', 'BSC_MATH_Y3_Q3_OPT3', 'bsc_math_y3_specialization_clarity_low', 0.9),
  ('BSC_MATH_Y3_Q3', 'BSC_MATH_Y3_Q3_OPT3', 'bsc_math_y3_decision_clarity_low', 0.7);

-- Q4: In research/projects, you prefer:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT1', 'bsc_math_y3_theoretical_proof_preference', 0.9),
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT1', 'bsc_math_y3_research_drive_high', 0.7),
  
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT2', 'bsc_math_y3_computational_preference', 0.9),
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT2', 'bsc_math_y3_industry_application_interest', 0.6),
  
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT3', 'bsc_math_y3_applied_modeling_preference', 0.9),
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT3', 'bsc_math_y3_industry_application_interest', 0.7),
  
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT4', 'bsc_math_y3_teaching_interest_y3', 0.9),
  ('BSC_MATH_Y3_Q4', 'BSC_MATH_Y3_Q4_OPT4', 'bsc_math_y3_vision_teaching', 0.7);

-- Q5: When solving math problems, you enjoy:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q5', 'BSC_MATH_Y3_Q5_OPT1', 'bsc_math_y3_theoretical_proof_preference', 0.9),
  ('BSC_MATH_Y3_Q5', 'BSC_MATH_Y3_Q5_OPT2', 'bsc_math_y3_computational_preference', 0.9),
  ('BSC_MATH_Y3_Q5', 'BSC_MATH_Y3_Q5_OPT3', 'bsc_math_y3_applied_modeling_preference', 0.9),
  ('BSC_MATH_Y3_Q5', 'BSC_MATH_Y3_Q5_OPT4', 'bsc_math_y3_statistical_analysis_preference', 0.9);

-- Q6: Your mathematical identity feels:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q6', 'BSC_MATH_Y3_Q6_OPT1', 'bsc_math_y3_math_identity_strong', 0.9),
  ('BSC_MATH_Y3_Q6', 'BSC_MATH_Y3_Q6_OPT1', 'bsc_math_y3_math_identity_pride_high', 0.8),
  
  ('BSC_MATH_Y3_Q6', 'BSC_MATH_Y3_Q6_OPT2', 'bsc_math_y3_math_identity_moderate', 0.9),
  ('BSC_MATH_Y3_Q6', 'BSC_MATH_Y3_Q6_OPT2', 'bsc_math_y3_math_identity_pride_medium', 0.7),
  
  ('BSC_MATH_Y3_Q6', 'BSC_MATH_Y3_Q6_OPT3', 'bsc_math_y3_math_identity_weak', 0.9),
  ('BSC_MATH_Y3_Q6', 'BSC_MATH_Y3_Q6_OPT3', 'bsc_math_y3_math_identity_pride_low', 0.8);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- =============================================================================

-- Q7: JAM preparation status:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q7', 'BSC_MATH_Y3_Q7_OPT1', 'bsc_math_y3_jam_prep_early', 0.9),
  ('BSC_MATH_Y3_Q7', 'BSC_MATH_Y3_Q7_OPT2', 'bsc_math_y3_jam_prep_medium', 0.9),
  ('BSC_MATH_Y3_Q7', 'BSC_MATH_Y3_Q7_OPT3', 'bsc_math_y3_jam_prep_late', 0.9),
  ('BSC_MATH_Y3_Q7', 'BSC_MATH_Y3_Q7_OPT4', 'bsc_math_y3_jam_prep_not_started', 0.9),
  ('BSC_MATH_Y3_Q7', 'BSC_MATH_Y3_Q7_OPT4', 'bsc_math_y3_application_readiness_low', 0.6),
  ('BSC_MATH_Y3_Q7', 'BSC_MATH_Y3_Q7_OPT5', 'bsc_math_y3_jam_not_considering', 0.9);

-- Q8: NET preparation status:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q8', 'BSC_MATH_Y3_Q8_OPT1', 'bsc_math_y3_net_prep_early', 0.9),
  ('BSC_MATH_Y3_Q8', 'BSC_MATH_Y3_Q8_OPT2', 'bsc_math_y3_net_prep_medium', 0.9),
  ('BSC_MATH_Y3_Q8', 'BSC_MATH_Y3_Q8_OPT3', 'bsc_math_y3_net_prep_late', 0.9),
  ('BSC_MATH_Y3_Q8', 'BSC_MATH_Y3_Q8_OPT4', 'bsc_math_y3_net_prep_not_started', 0.9),
  ('BSC_MATH_Y3_Q8', 'BSC_MATH_Y3_Q8_OPT5', 'bsc_math_y3_net_not_considering', 0.9);

-- Q9: Your realistic JAM rank expectation:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q9', 'BSC_MATH_Y3_Q9_OPT1', 'bsc_math_y3_jam_confidence_top_tier', 0.9),
  ('BSC_MATH_Y3_Q9', 'BSC_MATH_Y3_Q9_OPT2', 'bsc_math_y3_jam_confidence_high', 0.9),
  ('BSC_MATH_Y3_Q9', 'BSC_MATH_Y3_Q9_OPT3', 'bsc_math_y3_jam_confidence_medium', 0.9),
  ('BSC_MATH_Y3_Q9', 'BSC_MATH_Y3_Q9_OPT4', 'bsc_math_y3_jam_confidence_low', 0.9),
  ('BSC_MATH_Y3_Q9', 'BSC_MATH_Y3_Q9_OPT5', 'bsc_math_y3_jam_uncertainty', 0.9);

-- Q10: Your realistic NET rank expectation:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q10', 'BSC_MATH_Y3_Q10_OPT1', 'bsc_math_y3_net_confidence_top_tier', 0.9),
  ('BSC_MATH_Y3_Q10', 'BSC_MATH_Y3_Q10_OPT2', 'bsc_math_y3_net_confidence_high', 0.9),
  ('BSC_MATH_Y3_Q10', 'BSC_MATH_Y3_Q10_OPT3', 'bsc_math_y3_net_confidence_medium', 0.9),
  ('BSC_MATH_Y3_Q10', 'BSC_MATH_Y3_Q10_OPT4', 'bsc_math_y3_net_confidence_low', 0.9),
  ('BSC_MATH_Y3_Q10', 'BSC_MATH_Y3_Q10_OPT5', 'bsc_math_y3_net_uncertainty', 0.9);

-- Q11: Exam preparation feels:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q11', 'BSC_MATH_Y3_Q11_OPT1', 'bsc_math_y3_exam_prep_manageable', 0.9),
  ('BSC_MATH_Y3_Q11', 'BSC_MATH_Y3_Q11_OPT2', 'bsc_math_y3_exam_prep_challenging', 0.9),
  ('BSC_MATH_Y3_Q11', 'BSC_MATH_Y3_Q11_OPT3', 'bsc_math_y3_exam_prep_overwhelming', 0.9),
  ('BSC_MATH_Y3_Q11', 'BSC_MATH_Y3_Q11_OPT4', 'bsc_math_y3_exam_prep_low_priority', 0.9);

-- Q12: If you don't crack JAM/NET, you would:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT1', 'bsc_math_y3_exam_retry_willingness', 0.9),
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT1', 'bsc_math_y3_math_commitment_very_high', 0.7),
  
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT2', 'bsc_math_y3_exam_flexibility', 0.9),
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT2', 'bsc_math_y3_application_readiness_medium', 0.6),
  
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT3', 'bsc_math_y3_exam_to_job_pivot', 0.9),
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT3', 'bsc_math_y3_income_urgency_high', 0.7),
  
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT4', 'bsc_math_y3_exam_alternative_openness', 0.9),
  ('BSC_MATH_Y3_Q12', 'BSC_MATH_Y3_Q12_OPT4', 'bsc_math_y3_commitment_level_medium', 0.7);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- =============================================================================

-- Q13: PG financial support level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q13', 'BSC_MATH_Y3_Q13_OPT1', 'bsc_math_y3_pg_support_high', 0.9),
  ('BSC_MATH_Y3_Q13', 'BSC_MATH_Y3_Q13_OPT2', 'bsc_math_y3_pg_support_medium', 0.9),
  ('BSC_MATH_Y3_Q13', 'BSC_MATH_Y3_Q13_OPT3', 'bsc_math_y3_pg_support_low', 0.9),
  ('BSC_MATH_Y3_Q13', 'BSC_MATH_Y3_Q13_OPT4', 'bsc_math_y3_pg_support_none', 0.9),
  ('BSC_MATH_Y3_Q13', 'BSC_MATH_Y3_Q13_OPT4', 'bsc_math_y3_income_urgency_very_high', 0.7);

-- Q14: Education loan burden:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q14', 'BSC_MATH_Y3_Q14_OPT1', 'bsc_math_y3_loan_burden_none', 0.9),
  ('BSC_MATH_Y3_Q14', 'BSC_MATH_Y3_Q14_OPT2', 'bsc_math_y3_loan_burden_low', 0.9),
  ('BSC_MATH_Y3_Q14', 'BSC_MATH_Y3_Q14_OPT3', 'bsc_math_y3_loan_burden_medium', 0.9),
  ('BSC_MATH_Y3_Q14', 'BSC_MATH_Y3_Q14_OPT4', 'bsc_math_y3_loan_burden_high', 0.9),
  ('BSC_MATH_Y3_Q14', 'BSC_MATH_Y3_Q14_OPT4', 'bsc_math_y3_income_urgency_high', 0.7);

-- Q15: Income urgency:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q15', 'BSC_MATH_Y3_Q15_OPT1', 'bsc_math_y3_income_urgency_very_high', 0.9),
  ('BSC_MATH_Y3_Q15', 'BSC_MATH_Y3_Q15_OPT2', 'bsc_math_y3_income_urgency_high', 0.9),
  ('BSC_MATH_Y3_Q15', 'BSC_MATH_Y3_Q15_OPT3', 'bsc_math_y3_income_urgency_medium', 0.9),
  ('BSC_MATH_Y3_Q15', 'BSC_MATH_Y3_Q15_OPT4', 'bsc_math_y3_income_urgency_low', 0.9);

-- Q16: Family financial pressure:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q16', 'BSC_MATH_Y3_Q16_OPT1', 'bsc_math_y3_family_pressure_low', 0.9),
  ('BSC_MATH_Y3_Q16', 'BSC_MATH_Y3_Q16_OPT2', 'bsc_math_y3_family_pressure_medium', 0.9),
  ('BSC_MATH_Y3_Q16', 'BSC_MATH_Y3_Q16_OPT3', 'bsc_math_y3_family_pressure_high', 0.9),
  ('BSC_MATH_Y3_Q16', 'BSC_MATH_Y3_Q16_OPT4', 'bsc_math_y3_family_pressure_very_high', 0.9);

-- Q17: Financial risk tolerance for research path:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q17', 'BSC_MATH_Y3_Q17_OPT1', 'bsc_math_y3_financial_risk_tolerance_high', 0.9),
  ('BSC_MATH_Y3_Q17', 'BSC_MATH_Y3_Q17_OPT2', 'bsc_math_y3_financial_risk_tolerance_medium', 0.9),
  ('BSC_MATH_Y3_Q17', 'BSC_MATH_Y3_Q17_OPT3', 'bsc_math_y3_financial_risk_tolerance_low', 0.9),
  ('BSC_MATH_Y3_Q17', 'BSC_MATH_Y3_Q17_OPT4', 'bsc_math_y3_income_urgency_very_high', 0.7);

-- Q18: Comparison with peers:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q18', 'BSC_MATH_Y3_Q18_OPT1', 'bsc_math_y3_comparison_resilience_high', 0.9),
  ('BSC_MATH_Y3_Q18', 'BSC_MATH_Y3_Q18_OPT2', 'bsc_math_y3_comparison_anxiety_medium', 0.9),
  ('BSC_MATH_Y3_Q18', 'BSC_MATH_Y3_Q18_OPT3', 'bsc_math_y3_comparison_anxiety_high', 0.9),
  ('BSC_MATH_Y3_Q18', 'BSC_MATH_Y3_Q18_OPT4', 'bsc_math_y3_comparison_regret', 0.9);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =============================================================================

-- Q19: Mathematics commitment level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT1', 'bsc_math_y3_math_commitment_very_high', 0.9),
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT1', 'bsc_math_y3_commitment_level_very_high', 0.8),
  
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT2', 'bsc_math_y3_math_commitment_high', 0.9),
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT2', 'bsc_math_y3_commitment_level_high', 0.7),
  
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT3', 'bsc_math_y3_math_commitment_conditional', 0.9),
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT3', 'bsc_math_y3_commitment_level_medium', 0.7),
  
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT4', 'bsc_math_y3_math_commitment_low', 0.9),
  ('BSC_MATH_Y3_Q19', 'BSC_MATH_Y3_Q19_OPT4', 'bsc_math_y3_commitment_level_low', 0.8);

-- Q20: Pivot openness:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT1', 'bsc_math_y3_pivot_data_science_openness', 0.8),
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT1', 'bsc_math_y3_industry_interest_high', 0.7),
  
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT2', 'bsc_math_y3_pivot_finance_openness', 0.8),
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT2', 'bsc_math_y3_industry_interest_high', 0.7),
  
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT3', 'bsc_math_y3_pivot_teaching_openness', 0.8),
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT3', 'bsc_math_y3_teaching_interest_y3', 0.7),
  
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT4', 'bsc_math_y3_pivot_resistance', 0.9),
  ('BSC_MATH_Y3_Q20', 'BSC_MATH_Y3_Q20_OPT4', 'bsc_math_y3_math_commitment_very_high', 0.7);

-- Q21: Degree alignment satisfaction:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT1', 'bsc_math_y3_degree_alignment_high', 0.9),
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT1', 'bsc_math_y3_math_identity_pride_high', 0.7),
  
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT2', 'bsc_math_y3_degree_alignment_medium', 0.9),
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT2', 'bsc_math_y3_math_identity_pride_medium', 0.7),
  
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT3', 'bsc_math_y3_degree_alignment_low', 0.9),
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT3', 'bsc_math_y3_math_identity_pride_low', 0.7),
  
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT4', 'bsc_math_y3_degree_regret', 0.9),
  ('BSC_MATH_Y3_Q21', 'BSC_MATH_Y3_Q21_OPT4', 'bsc_math_y3_comparison_regret', 0.7);

-- Q22: Mathematical identity pride:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q22', 'BSC_MATH_Y3_Q22_OPT1', 'bsc_math_y3_math_identity_pride_high', 0.9),
  ('BSC_MATH_Y3_Q22', 'BSC_MATH_Y3_Q22_OPT1', 'bsc_math_y3_math_identity_strong', 0.8),
  
  ('BSC_MATH_Y3_Q22', 'BSC_MATH_Y3_Q22_OPT2', 'bsc_math_y3_math_identity_pride_medium', 0.9),
  ('BSC_MATH_Y3_Q22', 'BSC_MATH_Y3_Q22_OPT2', 'bsc_math_y3_math_identity_moderate', 0.7),
  
  ('BSC_MATH_Y3_Q22', 'BSC_MATH_Y3_Q22_OPT3', 'bsc_math_y3_math_identity_pride_low', 0.9),
  ('BSC_MATH_Y3_Q22', 'BSC_MATH_Y3_Q22_OPT3', 'bsc_math_y3_math_identity_weak', 0.8);

-- Q23: Career vision clarity:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT1', 'bsc_math_y3_vision_research', 0.9),
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT1', 'bsc_math_y3_research_interest_very_high', 0.8),
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT1', 'bsc_math_y3_phd_interest_very_high', 0.7),
  
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT2', 'bsc_math_y3_vision_industry', 0.9),
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT2', 'bsc_math_y3_industry_interest_very_high', 0.8),
  
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT3', 'bsc_math_y3_vision_teaching', 0.9),
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT3', 'bsc_math_y3_teaching_interest_y3', 0.8),
  
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT4', 'bsc_math_y3_vision_tech', 0.9),
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT4', 'bsc_math_y3_industry_interest_high', 0.7),
  
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT5', 'bsc_math_y3_vision_unclear', 0.9),
  ('BSC_MATH_Y3_Q23', 'BSC_MATH_Y3_Q23_OPT5', 'bsc_math_y3_decision_clarity_low', 0.8);

-- Q24: Commitment level assessment:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT1', 'bsc_math_y3_commitment_level_very_high', 0.9),
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT1', 'bsc_math_y3_math_commitment_very_high', 0.8),
  
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT2', 'bsc_math_y3_commitment_level_high', 0.9),
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT2', 'bsc_math_y3_math_commitment_high', 0.7),
  
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT3', 'bsc_math_y3_commitment_level_medium', 0.9),
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT3', 'bsc_math_y3_math_commitment_conditional', 0.7),
  
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT4', 'bsc_math_y3_commitment_level_low', 0.9),
  ('BSC_MATH_Y3_Q24', 'BSC_MATH_Y3_Q24_OPT4', 'bsc_math_y3_math_commitment_low', 0.8);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =============================================================================

-- Q25: Portfolio strength (Multi-select, up to 3):
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT1', 'bsc_math_y3_portfolio_github', 0.8),
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT1', 'bsc_math_y3_portfolio_strength_high', 0.7),
  
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT2', 'bsc_math_y3_portfolio_research', 0.8),
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT2', 'bsc_math_y3_research_experience_yes', 0.7),
  
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT3', 'bsc_math_y3_portfolio_competitive', 0.8),
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT4', 'bsc_math_y3_portfolio_modeling', 0.8),
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT5', 'bsc_math_y3_portfolio_publications', 0.8),
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT6', 'bsc_math_y3_portfolio_strength_low', 0.9),
  ('BSC_MATH_Y3_Q25', 'BSC_MATH_Y3_Q25_OPT6', 'bsc_math_y3_application_readiness_low', 0.7);

-- Q26: Coding proficiency level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT1', 'bsc_math_y3_coding_proficiency_high', 0.9),
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT1', 'bsc_math_y3_skill_coding', 0.8),
  
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT2', 'bsc_math_y3_coding_proficiency_medium', 0.9),
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT2', 'bsc_math_y3_skill_coding', 0.7),
  
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT3', 'bsc_math_y3_coding_proficiency_low', 0.9),
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT4', 'bsc_math_y3_coding_proficiency_none', 0.9),
  ('BSC_MATH_Y3_Q26', 'BSC_MATH_Y3_Q26_OPT4', 'bsc_math_y3_application_readiness_low', 0.6);

-- Q27: Research/internship experience:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q27', 'BSC_MATH_Y3_Q27_OPT1', 'bsc_math_y3_research_experience_yes', 0.9),
  ('BSC_MATH_Y3_Q27', 'BSC_MATH_Y3_Q27_OPT1', 'bsc_math_y3_phd_readiness_high', 0.7),
  
  ('BSC_MATH_Y3_Q27', 'BSC_MATH_Y3_Q27_OPT2', 'bsc_math_y3_internship_attempted', 0.9),
  ('BSC_MATH_Y3_Q27', 'BSC_MATH_Y3_Q27_OPT3', 'bsc_math_y3_internship_planned', 0.9),
  ('BSC_MATH_Y3_Q27', 'BSC_MATH_Y3_Q27_OPT4', 'bsc_math_y3_internship_not_considering', 0.9);

-- Q28: Skills inventory (Multi-select, up to 5):
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT1', 'bsc_math_y3_skill_coding', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT2', 'bsc_math_y3_skill_data_analysis', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT3', 'bsc_math_y3_skill_latex', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT4', 'bsc_math_y3_skill_teaching', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT5', 'bsc_math_y3_skill_mathematical_software', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT6', 'bsc_math_y3_skill_machine_learning', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT7', 'bsc_math_y3_skill_competitive_programming', 0.8),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT8', 'bsc_math_y3_skill_building_low', 0.9),
  ('BSC_MATH_Y3_Q28', 'BSC_MATH_Y3_Q28_OPT8', 'bsc_math_y3_application_readiness_low', 0.7);

-- Q29: Application materials readiness:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT1', 'bsc_math_y3_application_materials_ready', 0.9),
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT1', 'bsc_math_y3_application_readiness_high', 0.7),
  
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT2', 'bsc_math_y3_application_materials_partial', 0.9),
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT2', 'bsc_math_y3_application_readiness_medium', 0.7),
  
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT3', 'bsc_math_y3_application_materials_not_started', 0.9),
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT3', 'bsc_math_y3_application_readiness_low', 0.7),
  
  ('BSC_MATH_Y3_Q29', 'BSC_MATH_Y3_Q29_OPT4', 'bsc_math_y3_msc_not_planning', 0.9);

-- Q30: Skill building momentum:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q30', 'BSC_MATH_Y3_Q30_OPT1', 'bsc_math_y3_skill_building_momentum_high', 0.9),
  ('BSC_MATH_Y3_Q30', 'BSC_MATH_Y3_Q30_OPT1', 'bsc_math_y3_application_readiness_high', 0.7),
  
  ('BSC_MATH_Y3_Q30', 'BSC_MATH_Y3_Q30_OPT2', 'bsc_math_y3_skill_building_momentum_medium', 0.9),
  ('BSC_MATH_Y3_Q30', 'BSC_MATH_Y3_Q30_OPT3', 'bsc_math_y3_skill_building_momentum_low', 0.9),
  ('BSC_MATH_Y3_Q30', 'BSC_MATH_Y3_Q30_OPT4', 'bsc_math_y3_skill_building_low', 0.9),
  ('BSC_MATH_Y3_Q30', 'BSC_MATH_Y3_Q30_OPT4', 'bsc_math_y3_application_readiness_low', 0.7);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =============================================================================

-- Q31: Research interest level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q31', 'BSC_MATH_Y3_Q31_OPT1', 'bsc_math_y3_research_interest_very_high', 0.9),
  ('BSC_MATH_Y3_Q31', 'BSC_MATH_Y3_Q31_OPT2', 'bsc_math_y3_research_interest_high', 0.9),
  ('BSC_MATH_Y3_Q31', 'BSC_MATH_Y3_Q31_OPT3', 'bsc_math_y3_research_interest_medium', 0.9),
  ('BSC_MATH_Y3_Q31', 'BSC_MATH_Y3_Q31_OPT4', 'bsc_math_y3_research_interest_low', 0.9);

-- Q32: Industry interest level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q32', 'BSC_MATH_Y3_Q32_OPT1', 'bsc_math_y3_industry_interest_very_high', 0.9),
  ('BSC_MATH_Y3_Q32', 'BSC_MATH_Y3_Q32_OPT2', 'bsc_math_y3_industry_interest_high', 0.9),
  ('BSC_MATH_Y3_Q32', 'BSC_MATH_Y3_Q32_OPT3', 'bsc_math_y3_industry_interest_medium', 0.9),
  ('BSC_MATH_Y3_Q32', 'BSC_MATH_Y3_Q32_OPT4', 'bsc_math_y3_industry_interest_low', 0.9);

-- Q33: PhD interest level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT1', 'bsc_math_y3_phd_interest_very_high', 0.9),
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT1', 'bsc_math_y3_phd_readiness_very_high', 0.7),
  
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT2', 'bsc_math_y3_phd_interest_conditional', 0.9),
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT2', 'bsc_math_y3_phd_readiness_high', 0.6),
  
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT3', 'bsc_math_y3_phd_interest_uncertain', 0.9),
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT4', 'bsc_math_y3_phd_interest_low', 0.9),
  ('BSC_MATH_Y3_Q33', 'BSC_MATH_Y3_Q33_OPT4', 'bsc_math_y3_phd_not_planning', 0.7);

-- Q34: Industry job interest:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q34', 'BSC_MATH_Y3_Q34_OPT1', 'bsc_math_y3_industry_job_interest_high', 0.9),
  ('BSC_MATH_Y3_Q34', 'BSC_MATH_Y3_Q34_OPT1', 'bsc_math_y3_income_urgency_high', 0.7),
  
  ('BSC_MATH_Y3_Q34', 'BSC_MATH_Y3_Q34_OPT2', 'bsc_math_y3_industry_job_interest_medium', 0.9),
  ('BSC_MATH_Y3_Q34', 'BSC_MATH_Y3_Q34_OPT3', 'bsc_math_y3_industry_job_interest_low', 0.9),
  ('BSC_MATH_Y3_Q34', 'BSC_MATH_Y3_Q34_OPT4', 'bsc_math_y3_industry_not_planning', 0.9);

-- Q35: Research vs Industry preference:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q35', 'BSC_MATH_Y3_Q35_OPT1', 'bsc_math_y3_research_vs_industry_research', 0.9),
  ('BSC_MATH_Y3_Q35', 'BSC_MATH_Y3_Q35_OPT2', 'bsc_math_y3_research_vs_industry_research_leaning', 0.9),
  ('BSC_MATH_Y3_Q35', 'BSC_MATH_Y3_Q35_OPT3', 'bsc_math_y3_research_vs_industry_industry_leaning', 0.9),
  ('BSC_MATH_Y3_Q35', 'BSC_MATH_Y3_Q35_OPT4', 'bsc_math_y3_research_vs_industry_industry', 0.9),
  ('BSC_MATH_Y3_Q35', 'BSC_MATH_Y3_Q35_OPT5', 'bsc_math_y3_research_vs_industry_unclear', 0.9),
  ('BSC_MATH_Y3_Q35', 'BSC_MATH_Y3_Q35_OPT5', 'bsc_math_y3_decision_clarity_low', 0.7);

-- Q36: Work environment preference:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q36', 'BSC_MATH_Y3_Q36_OPT1', 'bsc_math_y3_work_env_academic', 0.9),
  ('BSC_MATH_Y3_Q36', 'BSC_MATH_Y3_Q36_OPT2', 'bsc_math_y3_work_env_industry_rd', 0.9),
  ('BSC_MATH_Y3_Q36', 'BSC_MATH_Y3_Q36_OPT3', 'bsc_math_y3_work_env_tech', 0.9),
  ('BSC_MATH_Y3_Q36', 'BSC_MATH_Y3_Q36_OPT4', 'bsc_math_y3_work_env_teaching', 0.9),
  ('BSC_MATH_Y3_Q36', 'BSC_MATH_Y3_Q36_OPT5', 'bsc_math_y3_work_env_unclear', 0.9);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =============================================================================

-- Q37: Geographic mobility level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q37', 'BSC_MATH_Y3_Q37_OPT1', 'bsc_math_y3_mobility_very_high', 0.9),
  ('BSC_MATH_Y3_Q37', 'BSC_MATH_Y3_Q37_OPT2', 'bsc_math_y3_mobility_high', 0.9),
  ('BSC_MATH_Y3_Q37', 'BSC_MATH_Y3_Q37_OPT3', 'bsc_math_y3_mobility_medium', 0.9),
  ('BSC_MATH_Y3_Q37', 'BSC_MATH_Y3_Q37_OPT4', 'bsc_math_y3_mobility_low', 0.9);

-- Q38: Metro city necessity:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q38', 'BSC_MATH_Y3_Q38_OPT1', 'bsc_math_y3_metro_necessity_high', 0.9),
  ('BSC_MATH_Y3_Q38', 'BSC_MATH_Y3_Q38_OPT2', 'bsc_math_y3_metro_necessity_medium', 0.9),
  ('BSC_MATH_Y3_Q38', 'BSC_MATH_Y3_Q38_OPT3', 'bsc_math_y3_metro_necessity_low', 0.9);

-- Q39: City preferences (Multi-select, up to 3):
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT1', 'bsc_math_y3_city_preference_mumbai', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT2', 'bsc_math_y3_city_preference_delhi', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT3', 'bsc_math_y3_city_preference_bangalore', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT4', 'bsc_math_y3_city_preference_hyderabad', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT5', 'bsc_math_y3_city_preference_pune', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT6', 'bsc_math_y3_city_preference_chennai', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT7', 'bsc_math_y3_city_preference_kolkata', 0.7),
  ('BSC_MATH_Y3_Q39', 'BSC_MATH_Y3_Q39_OPT8', 'bsc_math_y3_city_preference_flexible', 0.7);

-- Q40: Location constraints:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q40', 'BSC_MATH_Y3_Q40_OPT1', 'bsc_math_y3_location_constraint_none', 0.9),
  ('BSC_MATH_Y3_Q40', 'BSC_MATH_Y3_Q40_OPT2', 'bsc_math_y3_location_constraint_low', 0.9),
  ('BSC_MATH_Y3_Q40', 'BSC_MATH_Y3_Q40_OPT3', 'bsc_math_y3_location_constraint_high', 0.9);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (Q41-Q45)
-- =============================================================================

-- Q41: Decision clarity level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q41', 'BSC_MATH_Y3_Q41_OPT1', 'bsc_math_y3_decision_clarity_high', 0.9),
  ('BSC_MATH_Y3_Q41', 'BSC_MATH_Y3_Q41_OPT2', 'bsc_math_y3_decision_clarity_medium', 0.9),
  ('BSC_MATH_Y3_Q41', 'BSC_MATH_Y3_Q41_OPT3', 'bsc_math_y3_decision_clarity_low', 0.9);

-- Q42: Primary worries:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q42', 'BSC_MATH_Y3_Q42_OPT1', 'bsc_math_y3_worry_financial', 0.8),
  ('BSC_MATH_Y3_Q42', 'BSC_MATH_Y3_Q42_OPT2', 'bsc_math_y3_worry_career', 0.8),
  ('BSC_MATH_Y3_Q42', 'BSC_MATH_Y3_Q42_OPT3', 'bsc_math_y3_worry_family', 0.8),
  ('BSC_MATH_Y3_Q42', 'BSC_MATH_Y3_Q42_OPT4', 'bsc_math_y3_worry_competitiveness', 0.8),
  ('BSC_MATH_Y3_Q42', 'BSC_MATH_Y3_Q42_OPT5', 'bsc_math_y3_worry_time', 0.8);

-- Q43: Time pressure level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q43', 'BSC_MATH_Y3_Q43_OPT1', 'bsc_math_y3_time_pressure_very_high', 0.9),
  ('BSC_MATH_Y3_Q43', 'BSC_MATH_Y3_Q43_OPT2', 'bsc_math_y3_time_pressure_high', 0.9),
  ('BSC_MATH_Y3_Q43', 'BSC_MATH_Y3_Q43_OPT3', 'bsc_math_y3_time_pressure_medium', 0.9),
  ('BSC_MATH_Y3_Q43', 'BSC_MATH_Y3_Q43_OPT4', 'bsc_math_y3_time_pressure_low', 0.9);

-- Q44: Decision paralysis level:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q44', 'BSC_MATH_Y3_Q44_OPT1', 'bsc_math_y3_decision_paralysis_high', 0.9),
  ('BSC_MATH_Y3_Q44', 'BSC_MATH_Y3_Q44_OPT2', 'bsc_math_y3_decision_paralysis_medium', 0.9),
  ('BSC_MATH_Y3_Q44', 'BSC_MATH_Y3_Q44_OPT3', 'bsc_math_y3_decision_paralysis_low', 0.9);

-- Q45: Support system strength:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q45', 'BSC_MATH_Y3_Q45_OPT1', 'bsc_math_y3_support_system_strong', 0.9),
  ('BSC_MATH_Y3_Q45', 'BSC_MATH_Y3_Q45_OPT2', 'bsc_math_y3_support_system_medium', 0.9),
  ('BSC_MATH_Y3_Q45', 'BSC_MATH_Y3_Q45_OPT3', 'bsc_math_y3_support_system_weak', 0.9);

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS (Q46-Q50)
-- =============================================================================

-- Q46: M.Sc application readiness:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q46', 'BSC_MATH_Y3_Q46_OPT1', 'bsc_math_y3_msc_readiness_very_high', 0.9),
  ('BSC_MATH_Y3_Q46', 'BSC_MATH_Y3_Q46_OPT1', 'bsc_math_y3_msc_targeting_top', 0.7),
  
  ('BSC_MATH_Y3_Q46', 'BSC_MATH_Y3_Q46_OPT2', 'bsc_math_y3_msc_readiness_high', 0.9),
  ('BSC_MATH_Y3_Q46', 'BSC_MATH_Y3_Q46_OPT3', 'bsc_math_y3_msc_readiness_medium', 0.9),
  ('BSC_MATH_Y3_Q46', 'BSC_MATH_Y3_Q46_OPT4', 'bsc_math_y3_msc_readiness_low', 0.9),
  ('BSC_MATH_Y3_Q46', 'BSC_MATH_Y3_Q46_OPT5', 'bsc_math_y3_msc_not_planning', 0.9);

-- Q47: PhD application readiness:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q47', 'BSC_MATH_Y3_Q47_OPT1', 'bsc_math_y3_phd_readiness_very_high', 0.9),
  ('BSC_MATH_Y3_Q47', 'BSC_MATH_Y3_Q47_OPT2', 'bsc_math_y3_phd_readiness_high', 0.9),
  ('BSC_MATH_Y3_Q47', 'BSC_MATH_Y3_Q47_OPT3', 'bsc_math_y3_phd_readiness_low', 0.9),
  ('BSC_MATH_Y3_Q47', 'BSC_MATH_Y3_Q47_OPT4', 'bsc_math_y3_phd_not_planning', 0.9);

-- Q48: Industry application readiness:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q48', 'BSC_MATH_Y3_Q48_OPT1', 'bsc_math_y3_industry_readiness_very_high', 0.9),
  ('BSC_MATH_Y3_Q48', 'BSC_MATH_Y3_Q48_OPT2', 'bsc_math_y3_industry_readiness_high', 0.9),
  ('BSC_MATH_Y3_Q48', 'BSC_MATH_Y3_Q48_OPT3', 'bsc_math_y3_industry_readiness_medium', 0.9),
  ('BSC_MATH_Y3_Q48', 'BSC_MATH_Y3_Q48_OPT4', 'bsc_math_y3_industry_readiness_low', 0.9),
  ('BSC_MATH_Y3_Q48', 'BSC_MATH_Y3_Q48_OPT5', 'bsc_math_y3_industry_not_planning', 0.9);

-- Q49: Teaching career readiness:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q49', 'BSC_MATH_Y3_Q49_OPT1', 'bsc_math_y3_teaching_readiness_very_high', 0.9),
  ('BSC_MATH_Y3_Q49', 'BSC_MATH_Y3_Q49_OPT2', 'bsc_math_y3_teaching_readiness_high', 0.9),
  ('BSC_MATH_Y3_Q49', 'BSC_MATH_Y3_Q49_OPT3', 'bsc_math_y3_teaching_readiness_low', 0.9),
  ('BSC_MATH_Y3_Q49', 'BSC_MATH_Y3_Q49_OPT4', 'bsc_math_y3_teaching_not_interested', 0.9);

-- Q50: Overall transition readiness summary:
INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength)
VALUES
  ('BSC_MATH_Y3_Q50', 'BSC_MATH_Y3_Q50_OPT1', 'bsc_math_y3_transition_readiness_very_high', 0.9),
  ('BSC_MATH_Y3_Q50', 'BSC_MATH_Y3_Q50_OPT2', 'bsc_math_y3_transition_readiness_high', 0.9),
  ('BSC_MATH_Y3_Q50', 'BSC_MATH_Y3_Q50_OPT3', 'bsc_math_y3_transition_readiness_medium', 0.9),
  ('BSC_MATH_Y3_Q50', 'BSC_MATH_Y3_Q50_OPT4', 'bsc_math_y3_transition_readiness_low', 0.9);

