-- =====================================================
-- MIGRATION 032: Map BBA Year-2 Options to Academic Signals
-- Signal Mapping Layer - BBA Year 2
-- =====================================================
-- 
-- This migration maps all BBA Year-2 options to academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0 (or 0.5 for multi-select)
-- - Version = 1
-- - Multi-select questions (Q7, Q32): Each selected option contributes to signals
-- =====================================================

-- =====================================================
-- MODULE 1: TRANSITION AWARENESS & CAREER INTENTION (Q1-Q8)
-- =====================================================

-- Q1: When you think about the next 1–2 years of college, you feel:
-- A) Curious and open -> +risk_appetite
-- B) Slightly uncertain but okay -> neutral
-- C) Confused -> -directional_clarity
-- D) Avoid thinking about it -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Compared to last year, you feel:
-- A) More aware of what matters -> +directional_clarity
-- B) Somewhat clearer -> neutral
-- C) About the same -> neutral
-- D) More confused -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: When seniors talk about careers, you:
-- A) Listen carefully -> +exposure_readiness
-- B) Take it lightly -> neutral
-- C) Feel anxious -> -confidence_stability
-- D) Tune out -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: You believe Year-2 is:
-- A) A preparation phase -> +directional_clarity
-- B) A learning year -> neutral
-- C) Just another year -> neutral
-- D) Something to get through -> -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Thinking about the future makes you:
-- A) Motivated -> +motivation_source
-- B) Thoughtful -> neutral
-- C) Uneasy -> -confidence_stability
-- D) Overwhelmed -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Right now, you mostly feel:
-- A) Ahead of time -> +confidence_stability
-- B) On time -> neutral
-- C) Slightly behind -> -confidence_stability
-- D) Lost -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Career Intention (Multi-select) - Each option maps to relevant signals
-- A) Summer/Winter internships -> +exposure_readiness, +initiative_vs_dependency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- B) MBA/GMAT preparation -> +motivation_source, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- C) Direct job placement -> +execution_consistency, +directional_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- D) Post-graduation (PG) studies -> +motivation_source, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- E) Entrepreneurship/startup -> +risk_appetite, +initiative_vs_dependency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- F) Government jobs/UPSC -> +execution_consistency, +motivation_source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- G) Still exploring options -> neutral (exploration is healthy)
-- H) Not sure yet -> -directional_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q7_H', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: How urgent does your career planning feel right now?
-- A) Very urgent -> +motivation_source
-- B) Moderately urgent -> neutral
-- C) Not urgent yet -> -directional_clarity
-- D) Not thinking about it -> -directional_clarity, -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & HABITS (Q9-Q14)
-- =====================================================

-- Q9: Outside classes, your effort is:
-- A) Regular -> +execution_consistency
-- B) Occasional -> neutral
-- C) Rare -> -execution_consistency
-- D) Almost none -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: When you start something new, you:
-- A) Stick with it -> +execution_consistency
-- B) Try for some time -> neutral
-- C) Drop it midway -> -execution_consistency
-- D) Lose interest quickly -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Your daily routine is:
-- A) Mostly structured -> +execution_consistency
-- B) Semi-structured -> neutral
-- C) Irregular -> -execution_consistency
-- D) Very chaotic -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: After a bad week, you usually:
-- A) Reset and continue -> +confidence_stability
-- B) Recover slowly -> neutral
-- C) Lose momentum -> -confidence_stability
-- D) Stop trying -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: You work best when:
-- A) Self-driven -> +motivation_source
-- B) Guided -> neutral
-- C) Pressured -> -motivation_source
-- D) Watched -> -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: You trust yourself to improve gradually:
-- A) Yes -> +confidence_stability
-- B) Mostly -> neutral
-- C) Not sure -> -confidence_stability
-- D) No -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 3: DIRECTION & EXPLORATION (Q15-Q20)
-- =====================================================

