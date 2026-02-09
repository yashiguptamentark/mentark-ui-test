-- =====================================================
-- MIGRATION 012: Map CSE Year 2 Academic Options to Signals
-- STEP 11A: Wire CSE Year 2 academic options to academic signals
-- =====================================================

-- CSE_Y2_Q1_A: "Understanding the problem"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q1_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q1_B: "Choosing data structure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q1_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q1_C: "Implementing logic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q1_D: "Optimizing solution"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q2_A: "Class structure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q2_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q2_B: "Object interaction"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q2_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q2_C: "Syntax usage"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q2_D: "Inheritance logic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q3_A: "Interpreting conditions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q3_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q3_B: "Logical steps"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q3_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q3_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q3_C: "Final conclusion"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q3_D: "Notation handling"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q4_A: "Check edge cases"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q4_B: "Rewrite logic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q4_C: "Compare with examples"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q4_D: "Retry execution"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q5_A: "Visualizing structure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q5_B: "Coding from scratch"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q5_C: "Reading theory"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q5_D: "Solved problems"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q6_A: "Base conditions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q6_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q6_B: "Call stack tracking"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q6_C: "Syntax"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q6_D: "Input handling"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q7_A: "Modify approach"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q7_B: "Just fix error"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q7_C: "Reattempt later"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q7_D: "Ignore feedback"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q8_A: "Very comfortable"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q8_B: "Somewhat"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q8_C: "Occasionally unsure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q8_D: "Very unsure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q9_A: "Confident"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q9_B: "Cautious"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q9_C: "Overloaded"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q9_D: "Lost"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q10_A: "Consistent"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q10_B: "Topic-wise bursts"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q10_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q10_C: "Before exams"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y2_Q10_D: "Irregular"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map WHERE option_id LIKE 'CSE_Y2_%' GROUP BY option_id ORDER BY option_id;
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map WHERE option_id LIKE 'CSE_Y2_%' GROUP BY option_id HAVING COUNT(*) > 3;
-- SELECT sd.signal_name, COUNT(*) as usage_count FROM option_signal_map osm JOIN signal_definitions sd ON osm.signal_id = sd.id WHERE osm.option_id LIKE 'CSE_Y2_%' AND sd.domain = 'academic' GROUP BY sd.signal_name ORDER BY COUNT(*) DESC;
-- SELECT DISTINCT sd.domain, sd.signal_name FROM option_signal_map osm JOIN signal_definitions sd ON osm.signal_id = sd.id WHERE osm.option_id LIKE 'CSE_Y2_%' ORDER BY sd.domain, sd.signal_name;

