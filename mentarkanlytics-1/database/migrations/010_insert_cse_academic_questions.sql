-- =====================================================
-- MIGRATION 010: Insert CSE Academic Questions and Options
-- Academic Question Layer - CSE Years 1-4
-- =====================================================
-- 
-- This migration inserts:
-- - 40 CSE academic questions (10 per year, Years 1-4)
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
-- CSE YEAR 1: Programming Basics / Maths / Physics
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q1', 'academic', 'CSE', 1, 'Programming Basics', 'While solving a basic programming problem, your code runs but produces incorrect output. What do you usually check first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q1_A', 'CSE_Y1_Q1', 'A', 'Syntax rules', 1),
('CSE_Y1_Q1_B', 'CSE_Y1_Q1', 'B', 'Logical flow of steps', 2),
('CSE_Y1_Q1_C', 'CSE_Y1_Q1', 'C', 'Input format', 3),
('CSE_Y1_Q1_D', 'CSE_Y1_Q1', 'D', 'Compiler settings', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q2', 'academic', 'CSE', 1, 'Maths', 'You are introduced to a new mathematical concept used in programming. What slows you down most initially?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q2_A', 'CSE_Y1_Q2', 'A', 'Understanding symbols', 1),
('CSE_Y1_Q2_B', 'CSE_Y1_Q2', 'B', 'Connecting it to code', 2),
('CSE_Y1_Q2_C', 'CSE_Y1_Q2', 'C', 'Remembering formulas', 3),
('CSE_Y1_Q2_D', 'CSE_Y1_Q2', 'D', 'Applying it numerically', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q3', 'academic', 'CSE', 1, 'Programming Basics', 'When learning loops for the first time, what helps you understand them better?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q3_A', 'CSE_Y1_Q3', 'A', 'Writing multiple examples', 1),
('CSE_Y1_Q3_B', 'CSE_Y1_Q3', 'B', 'Visual flow diagrams', 2),
('CSE_Y1_Q3_C', 'CSE_Y1_Q3', 'C', 'Memorizing syntax', 3),
('CSE_Y1_Q3_D', 'CSE_Y1_Q3', 'D', 'Watching solved demos', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q4', 'academic', 'CSE', 1, 'Programming Basics', 'While debugging simple code, where do you usually spend the most time?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q4_A', 'CSE_Y1_Q4', 'A', 'Finding syntax errors', 1),
('CSE_Y1_Q4_B', 'CSE_Y1_Q4', 'B', 'Tracing execution order', 2),
('CSE_Y1_Q4_C', 'CSE_Y1_Q4', 'C', 'Rerunning the program', 3),
('CSE_Y1_Q4_D', 'CSE_Y1_Q4', 'D', 'Asking peers', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q5', 'academic', 'CSE', 1, 'Physics', 'In physics problem-solving, which step feels hardest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q5_A', 'CSE_Y1_Q5', 'A', 'Understanding the concept', 1),
('CSE_Y1_Q5_B', 'CSE_Y1_Q5', 'B', 'Choosing equations', 2),
('CSE_Y1_Q5_C', 'CSE_Y1_Q5', 'C', 'Substituting values', 3),
('CSE_Y1_Q5_D', 'CSE_Y1_Q5', 'D', 'Calculating results', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q6', 'academic', 'CSE', 1, 'Programming Basics', 'When learning programming syntax, how do you usually improve?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q6_A', 'CSE_Y1_Q6', 'A', 'Rewriting code', 1),
('CSE_Y1_Q6_B', 'CSE_Y1_Q6', 'B', 'Reading documentation', 2),
('CSE_Y1_Q6_C', 'CSE_Y1_Q6', 'C', 'Practicing similar problems', 3),
('CSE_Y1_Q6_D', 'CSE_Y1_Q6', 'D', 'Revising notes', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q7', 'academic', 'CSE', 1, 'Programming Basics', 'When a concept is taught in class but applied differently in labs, you usually feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q7_A', 'CSE_Y1_Q7', 'A', 'Comfortable adapting', 1),
('CSE_Y1_Q7_B', 'CSE_Y1_Q7', 'B', 'Slightly confused', 2),
('CSE_Y1_Q7_C', 'CSE_Y1_Q7', 'C', 'Dependent on examples', 3),
('CSE_Y1_Q7_D', 'CSE_Y1_Q7', 'D', 'Unsure how to proceed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q8', 'academic', 'CSE', 1, 'General', 'While working on assignments weekly, your progress feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q8_A', 'CSE_Y1_Q8', 'A', 'Steady', 1),
('CSE_Y1_Q8_B', 'CSE_Y1_Q8', 'B', 'Uneven', 2),
('CSE_Y1_Q8_C', 'CSE_Y1_Q8', 'C', 'Last-minute driven', 3),
('CSE_Y1_Q8_D', 'CSE_Y1_Q8', 'D', 'Frequently stalled', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q9', 'academic', 'CSE', 1, 'Maths', 'If a math or logic problem takes longer than expected, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q9_A', 'CSE_Y1_Q9', 'A', 'Persist until solved', 1),
('CSE_Y1_Q9_B', 'CSE_Y1_Q9', 'B', 'Take a short break', 2),
('CSE_Y1_Q9_C', 'CSE_Y1_Q9', 'C', 'Skip temporarily', 3),
('CSE_Y1_Q9_D', 'CSE_Y1_Q9', 'D', 'Leave it unfinished', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y1_Q10', 'academic', 'CSE', 1, 'General', 'During exams, what affects your performance most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y1_Q10_A', 'CSE_Y1_Q10', 'A', 'Time pressure', 1),
('CSE_Y1_Q10_B', 'CSE_Y1_Q10', 'B', 'Concept recall', 2),
('CSE_Y1_Q10_C', 'CSE_Y1_Q10', 'C', 'Calculation speed', 3),
('CSE_Y1_Q10_D', 'CSE_Y1_Q10', 'D', 'Stress handling', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- CSE YEAR 2: DSA / OOP / Discrete Math
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q1', 'academic', 'CSE', 2, 'DSA', 'While solving a DSA problem, what part is hardest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q1_A', 'CSE_Y2_Q1', 'A', 'Understanding the problem', 1),
('CSE_Y2_Q1_B', 'CSE_Y2_Q1', 'B', 'Choosing data structure', 2),
('CSE_Y2_Q1_C', 'CSE_Y2_Q1', 'C', 'Implementing logic', 3),
('CSE_Y2_Q1_D', 'CSE_Y2_Q1', 'D', 'Optimizing solution', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q2', 'academic', 'CSE', 2, 'OOP', 'When implementing OOP concepts, what usually causes errors?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q2_A', 'CSE_Y2_Q2', 'A', 'Class structure', 1),
('CSE_Y2_Q2_B', 'CSE_Y2_Q2', 'B', 'Object interaction', 2),
('CSE_Y2_Q2_C', 'CSE_Y2_Q2', 'C', 'Syntax usage', 3),
('CSE_Y2_Q2_D', 'CSE_Y2_Q2', 'D', 'Inheritance logic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q3', 'academic', 'CSE', 2, 'Discrete Math', 'In discrete math problems, where do mistakes occur most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q3_A', 'CSE_Y2_Q3', 'A', 'Interpreting conditions', 1),
('CSE_Y2_Q3_B', 'CSE_Y2_Q3', 'B', 'Logical steps', 2),
('CSE_Y2_Q3_C', 'CSE_Y2_Q3', 'C', 'Final conclusion', 3),
('CSE_Y2_Q3_D', 'CSE_Y2_Q3', 'D', 'Notation handling', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q4', 'academic', 'CSE', 2, 'DSA', 'If your solution works for some cases but fails others, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q4_A', 'CSE_Y2_Q4', 'A', 'Check edge cases', 1),
('CSE_Y2_Q4_B', 'CSE_Y2_Q4', 'B', 'Rewrite logic', 2),
('CSE_Y2_Q4_C', 'CSE_Y2_Q4', 'C', 'Compare with examples', 3),
('CSE_Y2_Q4_D', 'CSE_Y2_Q4', 'D', 'Retry execution', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q5', 'academic', 'CSE', 2, 'DSA', 'When learning a new data structure, what helps most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q5_A', 'CSE_Y2_Q5', 'A', 'Visualizing structure', 1),
('CSE_Y2_Q5_B', 'CSE_Y2_Q5', 'B', 'Coding from scratch', 2),
('CSE_Y2_Q5_C', 'CSE_Y2_Q5', 'C', 'Reading theory', 3),
('CSE_Y2_Q5_D', 'CSE_Y2_Q5', 'D', 'Solved problems', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q6', 'academic', 'CSE', 2, 'DSA', 'While debugging recursive code, what is most challenging?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q6_A', 'CSE_Y2_Q6', 'A', 'Base conditions', 1),
('CSE_Y2_Q6_B', 'CSE_Y2_Q6', 'B', 'Call stack tracking', 2),
('CSE_Y2_Q6_C', 'CSE_Y2_Q6', 'C', 'Syntax', 3),
('CSE_Y2_Q6_D', 'CSE_Y2_Q6', 'D', 'Input handling', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q7', 'academic', 'CSE', 2, 'General', 'If feedback is given on a wrong solution, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q7_A', 'CSE_Y2_Q7', 'A', 'Modify approach', 1),
('CSE_Y2_Q7_B', 'CSE_Y2_Q7', 'B', 'Just fix error', 2),
('CSE_Y2_Q7_C', 'CSE_Y2_Q7', 'C', 'Reattempt later', 3),
('CSE_Y2_Q7_D', 'CSE_Y2_Q7', 'D', 'Ignore feedback', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q8', 'academic', 'CSE', 2, 'Maths', 'How comfortable are you applying math concepts inside algorithms?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q8_A', 'CSE_Y2_Q8', 'A', 'Very comfortable', 1),
('CSE_Y2_Q8_B', 'CSE_Y2_Q8', 'B', 'Somewhat', 2),
('CSE_Y2_Q8_C', 'CSE_Y2_Q8', 'C', 'Occasionally unsure', 3),
('CSE_Y2_Q8_D', 'CSE_Y2_Q8', 'D', 'Very unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q9', 'academic', 'CSE', 2, 'General', 'When concepts from multiple subjects combine, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q9_A', 'CSE_Y2_Q9', 'A', 'Confident', 1),
('CSE_Y2_Q9_B', 'CSE_Y2_Q9', 'B', 'Cautious', 2),
('CSE_Y2_Q9_C', 'CSE_Y2_Q9', 'C', 'Overloaded', 3),
('CSE_Y2_Q9_D', 'CSE_Y2_Q9', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y2_Q10', 'academic', 'CSE', 2, 'DSA', 'During semester, your DSA practice pattern is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y2_Q10_A', 'CSE_Y2_Q10', 'A', 'Consistent', 1),
('CSE_Y2_Q10_B', 'CSE_Y2_Q10', 'B', 'Topic-wise bursts', 2),
('CSE_Y2_Q10_C', 'CSE_Y2_Q10', 'C', 'Before exams', 3),
('CSE_Y2_Q10_D', 'CSE_Y2_Q10', 'D', 'Irregular', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- CSE YEAR 3: OS / DBMS / CN
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q1', 'academic', 'CSE', 3, 'OS', 'When learning OS scheduling, what causes confusion?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q1_A', 'CSE_Y3_Q1', 'A', 'Process flow', 1),
('CSE_Y3_Q1_B', 'CSE_Y3_Q1', 'B', 'Algorithm comparison', 2),
('CSE_Y3_Q1_C', 'CSE_Y3_Q1', 'C', 'Implementation logic', 3),
('CSE_Y3_Q1_D', 'CSE_Y3_Q1', 'D', 'Terminology', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q2', 'academic', 'CSE', 3, 'DBMS', 'In DBMS queries, errors usually arise from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q2_A', 'CSE_Y3_Q2', 'A', 'Syntax', 1),
('CSE_Y3_Q2_B', 'CSE_Y3_Q2', 'B', 'Join logic', 2),
('CSE_Y3_Q2_C', 'CSE_Y3_Q2', 'C', 'Table design', 3),
('CSE_Y3_Q2_D', 'CSE_Y3_Q2', 'D', 'Constraints', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q3', 'academic', 'CSE', 3, 'CN', 'When concepts span multiple layers (CN/OS), you find it hard to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q3_A', 'CSE_Y3_Q3', 'A', 'Relate components', 1),
('CSE_Y3_Q3_B', 'CSE_Y3_Q3', 'B', 'Memorize terms', 2),
('CSE_Y3_Q3_C', 'CSE_Y3_Q3', 'C', 'Solve numericals', 3),
('CSE_Y3_Q3_D', 'CSE_Y3_Q3', 'D', 'Recall definitions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q4', 'academic', 'CSE', 3, 'CN', 'If network concepts behave differently in simulations, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q4_A', 'CSE_Y3_Q4', 'A', 'Recheck theory', 1),
('CSE_Y3_Q4_B', 'CSE_Y3_Q4', 'B', 'Adjust assumptions', 2),
('CSE_Y3_Q4_C', 'CSE_Y3_Q4', 'C', 'Retry simulation', 3),
('CSE_Y3_Q4_D', 'CSE_Y3_Q4', 'D', 'Feel confused', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q5', 'academic', 'CSE', 3, 'General', 'When answering conceptual interview-style questions, you struggle with:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q5_A', 'CSE_Y3_Q5', 'A', 'Explanation flow', 1),
('CSE_Y3_Q5_B', 'CSE_Y3_Q5', 'B', 'Concept recall', 2),
('CSE_Y3_Q5_C', 'CSE_Y3_Q5', 'C', 'Confidence', 3),
('CSE_Y3_Q5_D', 'CSE_Y3_Q5', 'D', 'Time', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q6', 'academic', 'CSE', 3, 'General', 'When solving multi-layer problems, what breaks first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q6_A', 'CSE_Y3_Q6', 'A', 'Step tracking', 1),
('CSE_Y3_Q6_B', 'CSE_Y3_Q6', 'B', 'Concept clarity', 2),
('CSE_Y3_Q6_C', 'CSE_Y3_Q6', 'C', 'Focus', 3),
('CSE_Y3_Q6_D', 'CSE_Y3_Q6', 'D', 'Accuracy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q7', 'academic', 'CSE', 3, 'General', 'If a concept is unclear after class, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q7_A', 'CSE_Y3_Q7', 'A', 'Refer textbooks', 1),
('CSE_Y3_Q7_B', 'CSE_Y3_Q7', 'B', 'Search resources', 2),
('CSE_Y3_Q7_C', 'CSE_Y3_Q7', 'C', 'Ask peers', 3),
('CSE_Y3_Q7_D', 'CSE_Y3_Q7', 'D', 'Skip temporarily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q8', 'academic', 'CSE', 3, 'General', 'During labs, tool usage feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q8_A', 'CSE_Y3_Q8', 'A', 'Natural', 1),
('CSE_Y3_Q8_B', 'CSE_Y3_Q8', 'B', 'Manageable', 2),
('CSE_Y3_Q8_C', 'CSE_Y3_Q8', 'C', 'Confusing', 3),
('CSE_Y3_Q8_D', 'CSE_Y3_Q8', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q9', 'academic', 'CSE', 3, 'General', 'If your solution differs from expected output, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q9_A', 'CSE_Y3_Q9', 'A', 'Trace execution', 1),
('CSE_Y3_Q9_B', 'CSE_Y3_Q9', 'B', 'Compare answers', 2),
('CSE_Y3_Q9_C', 'CSE_Y3_Q9', 'C', 'Retry blindly', 3),
('CSE_Y3_Q9_D', 'CSE_Y3_Q9', 'D', 'Give up', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y3_Q10', 'academic', 'CSE', 3, 'General', 'Across the semester, your OS/DBMS progress feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y3_Q10_A', 'CSE_Y3_Q10', 'A', 'Balanced', 1),
('CSE_Y3_Q10_B', 'CSE_Y3_Q10', 'B', 'Uneven', 2),
('CSE_Y3_Q10_C', 'CSE_Y3_Q10', 'C', 'Rushed', 3),
('CSE_Y3_Q10_D', 'CSE_Y3_Q10', 'D', 'Incomplete', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- CSE YEAR 4: Systems / Projects / Interviews
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q1', 'academic', 'CSE', 4, 'Projects', 'When defending your project, which part is hardest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q1_A', 'CSE_Y4_Q1', 'A', 'Design decisions', 1),
('CSE_Y4_Q1_B', 'CSE_Y4_Q1', 'B', 'Implementation details', 2),
('CSE_Y4_Q1_C', 'CSE_Y4_Q1', 'C', 'Performance metrics', 3),
('CSE_Y4_Q1_D', 'CSE_Y4_Q1', 'D', 'Real-world relevance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q2', 'academic', 'CSE', 4, 'Systems', 'If asked to modify an existing system, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q2_A', 'CSE_Y4_Q2', 'A', 'Analyze structure first', 1),
('CSE_Y4_Q2_B', 'CSE_Y4_Q2', 'B', 'Change incrementally', 2),
('CSE_Y4_Q2_C', 'CSE_Y4_Q2', 'C', 'Experiment directly', 3),
('CSE_Y4_Q2_D', 'CSE_Y4_Q2', 'D', 'Feel hesitant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q3', 'academic', 'CSE', 4, 'Projects', 'When projects grow complex, what becomes difficult?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q3_A', 'CSE_Y4_Q3', 'A', 'Maintaining consistency', 1),
('CSE_Y4_Q3_B', 'CSE_Y4_Q3', 'B', 'Debugging errors', 2),
('CSE_Y4_Q3_C', 'CSE_Y4_Q3', 'C', 'Understanding flow', 3),
('CSE_Y4_Q3_D', 'CSE_Y4_Q3', 'D', 'Tool handling', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q4', 'academic', 'CSE', 4, 'Interviews', 'During interviews, pressure mainly affects your:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q4_A', 'CSE_Y4_Q4', 'A', 'Logical flow', 1),
('CSE_Y4_Q4_B', 'CSE_Y4_Q4', 'B', 'Recall', 2),
('CSE_Y4_Q4_C', 'CSE_Y4_Q4', 'C', 'Communication', 3),
('CSE_Y4_Q4_D', 'CSE_Y4_Q4', 'D', 'Speed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q5', 'academic', 'CSE', 4, 'General', 'If feedback points to a weak area, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q5_A', 'CSE_Y4_Q5', 'A', 'Work on it', 1),
('CSE_Y4_Q5_B', 'CSE_Y4_Q5', 'B', 'Delay improvement', 2),
('CSE_Y4_Q5_C', 'CSE_Y4_Q5', 'C', 'Avoid topic', 3),
('CSE_Y4_Q5_D', 'CSE_Y4_Q5', 'D', 'Feel demotivated', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q6', 'academic', 'CSE', 4, 'Projects', 'When applying theory in projects, what is hardest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q6_A', 'CSE_Y4_Q6', 'A', 'Mapping concepts', 1),
('CSE_Y4_Q6_B', 'CSE_Y4_Q6', 'B', 'Choosing tools', 2),
('CSE_Y4_Q6_C', 'CSE_Y4_Q6', 'C', 'Implementation', 3),
('CSE_Y4_Q6_D', 'CSE_Y4_Q6', 'D', 'Testing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q7', 'academic', 'CSE', 4, 'Systems', 'If a system bug appears late, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q7_A', 'CSE_Y4_Q7', 'A', 'Trace root cause', 1),
('CSE_Y4_Q7_B', 'CSE_Y4_Q7', 'B', 'Patch quickly', 2),
('CSE_Y4_Q7_C', 'CSE_Y4_Q7', 'C', 'Seek help', 3),
('CSE_Y4_Q7_D', 'CSE_Y4_Q7', 'D', 'Panic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q8', 'academic', 'CSE', 4, 'General', 'Your familiarity with development tools feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q8_A', 'CSE_Y4_Q8', 'A', 'Confident', 1),
('CSE_Y4_Q8_B', 'CSE_Y4_Q8', 'B', 'Adequate', 2),
('CSE_Y4_Q8_C', 'CSE_Y4_Q8', 'C', 'Limited', 3),
('CSE_Y4_Q8_D', 'CSE_Y4_Q8', 'D', 'Minimal', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q9', 'academic', 'CSE', 4, 'Projects', 'When managing project timelines, your execution is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q9_A', 'CSE_Y4_Q9', 'A', 'Steady', 1),
('CSE_Y4_Q9_B', 'CSE_Y4_Q9', 'B', 'Phase-wise', 2),
('CSE_Y4_Q9_C', 'CSE_Y4_Q9', 'C', 'Deadline-driven', 3),
('CSE_Y4_Q9_D', 'CSE_Y4_Q9', 'D', 'Unstable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('CSE_Y4_Q10', 'academic', 'CSE', 4, 'General', 'Across final year, your learning pace is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('CSE_Y4_Q10_A', 'CSE_Y4_Q10', 'A', 'Consistent', 1),
('CSE_Y4_Q10_B', 'CSE_Y4_Q10', 'B', 'Slightly slowed', 2),
('CSE_Y4_Q10_C', 'CSE_Y4_Q10', 'C', 'Uneven', 3),
('CSE_Y4_Q10_D', 'CSE_Y4_Q10', 'D', 'Very slow', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify data integrity:
--
-- Total questions for CSE
-- SELECT COUNT(*) as total_cse_questions 
-- FROM questions 
-- WHERE domain = 'academic' AND branch = 'CSE';
-- -- Expected: 40
--
-- Total options for CSE
-- SELECT COUNT(*) as total_cse_options
-- FROM question_options qo
-- INNER JOIN questions q ON qo.question_id = q.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'CSE';
-- -- Expected: 160
--
-- Options per question (should all be 4)
-- SELECT q.question_id, COUNT(qo.option_id) as option_count
-- FROM questions q
-- LEFT JOIN question_options qo ON q.question_id = qo.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'CSE'
-- GROUP BY q.question_id
-- ORDER BY q.question_id;
-- -- All should have 4 options
--
-- Questions grouped by year
-- SELECT year, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'CSE'
-- GROUP BY year
-- ORDER BY year;
-- -- Expected: Year 1: 10, Year 2: 10, Year 3: 10, Year 4: 10
--
-- Questions grouped by category
-- SELECT category, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'CSE'
-- GROUP BY category
-- ORDER BY category;
-- =====================================================

