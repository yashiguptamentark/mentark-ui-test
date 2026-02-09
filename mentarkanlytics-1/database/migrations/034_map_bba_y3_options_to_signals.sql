-- =====================================================
-- MIGRATION 034: Map BBA Year-3 Options to Academic Signals
-- Signal Mapping Layer - BBA Year 3
-- =====================================================
-- 
-- This migration maps all BBA Year-3 options to academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0 (or 0.5 for multi-select)
-- - Version = 1
-- - Multi-select questions (Q45, Q46): Each selected option contributes to signals
-- =====================================================

-- =====================================================
-- MODULE 1: TRANSITION & READINESS (Q1-Q7)
-- =====================================================

-- Q1: When you think about finishing college, you feel:
-- A) Ready to move into the real world -> +directional_clarity, +confidence_stability
-- B) Cautious but prepared -> +directional_clarity
-- C) Nervous and unsure -> -confidence_stability
-- D) Avoid thinking about it -> -directional_clarity, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: If your college ended in 3 months, you would:
-- A) Start working immediately -> +execution_consistency
-- B) Prepare for MBA or higher studies -> +directional_clarity
-- C) Look for internships first -> +execution_consistency
-- D) Delay decisions -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Right now, your career direction feels:
-- A) Clear -> +directional_clarity
-- B) Mostly clear -> +directional_clarity
-- C) Confusing -> -directional_clarity
-- D) Something I'll decide later -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: You feel pressure to decide because:
-- A) I'm ready -> +confidence_stability
-- B) Time is passing -> +constraint_sensitivity
-- C) Others are progressing -> -confidence_stability
-- D) I feel stuck -> -confidence_stability, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: When people ask about your plans, you:
-- A) Answer confidently -> +confidence_stability
-- B) Give a general answer -> neutral
-- C) Feel uncomfortable -> -confidence_stability
-- D) Avoid the question -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: You believe delaying decisions:
-- A) Helps refine choices -> neutral
-- B) Sometimes helps -> neutral
-- C) Usually harms -> +directional_clarity
-- D) Is my default -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Your biggest concern right now is:
-- A) Choosing the wrong path -> -risk_appetite
-- B) Missing opportunities -> +opportunity_awareness
-- C) Falling behind peers -> -confidence_stability
-- D) Not having access -> +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q7_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & FOLLOW-THROUGH (Q8-Q14)
-- =====================================================

-- Q8: Your effort outside syllabus is:
-- A) Consistent -> +execution_consistency
-- B) On and off -> neutral
-- C) Only when required -> -execution_consistency
-- D) Rare -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: You usually finish what you start:
-- A) Almost always -> +execution_consistency
-- B) Often -> +execution_consistency
-- C) Sometimes -> neutral
-- D) Rarely -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Under pressure, you:
-- A) Stay structured -> +execution_consistency
-- B) Push briefly then slow down -> neutral
-- C) Lose focus -> -execution_consistency
-- D) Shut down -> -execution_consistency, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Your daily routine is:
-- A) Structured -> +execution_consistency
-- B) Semi-structured -> neutral
-- C) Chaotic -> -execution_consistency
-- D) Non-existent -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: After a bad week, you:
-- A) Reset quickly -> +confidence_stability
-- B) Recover slowly -> neutral
-- C) Spiral -> -confidence_stability
-- D) Avoid work -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Your biggest execution issue is:
-- A) Time management -> neutral
-- B) Overthinking -> -execution_consistency
-- C) Consistency -> -execution_consistency
-- D) Motivation -> -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q13_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: You trust yourself to follow through long-term:
-- A) Yes -> +confidence_stability
-- B) Mostly -> neutral
-- C) Slightly -> -confidence_stability
-- D) Not really -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 3: THINKING & ROLE FIT (Q15-Q21)
-- =====================================================

