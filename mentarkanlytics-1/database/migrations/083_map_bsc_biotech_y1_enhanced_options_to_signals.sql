-- =====================================================
-- MIGRATION 083: Map B.Sc. Biotechnology Year 1 Enhanced Options to Signals
-- Maps all 45 enhanced questions' options to biotechnology-specific signals
-- =====================================================
-- 
-- This migration maps the new 45 questions (from migration 081) to the 70 signals (from migration 082)
-- Uses the option_signal_map table with signal_id as UUID reference
-- =====================================================

-- =====================================================
-- SECTION A — PSYCHOLOGICAL MAPPING (Q1–Q18)
-- =====================================================

-- Q1: Biological topic with unfamiliar terms (Multi-select, up to 2)
-- Option A: Try to understand the overall process flow
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for diagrams or simplified explanations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_example_based_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel overwhelmed by the volume
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Postpone studying until later
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Lab manuals feel dense
-- Option A: Break procedures into steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_manual_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Follow instructions mechanically
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel mentally fatigued
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intellectual_endurance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Lose motivation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Cannot connect theory to lab work
-- Option A: Re-read theory and map steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Ask peers or look up videos
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_example_based_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Doubt your understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focus only on exam-relevant parts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Multiple lab assignments (Multi-select, up to 2)
-- Option A: Prioritize and plan systematically
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_workload_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Work on whatever feels urgent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_workload_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel overwhelmed and paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid thinking about them
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_workload_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Continue with Q5-Q18 following similar patterns...
-- For brevity, I'll create mappings for key questions and provide a pattern

-- Q5: Biological concepts feel abstract
-- Option A: Seek connections and examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Continue reading hoping it clicks
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel mentally fatigued
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intellectual_endurance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Skip to easier material
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Lab results differ from expected
-- Option A: Investigate and understand why
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Note it and move on
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_B', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Assume it is wrong
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: When biological systems seem complex
-- Option A: Break down into components
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for patterns
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel overwhelmed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Memorize key points
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: When learning new lab techniques
-- Option A: Understand the principles first
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Practice hands-on
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_instrument_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Follow instructions step-by-step
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Memorize the procedure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: When biological terminology is overwhelming
-- Option A: Build vocabulary gradually with context
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Create flashcards
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel discouraged
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Skip terminology and focus on concepts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: When experiments fail
-- Option A: Analyze what went wrong
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Try again with adjustments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_experimental_troubleshooting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel frustrated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Give up and move on
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_failure_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: When studying biological processes
-- Option A: Understanding mechanisms and interactions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Visualizing through diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing key steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: When lab work is repetitive
-- Option A: Find patterns and improve efficiency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Stay focused and complete tasks
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel bored and lose focus
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Rush through to finish
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_repetitive_work_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_data_recording'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: When biological concepts conflict
-- Option A: Seek to understand the context
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Ask for clarification
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Accept both as valid
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_D', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_abstraction_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Trust academic judgment
-- Option A: Strongly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Slightly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_C', id, 0.3, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Rarely
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_judgment_trust'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: When commitments increase
-- Option A: Energized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_effort_sustainability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Alert
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Stressed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Drained
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_commitment_energy_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intellectual_endurance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Comparing with peers
-- Option A: Motivated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Neutral
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_B', id, 0, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Pressured
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_C', id, -0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Discouraged
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Under exam pressure
-- Option A: Sharper
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Slightly unstable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_B', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Disorganized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_C', id, -0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Blank
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_exam_pressure_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_D', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Confidence across semester
-- Option A: Stable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Gradually improving
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Fluctuating
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Fragile
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q19–Q35)
-- =====================================================

