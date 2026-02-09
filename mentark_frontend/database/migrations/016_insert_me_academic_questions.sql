-- =====================================================
-- MIGRATION 016: Insert ME Academic Questions and Options
-- Academic Question Layer - ME Years 1-4
-- =====================================================
-- 
-- This migration inserts:
-- - 40 ME academic questions (10 per year, Years 1-4)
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
-- ME YEAR 1: Maths, Physics, Engineering Graphics, Basics
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q1', 'academic', 'ME', 1, 'Mechanics', 'While solving a first-year mechanics numericals problem, where do you usually lose track?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q1_A', 'ME_Y1_Q1', 'A', 'Understanding the physical situation', 1),
('ME_Y1_Q1_B', 'ME_Y1_Q1', 'B', 'Translating it into equations', 2),
('ME_Y1_Q1_C', 'ME_Y1_Q1', 'C', 'Managing multiple steps', 3),
('ME_Y1_Q1_D', 'ME_Y1_Q1', 'D', 'Finishing calculations accurately', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q2', 'academic', 'ME', 1, 'Physics', 'During physics lectures, which part feels hardest to retain later?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q2_A', 'ME_Y1_Q2', 'A', 'Concept explanation', 1),
('ME_Y1_Q2_B', 'ME_Y1_Q2', 'B', 'Mathematical derivation', 2),
('ME_Y1_Q2_C', 'ME_Y1_Q2', 'C', 'Visualizing physical behavior', 3),
('ME_Y1_Q2_D', 'ME_Y1_Q2', 'D', 'Applying formulas in numericals', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q3', 'academic', 'ME', 1, 'Engineering Graphics', 'When working on engineering graphics drawings, what usually slows you down?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q3_A', 'ME_Y1_Q3', 'A', 'Understanding views', 1),
('ME_Y1_Q3_B', 'ME_Y1_Q3', 'B', 'Visualizing 3D from 2D', 2),
('ME_Y1_Q3_C', 'ME_Y1_Q3', 'C', 'Maintaining proportions', 3),
('ME_Y1_Q3_D', 'ME_Y1_Q3', 'D', 'Drawing speed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q4', 'academic', 'ME', 1, 'Physics', 'If your first physics solution gives a wrong answer, what do you check first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q4_A', 'ME_Y1_Q4', 'A', 'Assumptions', 1),
('ME_Y1_Q4_B', 'ME_Y1_Q4', 'B', 'Equations used', 2),
('ME_Y1_Q4_C', 'ME_Y1_Q4', 'C', 'Calculation steps', 3),
('ME_Y1_Q4_D', 'ME_Y1_Q4', 'D', 'Final substitution', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q5', 'academic', 'ME', 1, 'Mechanics', 'When revising mechanics before exams, what helps most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q5_A', 'ME_Y1_Q5', 'A', 'Re-reading theory', 1),
('ME_Y1_Q5_B', 'ME_Y1_Q5', 'B', 'Re-doing solved examples', 2),
('ME_Y1_Q5_C', 'ME_Y1_Q5', 'C', 'Solving fresh problems', 3),
('ME_Y1_Q5_D', 'ME_Y1_Q5', 'D', 'Watching explanations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q6', 'academic', 'ME', 1, 'Maths', 'While learning calculus for engineering use, you struggle most with:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q6_A', 'ME_Y1_Q6', 'A', 'Understanding concepts', 1),
('ME_Y1_Q6_B', 'ME_Y1_Q6', 'B', 'Manipulating equations', 2),
('ME_Y1_Q6_C', 'ME_Y1_Q6', 'C', 'Knowing where to apply it', 3),
('ME_Y1_Q6_D', 'ME_Y1_Q6', 'D', 'Keeping accuracy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q7', 'academic', 'ME', 1, 'Labs', 'In lab experiments, your biggest difficulty is usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q7_A', 'ME_Y1_Q7', 'A', 'Understanding the objective', 1),
('ME_Y1_Q7_B', 'ME_Y1_Q7', 'B', 'Setting up apparatus', 2),
('ME_Y1_Q7_C', 'ME_Y1_Q7', 'C', 'Interpreting results', 3),
('ME_Y1_Q7_D', 'ME_Y1_Q7', 'D', 'Writing observations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q8', 'academic', 'ME', 1, 'General', 'If a topic feels confusing early in the semester, what usually happens later?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q8_A', 'ME_Y1_Q8', 'A', 'I gradually clarify it', 1),
('ME_Y1_Q8_B', 'ME_Y1_Q8', 'B', 'It remains partly unclear', 2),
('ME_Y1_Q8_C', 'ME_Y1_Q8', 'C', 'I avoid it until exams', 3),
('ME_Y1_Q8_D', 'ME_Y1_Q8', 'D', 'I depend on memorization', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q9', 'academic', 'ME', 1, 'General', 'During problem practice sessions, what affects your progress most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q9_A', 'ME_Y1_Q9', 'A', 'Understanding concepts', 1),
('ME_Y1_Q9_B', 'ME_Y1_Q9', 'B', 'Managing steps', 2),
('ME_Y1_Q9_C', 'ME_Y1_Q9', 'C', 'Time pressure', 3),
('ME_Y1_Q9_D', 'ME_Y1_Q9', 'D', 'Distractions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y1_Q10', 'academic', 'ME', 1, 'General', 'When exams approach, your syllabus coverage feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y1_Q10_A', 'ME_Y1_Q10', 'A', 'Well paced', 1),
('ME_Y1_Q10_B', 'ME_Y1_Q10', 'B', 'Slightly rushed', 2),
('ME_Y1_Q10_C', 'ME_Y1_Q10', 'C', 'Highly uneven', 3),
('ME_Y1_Q10_D', 'ME_Y1_Q10', 'D', 'Uncertain', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- ME YEAR 2: Thermodynamics, Strength of Materials (SOM)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q1', 'academic', 'ME', 2, 'Thermodynamics', 'In thermodynamics problems, where do mistakes mostly occur?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q1_A', 'ME_Y2_Q1', 'A', 'Identifying the process', 1),
('ME_Y2_Q1_B', 'ME_Y2_Q1', 'B', 'Choosing equations', 2),
('ME_Y2_Q1_C', 'ME_Y2_Q1', 'C', 'Tracking assumptions', 3),
('ME_Y2_Q1_D', 'ME_Y2_Q1', 'D', 'Final calculations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q2', 'academic', 'ME', 2, 'Strength of Materials', 'While solving SOM problems, what feels most challenging?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q2_A', 'ME_Y2_Q2', 'A', 'Visualizing stress/strain', 1),
('ME_Y2_Q2_B', 'ME_Y2_Q2', 'B', 'Applying formulas', 2),
('ME_Y2_Q2_C', 'ME_Y2_Q2', 'C', 'Managing sign conventions', 3),
('ME_Y2_Q2_D', 'ME_Y2_Q2', 'D', 'Multi-step reasoning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q3', 'academic', 'ME', 2, 'Thermodynamics', 'When revising thermodynamics cycles, what helps most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q3_A', 'ME_Y2_Q3', 'A', 'Diagrams', 1),
('ME_Y2_Q3_B', 'ME_Y2_Q3', 'B', 'Derivations', 2),
('ME_Y2_Q3_C', 'ME_Y2_Q3', 'C', 'Numericals', 3),
('ME_Y2_Q3_D', 'ME_Y2_Q3', 'D', 'Summaries', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q4', 'academic', 'ME', 2, 'Strength of Materials', 'If your SOM answer is incorrect, what do you revisit first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q4_A', 'ME_Y2_Q4', 'A', 'Free body diagram', 1),
('ME_Y2_Q4_B', 'ME_Y2_Q4', 'B', 'Formula selection', 2),
('ME_Y2_Q4_C', 'ME_Y2_Q4', 'C', 'Units', 3),
('ME_Y2_Q4_D', 'ME_Y2_Q4', 'D', 'Arithmetic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q5', 'academic', 'ME', 2, 'Thermodynamics', 'When learning a new thermodynamics concept, your understanding improves most when you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q5_A', 'ME_Y2_Q5', 'A', 'Read theory', 1),
('ME_Y2_Q5_B', 'ME_Y2_Q5', 'B', 'Solve examples', 2),
('ME_Y2_Q5_C', 'ME_Y2_Q5', 'C', 'Apply to real systems', 3),
('ME_Y2_Q5_D', 'ME_Y2_Q5', 'D', 'Discuss with peers', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q6', 'academic', 'ME', 2, 'General', 'In numerical problem sets, what usually limits completion?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q6_A', 'ME_Y2_Q6', 'A', 'Concept clarity', 1),
('ME_Y2_Q6_B', 'ME_Y2_Q6', 'B', 'Time', 2),
('ME_Y2_Q6_C', 'ME_Y2_Q6', 'C', 'Step tracking', 3),
('ME_Y2_Q6_D', 'ME_Y2_Q6', 'D', 'Motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q7', 'academic', 'ME', 2, 'Labs', 'When lab readings differ from expected values, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q7_A', 'ME_Y2_Q7', 'A', 'Recheck setup', 1),
('ME_Y2_Q7_B', 'ME_Y2_Q7', 'B', 'Recalculate', 2),
('ME_Y2_Q7_C', 'ME_Y2_Q7', 'C', 'Question theory', 3),
('ME_Y2_Q7_D', 'ME_Y2_Q7', 'D', 'Ignore deviation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q8', 'academic', 'ME', 2, 'General', 'Before internal exams, thermodynamics preparation feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q8_A', 'ME_Y2_Q8', 'A', 'Structured', 1),
('ME_Y2_Q8_B', 'ME_Y2_Q8', 'B', 'Adequate', 2),
('ME_Y2_Q8_C', 'ME_Y2_Q8', 'C', 'Fragmented', 3),
('ME_Y2_Q8_D', 'ME_Y2_Q8', 'D', 'Uncertain', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q9', 'academic', 'ME', 2, 'General', 'If SOM concepts feel heavy mid-semester, what happens?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q9_A', 'ME_Y2_Q9', 'A', 'Gradual clarity', 1),
('ME_Y2_Q9_B', 'ME_Y2_Q9', 'B', 'Partial clarity', 2),
('ME_Y2_Q9_C', 'ME_Y2_Q9', 'C', 'Memorization', 3),
('ME_Y2_Q9_D', 'ME_Y2_Q9', 'D', 'Avoidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y2_Q10', 'academic', 'ME', 2, 'General', 'Your application of theory in numericals is best described as:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y2_Q10_A', 'ME_Y2_Q10', 'A', 'Smooth', 1),
('ME_Y2_Q10_B', 'ME_Y2_Q10', 'B', 'Mostly correct', 2),
('ME_Y2_Q10_C', 'ME_Y2_Q10', 'C', 'Inconsistent', 3),
('ME_Y2_Q10_D', 'ME_Y2_Q10', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- ME YEAR 3: Design, Manufacturing
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q1', 'academic', 'ME', 3, 'Design', 'While solving design problems, what slows you down most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q1_A', 'ME_Y3_Q1', 'A', 'Interpreting requirements', 1),
('ME_Y3_Q1_B', 'ME_Y3_Q1', 'B', 'Choosing design equations', 2),
('ME_Y3_Q1_C', 'ME_Y3_Q1', 'C', 'Checking constraints', 3),
('ME_Y3_Q1_D', 'ME_Y3_Q1', 'D', 'Iteration process', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q2', 'academic', 'ME', 3, 'Manufacturing', 'In manufacturing subjects, you understand processes best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q2_A', 'ME_Y3_Q2', 'A', 'Reading descriptions', 1),
('ME_Y3_Q2_B', 'ME_Y3_Q2', 'B', 'Seeing diagrams', 2),
('ME_Y3_Q2_C', 'ME_Y3_Q2', 'C', 'Watching process flow', 3),
('ME_Y3_Q2_D', 'ME_Y3_Q2', 'D', 'Solving numericals', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q3', 'academic', 'ME', 3, 'Manufacturing', 'When tolerances or fits confuse you, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q3_A', 'ME_Y3_Q3', 'A', 'Re-study standards', 1),
('ME_Y3_Q3_B', 'ME_Y3_Q3', 'B', 'Refer solved problems', 2),
('ME_Y3_Q3_C', 'ME_Y3_Q3', 'C', 'Memorize tables', 3),
('ME_Y3_Q3_D', 'ME_Y3_Q3', 'D', 'Skip details', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q4', 'academic', 'ME', 3, 'Design', 'If a design calculation gives unrealistic values, what do you do first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q4_A', 'ME_Y3_Q4', 'A', 'Re-check assumptions', 1),
('ME_Y3_Q4_B', 'ME_Y3_Q4', 'B', 'Re-check formula', 2),
('ME_Y3_Q4_C', 'ME_Y3_Q4', 'C', 'Re-check inputs', 3),
('ME_Y3_Q4_D', 'ME_Y3_Q4', 'D', 'Ignore and move on', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q5', 'academic', 'ME', 3, 'CAD/CAM', 'While learning CAD/CAM tools, your progress depends most on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q5_A', 'ME_Y3_Q5', 'A', 'Practice frequency', 1),
('ME_Y3_Q5_B', 'ME_Y3_Q5', 'B', 'Tool familiarity', 2),
('ME_Y3_Q5_C', 'ME_Y3_Q5', 'C', 'Interface comfort', 3),
('ME_Y3_Q5_D', 'ME_Y3_Q5', 'D', 'Guidance availability', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q6', 'academic', 'ME', 3, 'Manufacturing', 'When manufacturing theory meets lab reality, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q6_A', 'ME_Y3_Q6', 'A', 'Comfortable adjusting', 1),
('ME_Y3_Q6_B', 'ME_Y3_Q6', 'B', 'Slightly unsure', 2),
('ME_Y3_Q6_C', 'ME_Y3_Q6', 'C', 'Confused', 3),
('ME_Y3_Q6_D', 'ME_Y3_Q6', 'D', 'Disengaged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q7', 'academic', 'ME', 3, 'Projects', 'During semester projects, what usually causes delays?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q7_A', 'ME_Y3_Q7', 'A', 'Planning', 1),
('ME_Y3_Q7_B', 'ME_Y3_Q7', 'B', 'Execution', 2),
('ME_Y3_Q7_C', 'ME_Y3_Q7', 'C', 'Coordination', 3),
('ME_Y3_Q7_D', 'ME_Y3_Q7', 'D', 'Technical clarity', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q8', 'academic', 'ME', 3, 'General', 'When faculty feedback highlights flaws, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q8_A', 'ME_Y3_Q8', 'A', 'Revise immediately', 1),
('ME_Y3_Q8_B', 'ME_Y3_Q8', 'B', 'Reflect before revising', 2),
('ME_Y3_Q8_C', 'ME_Y3_Q8', 'C', 'Feel discouraged', 3),
('ME_Y3_Q8_D', 'ME_Y3_Q8', 'D', 'Ignore feedback', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q9', 'academic', 'ME', 3, 'General', 'Design subjects across semesters feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q9_A', 'ME_Y3_Q9', 'A', 'Progressively clearer', 1),
('ME_Y3_Q9_B', 'ME_Y3_Q9', 'B', 'Mostly stable', 2),
('ME_Y3_Q9_C', 'ME_Y3_Q9', 'C', 'Uneven', 3),
('ME_Y3_Q9_D', 'ME_Y3_Q9', 'D', 'Disconnected', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y3_Q10', 'academic', 'ME', 3, 'General', 'Before exams, design subjects feel manageable because:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y3_Q10_A', 'ME_Y3_Q10', 'A', 'Concepts connect well', 1),
('ME_Y3_Q10_B', 'ME_Y3_Q10', 'B', 'Practice is sufficient', 2),
('ME_Y3_Q10_C', 'ME_Y3_Q10', 'C', 'Memorization helps', 3),
('ME_Y3_Q10_D', 'ME_Y3_Q10', 'D', 'Pressure forces focus', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- ME YEAR 4: Systems, Industry, Projects
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q1', 'academic', 'ME', 4, 'Projects', 'When defending project decisions, you feel strongest explaining:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q1_A', 'ME_Y4_Q1', 'A', 'Design choices', 1),
('ME_Y4_Q1_B', 'ME_Y4_Q1', 'B', 'Calculations', 2),
('ME_Y4_Q1_C', 'ME_Y4_Q1', 'C', 'Results', 3),
('ME_Y4_Q1_D', 'ME_Y4_Q1', 'D', 'Implementation steps', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q2', 'academic', 'ME', 4, 'Projects', 'If project results differ from expectations, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q2_A', 'ME_Y4_Q2', 'A', 'Analyze causes', 1),
('ME_Y4_Q2_B', 'ME_Y4_Q2', 'B', 'Adjust parameters', 2),
('ME_Y4_Q2_C', 'ME_Y4_Q2', 'C', 'Seek guidance', 3),
('ME_Y4_Q2_D', 'ME_Y4_Q2', 'D', 'Accept deviation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q3', 'academic', 'ME', 4, 'Projects', 'While integrating multiple subsystems, the main difficulty is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q3_A', 'ME_Y4_Q3', 'A', 'Understanding interactions', 1),
('ME_Y4_Q3_B', 'ME_Y4_Q3', 'B', 'Step coordination', 2),
('ME_Y4_Q3_C', 'ME_Y4_Q3', 'C', 'Tool compatibility', 3),
('ME_Y4_Q3_D', 'ME_Y4_Q3', 'D', 'Documentation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q4', 'academic', 'ME', 4, 'Projects', 'When project timelines slip, what happens next?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q4_A', 'ME_Y4_Q4', 'A', 'Re-planning', 1),
('ME_Y4_Q4_B', 'ME_Y4_Q4', 'B', 'Working longer', 2),
('ME_Y4_Q4_C', 'ME_Y4_Q4', 'C', 'Panic', 3),
('ME_Y4_Q4_D', 'ME_Y4_Q4', 'D', 'Loss of focus', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q5', 'academic', 'ME', 4, 'General', 'Industry-oriented subjects feel challenging mainly due to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q5_A', 'ME_Y4_Q5', 'A', 'Application gaps', 1),
('ME_Y4_Q5_B', 'ME_Y4_Q5', 'B', 'Terminology', 2),
('ME_Y4_Q5_C', 'ME_Y4_Q5', 'C', 'Tool exposure', 3),
('ME_Y4_Q5_D', 'ME_Y4_Q5', 'D', 'Pace', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q6', 'academic', 'ME', 4, 'General', 'When learning new simulation or analysis software, you rely most on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q6_A', 'ME_Y4_Q6', 'A', 'Tutorials', 1),
('ME_Y4_Q6_B', 'ME_Y4_Q6', 'B', 'Practice', 2),
('ME_Y4_Q6_C', 'ME_Y4_Q6', 'C', 'Peer help', 3),
('ME_Y4_Q6_D', 'ME_Y4_Q6', 'D', 'Trial-and-error', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q7', 'academic', 'ME', 4, 'General', 'If project feedback contradicts your approach, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q7_A', 'ME_Y4_Q7', 'A', 'Re-evaluate logic', 1),
('ME_Y4_Q7_B', 'ME_Y4_Q7', 'B', 'Defend your choice', 2),
('ME_Y4_Q7_C', 'ME_Y4_Q7', 'C', 'Feel uncertain', 3),
('ME_Y4_Q7_D', 'ME_Y4_Q7', 'D', 'Defer decision', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q8', 'academic', 'ME', 4, 'General', 'During final evaluations, your technical performance feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q8_A', 'ME_Y4_Q8', 'A', 'Stable', 1),
('ME_Y4_Q8_B', 'ME_Y4_Q8', 'B', 'Slightly affected', 2),
('ME_Y4_Q8_C', 'ME_Y4_Q8', 'C', 'Inconsistent', 3),
('ME_Y4_Q8_D', 'ME_Y4_Q8', 'D', 'Highly pressured', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q9', 'academic', 'ME', 4, 'General', 'Across the final year, your learning pace feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q9_A', 'ME_Y4_Q9', 'A', 'Balanced', 1),
('ME_Y4_Q9_B', 'ME_Y4_Q9', 'B', 'Adequate', 2),
('ME_Y4_Q9_C', 'ME_Y4_Q9', 'C', 'Rushed', 3),
('ME_Y4_Q9_D', 'ME_Y4_Q9', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('ME_Y4_Q10', 'academic', 'ME', 4, 'General', 'As graduation approaches, your syllabus coverage appears:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('ME_Y4_Q10_A', 'ME_Y4_Q10', 'A', 'Well consolidated', 1),
('ME_Y4_Q10_B', 'ME_Y4_Q10', 'B', 'Mostly covered', 2),
('ME_Y4_Q10_C', 'ME_Y4_Q10', 'C', 'Patchy', 3),
('ME_Y4_Q10_D', 'ME_Y4_Q10', 'D', 'Uncertain', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify data integrity:
--
-- Total questions for ME
-- SELECT COUNT(*) as total_me_questions 
-- FROM questions 
-- WHERE domain = 'academic' AND branch = 'ME';
-- -- Expected: 40
--
-- Total options for ME
-- SELECT COUNT(*) as total_me_options
-- FROM question_options qo
-- INNER JOIN questions q ON qo.question_id = q.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'ME';
-- -- Expected: 160
--
-- Options per question (should all be 4)
-- SELECT q.question_id, COUNT(qo.option_id) as option_count
-- FROM questions q
-- LEFT JOIN question_options qo ON q.question_id = qo.question_id
-- WHERE q.domain = 'academic' AND q.branch = 'ME'
-- GROUP BY q.question_id
-- ORDER BY q.question_id;
-- -- All should have 4 options
--
-- Questions grouped by year
-- SELECT year, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'ME'
-- GROUP BY year
-- ORDER BY year;
-- -- Expected: Year 1: 10, Year 2: 10, Year 3: 10, Year 4: 10
--
-- Questions grouped by category
-- SELECT category, COUNT(*) as question_count
-- FROM questions
-- WHERE domain = 'academic' AND branch = 'ME'
-- GROUP BY category
-- ORDER BY category;
-- =====================================================

