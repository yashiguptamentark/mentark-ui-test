-- =====================================================
-- MIGRATION 092: Map B.Sc. Computer Science Year 1 Enhanced Options to Signals
-- Maps all 40 enhanced questions' options to CS-specific signals
-- =====================================================
-- 
-- This migration maps the new 40 questions (from migration 090) to the 70+ signals (from migration 091)
-- Uses the option_signal_map table with signal_id as UUID reference
-- =====================================================

-- =====================================================
-- SECTION A — IDENTITY & CHOICE (Q1–Q6)
-- =====================================================

-- Q1: When you decided to pursue B.Sc Computer Science, how clear were you? (Multi-select, up to 2)
-- Option A: Very clear - had strong interest in programming/computing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately clear - seemed like a practical choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain - chose it as one of the available options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not clear - mainly followed others or family suggestion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Did you consider or attempt to get into Engineering before choosing B.Sc CS?
-- Option A: No, I directly chose B.Sc CS
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, but B.Sc CS was always my preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Yes, B.Sc CS was a backup option
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Yes, but could not get into Engineering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_engineering_backup'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: What excites you most about computer science? (Multi-select, up to 2)
-- Option A: Problem-solving and logical thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Building applications and creating things
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Understanding how computers work
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Career opportunities and job prospects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q3_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: When you chose Computer Science, how much did you know about career paths?
-- Option A: Had good awareness of various CS career paths
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Knew about software engineering jobs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Had limited awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Did not know much about career options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Who or what influenced your decision to study computer science? (Multi-select, up to 2)
-- Option A: Personal interest in technology/programming
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Family members or friends in tech
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_B', id, 0.3, 0.6, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Career prospects and earning potential
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_C', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Did not have other preferred options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q5_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Now that you are in B.Sc CS, how do you feel about your choice?
-- Option A: Very satisfied and confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Mostly satisfied, still exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, wondering if it was right
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Unsatisfied, considering alternatives
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_identity_coherence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_choice_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B — COMPUTATIONAL FOUNDATION (Q7–Q16)
-- =====================================================

-- Q7: When introduced to a new programming concept, what helps you most initially?
-- Option A: Understanding the logic and reasoning behind it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing worked code examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorising syntax and rules
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Waiting until exams to focus on it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_avoidant_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: If your code does not work but gives no clear error
-- Option A: Trace the logic step by step systematically
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Modify parts until something works
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_B', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel confused and stuck
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Leave it and return later
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q8_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: When concepts feel abstract in class
-- Option A: Break them into smaller, understandable ideas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for real-world analogies or examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_analogy_based_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Doubt whether you are "cut out" for CS
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Memorise without understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: When a programming task feels overwhelming (Multi-select, up to 2)
-- Option A: Break it into smaller tasks and plan
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for similar examples or solutions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel anxious and uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Postpone working on it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;


-- =====================================================
-- =====================================================
-- SECTION B (Continued) — COMPUTATIONAL FOUNDATION (Q11–Q16)
-- =====================================================

-- Q11: When your code has errors
-- Option A: Analyze the error message systematically
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Try different fixes quickly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel frustrated and discouraged
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_error_recovery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Ask someone else to fix it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q11_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: While learning algorithms
-- Option A: Knowing why it works and its logic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Seeing it executed step by step
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Remembering its steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_rote_algorithm_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Practising similar questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q12_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Mathematics for CS
-- Option A: You see how it connects to computing problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systems_thinking_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: You solve many practice problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: You memorise definitions and rules
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_math_to_computation_linking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: You focus only on exam relevance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_exam_centric_focus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Data structures
-- Option A: You understand how they organize and access data
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_data_structure_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: You see examples of operations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: You memorise operations and syntax
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_data_structure_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: You practice similar problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q14_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Recursion (Multi-select, up to 2)
-- Option A: Understanding the base case and recursive call logic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Tracing through examples step by step
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_procedural_following'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorising recursive patterns
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_rote_algorithm_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Practising similar recursive problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q15_D', id, 0.6, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_recursion_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Object-oriented concepts
-- Option A: You see how they model real-world entities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_oop_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_analogy_based_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: You see code examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_oop_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: You memorise class definitions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_oop_comprehension'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: You focus on exam questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_exam_centric_focus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C — LEARNING STYLE & COGNITIVE (Q17–Q24)
-- =====================================================

