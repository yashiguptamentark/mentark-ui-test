INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_B', id, 0.3, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_avoidant_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_B', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_analogy_based_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_error_recovery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_rote_algorithm_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
