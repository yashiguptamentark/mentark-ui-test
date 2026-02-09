-- =====================================================
-- MIGRATION 026: Map B.Com Year-2 Options to Commerce Academic Signals
-- Signal Mapping Layer - B.Com Year 2
-- =====================================================
-- 
-- This migration maps all 140 B.Com Year-2 options to commerce academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0
-- - Version = 1
-- =====================================================

-- =====================================================
-- MODULE 1: DECISION PRESSURE & CLARITY (Q1-Q7)
-- =====================================================

-- Q1: Right now, your career direction feels:
-- A) Clear -> +directional_clarity
-- B) Forming -> +directional_clarity
-- C) Confusing -> -directional_clarity
-- D) Avoided -> -directional_clarity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: When people ask about your plans, you feel:
-- A) Confident -> +confidence_stability, +directional_clarity
-- B) Neutral -> neutral
-- C) Uneasy -> -confidence_stability
-- D) Pressured -> -confidence_stability, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: You delay decisions mostly because:
-- A) You want more clarity -> neutral (seeking clarity is neutral)
-- B) You fear choosing wrong -> -risk_appetite, -confidence_stability
-- C) You hope things settle -> -directional_clarity
-- D) You avoid thinking about it -> -directional_clarity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q3_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q3_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: You feel it's time to:
-- A) Commit to a direction -> +directional_clarity, +risk_appetite
-- B) Narrow options -> +directional_clarity
-- C) Keep exploring -> neutral (exploration is neutral)
-- D) Not decide yet -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Compared to last year, you feel:
-- A) More certain -> +directional_clarity, +confidence_stability
-- B) Slightly clearer -> +directional_clarity
-- C) Same confusion -> -directional_clarity
-- D) More confused -> -directional_clarity, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: If forced to choose today, you would:
-- A) Commit confidently -> +directional_clarity, +confidence_stability, +risk_appetite
-- B) Choose safe option -> -risk_appetite
-- C) Panic -> -confidence_stability, -directional_clarity
-- D) Avoid answering -> -directional_clarity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: You believe delaying decisions:
-- A) Helps clarity -> neutral (can be valid)
-- B) Sometimes helps -> neutral
-- C) Usually harms -> -directional_clarity
-- D) Always harms -> -directional_clarity, -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & FOLLOW-THROUGH (Q8-Q13)
-- =====================================================

-- Q8: Your effort outside syllabus is:
-- A) Consistent -> +execution_consistency
-- B) On-off -> neutral
-- C) Reactive -> -execution_consistency
-- D) Rare -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: You usually:
-- A) Finish what you start -> +execution_consistency
-- B) Finish important things -> +execution_consistency (smaller)
-- C) Abandon often -> -execution_consistency
-- D) Start many, finish few -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Your routine feels:
-- A) Structured -> +execution_consistency
-- B) Semi-structured -> neutral
-- C) Chaotic -> -execution_consistency
-- D) Non-existent -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: When progress is slow, you:
-- A) Stay patient -> +confidence_stability, +execution_consistency
-- B) Switch approach -> neutral
-- C) Lose discipline -> -execution_consistency
-- D) Disengage -> -execution_consistency, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Your biggest execution problem is:
-- A) Time management -> neutral (common issue)
-- B) Overthinking -> -execution_consistency
-- C) Inconsistency -> -execution_consistency
-- D) Avoidance -> -execution_consistency, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q12_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: You trust yourself to follow through:
-- A) Strongly -> +confidence_stability
-- B) Mostly -> neutral
-- C) Slightly -> -confidence_stability
-- D) Not at all -> -confidence_stability, -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 3: THINKING STYLE & FIT (Q14-Q19)
-- =====================================================

