-- Migration: Insert B.Sc Mathematics Year 3 Signal Mappings
-- Description: Maps question options to academic signals
-- Date: 2026-01-06
-- Note: Uses question_signal_mappings table (signal_id as string, not UUID)
--       Following Physics Y3 pattern for consistency

-- =============================================================================
-- SECTION 1: MATHEMATICAL SPECIALIZATION CLARITY (Q1-Q6)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pure_math_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_specialization_clarity_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_applied_math_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_application_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_statistics_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_statistical_analysis_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_computational_math_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_computational_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_finance_math_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_application_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_F', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_mathematical_physics_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_F', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_drive_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_G', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_discrete_math_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_H', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_differential_geometry_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_I', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_subject_fatigue' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_I', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_curiosity_without_commitment' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_drive_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_application_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_applied_modeling_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_interest_y3' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_teaching' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_curiosity_without_commitment' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_specialization_clarity_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_specialization_clarity_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_specialization_clarity_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_theoretical_proof_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_drive_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_computational_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_application_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_applied_modeling_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_application_interest' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_interest_y3' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_teaching' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_theoretical_proof_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_computational_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_applied_modeling_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_statistical_analysis_preference' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_strong' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_moderate' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_weak' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_prep_early' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_prep_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_prep_late' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_prep_not_started' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_not_considering' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_prep_early' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_prep_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_prep_late' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_prep_not_started' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_not_considering' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_confidence_top_tier' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_confidence_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_confidence_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_confidence_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_jam_uncertainty' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_confidence_top_tier' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_confidence_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_confidence_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_confidence_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_net_uncertainty' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_prep_manageable' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_prep_challenging' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_prep_overwhelming' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_prep_low_priority' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_retry_willingness' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_flexibility' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_to_job_pivot' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_exam_alternative_openness' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pg_support_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pg_support_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pg_support_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pg_support_none' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_loan_burden_none' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_loan_burden_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_loan_burden_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_loan_burden_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_family_pressure_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_family_pressure_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_family_pressure_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_family_pressure_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_financial_risk_tolerance_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_financial_risk_tolerance_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_financial_risk_tolerance_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_comparison_resilience_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_comparison_anxiety_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_comparison_anxiety_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_comparison_regret' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_conditional' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pivot_data_science_openness' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pivot_finance_openness' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pivot_teaching_openness' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_interest_y3' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_pivot_resistance' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_degree_alignment_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_degree_alignment_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_degree_alignment_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_degree_regret' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q21_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_comparison_regret' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q22_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q22_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_strong' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q22_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q22_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_moderate' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q22_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_pride_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q22_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_identity_weak' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_research' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_interest_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_interest_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_industry' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_teaching' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_interest_y3' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_tech' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_vision_unclear' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q23_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_conditional' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_commitment_level_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q24_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_math_commitment_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_github' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_strength_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_research' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_experience_yes' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_competitive' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_modeling' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_publications' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_F', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_portfolio_strength_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q25_F', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_coding_proficiency_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_coding' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_coding_proficiency_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_coding' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_coding_proficiency_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_coding_proficiency_none' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q26_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q27_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_experience_yes' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q27_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q27_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_internship_attempted' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q27_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_internship_planned' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q27_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_internship_not_considering' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_coding' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_data_analysis' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_latex' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_teaching' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_mathematical_software' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_F', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_machine_learning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_G', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_competitive_programming' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_H', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_building_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q28_H', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_materials_ready' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_materials_partial' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_materials_not_started' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q29_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_not_planning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q30_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_building_momentum_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q30_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q30_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_building_momentum_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q30_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_building_momentum_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q30_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_skill_building_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q30_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_application_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q31_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_interest_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q31_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_interest_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q31_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_interest_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q31_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_interest_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q32_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q32_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q32_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q32_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_interest_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_interest_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_readiness_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_interest_conditional' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_interest_uncertain' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_interest_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q33_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_not_planning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q34_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_job_interest_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q34_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_income_urgency_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q34_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_job_interest_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q34_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_job_interest_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q34_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_not_planning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q35_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_vs_industry_research' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q35_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_vs_industry_research_leaning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q35_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_vs_industry_industry_leaning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q35_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_vs_industry_industry' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q35_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_research_vs_industry_unclear' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q35_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q36_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_work_env_academic' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q36_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_work_env_industry_rd' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q36_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_work_env_tech' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q36_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_work_env_teaching' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q36_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_work_env_unclear' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q37_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_mobility_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q37_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_mobility_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q37_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_mobility_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q37_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_mobility_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q38_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_metro_necessity_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q38_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_metro_necessity_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q38_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_metro_necessity_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_mumbai' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_delhi' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_bangalore' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_hyderabad' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_pune' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_F', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_chennai' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_G', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_kolkata' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q39_H', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_city_preference_flexible' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q40_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_location_constraint_none' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q40_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_location_constraint_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q40_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_location_constraint_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (Q41-Q45)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q41_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q41_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q41_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_clarity_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q42_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_worry_financial' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q42_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_worry_career' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q42_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_worry_family' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q42_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_worry_competitiveness' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q42_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_worry_time' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q43_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_time_pressure_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q43_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_time_pressure_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q43_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_time_pressure_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q43_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_time_pressure_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q44_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_paralysis_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q44_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_paralysis_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q44_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_decision_paralysis_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q45_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_support_system_strong' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q45_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_support_system_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q45_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_support_system_weak' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS (Q46-Q50)
-- =============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q46_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_readiness_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q46_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_targeting_top' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q46_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q46_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_readiness_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q46_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q46_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_msc_not_planning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q47_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_readiness_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q47_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q47_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q47_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_phd_not_planning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q48_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_readiness_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q48_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q48_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_readiness_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q48_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q48_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_industry_not_planning' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q49_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_readiness_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q49_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q49_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q49_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_teaching_not_interested' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q50_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_transition_readiness_very_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q50_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_transition_readiness_high' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q50_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_transition_readiness_medium' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q50_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_math_y3_transition_readiness_low' AND domain IN ('academic', 'psychological')
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