-- Q17: When learning a new programming language
-- Option A: Understanding programming concepts that apply across languages
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Learning syntax through examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Memorizing syntax rules
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoiding it until necessary
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_avoidant_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: When a programming concept does not make sense initially
-- Option A: Break it down and research the fundamentals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_abstraction_decomposition'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for more examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Doubt your ability to learn programming
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Skip it and move on
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q18_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: When facing a complex programming problem
-- Option A: Plan the solution structure first
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Start coding and adjust as needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel overwhelmed by complexity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid tackling it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: When reading programming documentation
-- Option A: Focus on understanding concepts and use cases
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for code examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Skip to syntax reference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_syntax_reliance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid reading documentation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_avoidant_engagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: When you get stuck on a programming problem
-- Option A: Systematically analyze what might be wrong
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Try different approaches randomly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel frustrated and give up temporarily
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Leave it for later
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q21_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: How do you prefer to learn new programming concepts? (Multi-select, up to 2)
-- Option A: Through lectures and theory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: By writing code and experimenting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_practice_dependence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: By watching video tutorials
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_visual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: By reading textbooks and documentation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_documentation_reading_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q22_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_conceptual_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: When working on coding assignments
-- Option A: Understand requirements fully before coding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_project_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Start coding and iterate based on feedback
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_experimental_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Copy similar solutions and modify
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_C', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_structuring_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Wait until deadline approaches
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_decision_delay_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: At this stage, your understanding of programming feels
-- Option A: Increasingly systematic and logical
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_logic_orientation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat connected through examples
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_algorithmic_reasoning_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Fragmented and memorisation-based
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_fragmented_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_surface_learning_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Unclear and exam-focused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assessment_driven_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_exam_centric_focus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_fragmented_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D — PERSISTENCE & RESILIENCE (Q25–Q28)
-- =====================================================

-- Q25: When code does not work after multiple attempts (Multi-select, up to 2)
-- Option A: Take a break and return with fresh perspective
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_error_recovery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Try a completely different approach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_B', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel discouraged and want to give up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Ask for help immediately
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q25_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: When you encounter a difficult concept
-- Option A: Keep trying different approaches until it clicks
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Look for additional resources and explanations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_B', id, 0.8, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_example_dependent_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel frustrated and question your ability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confusion_tolerance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Move on and come back later
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_D', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q26_D', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: When debugging takes longer than expected
-- Option A: Stay patient and methodical
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_patience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Try random fixes hoping something works
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_trial_error_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_B', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_systematic_debugging'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel anxious and stressed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_time_pressure_sensitivity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Consider abandoning the problem
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_debugging_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: When facing multiple programming assignments (Multi-select, up to 2)
-- Option A: Prioritize and plan systematically
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_assignment_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Work on whatever feels urgent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_B', id, 0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel overwhelmed and paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_overwhelm_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_cognitive_overload_response'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_workload_management'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid thinking about them
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_task_avoidance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_decision_delay_pattern'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E — CAREER ORIENTATION (Q29–Q34)
-- =====================================================

-- Q29: If you could work in any area of computer science (Multi-select, up to 2)
-- Option A: Software development / Engineering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Research and academia
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Data science / Machine learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_data_science_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_C', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Web development / Frontend/Backend
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_web_dev_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q29_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: What motivates you most about a career in computer science?
-- Option A: Solving interesting problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Building useful applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_software_engineering_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: High salary and job security
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_C', id, -0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Innovation and cutting-edge technology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q30_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_startup_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Have you considered pursuing higher studies
-- Option A: Yes, definitely planning for higher studies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Maybe, still exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_C', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No, planning to work after graduation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q31_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: How interested are you in research vs industry work?
-- Option A: Very interested in research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Interested in both research and industry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: More interested in industry work
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_industry_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not sure about the difference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_research_vs_industry_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q32_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Have you started learning technologies outside coursework?
-- Option A: Yes, actively learning multiple technologies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, learning one or two things
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: No, but planning to start
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_C', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No, focusing only on coursework
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q33_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: When you think about your future in CS, you feel
-- Option A: Excited and optimistic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Cautiously optimistic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain and anxious
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_optimism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q34_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_career_awareness_entry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F — FINANCIAL & PRACTICAL (Q35–Q38)
-- =====================================================

-- Q35: How important is financial stability (Multi-select, up to 2)
-- Option A: Very important - need to support family soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Important but not the only factor
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately important
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_C', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Can prioritize other things for now
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q35_D', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: How flexible are you about working location
-- Option A: Very flexible - willing to relocate anywhere
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Flexible within India
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Prefer to stay in current city/region
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Need to stay close to family
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q36_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_geographic_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: How much support from family
-- Option A: Very strong support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Limited support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_C', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Pressure to earn soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_family_support'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Do you have access to computer and internet
-- Option A: Yes, good computer and reliable internet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, but limited or shared access
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Limited access, rely on college labs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_C', id, 0.3, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No reliable access at home
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_resource_access'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q38_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_opportunity_accessibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION G — CONFIDENCE & SELF-PERCEPTION (Q39–Q40)
-- =====================================================

-- Q39: How confident about programming abilities compared to peers
-- Option A: Very confident - feel ahead of most peers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_academic_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately confident - on par with peers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_B', id, 0.6, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Less confident - feel behind many peers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_C', id, -0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not confident - struggle significantly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_programming_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: When you see classmates solving problems quickly (Multi-select, up to 2)
-- Option A: Try to learn from their approach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_from_peers'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_problem_persistence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Feel motivated to improve
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_from_peers'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_intrinsic_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Feel discouraged and doubt yourself
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_comparison_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_self_doubt_activation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_learning_from_peers'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid comparing and focus on your pace
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_D', id, 0.7, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_confidence_stability'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y1_Q40_D', id, -0.5, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y1_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 092 COMPLETE
-- =====================================================
-- B.Sc. CS Year 1 - All 40 questions mapped to signals
-- Total mappings: All 40 questions × 4 options × 1-3 signals each
-- All option-to-signal mappings completed
-- =====================================================


