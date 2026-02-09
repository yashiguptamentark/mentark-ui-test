INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_exam_centric_focus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_data_structure_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_data_structure_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_rote_algorithm_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_D', id, 0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_oop_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_analogy_based_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_oop_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_oop_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_exam_centric_focus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_avoidant_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_avoidant_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_C', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_decision_delay_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_fragmented_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_exam_centric_focus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_fragmented_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_error_recovery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