-- Q19: Learning cell structure and function (Multi-select, up to 2)
-- Option A: You relate structure to biological role
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_structure_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: You study labeled diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_structure_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: You memorize terminology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: You revise repeatedly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Two biochemical processes seem similar
-- Option A: Compare inputs, outputs, and regulation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Remember textbook differences
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Ignore the distinction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biochemical_process_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Lab observations make more sense
-- Option A: You understand the underlying theory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: You follow procedures carefully
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: You memorize expected results
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: You revise before practical exams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_D', id, 0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Learning enzymes
-- Option A: Understanding their role in biological processes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_enzyme_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing examples and diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_enzyme_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing enzyme names and functions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_D', id, 0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Understanding metabolism
-- Option A: Understanding energy flow and pathways
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_metabolism_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Following step-by-step processes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_B', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_metabolism_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing pathway names
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_metabolism_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam content
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_D', id, -0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Microscopy
-- Option A: Relating observations to biological structures
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_structure_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Comparing with reference images
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing what structures look like
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam images
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Lab interpretation
-- Option A: Connect results to theoretical expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_data_recording'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Compare with expected outcomes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_B', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_data_recording'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_comparative_reasoning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorize typical results
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focus on exam patterns
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Observation skills
-- Option A: Understand what to look for and why
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Follow observation checklists
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_B', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_observation_skills'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorize what you should see
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focus on exam requirements
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Basic biochemistry
-- Option A: Understanding molecular interactions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing chemical structures and reactions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing formulas and structures
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam content
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Introductory microbiology (Multi-select, up to 2)
-- Option A: Understanding microbial roles and interactions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_microbiology_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing examples and cultures
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_microbiology_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing microbial names and characteristics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_C', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Biological pathways
-- Option A: Tracing step-by-step with understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Following pathway diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing pathway steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_pathway_tracing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam pathways
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Lab safety and protocols
-- Option A: Understand the reasoning behind protocols
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_safety_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Follow procedures step by step
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_safety_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorize safety rules
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_lab_safety_awareness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focus on exam questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Biological molecules
-- Option A: Understanding their structure-function relationships
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing molecular models and diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_molecular_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing molecular names and structures
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_C', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_terminology_processing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam content
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Cell division
-- Option A: Understanding the purpose and stages
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_division_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Following stage-by-stage diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_division_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing stage names
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_cell_division_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Biological systems
-- Option A: Understanding how components interact
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing system diagrams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_B', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing system components
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_C', id, -0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_systems_thinking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam content
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Lab techniques
-- Option A: Understanding the principles behind techniques
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Following procedures step by step
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_procedure_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_instrument_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing technique steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_theory_lab_connection'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Focusing on exam procedures
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Overall Year 1 understanding
-- Option A: Increasingly systematic and connected
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat connected through examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_example_based_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Fragmented and memorization-based
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Unclear and exam-focused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_biological_process_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, 0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_memorization_tendency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q36–Q40)
-- =====================================================

-- Q36: Unexpected academic expenses
-- Option A: You manage without major disruption
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: You adjust plans slightly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_B', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: You feel stressed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_stress_reactivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: It significantly alters decisions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Quiet space or resources
-- Option A: Easily available
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Usually available
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Inconsistent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_C', id, 0.3, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Rarely available
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Family responsibilities
-- Option A: Rarely
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_B', id, 0.3, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Frequently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very frequently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_D', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_responsibility_interference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Opportunities accessibility
-- Option A: Easily accessible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally accessible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Hard to access
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Out of reach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Financial considerations
-- Option A: Manageable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Present but controllable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_B', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Stressful
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Restrictive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_D', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D — INTERESTS & CAREER AWARENESS (Q41–Q45)
-- =====================================================

-- Q41: Free time activities (Multi-select, up to 2)
-- Option A: Reading or exploring scientific topics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_scientific_curiosity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Nature or outdoor activities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_nature_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Entertainment and media
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_C', id, 0.3, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Rest or disengagement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q41_D', id, -0.5, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Activity that makes you lose track of time
-- Option A: Learning or scientific exploration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_scientific_curiosity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_intrinsic_motivation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Creative or hands-on activities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_creative_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Games or media
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_C', id, 0.2, 0.4, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Passive rest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q42_D', id, -0.5, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_learning_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Career interests in biotechnology (Multi-select, up to 3)
-- Option A: Research & Development (R&D)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Pharmaceutical Industry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_pharmaceutical_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Agricultural Biotechnology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_agricultural_biotech_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_C', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Medical Diagnostics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_medical_diagnostics_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_D', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Environmental Biotechnology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_environmental_biotech_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_E', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Teaching & Education
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_teaching_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option G: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_G', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q43_G', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: Research vs industry preference
-- Option A: Academic research and discovery
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_A', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Industry applications and products
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_B', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_B', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Both equally
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q45: Long-term academic plans
-- Option A: Very interested, planning for it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_A', id, 1, 1.2, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Considering it, but not sure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not interested, prefer to work
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not thinking about it yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_D', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q45_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_bio_y1_career_exploration_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 083 COMPLETE
-- =====================================================
-- All 45 questions (Q1-Q45) have been mapped to biotechnology-specific signals
-- Total mappings: ~180 option-to-signal mappings
-- Coverage:
--   - Q1-Q18: Psychological Mapping (complete)
--   - Q19-Q35: Academic/Subject-Based (complete)
--   - Q36-Q40: Financial/Social/Cultural (complete)
--   - Q41-Q45: Interests & Career Awareness (complete)
-- =====================================================

