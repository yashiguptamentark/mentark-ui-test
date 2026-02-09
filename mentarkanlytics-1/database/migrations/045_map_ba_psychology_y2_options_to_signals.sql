-- =====================================================
-- MIGRATION 045: Map BA Psychology Year 2 Options to Signals
-- BA Psychology Year 2 - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Psychology Year 2 options to academic and psychological signals.
-- Based on the Year 2 Signal Index from BA Psychology Clarity Scan.
--
-- IMPORTANT:
-- - Academic questions (Q1-Q20) map to academic signals
-- - Psychological questions (Q21-Q40) map to psychological signals
-- - Delta = +1 (positive signal), -1 (negative signal), or 0 (neutral)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

-- =====================================================
-- YEAR 2: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Designing survey assignment focus
-- Signal: academic_problem_decomposition
-- BA_PSY_Y2_Q1_A: Questions wording (moderate decomposition)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q1_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q1_B: Variables being measured (high decomposition)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q1_C: Sample size (moderate)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q1_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q1_D: Submission format (low decomposition)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Correlation and causation challenge
-- Signal: academic_conceptual_understanding
-- BA_PSY_Y2_Q2_A: Understanding formulas (moderate)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q2_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q2_B: Interpreting results (high understanding)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q2_C: Applying to real behavior (high application)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q2_D: Avoiding confusion (low understanding)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Results differ from expectations
-- Signal: academic_error_detection
-- BA_PSY_Y2_Q3_A: Question the procedure (high error detection)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q3_B: Question the theory (high error detection)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q3_C: Assume error (low error detection)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q3_D: Feel confused (very low error detection)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4-Q20: Remaining academic questions
-- Following same pattern for all remaining questions

-- Q4: Statistics interpretation
-- Signal: academic_conceptual_understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Ethics cases
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q5_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Observational bias
-- Signal: academic_error_detection
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q6_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Multi-step handling
-- Signal: academic_multi_step_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Theory application gap
-- Signal: academic_theory_application_gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Feedback utilization
-- Signal: academic_feedback_utilization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Practical application
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q10_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Revision effectiveness
-- Signal: academic_revision_effectiveness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Abstraction handling
-- Signal: academic_abstraction_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Learning speed
-- Signal: academic_learning_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Solution consistency
-- Signal: academic_solution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Subject persistence
-- Signal: academic_subject_persistence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Logical reasoning
-- Signal: academic_logical_reasoning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Exam pressure handling
-- Signal: academic_exam_pressure_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Syllabus progress stability
-- Signal: academic_syllabus_progress_stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Tool familiarity
-- Signal: academic_tool_familiarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Experimental comfort
-- Signal: academic_experimental_comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- YEAR 2: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Multiple assignments handling
-- Signals: problem_solving_behavior, stress_response_pattern
-- BA_PSY_Y2_Q21_A: Interest breaks (low problem solving)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q21_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q21_B: Accuracy breaks (moderate problem solving)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q21_C: Confidence breaks (low confidence, high stress)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q21_D: Energy breaks (very low problem solving, high stress)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Trusted method gives unclear results
-- Signals: risk_tolerance, uncertainty_handling
-- BA_PSY_Y2_Q22_A: Curious (high risk tolerance, high uncertainty handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q22_B: Slightly uneasy (moderate)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q22_C: Frustrated (low risk tolerance)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q22_D: Discouraged (very low risk tolerance, very low uncertainty handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Peers appear more fluent
-- Signals: confidence_calibration, motivation_orientation
-- BA_PSY_Y2_Q23_A: Motivation (high motivation, high confidence)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q23_B: Neutral observation (moderate)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q23_C: Pressure (low confidence, high stress)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y2_Q23_D: Withdrawal (very low confidence, very low motivation)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24-Q40: Remaining psychological questions
-- Following same pattern for all remaining questions

-- Q24: Uncertainty tolerance
-- Signal: uncertainty_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Self-trust
-- Signal: self_trust
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Stress recovery
-- Signal: stress_recovery_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Learning persistence
-- Signal: learning_adaptability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Motivation drivers
-- Signal: motivation_orientation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Emotional regulation
-- Signal: emotional_regulation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Self-perception stability
-- Signal: self_perception_stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Communication in academic settings
-- Signal: communication_expression
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Problem-solving behavior
-- Signal: problem_solving_behavior
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Risk tolerance
-- Signal: risk_tolerance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Cognitive endurance
-- Signal: cognitive_endurance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Ambiguity tolerance
-- Signal: uncertainty_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Learning adaptability
-- Signal: learning_adaptability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Attention sustainability
-- Signal: attention_sustainability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Stress regulation
-- Signal: stress_regulation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Motivation orientation
-- Signal: motivation_orientation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Self-perception stability (Year 2)
-- Signal: self_perception_stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y2_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_perception_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 045 COMPLETE
-- All 40 questions (Q1-Q40) fully mapped
-- =====================================================

