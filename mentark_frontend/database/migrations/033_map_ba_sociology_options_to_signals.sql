-- =====================================================
-- MIGRATION 033: Map BA Sociology Options to Signals
-- BA Sociology Clarity Scan - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Sociology options to academic and psychological signals.
-- Based on the Signal-Response Index Table from the BA Sociology Clarity Scan.
--
-- IMPORTANT:
-- - Academic questions (Q1-Q20) map to academic signals
-- - Psychological questions (Q21-Q40) map to psychological signals
-- - Delta = +1 (positive signal), -1 (negative signal), or 0 (neutral)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

-- =====================================================
-- SECTION A — ACADEMIC SOCIOLOGY MAPPING (Q1–Q20)
-- =====================================================

-- =====================================================
-- A1. Sociological Theory & Interpretation (Q1–Q10)
-- =====================================================

-- Q1: Theory mapping to real situations
-- BA_SOC_Q1_A: "You try mapping each theory to the situation" → Strong theory application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q1_B: "One theory stands out and frames your thinking" → Moderate theory application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q1_C: "The article feels disconnected from theory" → Theory application gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q1_D: "You avoid theoretical interpretation altogether" → Strong theory application gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Abstraction handling
-- BA_SOC_Q2_A: "Look for everyday examples to ground the idea" → Good abstraction handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q2_B: "Re-read the definition until it feels clear" → Moderate abstraction handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q2_C: "Memorize the concept without deeper clarity" → Poor abstraction handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q2_D: "Skip ahead hoping it becomes clearer later" → Poor abstraction handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Comparison and analysis
-- BA_SOC_Q3_A: "Structuring the comparison logically" → Good logical reasoning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q3_B: "Remembering accurate distinctions" → Memory/revision effectiveness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q3_C: "Applying theories to examples" → Theory application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q3_D: "Managing time while explaining" → Exam pressure handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Dense text reading
-- BA_SOC_Q4_A: "Gradually deepens with re-reading" → Good conceptual understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q4_B: "Improves once discussed with others" → Moderate understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q4_C: "Stays surface-level" → Poor conceptual understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q4_D: "Feels inaccessible" → Poor abstraction handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Theory to context connection
-- BA_SOC_Q5_A: "You actively connect theory to context" → Strong theory application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q5_B: "You hesitate but attempt an answer" → Moderate theory application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q5_C: "You struggle to bridge theory and reality" → Theory application gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Q5_D: "You stay silent" → Strong theory application gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Research methods
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q6_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Case studies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Multiple explanations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Exam preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Post-paper feeling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- A2. Learning & Academic Execution (Q11–Q20)
-- =====================================================

-- Q11: Reading engagement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Feedback utilization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Poor performance response
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Group discussions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_verbal_expression' AND domain = 'Communication'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition' AND domain = 'Communication'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'communication_social_inhibition' AND domain = 'Communication'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Revision approach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Research design
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Understanding progression
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Academic pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Exam concerns
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Sociology perception
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B — PSYCHOLOGICAL MAPPING (Q21–Q40)
-- =====================================================

-- =====================================================
-- B1. Cognitive & Emotional Patterns (Q21–Q30)
-- =====================================================

-- Q21: Uncertainty handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_ambiguity_tolerance' AND domain = 'Cognitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'uncertainty_comfort' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Mental energy
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency' AND domain = 'Attention'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency' AND domain = 'Attention'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_burst_bias' AND domain = 'Attention'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'energy_consistency' AND domain = 'Attention'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Criticism response
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_avoidance_tendency' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Peer comparison
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_comparison_sensitivity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Decision making
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_decisiveness' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Stress thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_cognitive_clarity' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_freeze_risk' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Academic confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_confidence_calibration' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Plan failure response
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_avoidance_tendency' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Motivation source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_fear_based' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Workload handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_freeze_risk' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- B2. Identity, Values & Decision Style (Q31–Q40)
-- =====================================================

-- Q31: Future plans clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Work meaningfulness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_intrinsic_drive' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q32_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_progress_drive' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q32_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_security_drive' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_recognition_dependence' AND domain = 'Motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Environment preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference' AND domain = 'Cognitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference' AND domain = 'Cognitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structure_preference' AND domain = 'Cognitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stability_preference' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Risk handling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'risk_tolerance_level' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_tendency' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Self-talk
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Confusion perception
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_self_criticism' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Commitment response
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_pressure_tolerance' AND domain = 'Stress'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Emotional recovery
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_resilience' AND domain = 'Emotional'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Sense of direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Self-trust
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'Self-Perception'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 033 COMPLETE
-- =====================================================