-- Q15: You are currently:
-- A) Exploring intentionally -> +exploration_discipline (opportunity_awareness + execution)
-- B) Exploring broadly -> neutral
-- C) Exploring randomly -> -exploration_discipline
-- D) Not exploring -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Your interests feel:
-- A) Narrowing slowly -> +directional_clarity
-- B) Still broad -> neutral
-- C) All over the place -> -skill_stack_coherence (execution_consistency)
-- D) Unclear -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: You prefer:
-- A) Trying and learning -> +risk_appetite
-- B) Observing first -> neutral
-- C) Waiting for clarity -> -risk_appetite
-- D) Avoiding risk -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: When something doesn't fit, you:
-- A) Adjust -> +exploration_discipline (execution)
-- B) Pause -> neutral
-- C) Quit -> -execution_consistency
-- D) Ignore it -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Your curiosity is mostly:
-- A) Focused -> +skill_stack_coherence (execution)
-- B) Spread across areas -> neutral
-- C) Short-lived -> -skill_stack_coherence
-- D) Low -> -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: You feel okay not having all answers yet:
-- A) Yes -> +confidence_stability
-- B) Mostly -> neutral
-- C) Slightly -> -confidence_stability
-- D) No -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 4: EXPOSURE & INITIATIVE (Q21-Q26)
-- =====================================================

-- Q21: You actively look for:
-- A) Internships/projects -> +exposure_readiness (opportunity_awareness)
-- B) Information -> neutral
-- C) Only required work -> -exposure_readiness
-- D) Nothing yet -> -exposure_readiness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: When opportunities don't come, you:
-- A) Create them -> +initiative_vs_dependency (risk_appetite + execution)
-- B) Try occasionally -> neutral
-- C) Wait -> -initiative_vs_dependency
-- D) Give up -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Reaching out to new people feels:
-- A) Comfortable -> +communication_comfort (risk_appetite)
-- B) Manageable -> neutral
-- C) Uncomfortable -> -communication_comfort
-- D) Avoidable -> -communication_comfort

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: You use college exposure by:
-- A) Participating actively -> +exposure_readiness
-- B) Occasionally -> neutral
-- C) Rarely -> -exposure_readiness
-- D) Never -> -exposure_readiness

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: If rejected, you:
-- A) Try again -> +confidence_stability
-- B) Pause -> neutral
-- C) Feel discouraged -> -confidence_stability
-- D) Stop trying -> -initiative_vs_dependency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Your progress depends mostly on:
-- A) My actions -> +initiative_vs_dependency (risk_appetite)
-- B) Both equally -> neutral
-- C) Others -> -initiative_vs_dependency
-- D) Circumstances -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 5: SKILL STACK & LEARNING (Q27-Q32)
-- =====================================================

-- Q27: You are currently building skills that are:
-- A) Aligned -> +skill_stack_coherence (execution)
-- B) Somewhat aligned -> neutral
-- C) Random -> -skill_stack_coherence
-- D) None -> -skill_stack_coherence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Learning new skills feels:
-- A) Exciting -> +motivation_source
-- B) Useful -> neutral
-- C) Stressful -> -confidence_stability
-- D) Unnecessary -> -motivation_source

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: You prefer learning by:
-- A) Doing -> +risk_appetite
-- B) Observing -> neutral
-- C) Reading only -> neutral
-- D) Avoiding mistakes -> -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: You revisit what you learn:
-- A) Regularly -> +execution_consistency
-- B) Sometimes -> neutral
-- C) Rarely -> -execution_consistency
-- D) Never -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Your skill confidence is:
-- A) Growing -> +confidence_stability
-- B) Stable -> neutral
-- C) Inconsistent -> -confidence_stability
-- D) Low -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Current Skills Inventory (Multi-select) - Maps to skill coherence
-- Each skill option contributes to execution_consistency and directional_clarity
-- A) Excel/Data Analysis -> +execution_consistency, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- B) Presentation/Communication -> +communication_comfort (risk_appetite), +execution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- C) Digital Marketing -> +opportunity_awareness, +risk_appetite
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- D) Financial Modeling -> +analytical_operational_fit, +motivation_source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- E) Programming (Python/SQL) -> +analytical_operational_fit, +execution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- F) Design (Canva/Figma) -> +opportunity_awareness, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- G) Content Writing -> +execution_consistency, +analytical_operational_fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- H) Project Management -> +execution_consistency, +directional_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_H', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- I) Networking/Business Development -> +risk_appetite, +opportunity_awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_I', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_I', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- J) Research & Analysis -> +analytical_operational_fit, +motivation_source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_J', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_analytical_operational_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_J', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- K) Leadership/Team Management -> +confidence_stability, +risk_appetite
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_K', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q32_K', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- L) None yet / Just starting -> neutral (not penalized)

