-- =====================================================
-- MIGRATION 064: Map B.Sc. Computer Science Options to Signals
-- Maps all B.Sc. CS options (20 questions × 3 years = 60 questions, 240 options)
-- to signals based on user specification
-- =====================================================
-- 
-- This migration maps B.Sc. CS options to signals following the pattern:
-- Option A (logic-first/systematic): +logic_first_orientation, +systematic_debugging, +abstraction_decomposition
-- Option B (example-dependent): +example_dependent_learning, +trial_error_preference
-- Option C (anxious/overwhelmed): +debugging_anxiety, +self_doubt_activation (hidden)
-- Option D (avoidant): +avoidant_engagement, +task_avoidance (hidden)
--
-- IMPORTANT:
-- - Delta = +1 (positive signal), -1 (negative signal)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'algorithmic_reasoning_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_following' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'rote_algorithm_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'math_to_computation_linking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_following' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'algorithmic_reasoning_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_following' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'rote_algorithm_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'algorithmic_reasoning_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'assessment_driven_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'analogy_based_understanding' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'data_structure_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'comfort_based_choice' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'implementation_bias' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'recency_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'algorithmic_reasoning_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'data_structure_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'rote_algorithm_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'visual_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pattern_lookup_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'data_structure_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'syntax_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_debugging' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'incremental_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_debugging' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'algorithmic_reasoning_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_following' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'incremental_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drift' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'component_memorisation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'execution_endurance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'debugging_anxiety' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systems_interaction_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'incremental_problem_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_centric_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'systematic_debugging' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_systems_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'problem_structuring_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_pressure_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

