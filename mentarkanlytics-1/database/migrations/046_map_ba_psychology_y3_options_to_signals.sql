-- =====================================================
-- MIGRATION 046: Map BA Psychology Year 3 Options to Signals
-- BA Psychology Year 3 - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Psychology Year 3 options to academic and psychological signals.
-- Based on the Year 3 Signal Index from BA Psychology Clarity Scan.
--
-- IMPORTANT:
-- - Academic questions (Q1-Q20) map to academic signals
-- - Psychological questions (Q21-Q40) map to psychological signals
-- - Delta = +1 (positive signal), -1 (negative signal), or 0 (neutral)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

-- =====================================================
-- YEAR 3: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Overlapping symptoms across disorders
-- Signal: academic_conceptual_understanding
-- BA_PSY_Y3_Q1_A: Memorise diagnostic criteria (surface learning)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q1_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q1_B: Compare underlying mechanisms (high understanding)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q1_C: Feel confused by overlap (low understanding)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q1_D: Avoid deep comparison (very low understanding)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Case-based discussions focus
-- Signal: academic_practical_application
-- BA_PSY_Y3_Q2_A: Diagnostic labels (surface focus)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q2_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q2_B: Behavioral patterns (moderate application)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q2_C: Contextual factors (high application)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q2_D: Ethical boundaries (moderate application)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q2_D', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Research papers persistence
-- Signal: academic_subject_persistence
-- BA_PSY_Y3_Q3_A: Clarity of language (moderate persistence)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q3_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q3_B: Relevance to application (high persistence)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q3_C: Statistical depth (moderate persistence)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q3_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q3_D: Length of paper (low persistence)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4-Q20: Remaining academic questions
-- Following same pattern for all remaining questions

-- Q4: Counseling basics application
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Assessment interpretation
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q5_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Applied social psychology
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Research critique
-- Signal: academic_conceptual_understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Field exposure reflections
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q8_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Conceptual reliability
-- Signal: academic_conceptual_understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Case application
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Error detection
-- Signal: academic_error_detection
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Solution consistency
-- Signal: academic_solution_consistency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Abstraction handling
-- Signal: academic_abstraction_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Practical application
-- Signal: academic_practical_application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Subject persistence
-- Signal: academic_subject_persistence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Feedback utilization
-- Signal: academic_feedback_utilization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Exam pressure handling
-- Signal: academic_exam_pressure_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Syllabus progress
-- Signal: academic_syllabus_progress_stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Revision effectiveness
-- Signal: academic_revision_effectiveness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Learning speed
-- Signal: academic_learning_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- YEAR 3: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Emotionally heavy material exposure
-- Signals: emotional_load_tolerance, stress_recovery_speed
-- BA_PSY_Y3_Q21_A: Maintain distance (high load tolerance)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_load_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q21_B: Reflect deeply (moderate load tolerance)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_load_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q21_C: Feel emotionally drained (low load tolerance, low recovery)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_load_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q21_D: Avoid engagement (very low load tolerance)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_load_tolerance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Graduation approaching feeling
-- Signals: decision_readiness, identity_clarity
-- BA_PSY_Y3_Q22_A: Curiosity (high readiness, high clarity)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q22_B: Cautious planning (moderate readiness)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q22_C: Anxiety (low readiness, low clarity)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q22_D: Confusion (very low readiness, very low clarity)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Professional roles thinking
-- Signals: career_survivability_indicators, decision_making_style
-- BA_PSY_Y3_Q23_A: Skill adequacy (moderate survivability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q23_A', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_survivability_indicators' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q23_B: Emotional load (moderate survivability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_survivability_indicators' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q23_C: Long-term fit (high survivability)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q23_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_survivability_indicators' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_PSY_Y3_Q23_D: Decision certainty (low decision making)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_making_style' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24-Q40: Remaining psychological questions
-- Following same pattern for all remaining questions

-- Q24: Career anxiety
-- Signal: stress_response_pattern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Emotional resilience
-- Signal: emotional_recovery_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Motivation sustainability
-- Signal: motivation_orientation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Decision-making style
-- Signal: decision_making_style
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_making_style' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_making_style' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_making_style' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_making_style' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Identity coherence
-- Signal: identity_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Uncertainty handling
-- Signal: uncertainty_handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_handling' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Professional self-concept
-- Signal: professional_self_concept
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'professional_self_concept' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'professional_self_concept' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'professional_self_concept' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'professional_self_concept' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Burnout risk pattern
-- Signal: burnout_risk_pattern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'burnout_risk_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'burnout_risk_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'burnout_risk_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'burnout_risk_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Communication expression
-- Signal: communication_expression
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_expression' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Stress recovery speed
-- Signal: stress_recovery_speed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_recovery_speed' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Motivation orientation
-- Signal: motivation_orientation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_orientation' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Decision readiness
-- Signal: decision_readiness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Self-trust calibration
-- Signal: self_trust
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Confidence calibration
-- Signal: confidence_calibration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'confidence_calibration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Emotional regulation maturity
-- Signal: emotional_regulation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_regulation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Transition readiness
-- Signal: transition_readiness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'transition_readiness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Identity coherence (Year 3)
-- Signal: identity_clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_PSY_Y3_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 046 COMPLETE
-- All 40 questions (Q1-Q40) fully mapped
-- =====================================================

