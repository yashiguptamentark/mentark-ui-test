-- =====================================================
-- MIGRATION 028: Map B.Com Year-1 Options to Commerce Academic Signals
-- Signal Mapping Layer - B.Com Year 1
-- =====================================================
-- 
-- This migration maps all 140 B.Com Year-1 options to commerce academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0
-- - Version = 1
-- =====================================================

-- =====================================================
-- MODULE 1: DEGREE ORIENTATION & BELONGING (Q1-Q7)
-- Primary Signals: Commercial Orientation, Confidence Stability, Motivation Source
-- =====================================================

-- Q1: When you think about studying commerce, you mostly feel:
-- A) Interested -> +commercial_orientation, +motivation_source
-- B) Neutral -> neutral
-- C) Uncertain -> -commercial_orientation
-- D) Disconnected -> -commercial_orientation, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Why did you choose B.Com?
-- A) Genuine interest -> +commercial_orientation, +motivation_source
-- B) Seemed practical -> +commercial_orientation
-- C) Family suggestion -> -motivation_source, +constraint_sensitivity
-- D) Didn't know what else to choose -> -commercial_orientation, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Compared to other streams, you feel:
-- A) Confident in my choice -> +confidence_stability, +commercial_orientation
-- B) Mostly okay -> neutral
-- C) Slightly inferior -> -confidence_stability
-- D) Clearly behind -> -confidence_stability, -commercial_orientation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: In class, commerce topics feel:
-- A) Relevant to real life -> +commercial_orientation
-- B) Understandable but dry -> neutral
-- C) Abstract and boring -> -commercial_orientation, -motivation_source
-- D) Confusing -> -commercial_orientation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: If no one judged degrees, would you still choose commerce?
-- A) Yes -> +commercial_orientation, +motivation_source
-- B) Probably -> +commercial_orientation
-- C) Not sure -> -commercial_orientation
-- D) No -> -commercial_orientation, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: When people ask "What are you studying?", you feel:
-- A) Proud -> +confidence_stability, +commercial_orientation
-- B) Neutral -> neutral
-- C) Awkward -> -confidence_stability
-- D) Defensive -> -confidence_stability, -commercial_orientation

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Right now, B.Com feels like:
-- A) A foundation -> +commercial_orientation, +directional_clarity
-- B) A safe option -> -risk_appetite, +constraint_sensitivity
-- C) A compromise -> -commercial_orientation, -motivation_source
-- D) A mistake -> -commercial_orientation, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 2: THINKING STYLE (Q8-Q13)
-- Primary Signals: Analytical vs Operational Thinking, Commercial Orientation
-- =====================================================

-- Q8: You enjoy topics more when they involve:
-- A) Money & value -> +commercial_orientation
-- B) Analysis & numbers -> +analytical_operational_fit
-- C) Organizing people/processes -> -analytical_operational_fit (operational)
-- D) None in particular -> -commercial_orientation, -analytical_operational_fit

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: When given a business scenario, you focus on:
-- A) Profit & cost -> +commercial_orientation
-- B) Data & logic -> +analytical_operational_fit
-- C) Execution steps -> -analytical_operational_fit (operational)
-- D) I feel unsure -> -analytical_operational_fit, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Numbers make you feel:
-- A) Comfortable -> +analytical_operational_fit
-- B) Okay -> neutral
-- C) Anxious -> -analytical_operational_fit, -confidence_stability
-- D) Lost -> -analytical_operational_fit, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: You prefer learning that is:
-- A) Practical & real -> +commercial_orientation
-- B) Conceptual -> +analytical_operational_fit
-- C) Structured -> neutral
-- D) I struggle regardless -> -motivation_source, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_commercial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: When faced with ambiguity, you:
-- A) Explore -> +risk_appetite, +opportunity_awareness
-- B) Wait for clarity -> neutral
-- C) Feel anxious -> -risk_appetite, -confidence_stability
-- D) Avoid thinking -> -risk_appetite, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: You see yourself more as:
-- A) A decision-maker -> +directional_clarity, +risk_appetite
-- B) An analyzer -> +analytical_operational_fit
-- C) An executor -> -analytical_operational_fit (operational)
-- D) Not sure yet -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 3: MOTIVATION & ENERGY (Q14-Q19)
-- Primary Signals: Motivation Source, Execution Consistency, Confidence Stability
-- =====================================================