-- Q15: You enjoy BBA subjects most when they involve:
-- A) Strategy & decision-making -> +strategic_thinking (analytical_operational_fit)
-- B) Numbers & analysis -> +analytical_thinking (analytical_operational_fit)
-- C) People & communication -> +communication_influence (opportunity_awareness)
-- D) Execution & coordination -> +execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: You feel more suited for:
-- A) Corporate management roles -> +strategic_thinking (analytical_operational_fit)
-- B) Sales / growth roles -> +communication_influence (opportunity_awareness)
-- C) Operations roles -> +execution_consistency
-- D) Unsure -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Ambiguity makes you feel:
-- A) Curious -> +risk_appetite
-- B) Careful -> neutral
-- C) Anxious -> -confidence_stability
-- D) Avoidant -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: You prefer work that is:
-- A) Predictable -> -risk_appetite
-- B) Balanced -> neutral
-- C) High-upside -> +risk_appetite
-- D) Very stable -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q18_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: You are comfortable persuading others:
-- A) Very comfortable -> +communication_influence (opportunity_awareness)
-- B) Somewhat -> neutral
-- C) Slightly -> -communication_influence
-- D) Not at all -> -communication_influence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: You trust your judgement:
-- A) Strongly -> +confidence_stability
-- B) Mostly -> neutral
-- C) Rarely -> -confidence_stability
-- D) Never -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Your degree currently feels:
-- A) Well aligned -> +directional_clarity
-- B) Adjustable -> neutral
-- C) Misaligned -> -directional_clarity
-- D) Accidental -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 4: ACCESS & NETWORK BEHAVIOR (Q22-Q27)
-- =====================================================

-- Q22: You actively use college opportunities by:
-- A) Participating a lot -> +campus_leverage_usage (opportunity_awareness)
-- B) Occasionally -> neutral
-- C) Rarely -> -campus_leverage_usage
-- D) Never -> -campus_leverage_usage

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: You interact with seniors/alumni:
-- A) Regularly -> +network_density (opportunity_awareness)
-- B) Occasionally -> neutral
-- C) Rarely -> -network_density
-- D) Never -> -network_density

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Recruiter exposure in your college is:
-- A) Strong -> neutral (context-validated, not student signal)
-- B) Moderate -> neutral
-- C) Weak -> +self_initiative_dependency (execution_consistency)
-- D) Almost none -> +self_initiative_dependency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: If opportunities don't come to you, you:
-- A) Create them -> +execution_consistency
-- B) Try sometimes -> neutral
-- C) Wait -> -execution_consistency
-- D) Feel helpless -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Your progress depends mostly on:
-- A) My initiative -> +self_initiative_dependency (execution_consistency)
-- B) Both equally -> neutral
-- C) College support -> neutral
-- D) Luck -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Networking feels:
-- A) Natural -> +communication_influence (opportunity_awareness)
-- B) Manageable -> neutral
-- C) Uncomfortable -> -communication_influence
-- D) Fake -> -communication_influence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 5: MBA & FUTURE POSITIONING (Q28-Q33)
-- =====================================================

-- Q28: MBA currently feels like:
-- A) Strategic accelerator -> +directional_clarity
-- B) One of many options -> neutral
-- C) Safety net -> +mba_dependence_risk (constraint_sensitivity)
-- D) Escape -> +mba_dependence_risk, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Without MBA, you feel:
-- A) Still capable -> +confidence_stability
-- B) Unsure -> neutral
-- C) Limited -> +mba_dependence_risk (constraint_sensitivity)
-- D) Stuck -> +mba_dependence_risk

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: You want MBA mainly for:
-- A) Skill & exposure -> neutral
-- B) Brand & access -> +mba_dependence_risk (constraint_sensitivity)
-- C) Delay decisions -> +mba_dependence_risk
-- D) Pressure from others -> +mba_dependence_risk

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: If MBA doesn't go as planned, you would:
-- A) Adapt -> +confidence_stability
-- B) Feel stressed -> neutral
-- C) Panic -> -confidence_stability
-- D) Feel lost -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: You believe success comes from:
-- A) Skill compounding -> +execution_consistency
-- B) Network -> +communication_influence (opportunity_awareness)
-- C) Credentials -> neutral
-- D) Luck -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q32_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: You prefer to:
-- A) Start working now -> +execution_consistency
-- B) Prepare more -> neutral
-- C) Wait & see -> -directional_clarity
-- D) Avoid choosing -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 6: CONSTRAINTS & MOBILITY (Q34-Q38)
-- =====================================================

-- Q34: Family expectations are:
-- A) Supportive -> neutral
-- B) Influential -> +constraint_sensitivity
-- C) Pressuring -> +constraint_sensitivity
-- D) Dominating -> +constraint_sensitivity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q34_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q34_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q34_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Financial flexibility is:
-- A) High -> +risk_appetite
-- B) Moderate -> neutral
-- C) Low -> +constraint_sensitivity
-- D) Very low -> +constraint_sensitivity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q35_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Geographic mobility:
-- A) Fully flexible -> +risk_appetite
-- B) Somewhat -> neutral
-- C) Limited -> +constraint_sensitivity
-- D) Not possible -> +constraint_sensitivity, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: You can afford mistakes:
-- A) Yes -> +risk_appetite
-- B) Small ones -> neutral
-- C) Rarely -> -risk_appetite
-- D) No -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: What you need most right now:
-- A) Direction -> +directional_clarity (low weight)
-- B) Confidence -> +confidence_stability (low weight)
-- C) Structure -> +execution_consistency (low weight)
-- D) Reassurance -> +confidence_stability (low weight)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q38_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q38_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q38_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q38_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 7: ACADEMIC & SOCIAL ENGAGEMENT (Q39-Q44)
-- =====================================================