-- Q14: You enjoy commerce most when it involves:
-- A) Strategy & decisions -> +commercial_orientation
-- B) Numbers & analysis -> +analytical_operational_fit (analytical)
-- C) Execution & operations -> +analytical_operational_fit (operational)
-- D) None clearly -> -commercial_orientation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: You feel more suited to:
-- A) Analytical roles -> +analytical_operational_fit (analytical)
-- B) Operational roles -> +analytical_operational_fit (operational)
-- C) People-centric roles -> +commercial_orientation
-- D) Unsure -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: When faced with complex problems, you:
-- A) Break them down -> +analytical_operational_fit, +execution_consistency
-- B) Look for patterns -> +analytical_operational_fit
-- C) Feel overwhelmed -> -confidence_stability
-- D) Avoid them -> -execution_consistency, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: You feel your thinking style is:
-- A) Clearly defined -> +directional_clarity
-- B) Somewhat clear -> neutral
-- C) Unclear -> -directional_clarity
-- D) Conflicting -> -directional_clarity, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: You believe your degree:
-- A) Fits how you think -> +commercial_orientation, +directional_clarity
-- B) Can fit with effort -> neutral
-- C) Feels misaligned -> -commercial_orientation
-- D) Feels accidental -> -commercial_orientation, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: You learn best by:
-- A) Applying concepts -> +execution_consistency
-- B) Understanding theory -> +analytical_operational_fit
-- C) Observing others -> neutral
-- D) Trial and error -> +risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 4: AWARENESS & OPTIONS (Q20-Q25)
-- =====================================================

-- Q20: You are aware of:
-- A) Clear paths from B.Com -> +opportunity_awareness
-- B) Some possible paths -> neutral
-- C) Only common options -> -opportunity_awareness
-- D) Almost none -> -opportunity_awareness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: You actively explore options by:
-- A) Research -> +opportunity_awareness
-- B) Conversations -> +opportunity_awareness
-- C) Passive consumption -> neutral
-- D) Not exploring -> -opportunity_awareness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: When you hear about new paths, you feel:
-- A) Curious -> +opportunity_awareness, +risk_appetite
-- B) Interested but unsure -> neutral
-- C) Overwhelmed -> -confidence_stability
-- D) Detached -> -opportunity_awareness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: MBA currently feels like:
-- A) A planned step -> +directional_clarity
-- B) One option -> neutral
-- C) A safety net -> -directional_clarity, -risk_appetite
-- D) An escape -> -directional_clarity, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: You feel pressured to:
-- A) Decide now -> +execution_consistency
-- B) Decide soon -> neutral
-- C) Wait longer -> -directional_clarity
-- D) Avoid decision -> -directional_clarity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: You believe clarity comes from:
-- A) Action -> +execution_consistency
-- B) Time -> neutral
-- C) Guidance -> neutral
-- D) Luck -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 5: CONFIDENCE, RISK & REALITY (Q26-Q35)
-- =====================================================

-- Q26: You compare yourself to peers:
-- A) Rarely -> +confidence_stability
-- B) Sometimes -> neutral
-- C) Often -> -confidence_stability
-- D) Constantly -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Comparison usually makes you:
-- A) Focused -> +confidence_stability
-- B) Neutral -> neutral
-- C) Anxious -> -confidence_stability
-- D) Discouraged -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: You are willing to commit even if unsure:
-- A) Yes -> +risk_appetite, +execution_consistency
-- B) Maybe -> neutral
-- C) Rarely -> -risk_appetite
-- D) No -> -risk_appetite, -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: You prefer:
-- A) Stable progress -> -risk_appetite
-- B) Balanced risk -> neutral
-- C) Fast outcomes -> +risk_appetite
-- D) Safety only -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q29_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Family expectations are:
-- A) Supportive -> neutral
-- B) Influential -> +constraint_sensitivity
-- C) Pressuring -> +constraint_sensitivity, -risk_appetite
-- D) Dominating -> +constraint_sensitivity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Financial constraints:
-- A) Minimal -> neutral
-- B) Moderate -> +constraint_sensitivity
-- C) High -> +constraint_sensitivity, -risk_appetite
-- D) Critical -> +constraint_sensitivity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q31_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q31_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Right now, your biggest fear is:
-- A) Choosing wrong -> -risk_appetite
-- B) Wasting time -> +constraint_sensitivity
-- C) Falling behind -> -confidence_stability
-- D) Being average -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q32_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q32_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: You feel confident about your future:
-- A) Yes -> +confidence_stability
-- B) Somewhat -> neutral
-- C) Rarely -> -confidence_stability
-- D) No -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: If your path takes longer, you would feel:
-- A) Accepting -> +confidence_stability
-- B) Uneasy -> -confidence_stability
-- C) Very uneasy -> -confidence_stability, -risk_appetite
-- D) Ashamed -> -confidence_stability, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q34_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: What you need most right now:
-- A) Direction -> +directional_clarity (low signal - need)
-- B) Commitment -> +execution_consistency (low signal - need)
-- C) Confidence -> +confidence_stability (low signal - need)
-- D) Reassurance -> +confidence_stability (low signal - need)

-- Note: These are "needs" indicators, so we use negative signals to indicate gaps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q35_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q35_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;