-- Q14: Your motivation to study comes from:
-- A) Curiosity -> +motivation_source
-- B) Future goals -> +motivation_source
-- C) External pressure -> -motivation_source, +constraint_sensitivity
-- D) Fear of failure -> -motivation_source, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: When results are slow, you:
-- A) Stay patient -> +execution_consistency, +confidence_stability
-- B) Try harder briefly -> +execution_consistency
-- C) Lose motivation -> -motivation_source, -execution_consistency
-- D) Disengage -> -motivation_source, -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Your effort pattern is:
-- A) Consistent -> +execution_consistency
-- B) On-off -> -execution_consistency
-- C) Reactive -> -execution_consistency, -motivation_source
-- D) Mostly absent -> -execution_consistency, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q16_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: You feel energized by:
-- A) Learning something useful -> +motivation_source
-- B) Achieving grades -> +motivation_source
-- C) Recognition -> -motivation_source (external)
-- D) Rarely feel energized -> -motivation_source, -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: If nobody checked attendance, you would:
-- A) Still attend -> +execution_consistency, +motivation_source
-- B) Attend sometimes -> -execution_consistency
-- C) Attend rarely -> -execution_consistency, -motivation_source
-- D) Stop attending -> -execution_consistency, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: You feel tired of studies:
-- A) Rarely -> +motivation_source, +execution_consistency
-- B) Sometimes -> neutral
-- C) Often -> -motivation_source, -execution_consistency
-- D) Almost always -> -motivation_source, -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 4: AWARENESS & EXPLORATION (Q20-Q25)
-- Primary Signals: Opportunity Awareness, Directional Clarity
-- =====================================================

-- Q20: How aware are you of real career options from B.Com?
-- A) Very aware -> +opportunity_awareness
-- B) Somewhat -> +opportunity_awareness
-- C) Slightly -> -opportunity_awareness
-- D) Not at all -> -opportunity_awareness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: You actively explore opportunities by:
-- A) Reading / researching -> +opportunity_awareness, +directional_clarity
-- B) Talking to people -> +opportunity_awareness
-- C) Watching others -> neutral
-- D) Not exploring -> -opportunity_awareness, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: When you hear about new paths (finance, analytics, etc.), you feel:
-- A) Curious -> +opportunity_awareness, +motivation_source
-- B) Interested but unsure -> +opportunity_awareness
-- C) Overwhelmed -> -opportunity_awareness, -confidence_stability
-- D) Disconnected -> -opportunity_awareness, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: You believe success in commerce is:
-- A) Skill-based -> +opportunity_awareness, +execution_consistency
-- B) Network-based -> neutral
-- C) Luck-based -> -opportunity_awareness, -execution_consistency
-- D) Unclear -> -opportunity_awareness, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: You mostly learn about careers from:
-- A) Self-research -> +opportunity_awareness, +directional_clarity
-- B) Seniors -> +opportunity_awareness
-- C) Social media -> neutral
-- D) Family assumptions -> -opportunity_awareness, +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: If guidance was available, you would:
-- A) Actively use it -> +opportunity_awareness, +directional_clarity
-- B) Probably use it -> +opportunity_awareness
-- C) Hesitate -> -opportunity_awareness, -confidence_stability
-- D) Ignore it -> -opportunity_awareness, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 5: CONFIDENCE, RISK & REALITY (Q26-Q35)
-- Primary Signals: Confidence Stability, Risk Appetite, Constraint Sensitivity
-- =====================================================

-- Q26: When compared to peers, you feel:
-- A) Secure -> +confidence_stability
-- B) Slightly unsure -> -confidence_stability
-- C) Inferior -> -confidence_stability, +constraint_sensitivity
-- D) Very anxious -> -confidence_stability, +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q26_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q26_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Your confidence generally:
-- A) Stays stable -> +confidence_stability
-- B) Fluctuates -> -confidence_stability
-- C) Drops easily -> -confidence_stability
-- D) Is very low -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q27_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: You are comfortable taking small risks if they help you grow:
-- A) Yes -> +risk_appetite
-- B) Maybe -> neutral
-- C) Rarely -> -risk_appetite
-- D) No -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: You prefer:
-- A) Slow & steady growth -> -risk_appetite
-- B) Balanced growth -> neutral
-- C) Fast results -> +risk_appetite
-- D) Safety above all -> -risk_appetite, +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q29_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Family expectations on you are:
-- A) Minimal -> -constraint_sensitivity
-- B) Moderate -> neutral
-- C) High -> +constraint_sensitivity
-- D) Dominating -> +constraint_sensitivity, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q30_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Financial stability matters to you:
-- A) Long term -> -constraint_sensitivity
-- B) Medium term -> neutral
-- C) Short term -> +constraint_sensitivity
-- D) Immediately -> +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q31_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q31_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Right now, you feel pressure to:
-- A) Figure things out -> +directional_clarity, +opportunity_awareness
-- B) Perform well -> neutral
-- C) Not fall behind -> -confidence_stability, +constraint_sensitivity
-- D) Just survive -> -motivation_source, -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q32_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: You believe it's okay to take time to explore:
-- A) Yes -> +risk_appetite, +opportunity_awareness
-- B) Probably -> +risk_appetite
-- C) Not sure -> -risk_appetite, -confidence_stability
-- D) No -> -risk_appetite, -opportunity_awareness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: If your path takes longer than others, you would feel:
-- A) Comfortable -> +confidence_stability, +risk_appetite
-- B) Slightly uneasy -> -confidence_stability
-- C) Very uneasy -> -confidence_stability, +constraint_sensitivity
-- D) Ashamed -> -confidence_stability, +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q34_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Right now, what you need most is:
-- A) Clarity -> +directional_clarity, +opportunity_awareness
-- B) Confidence -> +confidence_stability
-- C) Direction -> +directional_clarity
-- D) Reassurance -> -confidence_stability, +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q35_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q35_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BCOM_Y1_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

