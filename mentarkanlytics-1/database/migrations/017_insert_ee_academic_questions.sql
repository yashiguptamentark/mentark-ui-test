-- =====================================================
-- MIGRATION 017: Insert EE Academic Questions and Options
-- Academic Question Layer - EE Years 1-4
-- =====================================================
-- 
-- This migration inserts:
-- - 40 EE academic questions (10 per year, Years 1-4)
-- - 160 options (4 per question)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: Add academic-specific columns to questions table
-- =====================================================
-- Add domain, branch, and year columns if they don't exist
-- These are needed to distinguish academic questions from psychological questions
-- =====================================================

DO $$
BEGIN
  -- Add domain column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'domain') THEN
    ALTER TABLE questions ADD COLUMN domain VARCHAR(50);
  END IF;
  
  -- Add branch column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'branch') THEN
    ALTER TABLE questions ADD COLUMN branch VARCHAR(50);
  END IF;
  
  -- Add year column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'year') THEN
    ALTER TABLE questions ADD COLUMN year INTEGER;
  END IF;
END $$;

-- =====================================================
-- EE YEAR 1: Maths, Physics, Basic Electrical, Circuits
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q1', 'academic', 'EE', 1, 'Circuits', 'While solving a basic circuit problem, you understand the formulas but get stuck midway. What usually causes this?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q1_A', 'EE_Y1_Q1', 'A', 'Identifying which law applies', 1),
('EE_Y1_Q1_B', 'EE_Y1_Q1', 'B', 'Keeping track of intermediate steps', 2),
('EE_Y1_Q1_C', 'EE_Y1_Q1', 'C', 'Substituting values correctly', 3),
('EE_Y1_Q1_D', 'EE_Y1_Q1', 'D', 'Maintaining focus till the end', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q2', 'academic', 'EE', 1, 'AC Circuits', 'When studying AC circuits, what part takes the most time to feel clear?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q2_A', 'EE_Y1_Q2', 'A', 'Understanding phase relationships', 1),
('EE_Y1_Q2_B', 'EE_Y1_Q2', 'B', 'Applying trigonometric identities', 2),
('EE_Y1_Q2_C', 'EE_Y1_Q2', 'C', 'Visualizing waveform behavior', 3),
('EE_Y1_Q2_D', 'EE_Y1_Q2', 'D', 'Remembering formulas', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q3', 'academic', 'EE', 1, 'General', 'During numerical practice, where do errors usually appear?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q3_A', 'EE_Y1_Q3', 'A', 'Initial concept understanding', 1),
('EE_Y1_Q3_B', 'EE_Y1_Q3', 'B', 'Sign or unit mistakes', 2),
('EE_Y1_Q3_C', 'EE_Y1_Q3', 'C', 'Formula selection', 3),
('EE_Y1_Q3_D', 'EE_Y1_Q3', 'D', 'Final calculation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q4', 'academic', 'EE', 1, 'Physics', 'If a physics derivation doesn''t match the expected result, what do you check first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q4_A', 'EE_Y1_Q4', 'A', 'Assumptions made', 1),
('EE_Y1_Q4_B', 'EE_Y1_Q4', 'B', 'Algebraic steps', 2),
('EE_Y1_Q4_C', 'EE_Y1_Q4', 'C', 'Constants used', 3),
('EE_Y1_Q4_D', 'EE_Y1_Q4', 'D', 'Final substitution', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q5', 'academic', 'EE', 1, 'Circuits', 'While learning a new circuit concept, what helps it stick best?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q5_A', 'EE_Y1_Q5', 'A', 'Rewriting notes', 1),
('EE_Y1_Q5_B', 'EE_Y1_Q5', 'B', 'Solving varied numericals', 2),
('EE_Y1_Q5_C', 'EE_Y1_Q5', 'C', 'Watching explanations', 3),
('EE_Y1_Q5_D', 'EE_Y1_Q5', 'D', 'Memorizing derivations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q6', 'academic', 'EE', 1, 'General', 'If a solved example works but a similar one doesn''t, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q6_A', 'EE_Y1_Q6', 'A', 'Recheck conceptual differences', 1),
('EE_Y1_Q6_B', 'EE_Y1_Q6', 'B', 'Try the same steps again', 2),
('EE_Y1_Q6_C', 'EE_Y1_Q6', 'C', 'Look up another example', 3),
('EE_Y1_Q6_D', 'EE_Y1_Q6', 'D', 'Skip and return later', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q7', 'academic', 'EE', 1, 'Labs', 'When introduced to a new electrical instrument in lab, you first:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q7_A', 'EE_Y1_Q7', 'A', 'Read the manual', 1),
('EE_Y1_Q7_B', 'EE_Y1_Q7', 'B', 'Observe others using it', 2),
('EE_Y1_Q7_C', 'EE_Y1_Q7', 'C', 'Experiment carefully', 3),
('EE_Y1_Q7_D', 'EE_Y1_Q7', 'D', 'Ask for instructions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q8', 'academic', 'EE', 1, 'Labs', 'In lab experiments, what causes the most difficulty?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q8_A', 'EE_Y1_Q8', 'A', 'Understanding procedure', 1),
('EE_Y1_Q8_B', 'EE_Y1_Q8', 'B', 'Connecting components correctly', 2),
('EE_Y1_Q8_C', 'EE_Y1_Q8', 'C', 'Observing readings', 3),
('EE_Y1_Q8_D', 'EE_Y1_Q8', 'D', 'Interpreting results', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q9', 'academic', 'EE', 1, 'General', 'Before exams, how do you usually revisit earlier topics?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q9_A', 'EE_Y1_Q9', 'A', 'Quick formula review', 1),
('EE_Y1_Q9_B', 'EE_Y1_Q9', 'B', 'Selective problem practice', 2),
('EE_Y1_Q9_C', 'EE_Y1_Q9', 'C', 'Full topic revision', 3),
('EE_Y1_Q9_D', 'EE_Y1_Q9', 'D', 'Only recent topics', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y1_Q10', 'academic', 'EE', 1, 'General', 'During exams, what changes most compared to practice sessions?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y1_Q10_A', 'EE_Y1_Q10', 'A', 'Speed', 1),
('EE_Y1_Q10_B', 'EE_Y1_Q10', 'B', 'Accuracy', 2),
('EE_Y1_Q10_C', 'EE_Y1_Q10', 'C', 'Focus', 3),
('EE_Y1_Q10_D', 'EE_Y1_Q10', 'D', 'Confidence', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- EE YEAR 2: Machines, Network Theory, Analog Electronics
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q1', 'academic', 'EE', 2, 'Electrical Machines', 'When studying electrical machines, what feels hardest to grasp?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q1_A', 'EE_Y2_Q1', 'A', 'Physical construction', 1),
('EE_Y2_Q1_B', 'EE_Y2_Q1', 'B', 'Operating principle', 2),
('EE_Y2_Q1_C', 'EE_Y2_Q1', 'C', 'Mathematical modeling', 3),
('EE_Y2_Q1_D', 'EE_Y2_Q1', 'D', 'Performance characteristics', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q2', 'academic', 'EE', 2, 'Network Theory', 'While solving network theorems, where does confusion usually arise?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q2_A', 'EE_Y2_Q2', 'A', 'Selecting the right theorem', 1),
('EE_Y2_Q2_B', 'EE_Y2_Q2', 'B', 'Breaking the circuit correctly', 2),
('EE_Y2_Q2_C', 'EE_Y2_Q2', 'C', 'Applying equations', 3),
('EE_Y2_Q2_D', 'EE_Y2_Q2', 'D', 'Final simplification', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q3', 'academic', 'EE', 2, 'Circuits', 'In multi-loop circuit problems, what takes the most effort?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q3_A', 'EE_Y2_Q3', 'A', 'Writing equations', 1),
('EE_Y2_Q3_B', 'EE_Y2_Q3', 'B', 'Solving simultaneous equations', 2),
('EE_Y2_Q3_C', 'EE_Y2_Q3', 'C', 'Managing signs and directions', 3),
('EE_Y2_Q3_D', 'EE_Y2_Q3', 'D', 'Interpreting final values', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q4', 'academic', 'EE', 2, 'Analog Electronics', 'When analog circuit output doesn''t match expectation, you check:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q4_A', 'EE_Y2_Q4', 'A', 'Biasing conditions', 1),
('EE_Y2_Q4_B', 'EE_Y2_Q4', 'B', 'Component values', 2),
('EE_Y2_Q4_C', 'EE_Y2_Q4', 'C', 'Input assumptions', 3),
('EE_Y2_Q4_D', 'EE_Y2_Q4', 'D', 'Measurement setup', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q5', 'academic', 'EE', 2, 'Electrical Machines', 'How do you usually improve understanding of machine characteristics?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q5_A', 'EE_Y2_Q5', 'A', 'Reading theory repeatedly', 1),
('EE_Y2_Q5_B', 'EE_Y2_Q5', 'B', 'Solving numerical problems', 2),
('EE_Y2_Q5_C', 'EE_Y2_Q5', 'C', 'Studying graphs and curves', 3),
('EE_Y2_Q5_D', 'EE_Y2_Q5', 'D', 'Watching animations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q6', 'academic', 'EE', 2, 'Labs', 'If a lab experiment gives inconsistent readings, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q6_A', 'EE_Y2_Q6', 'A', 'Repeat measurements', 1),
('EE_Y2_Q6_B', 'EE_Y2_Q6', 'B', 'Check connections', 2),
('EE_Y2_Q6_C', 'EE_Y2_Q6', 'C', 'Revisit theory', 3),
('EE_Y2_Q6_D', 'EE_Y2_Q6', 'D', 'Ask for confirmation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q7', 'academic', 'EE', 2, 'General', 'When learning a new electronics topic, how fast do you adapt?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q7_A', 'EE_Y2_Q7', 'A', 'Very quickly', 1),
('EE_Y2_Q7_B', 'EE_Y2_Q7', 'B', 'With some repetition', 2),
('EE_Y2_Q7_C', 'EE_Y2_Q7', 'C', 'Slowly', 3),
('EE_Y2_Q7_D', 'EE_Y2_Q7', 'D', 'Only after guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q8', 'academic', 'EE', 2, 'General', 'When feedback is given on an assignment, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q8_A', 'EE_Y2_Q8', 'A', 'Apply it immediately', 1),
('EE_Y2_Q8_B', 'EE_Y2_Q8', 'B', 'Review later', 2),
('EE_Y2_Q8_C', 'EE_Y2_Q8', 'C', 'Note but don''t change much', 3),
('EE_Y2_Q8_D', 'EE_Y2_Q8', 'D', 'Ignore if marks are okay', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q9', 'academic', 'EE', 2, 'General', 'Across the semester, your study pace feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q9_A', 'EE_Y2_Q9', 'A', 'Consistent', 1),
('EE_Y2_Q9_B', 'EE_Y2_Q9', 'B', 'Slightly uneven', 2),
('EE_Y2_Q9_C', 'EE_Y2_Q9', 'C', 'Highly variable', 3),
('EE_Y2_Q9_D', 'EE_Y2_Q9', 'D', 'Last-minute driven', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y2_Q10', 'academic', 'EE', 2, 'General', 'Under exam pressure, machine-related problems feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y2_Q10_A', 'EE_Y2_Q10', 'A', 'Manageable', 1),
('EE_Y2_Q10_B', 'EE_Y2_Q10', 'B', 'Slightly confusing', 2),
('EE_Y2_Q10_C', 'EE_Y2_Q10', 'C', 'Hard to recall', 3),
('EE_Y2_Q10_D', 'EE_Y2_Q10', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- EE YEAR 3: Power Systems, Control Systems, Power Electronics
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q1', 'academic', 'EE', 3, 'Power Systems', 'When analyzing power system faults, what challenges you most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q1_A', 'EE_Y3_Q1', 'A', 'Understanding assumptions', 1),
('EE_Y3_Q1_B', 'EE_Y3_Q1', 'B', 'Applying sequence components', 2),
('EE_Y3_Q1_C', 'EE_Y3_Q1', 'C', 'Managing calculations', 3),
('EE_Y3_Q1_D', 'EE_Y3_Q1', 'D', 'Interpreting results', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q2', 'academic', 'EE', 3, 'Control Systems', 'In control systems, block diagram reduction feels difficult because of:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q2_A', 'EE_Y3_Q2', 'A', 'Identifying correct blocks', 1),
('EE_Y3_Q2_B', 'EE_Y3_Q2', 'B', 'Applying reduction rules', 2),
('EE_Y3_Q2_C', 'EE_Y3_Q2', 'C', 'Algebraic complexity', 3),
('EE_Y3_Q2_D', 'EE_Y3_Q2', 'D', 'Visualizing system behavior', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q3', 'academic', 'EE', 3, 'Control Systems', 'While tuning controllers, you rely more on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q3_A', 'EE_Y3_Q3', 'A', 'Mathematical derivation', 1),
('EE_Y3_Q3_B', 'EE_Y3_Q3', 'B', 'Trial and observation', 2),
('EE_Y3_Q3_C', 'EE_Y3_Q3', 'C', 'Standard tuning rules', 3),
('EE_Y3_Q3_D', 'EE_Y3_Q3', 'D', 'Instructor guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q4', 'academic', 'EE', 3, 'General', 'If simulation output differs from theory, you first:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q4_A', 'EE_Y3_Q4', 'A', 'Recheck model assumptions', 1),
('EE_Y3_Q4_B', 'EE_Y3_Q4', 'B', 'Check parameter values', 2),
('EE_Y3_Q4_C', 'EE_Y3_Q4', 'C', 'Modify solver settings', 3),
('EE_Y3_Q4_D', 'EE_Y3_Q4', 'D', 'Rerun simulation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q5', 'academic', 'EE', 3, 'Power Electronics', 'When learning power electronics converters, what helps most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q5_A', 'EE_Y3_Q5', 'A', 'Circuit waveforms', 1),
('EE_Y3_Q5_B', 'EE_Y3_Q5', 'B', 'Switching logic', 2),
('EE_Y3_Q5_C', 'EE_Y3_Q5', 'C', 'Numerical problems', 3),
('EE_Y3_Q5_D', 'EE_Y3_Q5', 'D', 'Hardware demos', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q6', 'academic', 'EE', 3, 'General', 'In multi-stage analysis problems, what usually slows you down?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q6_A', 'EE_Y3_Q6', 'A', 'Understanding the sequence', 1),
('EE_Y3_Q6_B', 'EE_Y3_Q6', 'B', 'Carrying forward values', 2),
('EE_Y3_Q6_C', 'EE_Y3_Q6', 'C', 'Mathematical simplification', 3),
('EE_Y3_Q6_D', 'EE_Y3_Q6', 'D', 'Final interpretation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q7', 'academic', 'EE', 3, 'Labs', 'When practical lab outcomes differ each time, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q7_A', 'EE_Y3_Q7', 'A', 'Curious to investigate', 1),
('EE_Y3_Q7_B', 'EE_Y3_Q7', 'B', 'Slightly uneasy', 2),
('EE_Y3_Q7_C', 'EE_Y3_Q7', 'C', 'Frustrated', 3),
('EE_Y3_Q7_D', 'EE_Y3_Q7', 'D', 'Avoid repeating', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q8', 'academic', 'EE', 3, 'General', 'Across different subjects, your preparation strategy is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q8_A', 'EE_Y3_Q8', 'A', 'Uniform', 1),
('EE_Y3_Q8_B', 'EE_Y3_Q8', 'B', 'Subject-specific', 2),
('EE_Y3_Q8_C', 'EE_Y3_Q8', 'C', 'Reactive', 3),
('EE_Y3_Q8_D', 'EE_Y3_Q8', 'D', 'Exam-focused only', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q9', 'academic', 'EE', 3, 'General', 'When faced with unexpected exam questions, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q9_A', 'EE_Y3_Q9', 'A', 'Adapt calmly', 1),
('EE_Y3_Q9_B', 'EE_Y3_Q9', 'B', 'Try partial solutions', 2),
('EE_Y3_Q9_C', 'EE_Y3_Q9', 'C', 'Panic slightly', 3),
('EE_Y3_Q9_D', 'EE_Y3_Q9', 'D', 'Skip quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y3_Q10', 'academic', 'EE', 3, 'General', 'How do you usually bridge theory with real systems?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y3_Q10_A', 'EE_Y3_Q10', 'A', 'Case studies', 1),
('EE_Y3_Q10_B', 'EE_Y3_Q10', 'B', 'Simulations', 2),
('EE_Y3_Q10_C', 'EE_Y3_Q10', 'C', 'Lab work', 3),
('EE_Y3_Q10_D', 'EE_Y3_Q10', 'D', 'Instructor explanations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- EE YEAR 4: Systems, Projects, Industry Readiness
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q1', 'academic', 'EE', 4, 'Projects', 'During project work, which phase takes the most effort?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q1_A', 'EE_Y4_Q1', 'A', 'Problem definition', 1),
('EE_Y4_Q1_B', 'EE_Y4_Q1', 'B', 'Design planning', 2),
('EE_Y4_Q1_C', 'EE_Y4_Q1', 'C', 'Implementation', 3),
('EE_Y4_Q1_D', 'EE_Y4_Q1', 'D', 'Testing and validation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q2', 'academic', 'EE', 4, 'Projects', 'If your project solution doesn''t scale as expected, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q2_A', 'EE_Y4_Q2', 'A', 'Revisit design assumptions', 1),
('EE_Y4_Q2_B', 'EE_Y4_Q2', 'B', 'Optimize parameters', 2),
('EE_Y4_Q2_C', 'EE_Y4_Q2', 'C', 'Simplify scope', 3),
('EE_Y4_Q2_D', 'EE_Y4_Q2', 'D', 'Seek guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q3', 'academic', 'EE', 4, 'Projects', 'When integrating multiple subsystems, what is hardest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q3_A', 'EE_Y4_Q3', 'A', 'Interface definition', 1),
('EE_Y4_Q3_B', 'EE_Y4_Q3', 'B', 'Synchronization', 2),
('EE_Y4_Q3_C', 'EE_Y4_Q3', 'C', 'Debugging interactions', 3),
('EE_Y4_Q3_D', 'EE_Y4_Q3', 'D', 'Documentation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q4', 'academic', 'EE', 4, 'General', 'While using industry-standard tools, you feel most challenged by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q4_A', 'EE_Y4_Q4', 'A', 'Initial setup', 1),
('EE_Y4_Q4_B', 'EE_Y4_Q4', 'B', 'Feature depth', 2),
('EE_Y4_Q4_C', 'EE_Y4_Q4', 'C', 'Interpreting outputs', 3),
('EE_Y4_Q4_D', 'EE_Y4_Q4', 'D', 'Troubleshooting errors', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q5', 'academic', 'EE', 4, 'Projects', 'If project results differ from simulation, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q5_A', 'EE_Y4_Q5', 'A', 'Analyze modeling gaps', 1),
('EE_Y4_Q5_B', 'EE_Y4_Q5', 'B', 'Adjust parameters', 2),
('EE_Y4_Q5_C', 'EE_Y4_Q5', 'C', 'Repeat experiments', 3),
('EE_Y4_Q5_D', 'EE_Y4_Q5', 'D', 'Accept deviation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q6', 'academic', 'EE', 4, 'Projects', 'When feedback is given on your project, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q6_A', 'EE_Y4_Q6', 'A', 'Incorporate immediately', 1),
('EE_Y4_Q6_B', 'EE_Y4_Q6', 'B', 'Discuss and refine', 2),
('EE_Y4_Q6_C', 'EE_Y4_Q6', 'C', 'Acknowledge but delay', 3),
('EE_Y4_Q6_D', 'EE_Y4_Q6', 'D', 'Change only if required', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q7', 'academic', 'EE', 4, 'General', 'As deadlines approach, your work quality:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q7_A', 'EE_Y4_Q7', 'A', 'Improves', 1),
('EE_Y4_Q7_B', 'EE_Y4_Q7', 'B', 'Remains stable', 2),
('EE_Y4_Q7_C', 'EE_Y4_Q7', 'C', 'Declines slightly', 3),
('EE_Y4_Q7_D', 'EE_Y4_Q7', 'D', 'Drops sharply', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q8', 'academic', 'EE', 4, 'General', 'When presenting technical work, you are most confident explaining:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q8_A', 'EE_Y4_Q8', 'A', 'Design rationale', 1),
('EE_Y4_Q8_B', 'EE_Y4_Q8', 'B', 'Calculations', 2),
('EE_Y4_Q8_C', 'EE_Y4_Q8', 'C', 'Results', 3),
('EE_Y4_Q8_D', 'EE_Y4_Q8', 'D', 'Limitations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q9', 'academic', 'EE', 4, 'General', 'If an unexpected technical question is asked during review, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q9_A', 'EE_Y4_Q9', 'A', 'Reason it out', 1),
('EE_Y4_Q9_B', 'EE_Y4_Q9', 'B', 'Give partial explanation', 2),
('EE_Y4_Q9_C', 'EE_Y4_Q9', 'C', 'Deflect to known parts', 3),
('EE_Y4_Q9_D', 'EE_Y4_Q9', 'D', 'Get stuck', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('EE_Y4_Q10', 'academic', 'EE', 4, 'General', 'Overall, how stable has your academic progress been in final year?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('EE_Y4_Q10_A', 'EE_Y4_Q10', 'A', 'Very stable', 1),
('EE_Y4_Q10_B', 'EE_Y4_Q10', 'B', 'Mostly stable', 2),
('EE_Y4_Q10_C', 'EE_Y4_Q10', 'C', 'Fluctuating', 3),
('EE_Y4_Q10_D', 'EE_Y4_Q10', 'D', 'Irregular', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify data integrity:
--
-- Total questions for EE
-- SELECT COUNT(*) as total_ee_questions 
-- FROM questions 
-- WHERE domain = 'academic' AND branch = 'EE';
-- -- Expected: 40
--
-- Total options for EE
-- SELECT COUNT(*) as total_ee_options
-- FROM question_options qo
-- INNER JOIN questions q ON qo.question_id = q.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'EE';
-- -- Expected: 160
--
-- Options per question (should all be 4)
-- SELECT q.question_id, COUNT(qo.option_id) as option_count
-- FROM questions q
-- LEFT JOIN question_options qo ON q.question_id = qo.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'EE'
-- GROUP BY q.question_id
-- ORDER BY q.question_id;
-- -- All should have 4 options
--
-- Questions grouped by year
-- SELECT year, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'EE'
-- GROUP BY year
-- ORDER BY year;
-- -- Expected: Year 1: 10, Year 2: 10, Year 3: 10, Year 4: 10
--
-- Questions grouped by category
-- SELECT category, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'EE'
-- GROUP BY category
-- ORDER BY category;
-- =====================================================

