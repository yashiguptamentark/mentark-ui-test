-- =====================================================
-- MIGRATION 089: Map B.Sc Chemistry Year 3 Options to Signals
-- Maps all 45 questions' options to Y3-specific signals
-- =====================================================
--
-- This migration maps the enhanced Chemistry Y3 questions (from migration 087)
-- to appropriate signals for analytics computation
--
-- Total: ~250+ option-to-signal mappings
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING MAPPINGS
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CHEM_Y3_Q%';

-- =====================================================
-- SECTION 1: SPECIALIZATION DISCOVERY & CLARITY (Q1-Q6)
-- =====================================================

-- Q1: Multi-select (up to 3) - Which advanced chemistry areas excite you?
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'organic_specialization_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'inorganic_specialization_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'physical_specialization_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'analytical_specialization_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industrial_chemistry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_F', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'computational_chemistry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_G', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'green_chemistry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q1_H', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'subject_fatigue_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: When you think about your favorite chemistry area
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q2_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_research' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q2_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_industry_rd' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q2_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q2_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'vision_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: How clear are you about specialization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q3_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q3_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: In lab work, what do you enjoy most
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q4_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q4_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q4_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'skill_data_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q4_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'subject_fatigue_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: When studying chemistry, you prefer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q5_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'physical_specialization_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q5_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'computational_chemistry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q5_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q5_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industrial_chemistry_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: How do you feel about being a chemistry student
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemistry_identity_pride_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q6_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'chemistry_identity_pride_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q6_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'chemistry_identity_pride_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q6_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- =====================================================

-- Q7: GATE Chemistry prep status
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q7_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_prep_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q7_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_prep_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q7_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_prep_late' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q7_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_prep_not_started' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q7_E', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_not_considering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: CSIR-NET prep status
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q8_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q8_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q8_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_late' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q8_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_not_started' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q8_E', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'csir_net_not_considering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: GATE confidence level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q9_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_confidence_top_tier' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q9_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_confidence_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q9_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_confidence_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q9_D', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_confidence_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q9_E', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'gate_chemistry_confidence_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: CSIR-NET confidence level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q10_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'csir_net_confidence_top_tier' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q10_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'csir_net_confidence_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q10_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'csir_net_confidence_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q10_D', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'csir_net_confidence_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q10_E', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'csir_net_confidence_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Exam prep pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q11_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'exam_prep_manageable' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q11_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'exam_prep_challenging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q11_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'exam_prep_overwhelming' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q11_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'exam_prep_manageable' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Retry willingness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q12_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'exam_retry_willingness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q12_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'exam_retry_willingness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q12_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q12_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- =====================================================

-- Q13: Family support for PG
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q13_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'pg_support_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q13_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'pg_support_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q13_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'pg_support_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q13_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'pg_support_none' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Education loans
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q14_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'loan_burden_none' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q14_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'loan_burden_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q14_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'loan_burden_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q14_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'loan_burden_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Income urgency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q15_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_very_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q15_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q15_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q15_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Family attitude
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q16_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'family_pressure_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q16_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'family_pressure_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q16_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'family_pressure_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q16_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'family_pressure_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Comparison anxiety
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q17_A', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety_chemistry' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q17_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety_chemistry' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q17_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'comparison_anxiety_chemistry' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q17_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'degree_regret_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Financial risk tolerance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q18_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'financial_risk_tolerance_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q18_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'financial_risk_tolerance_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q18_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_risk_tolerance_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =====================================================

-- Q19: Continue in chemistry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q19_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q19_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q19_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_conditional' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q19_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Multi-select (up to 3) - Pivot options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q20_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_data_science_openness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q20_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_tech_openness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q20_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_pharma_industry_openness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q20_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_teaching_openness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q20_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_mba_openness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q20_F', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'pivot_resistance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Degree alignment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q21_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'degree_alignment_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q21_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'degree_alignment_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q21_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'degree_alignment_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q21_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'degree_regret_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Chemistry identity pride
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q22_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemistry_identity_pride_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q22_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'chemistry_identity_pride_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q22_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'chemistry_identity_pride_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Career vision
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q23_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_research' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q23_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_industry_rd' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q23_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_pharma' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q23_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'vision_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q23_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'vision_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Commitment level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q24_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q24_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q24_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q24_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =====================================================

-- Q25: Portfolio strength
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q25_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q25_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q25_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Coding proficiency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q26_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q26_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q26_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q26_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Internship experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q27_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'internship_experience_yes' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q27_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'internship_attempted' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q27_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'internship_planned' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q27_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'internship_not_considering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Research experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q28_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_experience_yes' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q28_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'research_exposure_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q28_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'research_exposure_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Multi-select (up to 3) - Skills built
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q29_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'skill_coding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q29_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'skill_data_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q29_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'skill_scientific_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q29_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'skill_lab_techniques' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q29_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'skill_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q29_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Application readiness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q30_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q30_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q30_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =====================================================

-- Q31: Research interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q31_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q31_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q31_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q31_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'research_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Industry interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q32_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q32_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q32_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q32_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: PhD interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q33_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'phd_interest_very_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q33_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'phd_interest_conditional' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q33_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'phd_interest_uncertain' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q33_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'phd_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Industry job interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q34_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industry_job_interest_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q34_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industry_job_interest_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q34_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'industry_job_interest_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Preferred work environment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q35_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'work_env_academic' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q35_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'work_env_industry_rd' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q35_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'work_env_pharma' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q35_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'work_env_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q35_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'work_env_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Research vs Industry alignment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q36_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_research' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q36_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_research_leaning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q36_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_industry_leaning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q36_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_industry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q36_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =====================================================

-- Q37: Location flexibility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q37_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'mobility_very_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q37_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'mobility_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q37_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'mobility_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q37_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'mobility_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Metro necessity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q38_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'metro_necessity_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q38_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'metro_necessity_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q38_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'metro_necessity_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Location constraints
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q39_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'location_constraint_none' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q39_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'location_constraint_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q39_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'location_constraint_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Multi-select (up to 3) - City preferences
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_mumbai' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_delhi' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_bangalore' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_hyderabad' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_pune' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_F', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_chennai' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_G', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'city_preference_kolkata' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q40_H', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'city_preference_flexible' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 8: DECISION ANXIETY & PRESSURE (Q41-Q45)
-- =====================================================

-- Q41: Decision clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q41_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'decision_clarity_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q41_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'decision_clarity_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q41_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'decision_clarity_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Time pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q42_A', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q42_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q42_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q42_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_very_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Decision paralysis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q43_A', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'decision_paralysis_low' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q43_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'decision_paralysis_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q43_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'decision_paralysis_high' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: Support system
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q44_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'support_system_strong' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q44_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'support_system_medium' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q44_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'support_system_weak' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q45: Multi-select (up to 2) - Biggest worries
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q45_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'worry_exam_failure' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q45_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'worry_financial' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q45_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'worry_wrong_choice' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q45_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'worry_time_waste' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q45_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'worry_family' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y3_Q45_F', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'worry_comparison' AND domain IS NULL
ON CONFLICT (option_id, signal_id, version) DO NOTHING;




