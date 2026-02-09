-- =====================================================
-- MIGRATION 013: Map CSE Year 3 Academic Options to Signals
-- STEP 11A: Wire CSE Year 3 academic options to academic signals
-- =====================================================

-- CSE_Y3_Q1_A: "Process flow"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q1_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q1_B: "Algorithm comparison"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q1_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q1_C: "Implementation logic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q1_D: "Terminology"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q2_A: "Syntax"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q2_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q2_B: "Join logic"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q2_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q2_C: "Table design"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q2_D: "Constraints"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q3_A: "Relate components"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q3_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q3_B: "Memorize terms"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q3_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q3_C: "Solve numericals"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q3_D: "Recall definitions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q4_A: "Recheck theory"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q4_B: "Adjust assumptions"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q4_C: "Retry simulation"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q4_D: "Feel confused"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_experimental_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q5_A: "Explanation flow"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q5_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q5_B: "Concept recall"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q5_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q5_C: "Confidence"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q5_D: "Time"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q6_A: "Step tracking"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q6_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q6_B: "Concept clarity"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q6_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q6_C: "Focus"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q6_D: "Accuracy"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_solution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q7_A: "Refer textbooks"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q7_B: "Search resources"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q7_C: "Ask peers"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q7_D: "Skip temporarily"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q8_A: "Natural"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q8_B: "Manageable"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q8_C: "Confusing"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q8_D: "Avoidable"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_tool_familiarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q9_A: "Trace execution"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q9_B: "Compare answers"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q9_C: "Retry blindly"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q9_D: "Give up"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q10_A: "Balanced"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q10_B: "Uneven"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q10_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q10_C: "Rushed"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y3_Q10_D: "Incomplete"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map WHERE option_id LIKE 'CSE_Y3_%' GROUP BY option_id ORDER BY option_id;
-- SELECT option_id, COUNT(*) as signal_count FROM option_signal_map WHERE option_id LIKE 'CSE_Y3_%' GROUP BY option_id HAVING COUNT(*) > 3;
-- SELECT sd.signal_name, COUNT(*) as usage_count FROM option_signal_map osm JOIN signal_definitions sd ON osm.signal_id = sd.id WHERE osm.option_id LIKE 'CSE_Y3_%' AND sd.domain = 'academic' GROUP BY sd.signal_name ORDER BY COUNT(*) DESC;
-- SELECT DISTINCT sd.domain, sd.signal_name FROM option_signal_map osm JOIN signal_definitions sd ON osm.signal_id = sd.id WHERE osm.option_id LIKE 'CSE_Y3_%' ORDER BY sd.domain, sd.signal_name;

