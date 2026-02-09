-- =====================================================
-- MIGRATION 015: Insert ECE Academic Questions and Options
-- Academic Question Layer - ECE Years 1-4
-- =====================================================
-- 
-- This migration inserts:
-- - 40 ECE academic questions (10 per year, Years 1-4)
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
-- ECE YEAR 1: Maths, Physics, Basic Circuits
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q1', 'academic', 'ECE', 1, 'Physics', 'When solving a physics numericals problem, what usually slows you down the most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q1_A', 'ECE_Y1_Q1', 'A', 'Understanding what the problem is asking', 1),
('ECE_Y1_Q1_B', 'ECE_Y1_Q1', 'B', 'Translating the situation into equations', 2),
('ECE_Y1_Q1_C', 'ECE_Y1_Q1', 'C', 'Carrying calculations correctly', 3),
('ECE_Y1_Q1_D', 'ECE_Y1_Q1', 'D', 'Staying focused till the end', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q2', 'academic', 'ECE', 1, 'Circuits', 'During circuit theory lectures, what feels hardest to follow?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q2_A', 'ECE_Y1_Q2', 'A', 'Visualizing current/voltage flow', 1),
('ECE_Y1_Q2_B', 'ECE_Y1_Q2', 'B', 'Remembering formulas', 2),
('ECE_Y1_Q2_C', 'ECE_Y1_Q2', 'C', 'Applying laws to examples', 3),
('ECE_Y1_Q2_D', 'ECE_Y1_Q2', 'D', 'Connecting theory to real circuits', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q3', 'academic', 'ECE', 1, 'Maths', 'When equations get lengthy, what usually causes mistakes?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q3_A', 'ECE_Y1_Q3', 'A', 'Concept confusion', 1),
('ECE_Y1_Q3_B', 'ECE_Y1_Q3', 'B', 'Step sequencing', 2),
('ECE_Y1_Q3_C', 'ECE_Y1_Q3', 'C', 'Arithmetic slips', 3),
('ECE_Y1_Q3_D', 'ECE_Y1_Q3', 'D', 'Loss of concentration', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q4', 'academic', 'ECE', 1, 'General', 'If you make repeated errors in basic problems, what do you do next?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q4_A', 'ECE_Y1_Q4', 'A', 'Revisit fundamentals', 1),
('ECE_Y1_Q4_B', 'ECE_Y1_Q4', 'B', 'Practice similar problems', 2),
('ECE_Y1_Q4_C', 'ECE_Y1_Q4', 'C', 'Ignore and move forward', 3),
('ECE_Y1_Q4_D', 'ECE_Y1_Q4', 'D', 'Wait for guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q5', 'academic', 'ECE', 1, 'Maths', 'When learning a new math concept, improvement usually happens after:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q5_A', 'ECE_Y1_Q5', 'A', 'One clear explanation', 1),
('ECE_Y1_Q5_B', 'ECE_Y1_Q5', 'B', 'Multiple repetitions', 2),
('ECE_Y1_Q5_C', 'ECE_Y1_Q5', 'C', 'Solving varied problems', 3),
('ECE_Y1_Q5_D', 'ECE_Y1_Q5', 'D', 'Seeing applications', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q6', 'academic', 'ECE', 1, 'General', 'Before exams, revision helps you most when you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q6_A', 'ECE_Y1_Q6', 'A', 'Re-read notes', 1),
('ECE_Y1_Q6_B', 'ECE_Y1_Q6', 'B', 'Solve problems', 2),
('ECE_Y1_Q6_C', 'ECE_Y1_Q6', 'C', 'Summarize concepts', 3),
('ECE_Y1_Q6_D', 'ECE_Y1_Q6', 'D', 'Discuss doubts', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q7', 'academic', 'ECE', 1, 'Labs', 'In labs, when an experiment doesn''t work initially, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q7_A', 'ECE_Y1_Q7', 'A', 'Recheck connections', 1),
('ECE_Y1_Q7_B', 'ECE_Y1_Q7', 'B', 'Compare with others', 2),
('ECE_Y1_Q7_C', 'ECE_Y1_Q7', 'C', 'Restart fully', 3),
('ECE_Y1_Q7_D', 'ECE_Y1_Q7', 'D', 'Wait for instructor', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q8', 'academic', 'ECE', 1, 'General', 'When introduced to a new topic, your understanding builds best through:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q8_A', 'ECE_Y1_Q8', 'A', 'Derivations', 1),
('ECE_Y1_Q8_B', 'ECE_Y1_Q8', 'B', 'Examples', 2),
('ECE_Y1_Q8_C', 'ECE_Y1_Q8', 'C', 'Visual diagrams', 3),
('ECE_Y1_Q8_D', 'ECE_Y1_Q8', 'D', 'Stepwise explanation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q9', 'academic', 'ECE', 1, 'General', 'During exams, pressure mainly affects your:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q9_A', 'ECE_Y1_Q9', 'A', 'Recall', 1),
('ECE_Y1_Q9_B', 'ECE_Y1_Q9', 'B', 'Accuracy', 2),
('ECE_Y1_Q9_C', 'ECE_Y1_Q9', 'C', 'Speed', 3),
('ECE_Y1_Q9_D', 'ECE_Y1_Q9', 'D', 'Confidence', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y1_Q10', 'academic', 'ECE', 1, 'General', 'Across the semester, your syllabus progress feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y1_Q10_A', 'ECE_Y1_Q10', 'A', 'Even and planned', 1),
('ECE_Y1_Q10_B', 'ECE_Y1_Q10', 'B', 'Mostly steady', 2),
('ECE_Y1_Q10_C', 'ECE_Y1_Q10', 'C', 'Uneven', 3),
('ECE_Y1_Q10_D', 'ECE_Y1_Q10', 'D', 'Last-minute driven', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- ECE YEAR 2: Analog, Digital, Signals
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q1', 'academic', 'ECE', 2, 'Analog Circuits', 'While analyzing analog circuits, what causes the most difficulty?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q1_A', 'ECE_Y2_Q1', 'A', 'Identifying components'' roles', 1),
('ECE_Y2_Q1_B', 'ECE_Y2_Q1', 'B', 'Setting up equations', 2),
('ECE_Y2_Q1_C', 'ECE_Y2_Q1', 'C', 'Solving equations', 3),
('ECE_Y2_Q1_D', 'ECE_Y2_Q1', 'D', 'Interpreting results', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q2', 'academic', 'ECE', 2, 'Digital Logic', 'In digital logic problems, errors usually come from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q2_A', 'ECE_Y2_Q2', 'A', 'Understanding logic', 1),
('ECE_Y2_Q2_B', 'ECE_Y2_Q2', 'B', 'Boolean simplification', 2),
('ECE_Y2_Q2_C', 'ECE_Y2_Q2', 'C', 'Missing steps', 3),
('ECE_Y2_Q2_D', 'ECE_Y2_Q2', 'D', 'Rushing solutions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q3', 'academic', 'ECE', 2, 'Signals', 'When signal analysis involves multiple transformations, you struggle most with:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q3_A', 'ECE_Y2_Q3', 'A', 'Choosing the method', 1),
('ECE_Y2_Q3_B', 'ECE_Y2_Q3', 'B', 'Sequence of steps', 2),
('ECE_Y2_Q3_C', 'ECE_Y2_Q3', 'C', 'Mathematical operations', 3),
('ECE_Y2_Q3_D', 'ECE_Y2_Q3', 'D', 'Interpretation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q4', 'academic', 'ECE', 2, 'General', 'If a solution gives an unexpected result, your response is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q4_A', 'ECE_Y2_Q4', 'A', 'Recheck assumptions', 1),
('ECE_Y2_Q4_B', 'ECE_Y2_Q4', 'B', 'Redo calculations', 2),
('ECE_Y2_Q4_C', 'ECE_Y2_Q4', 'C', 'Try another method', 3),
('ECE_Y2_Q4_D', 'ECE_Y2_Q4', 'D', 'Move on', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q5', 'academic', 'ECE', 2, 'Signals', 'You understand signals concepts best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q5_A', 'ECE_Y2_Q5', 'A', 'Studying theory', 1),
('ECE_Y2_Q5_B', 'ECE_Y2_Q5', 'B', 'Solving numericals', 2),
('ECE_Y2_Q5_C', 'ECE_Y2_Q5', 'C', 'Visualizing waveforms', 3),
('ECE_Y2_Q5_D', 'ECE_Y2_Q5', 'D', 'Using simulation tools', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q6', 'academic', 'ECE', 2, 'General', 'When learning new topics mid-semester, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q6_A', 'ECE_Y2_Q6', 'A', 'Adapt quickly', 1),
('ECE_Y2_Q6_B', 'ECE_Y2_Q6', 'B', 'Need repetition', 2),
('ECE_Y2_Q6_C', 'ECE_Y2_Q6', 'C', 'Fall slightly behind', 3),
('ECE_Y2_Q6_D', 'ECE_Y2_Q6', 'D', 'Struggle to catch up', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q7', 'academic', 'ECE', 2, 'Labs', 'Lab work becomes difficult mainly because of:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q7_A', 'ECE_Y2_Q7', 'A', 'Setup complexity', 1),
('ECE_Y2_Q7_B', 'ECE_Y2_Q7', 'B', 'Tool unfamiliarity', 2),
('ECE_Y2_Q7_C', 'ECE_Y2_Q7', 'C', 'Time limits', 3),
('ECE_Y2_Q7_D', 'ECE_Y2_Q7', 'D', 'Concept gaps', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q8', 'academic', 'ECE', 2, 'General', 'Feedback on assignments helps you most when it:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q8_A', 'ECE_Y2_Q8', 'A', 'Highlights mistakes', 1),
('ECE_Y2_Q8_B', 'ECE_Y2_Q8', 'B', 'Explains reasoning', 2),
('ECE_Y2_Q8_C', 'ECE_Y2_Q8', 'C', 'Suggests practice', 3),
('ECE_Y2_Q8_D', 'ECE_Y2_Q8', 'D', 'Shows model answers', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q9', 'academic', 'ECE', 2, 'General', 'You feel more confident applying theory when problems are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q9_A', 'ECE_Y2_Q9', 'A', 'Direct', 1),
('ECE_Y2_Q9_B', 'ECE_Y2_Q9', 'B', 'Slightly varied', 2),
('ECE_Y2_Q9_C', 'ECE_Y2_Q9', 'C', 'Application-based', 3),
('ECE_Y2_Q9_D', 'ECE_Y2_Q9', 'D', 'Open-ended', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y2_Q10', 'academic', 'ECE', 2, 'General', 'Across subjects, your effort distribution is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y2_Q10_A', 'ECE_Y2_Q10', 'A', 'Balanced', 1),
('ECE_Y2_Q10_B', 'ECE_Y2_Q10', 'B', 'Slightly skewed', 2),
('ECE_Y2_Q10_C', 'ECE_Y2_Q10', 'C', 'Highly uneven', 3),
('ECE_Y2_Q10_D', 'ECE_Y2_Q10', 'D', 'Crisis-driven', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- ECE YEAR 3: Communication, Embedded, Core Systems
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q1', 'academic', 'ECE', 3, 'Communication Systems', 'In communication systems problems, what slows you most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q1_A', 'ECE_Y3_Q1', 'A', 'Understanding signal flow', 1),
('ECE_Y3_Q1_B', 'ECE_Y3_Q1', 'B', 'Mathematical modeling', 2),
('ECE_Y3_Q1_C', 'ECE_Y3_Q1', 'C', 'Multi-stage calculations', 3),
('ECE_Y3_Q1_D', 'ECE_Y3_Q1', 'D', 'Final interpretation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q2', 'academic', 'ECE', 3, 'Embedded Systems', 'Embedded system labs feel challenging mainly due to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q2_A', 'ECE_Y3_Q2', 'A', 'Hardware understanding', 1),
('ECE_Y3_Q2_B', 'ECE_Y3_Q2', 'B', 'Coding logic', 2),
('ECE_Y3_Q2_C', 'ECE_Y3_Q2', 'C', 'Tool configuration', 3),
('ECE_Y3_Q2_D', 'ECE_Y3_Q2', 'D', 'Debugging errors', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q3', 'academic', 'ECE', 3, 'Communication Systems', 'When working with protocols, confusion arises from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q3_A', 'ECE_Y3_Q3', 'A', 'Conceptual flow', 1),
('ECE_Y3_Q3_B', 'ECE_Y3_Q3', 'B', 'Sequence of operations', 2),
('ECE_Y3_Q3_C', 'ECE_Y3_Q3', 'C', 'Parameter values', 3),
('ECE_Y3_Q3_D', 'ECE_Y3_Q3', 'D', 'Real-world mapping', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q4', 'academic', 'ECE', 3, 'Embedded Systems', 'If code behaves unexpectedly, your first action is to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q4_A', 'ECE_Y3_Q4', 'A', 'Check logic', 1),
('ECE_Y3_Q4_B', 'ECE_Y3_Q4', 'B', 'Trace execution', 2),
('ECE_Y3_Q4_C', 'ECE_Y3_Q4', 'C', 'Verify setup', 3),
('ECE_Y3_Q4_D', 'ECE_Y3_Q4', 'D', 'Ask for help', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q5', 'academic', 'ECE', 3, 'General', 'Handling large syllabi becomes difficult because of:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q5_A', 'ECE_Y3_Q5', 'A', 'Time constraints', 1),
('ECE_Y3_Q5_B', 'ECE_Y3_Q5', 'B', 'Concept depth', 2),
('ECE_Y3_Q5_C', 'ECE_Y3_Q5', 'C', 'Topic overlap', 3),
('ECE_Y3_Q5_D', 'ECE_Y3_Q5', 'D', 'Revision load', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q6', 'academic', 'ECE', 3, 'General', 'You retain complex concepts better when you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q6_A', 'ECE_Y3_Q6', 'A', 'Read repeatedly', 1),
('ECE_Y3_Q6_B', 'ECE_Y3_Q6', 'B', 'Apply practically', 2),
('ECE_Y3_Q6_C', 'ECE_Y3_Q6', 'C', 'Teach others', 3),
('ECE_Y3_Q6_D', 'ECE_Y3_Q6', 'D', 'Summarize', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q7', 'academic', 'ECE', 3, 'General', 'During practical exams, pressure mainly affects your:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q7_A', 'ECE_Y3_Q7', 'A', 'Logic', 1),
('ECE_Y3_Q7_B', 'ECE_Y3_Q7', 'B', 'Speed', 2),
('ECE_Y3_Q7_C', 'ECE_Y3_Q7', 'C', 'Accuracy', 3),
('ECE_Y3_Q7_D', 'ECE_Y3_Q7', 'D', 'Recall', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q8', 'academic', 'ECE', 3, 'Labs', 'When introduced to new hardware tools, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q8_A', 'ECE_Y3_Q8', 'A', 'Explore independently', 1),
('ECE_Y3_Q8_B', 'ECE_Y3_Q8', 'B', 'Follow instructions closely', 2),
('ECE_Y3_Q8_C', 'ECE_Y3_Q8', 'C', 'Need demonstrations', 3),
('ECE_Y3_Q8_D', 'ECE_Y3_Q8', 'D', 'Feel hesitant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q9', 'academic', 'ECE', 3, 'General', 'Applying theory to unfamiliar problems feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q9_A', 'ECE_Y3_Q9', 'A', 'Natural', 1),
('ECE_Y3_Q9_B', 'ECE_Y3_Q9', 'B', 'Manageable', 2),
('ECE_Y3_Q9_C', 'ECE_Y3_Q9', 'C', 'Uncertain', 3),
('ECE_Y3_Q9_D', 'ECE_Y3_Q9', 'D', 'Very difficult', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y3_Q10', 'academic', 'ECE', 3, 'General', 'Over the semester, your academic progress feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y3_Q10_A', 'ECE_Y3_Q10', 'A', 'Stable', 1),
('ECE_Y3_Q10_B', 'ECE_Y3_Q10', 'B', 'Mostly stable', 2),
('ECE_Y3_Q10_C', 'ECE_Y3_Q10', 'C', 'Fluctuating', 3),
('ECE_Y3_Q10_D', 'ECE_Y3_Q10', 'D', 'Declining', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- ECE YEAR 4: Systems, Projects, Integration
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q1', 'academic', 'ECE', 4, 'Projects', 'While working on a final-year project, difficulty arises mainly in:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q1_A', 'ECE_Y4_Q1', 'A', 'Defining the problem', 1),
('ECE_Y4_Q1_B', 'ECE_Y4_Q1', 'B', 'Integrating components', 2),
('ECE_Y4_Q1_C', 'ECE_Y4_Q1', 'C', 'Testing reliability', 3),
('ECE_Y4_Q1_D', 'ECE_Y4_Q1', 'D', 'Documentation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q2', 'academic', 'ECE', 4, 'Projects', 'When project outcomes don''t match expectations, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q2_A', 'ECE_Y4_Q2', 'A', 'Analyze assumptions', 1),
('ECE_Y4_Q2_B', 'ECE_Y4_Q2', 'B', 'Check implementation', 2),
('ECE_Y4_Q2_C', 'ECE_Y4_Q2', 'C', 'Adjust design', 3),
('ECE_Y4_Q2_D', 'ECE_Y4_Q2', 'D', 'Feel unsure how to proceed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q3', 'academic', 'ECE', 4, 'Projects', 'Explaining your project work is hardest when discussing:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q3_A', 'ECE_Y4_Q3', 'A', 'System architecture', 1),
('ECE_Y4_Q3_B', 'ECE_Y4_Q3', 'B', 'Design choices', 2),
('ECE_Y4_Q3_C', 'ECE_Y4_Q3', 'C', 'Results', 3),
('ECE_Y4_Q3_D', 'ECE_Y4_Q3', 'D', 'Limitations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q4', 'academic', 'ECE', 4, 'Projects', 'Multi-module systems become difficult mainly due to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q4_A', 'ECE_Y4_Q4', 'A', 'Coordination of parts', 1),
('ECE_Y4_Q4_B', 'ECE_Y4_Q4', 'B', 'Debugging interactions', 2),
('ECE_Y4_Q4_C', 'ECE_Y4_Q4', 'C', 'Tool limitations', 3),
('ECE_Y4_Q4_D', 'ECE_Y4_Q4', 'D', 'Time management', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q5', 'academic', 'ECE', 4, 'Projects', 'You feel most confident in projects when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q5_A', 'ECE_Y4_Q5', 'A', 'Theory is strong', 1),
('ECE_Y4_Q5_B', 'ECE_Y4_Q5', 'B', 'Practical trials succeed', 2),
('ECE_Y4_Q5_C', 'ECE_Y4_Q5', 'C', 'Tools are familiar', 3),
('ECE_Y4_Q5_D', 'ECE_Y4_Q5', 'D', 'Guidance is available', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q6', 'academic', 'ECE', 4, 'Projects', 'Feedback from guides helps you most when it focuses on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q6_A', 'ECE_Y4_Q6', 'A', 'Design flaws', 1),
('ECE_Y4_Q6_B', 'ECE_Y4_Q6', 'B', 'Concept clarity', 2),
('ECE_Y4_Q6_C', 'ECE_Y4_Q6', 'C', 'Execution improvements', 3),
('ECE_Y4_Q6_D', 'ECE_Y4_Q6', 'D', 'Presentation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q7', 'academic', 'ECE', 4, 'General', 'Balancing project work and academics becomes hard because of:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q7_A', 'ECE_Y4_Q7', 'A', 'Time pressure', 1),
('ECE_Y4_Q7_B', 'ECE_Y4_Q7', 'B', 'Energy levels', 2),
('ECE_Y4_Q7_C', 'ECE_Y4_Q7', 'C', 'Shifting priorities', 3),
('ECE_Y4_Q7_D', 'ECE_Y4_Q7', 'D', 'Unclear expectations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q8', 'academic', 'ECE', 4, 'General', 'During evaluations, your performance depends most on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q8_A', 'ECE_Y4_Q8', 'A', 'Preparation', 1),
('ECE_Y4_Q8_B', 'ECE_Y4_Q8', 'B', 'Stress handling', 2),
('ECE_Y4_Q8_C', 'ECE_Y4_Q8', 'C', 'Communication', 3),
('ECE_Y4_Q8_D', 'ECE_Y4_Q8', 'D', 'Familiarity with questions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q9', 'academic', 'ECE', 4, 'Projects', 'You apply classroom concepts to projects by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q9_A', 'ECE_Y4_Q9', 'A', 'Direct translation', 1),
('ECE_Y4_Q9_B', 'ECE_Y4_Q9', 'B', 'Adapting creatively', 2),
('ECE_Y4_Q9_C', 'ECE_Y4_Q9', 'C', 'Trial and error', 3),
('ECE_Y4_Q9_D', 'ECE_Y4_Q9', 'D', 'With external help', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ECE_Y4_Q10', 'academic', 'ECE', 4, 'General', 'Looking back over the year, your academic momentum was:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ECE_Y4_Q10_A', 'ECE_Y4_Q10', 'A', 'Consistent', 1),
('ECE_Y4_Q10_B', 'ECE_Y4_Q10', 'B', 'Mostly consistent', 2),
('ECE_Y4_Q10_C', 'ECE_Y4_Q10', 'C', 'Irregular', 3),
('ECE_Y4_Q10_D', 'ECE_Y4_Q10', 'D', 'Declining', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify data integrity:
--
-- Total questions for ECE
-- SELECT COUNT(*) as total_ece_questions 
-- FROM questions 
-- WHERE domain = 'academic' AND branch = 'ECE';
-- -- Expected: 40
--
-- Total options for ECE
-- SELECT COUNT(*) as total_ece_options
-- FROM question_options qo
-- INNER JOIN questions q ON qo.question_id = q.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'ECE';
-- -- Expected: 160
--
-- Options per question (should all be 4)
-- SELECT q.question_id, COUNT(qo.option_id) as option_count
-- FROM questions q
-- LEFT JOIN question_options qo ON q.question_id = qo.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'ECE'
-- GROUP BY q.question_id
-- ORDER BY q.question_id;
-- -- All should have 4 options
--
-- Questions grouped by year
-- SELECT year, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'ECE'
-- GROUP BY year
-- ORDER BY year;
-- -- Expected: Year 1: 10, Year 2: 10, Year 3: 10, Year 4: 10
--
-- Questions grouped by category
-- SELECT category, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'ECE'
-- GROUP BY category
-- ORDER BY category;
-- =====================================================

