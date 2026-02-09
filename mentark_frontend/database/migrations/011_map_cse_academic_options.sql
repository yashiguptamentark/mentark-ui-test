-- =====================================================
-- MIGRATION 011: Map CSE Academic Options to Signals
-- STEP 11A: Wire CSE Year 1 academic options to academic signals
-- =====================================================
-- 
-- This migration maps CSE Year 1 academic options to Academic Signal Canon v1.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - Only CSE Year 1 (40 options total)
-- - Only academic signals (domain = 'academic')
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0
-- - Version = 1
-- =====================================================

-- =====================================================
-- CSE YEAR 1 - Q1: Programming Basics
-- Question: "While solving a basic programming problem, your code runs but produces incorrect output. What do you usually check first?"
-- =====================================================

-- CSE_Y1_Q1_A: "Syntax rules"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q1_B: "Logical flow of steps"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q1_C: "Input format"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q1_D: "Compiler settings"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q2: Maths
-- Question: "You are introduced to a new mathematical concept used in programming. What slows you down most initially?"
-- =====================================================

-- CSE_Y1_Q2_A: "Understanding symbols"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q2_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q2_B: "Connecting it to code"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q2_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q2_C: "Remembering formulas"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q2_D: "Applying it numerically"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q3: Programming Basics
-- Question: "When learning loops for the first time, what helps you understand them better?"
-- =====================================================

-- CSE_Y1_Q3_A: "Writing multiple examples"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q3_B: "Visual flow diagrams"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q3_C: "Memorizing syntax"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q3_D: "Watching solved demos"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q4: Programming Basics
-- Question: "While debugging simple code, where do you usually spend the most time?"
-- =====================================================

-- CSE_Y1_Q4_A: "Finding syntax errors"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q4_B: "Tracing execution order"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_logical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q4_C: "Rerunning the program"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q4_D: "Asking peers"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_error_detection' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q5: Physics
-- Question: "In physics problem-solving, which step feels hardest?"
-- =====================================================

-- CSE_Y1_Q5_A: "Understanding the concept"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q5_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q5_B: "Choosing equations"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q5_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_problem_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q5_C: "Substituting values"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_multi_step_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q5_D: "Calculating results"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q6: Programming Basics
-- Question: "When learning programming syntax, how do you usually improve?"
-- =====================================================

-- CSE_Y1_Q6_A: "Rewriting code"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q6_B: "Reading documentation"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q6_C: "Practicing similar problems"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_practical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q6_D: "Revising notes"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q7: Programming Basics
-- Question: "When a concept is taught in class but applied differently in labs, you usually feel:"
-- =====================================================

-- CSE_Y1_Q7_A: "Comfortable adapting"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q7_B: "Slightly confused"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q7_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q7_C: "Dependent on examples"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q7_D: "Unsure how to proceed"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_learning_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q8: General
-- Question: "While working on assignments weekly, your progress feels:"
-- =====================================================

-- CSE_Y1_Q8_A: "Steady"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q8_B: "Uneven"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q8_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q8_C: "Last-minute driven"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q8_D: "Frequently stalled"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_syllabus_progress_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q9: Maths
-- Question: "If a math or logic problem takes longer than expected, you usually:"
-- =====================================================

-- CSE_Y1_Q9_A: "Persist until solved"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q9_B: "Take a short break"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q9_C: "Skip temporarily"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q9_D: "Leave it unfinished"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- CSE YEAR 1 - Q10: General
-- Question: "During exams, what affects your performance most?"
-- =====================================================

-- CSE_Y1_Q10_A: "Time pressure"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q10_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q10_B: "Concept recall"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q10_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q10_C: "Calculation speed"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_mathematical_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- CSE_Y1_Q10_D: "Stress handling"
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'CSE_Y1_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify data integrity:
--
-- 1. All CSE Year 1 options are mapped
-- SELECT option_id, COUNT(*) as signal_count
-- FROM option_signal_map
-- WHERE option_id LIKE 'CSE_Y1_%'
-- GROUP BY option_id
-- ORDER BY option_id;
-- -- Expected: 40 rows, each with 1-3 signals
--
-- 2. No option mapped to more than 3 signals
-- SELECT option_id, COUNT(*) as signal_count
-- FROM option_signal_map
-- WHERE option_id LIKE 'CSE_Y1_%'
-- GROUP BY option_id
-- HAVING COUNT(*) > 3;
-- -- Expected: 0 rows
--
-- 3. Signal usage distribution (check overuse)
-- SELECT sd.signal_name, COUNT(*) as usage_count
-- FROM option_signal_map osm
-- JOIN signal_definitions sd ON osm.signal_id = sd.id
-- WHERE osm.option_id LIKE 'CSE_Y1_%'
--   AND sd.domain = 'academic'
-- GROUP BY sd.signal_name
-- ORDER BY COUNT(*) DESC;
-- -- Review distribution to ensure no signal dominates unfairly
--
-- 4. Verify all signals are academic only
-- SELECT DISTINCT sd.domain, sd.signal_name
-- FROM option_signal_map osm
-- JOIN signal_definitions sd ON osm.signal_id = sd.id
-- WHERE osm.option_id LIKE 'CSE_Y1_%'
-- ORDER BY sd.domain, sd.signal_name;
-- -- Expected: All should have domain = 'academic'
-- =====================================================

