-- =====================================================
-- MIGRATION 024: Map B.Com Year-3 Options to Commerce Academic Signals
-- Signal Mapping Layer - B.Com Year 3
-- =====================================================
-- 
-- This migration maps all 160 B.Com Year-3 options to commerce academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0
-- - Version = 1
-- =====================================================

-- =====================================================
-- MODULE 1: TRANSITION READINESS (Q1-Q8)
-- =====================================================

-- Q1: How ready do you feel to leave college life?
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: When you think about post-college life, you feel:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: You currently have a concrete next step planned:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: If college ended tomorrow, you would:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Your sense of urgency comes from:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: You trust your current preparation level:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: When thinking about "what's next", you:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7_B: neutral (no signal mapping)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Your biggest fear right now is:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & REALITY (Q9-Q15)
-- =====================================================

-- Q9: Your effort outside the syllabus is:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: You usually finish what you start:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10_C: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Under pressure, you:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Your learning stamina is:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: After a bad week, you:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Your biggest execution gap is:
-- Q14_A: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q14_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: You trust yourself to follow through long-term:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 3: THINKING & ROLE FIT (Q16-Q22)
-- =====================================================

-- Q16: You enjoy commerce most when it involves:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: You feel more suited for:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Numbers make you feel:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Ambiguity makes you:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: You prefer:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q20_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: You trust your judgement:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Your degree currently feels:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 4: OPTIONS & POSITIONING (Q23-Q30)
-- =====================================================

-- Q23: You know what people like you usually do next:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: You actively research paths by:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24_C: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: MBA currently feels like:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Specialisation feels:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: You believe success comes from:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: You compare cities/opportunities:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28_B: neutral
-- Q28_C: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: You believe clarity comes from:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29_B: neutral
-- Q29_C: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: You feel behind peers:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 5: CONSTRAINTS & REALITY (Q31-Q40)
-- =====================================================

-- Q31: Family pressure is:
-- Q31_A: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q31_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q31_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Financial pressure is:
-- Q32_A: neutral
-- Q32_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q32_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q32_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Geographic mobility:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q33_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: You can afford mistakes:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Right now you prefer:
-- Q35_A: neutral
-- Q35_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q35_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Support around you feels:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: If progress is slow, you:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: You feel pressure to:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: You are comfortable taking calculated risks:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39_B: neutral

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: What you need most right now:
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q40_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y3_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 160 B.Com Year-3 options mapped to commerce academic signals
-- - Deterministic signal extraction ready
-- - All mappings use delta (+1/-1), weight (1.0), version (1)
-- =====================================================



