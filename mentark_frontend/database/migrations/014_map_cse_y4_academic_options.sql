-- =====================================================
-- MIGRATION 014: Map CSE Year 4 Academic Options to Signals
-- STEP 11A: Wire CSE Year 4 academic options to academic signals
-- =====================================================

-- CSE_Y4_Q1_A: "Design decisions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q1_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q1_B: "Implementation details"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q1_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q1_C: "Performance metrics"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q1_D: "Real-world relevance"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q2_A: "Analyze structure first"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q2_B: "Change incrementally"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q2_C: "Experiment directly"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q2_D: "Feel hesitant"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q3_A: "Maintaining consistency"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q3_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q3_B: "Debugging errors"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q3_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q3_C: "Understanding flow"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q3_D: "Tool handling"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q4_A: "Logical flow"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q4_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q4_B: "Recall"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q4_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q4_C: "Communication"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q4_D: "Speed"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q5_A: "Work on it"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q5_B: "Delay improvement"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q5_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q5_C: "Avoid topic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q5_D: "Feel demotivated"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_feedback_utilization' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q6_A: "Mapping concepts"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q6_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q6_B: "Choosing tools"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q6_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q6_C: "Implementation"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q6_D: "Testing"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q7_A: "Trace root cause"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q7_B: "Patch quickly"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q7_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q7_C: "Seek help"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q7_D: "Panic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q8_A: "Confident"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q8_B: "Adequate"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q8_C: "Limited"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q8_D: "Minimal"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q9_A: "Steady"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q9_B: "Phase-wise"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q9_C: "Deadline-driven"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q9_D: "Unstable"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q10_A: "Consistent"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q10_B: "Slightly slowed"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q10_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q10_C: "Uneven"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y4_Q10_D: "Very slow"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y4_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map WHERE option_id LIKE 'CSE_Y4_%' GROUP BY option_id ORDER BY option_id;
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map WHERE option_id LIKE 'CSE_Y4_%' GROUP BY option_id HAVING COUNT(*) > 3;
-- SELECT sd.signal_name, COUNT(*) as usage_count FROM option_signal_map osm JOIN signal_definitions sd ON osm.signal_id = sd.id WHERE osm.option_id LIKE 'CSE_Y4_%' AND sd.domain = 'academic' GROUP BY sd.signal_name ORDER BY COUNT(*) DESC;
-- SELECT DISTINCT sd.domain, sd.signal_name FROM option_signal_map osm JOIN signal_definitions sd ON osm.signal_id = sd.id WHERE osm.option_id LIKE 'CSE_Y4_%' ORDER BY sd.domain, sd.signal_name;