-- =====================================================
-- MODULE 6: JOB READINESS & STANDING OUT (Q33-Q36)
-- =====================================================

-- Q33: How would you rate your resume right now?
-- A) Complete and updated -> +execution_consistency, +directional_clarity
-- B) Needs minor updates -> neutral
-- C) Needs major work -> -execution_consistency
-- D) Haven't started -> -execution_consistency, -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: How confident do you feel about interviews?
-- A) Very confident -> +confidence_stability, +risk_appetite
-- B) Somewhat confident -> neutral
-- C) Nervous -> -confidence_stability
-- D) Avoid them -> -confidence_stability, -risk_appetite

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: How actively do you network or connect with professionals?
-- A) Regularly -> +exposure_readiness, +communication_comfort
-- B) Occasionally -> neutral
-- C) Rarely -> -exposure_readiness
-- D) Never -> -exposure_readiness, -communication_comfort

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Do you have projects or work samples to show?
-- A) Multiple strong projects -> +skill_stack_coherence, +execution_consistency
-- B) A few projects -> neutral
-- C) Just starting -> -execution_consistency
-- D) None yet -> -execution_consistency, -skill_stack_coherence

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 7: CONFIDENCE, COMPARISON & PRESSURE (Q37-Q41)
-- =====================================================

-- Q37: Seeing peers succeed makes you:
-- A) Motivated -> +motivation_source
-- B) Thoughtful -> neutral
-- C) Anxious -> -confidence_stability
-- D) Discouraged -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_motivation_source' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Social media affects you:
-- A) Positively -> +confidence_stability
-- B) Slightly -> neutral
-- C) Negatively -> -confidence_stability
-- D) Heavily -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Pressure usually makes you:
-- A) Focus -> +execution_consistency
-- B) Slow down -> neutral
-- C) Freeze -> -execution_consistency
-- D) Avoid tasks -> -execution_consistency

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: You compare yourself:
-- A) Rarely -> +confidence_stability
-- B) Sometimes -> neutral
-- C) Often -> -confidence_stability
-- D) Constantly -> -confidence_stability

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: When uncertain, you:
-- A) Reflect -> +directional_clarity
-- B) Talk to someone -> neutral
-- C) Overthink -> -confidence_stability
-- D) Avoid -> -directional_clarity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q41_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q41_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MODULE 8: CONSTRAINTS & REALITY (Q42-Q45)
-- =====================================================

-- Q42: Your current flexibility is:
-- A) High -> +risk_appetite
-- B) Moderate -> neutral
-- C) Low -> +constraint_sensitivity
-- D) Very low -> +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_risk_appetite' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q42_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q42_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Family expectations feel:
-- A) Supportive -> neutral
-- B) Influential -> neutral
-- C) Pressuring -> +constraint_sensitivity
-- D) Overwhelming -> +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q43_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q43_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: Financial concerns:
-- A) Rarely worry me -> neutral
-- B) Sometimes worry me -> neutral
-- C) Often worry me -> +constraint_sensitivity
-- D) Constantly worry me -> +constraint_sensitivity

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q44_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_constraint_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q45: Right now, what you need most is:
-- A) Direction -> +directional_clarity (low weight)
-- B) Skills -> +execution_consistency (low weight)
-- C) Opportunities -> +opportunity_awareness (low weight)
-- D) Confidence -> +confidence_stability (low weight)

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q45_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_directional_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q45_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q45_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_opportunity_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BBA_Y2_Q45_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_confidence_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

