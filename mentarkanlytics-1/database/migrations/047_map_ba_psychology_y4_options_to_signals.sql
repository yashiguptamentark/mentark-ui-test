-- =====================================================
-- MIGRATION 047: Map BA Psychology Year 4 Options to Signals
-- BA Psychology Year 4 - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Psychology Year 4 options to academic and psychological signals.
-- Based on the Year 4 Signal Index from BA Psychology Clarity Scan.
--
-- IMPORTANT:
-- - Academic questions (Q1-Q20) map to academic signals
-- - Psychological questions (Q21-Q40) map to psychological signals
-- - Delta = +1 (positive signal), -1 (negative signal), or 0 (neutral)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

-- =====================================================
-- YEAR 4: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Viva or final presentations challenge
-- Signal: academic_exam_pressure_handling
-- BA_PSY_Y4_Q1_A: Structuring explanations (moderate pressure handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q1_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q1_B: Answering follow-up questions (moderate pressure handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q1_C: Managing anxiety (low pressure handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q1_D: Recalling evidence (moderate pressure handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q1_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Revisiting earlier subjects
-- Signal: academic_syllabus_progress_stability
-- BA_PSY_Y4_Q2_A: Concepts integrate better (high stability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q2_B: Some areas feel fragile (moderate stability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q2_C: Memory feels inconsistent (low stability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q2_D: Confidence fluctuates (low stability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3-Q20: Remaining academic questions
-- Following same pattern for all remaining questions

-- Q3: Applied case formulation
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Ethics dilemmas
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Intervention planning
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Research defense
-- Signal: academic_exam_pressure_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Applied internships
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Solution consistency
-- Signal: academic_solution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Practical application
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Feedback utilization
-- Signal: academic_feedback_utilization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Conceptual understanding
-- Signal: academic_conceptual_understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Abstraction handling
-- Signal: academic_abstraction_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Problem decomposition
-- Signal: academic_problem_decomposition
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Multi-step handling
-- Signal: academic_multi_step_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Error detection
-- Signal: academic_error_detection
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Learning speed
-- Signal: academic_learning_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Revision effectiveness
-- Signal: academic_revision_effectiveness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Subject persistence
-- Signal: academic_subject_persistence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Theory application gap
-- Signal: academic_theory_application_gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Logical reasoning
-- Signal: academic_logical_reasoning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- YEAR 4: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Final-year pressure functioning
-- Signals: execution_endurance, stress_response_pattern
-- BA_PSY_Y4_Q21_A: Structure (high endurance)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q21_B: Autonomy (moderate endurance)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q21_C: Reassurance (low endurance, high stress)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q21_D: Avoidance (very low endurance, very high stress)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Plans change suddenly
-- Signals: decision_containment, adaptability
-- BA_PSY_Y4_Q22_A: Re-plan calmly (high containment, high adaptability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q22_B: Pause briefly (moderate containment)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q22_C: Feel stuck (low containment, low adaptability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q22_D: Lose momentum (very low containment, very low adaptability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Future concerns
-- Signals: decision_readiness, uncertainty_handling
-- BA_PSY_Y4_Q23_A: Skill adequacy (moderate readiness)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q23_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q23_B: Emotional sustainability (moderate readiness)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q23_C: Financial stability (moderate readiness)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q23_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y4_Q23_D: Decision regret (low readiness, low uncertainty handling)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24-Q40: Remaining psychological questions
-- Following same pattern for all remaining questions

-- Q24: Resilience
-- Signal: stress_recovery_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Confidence calibration
-- Signal: confidence_calibration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Self-trust calibration
-- Signal: self_trust
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Transition readiness
-- Signal: transition_readiness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Emotional regulation maturity
-- Signal: emotional_regulation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Execution endurance
-- Signal: execution_endurance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Decision containment
-- Signal: decision_containment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Communication in professional contexts
-- Signal: communication_expression
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Uncertainty handling
-- Signal: uncertainty_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Motivation sustainability
-- Signal: motivation_orientation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Stress recovery
-- Signal: stress_recovery_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Problem-solving behavior
-- Signal: problem_solving_behavior
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_behavior' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Learning adaptability
-- Signal: learning_adaptability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_adaptability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Attention sustainability
-- Signal: attention_sustainability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Cognitive processing style
-- Signal: cognitive_processing_style
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q38_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Identity coherence
-- Signal: identity_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Transition readiness (Year 4)
-- Signal: transition_readiness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y4_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 047 COMPLETE
-- All 40 questions (Q1-Q40) fully mapped
-- =====================================================