-- Q39: Your academic performance in BBA has been:
-- A) Consistently strong -> +execution_consistency, +confidence_stability
-- B) Good with some ups and downs -> neutral
-- C) Average -> neutral
-- D) Struggling -> -confidence_stability (but not -execution_consistency)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: You participate in college clubs/societies:
-- A) Actively (multiple roles) -> +communication_influence, +network_density (opportunity_awareness)
-- B) Moderately (1-2 clubs) -> neutral
-- C) Rarely -> -campus_leverage_usage
-- D) Never -> -campus_leverage_usage, -network_density

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: You take leadership roles (class rep, event organizer, etc.):
-- A) Often -> +communication_influence, +strategic_thinking (opportunity_awareness, analytical_operational_fit)
-- B) Sometimes -> neutral
-- C) Rarely -> neutral
-- D) Never -> -communication_influence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q41_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: You organize or participate in events:
-- A) Regularly -> +execution_consistency, +communication_influence (opportunity_awareness)
-- B) Occasionally -> neutral
-- C) Rarely -> -campus_leverage_usage
-- D) Never -> -campus_leverage_usage

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q42_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q42_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Your social network in college is:
-- A) Wide and diverse -> +network_density, +communication_influence (opportunity_awareness)
-- B) Moderate -> neutral
-- C) Small but close -> neutral
-- D) Very limited -> -network_density

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q43_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: You seek help from professors/seniors when needed:
-- A) Regularly -> +network_density, -self_initiative_dependency (opportunity_awareness)
-- B) Sometimes -> neutral
-- C) Rarely -> -network_density
-- D) Never -> -network_density, +self_initiative_dependency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q44_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q44_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 8: SUBJECT INTERESTS (Multi-select Q45)
-- =====================================================

-- Q45: Subject Interests (Multi-select) - Maps to career cluster alignment
-- Each subject maps to relevant career clusters and signals
-- A) Marketing & Brand Management -> +opportunity_awareness, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- B) Finance & Accounting -> +analytical_operational_fit, +execution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- C) Human Resource Management -> +opportunity_awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- D) Operations & Supply Chain -> +execution_consistency, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- E) Business Strategy & Consulting -> +analytical_operational_fit, +directional_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- F) Entrepreneurship & Innovation -> +risk_appetite, +motivation_source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- G) Data Analytics & Business Intelligence -> +analytical_operational_fit, +execution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- H) International Business -> +opportunity_awareness, +risk_appetite
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- I) Digital Marketing & E-commerce -> +opportunity_awareness, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_I', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_I', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- J) Organizational Behavior -> +opportunity_awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_J', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- K) Consumer Behavior -> +opportunity_awareness, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_K', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_K', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- L) Financial Markets & Investments -> +analytical_operational_fit, +risk_appetite
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_L', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_L', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- M) Project Management -> +execution_consistency, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_M', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_M', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- N) Sales & Business Development -> +opportunity_awareness, +risk_appetite
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_N', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q45_N', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- O) None particularly stand out -> neutral (not penalized)

-- =====================================================
-- MODULE 9: EXTRACURRICULAR ACTIVITIES (Multi-select Q46)
-- =====================================================

-- Q46: Extracurricular Activities (Multi-select) - Maps to skills and strengths
-- A) Sports (team/individual) -> +execution_consistency, +confidence_stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- B) Cultural events (dance, music, drama) -> +opportunity_awareness, +confidence_stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- C) Debating/Public Speaking -> +opportunity_awareness, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- D) Writing/Content Creation -> +analytical_operational_fit, +execution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- E) Technical clubs (coding, data science) -> +analytical_operational_fit, +execution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- F) Business competitions (case studies, hackathons) -> +analytical_operational_fit, +directional_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- G) Social service/Volunteering -> +opportunity_awareness, +motivation_source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- H) Student government/Council -> +opportunity_awareness, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- I) Internships/Projects -> +execution_consistency, +opportunity_awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_I', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_I', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- J) Freelancing/Part-time work -> +execution_consistency, +risk_appetite
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_J', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y3_Q46_J', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- K) None significant -> neutral (not penalized)

