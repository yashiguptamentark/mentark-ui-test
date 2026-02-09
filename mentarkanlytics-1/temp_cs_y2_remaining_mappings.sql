-- CS Y2 Remaining Mappings (Q9, Q11, Q12, Q15, Q16-Q42)
-- Generated based on existing CS Y1 patterns

-- Q9: Data Structures Understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_C', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response' ON CONFLICT DO NOTHING;

-- Q11: Mathematical Foundations  
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_definition_reliance' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response' ON CONFLICT DO NOTHING;

-- Q12: Database Design
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_C', id, -1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance' ON CONFLICT DO NOTHING;

-- Q15: Reading Technical Content (option C only)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_technical_reading_engagement' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning' ON CONFLICT DO NOTHING;

-- Q16: GitHub Activity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_building' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_building' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_C', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_building' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning' ON CONFLICT DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_building' ON CONFLICT DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_D', id, -1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest' ON CONFLICT DO NOTHING;
