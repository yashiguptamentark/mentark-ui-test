-- Migration: 101_replace_bsc_biology_y2_identity_questions.sql
-- Description: Replace generic cognitive/psychological questions (Q1-Q8) with Biology Y2-specific identity questions
-- Adds multi-select support for identity questions
-- Focus: Specialization clarity, M.Sc planning, competitive exam planning, research vs industry preference

-- ============================================================================
-- DELETE EXISTING Q1-Q8 FOR BSC_BIO_Y2
-- ============================================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y2_Q[1-8]_%';
DELETE FROM question_options WHERE question_id IN ('BSC_BIO_Y2_Q1', 'BSC_BIO_Y2_Q2', 'BSC_BIO_Y2_Q3', 'BSC_BIO_Y2_Q4', 'BSC_BIO_Y2_Q5', 'BSC_BIO_Y2_Q6', 'BSC_BIO_Y2_Q7', 'BSC_BIO_Y2_Q8');
DELETE FROM questions WHERE question_id IN ('BSC_BIO_Y2_Q1', 'BSC_BIO_Y2_Q2', 'BSC_BIO_Y2_Q3', 'BSC_BIO_Y2_Q4', 'BSC_BIO_Y2_Q5', 'BSC_BIO_Y2_Q6', 'BSC_BIO_Y2_Q7', 'BSC_BIO_Y2_Q8') AND branch = 'BSC_BIO' AND year = 2;

-- ============================================================================
-- Q1: Specialization Clarity
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q1', 'How clear are you about your specialization area in biology?', 'Identity & Specialization', 'BSC_BIO', 2, 'psychological', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q1_A', 'BSC_BIO_Y2_Q1', 'A', 'Very clear - I know exactly which specialization interests me (Molecular Biology, Genetics, Ecology, Microbiology, etc.)', 1),
('BSC_BIO_Y2_Q1_B', 'BSC_BIO_Y2_Q1', 'B', 'Somewhat clear - I have a preference but still exploring options', 2),
('BSC_BIO_Y2_Q1_C', 'BSC_BIO_Y2_Q1', 'C', 'Unclear - I like biology but haven''t found a specific area yet', 3),
('BSC_BIO_Y2_Q1_D', 'BSC_BIO_Y2_Q1', 'D', 'Very unclear - I''m reconsidering if biology is right for me', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q2: M.Sc Consideration
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q2', 'Are you considering M.Sc after B.Sc?', 'Career Planning', 'BSC_BIO', 2, 'career', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q2_A', 'BSC_BIO_Y2_Q2', 'A', 'Yes, definitely - M.Sc is part of my plan', 1),
('BSC_BIO_Y2_Q2_B', 'BSC_BIO_Y2_Q2', 'B', 'Maybe - I''m considering it but not sure', 2),
('BSC_BIO_Y2_Q2_C', 'BSC_BIO_Y2_Q2', 'C', 'Probably not - I plan to look for jobs after B.Sc', 3),
('BSC_BIO_Y2_Q2_D', 'BSC_BIO_Y2_Q2', 'D', 'No - I want to pivot to a different field', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q3: Competitive Exam Planning (MULTI-SELECT)
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q3', 'Which competitive exams are you planning to take? (Select all that apply)', 'Career Planning', 'BSC_BIO', 2, 'career', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q3_A', 'BSC_BIO_Y2_Q3', 'A', 'GATE Life Sciences (for M.Tech/PhD at IITs)', 1),
('BSC_BIO_Y2_Q3_B', 'BSC_BIO_Y2_Q3', 'B', 'CSIR-NET (for PhD fellowship: ₹31k/month)', 2),
('BSC_BIO_Y2_Q3_C', 'BSC_BIO_Y2_Q3', 'C', 'JAM Biology (for M.Sc at IITs)', 3),
('BSC_BIO_Y2_Q3_D', 'BSC_BIO_Y2_Q3', 'D', 'IISER/IISc entrance (integrated PhD)', 4),
('BSC_BIO_Y2_Q3_E', 'BSC_BIO_Y2_Q3', 'E', 'TIFR/NIMHANS/BARC entrance (research institutes)', 5),
('BSC_BIO_Y2_Q3_F', 'BSC_BIO_Y2_Q3', 'F', 'None - Not planning to take any competitive exams', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q4: Research vs Industry Preference (MULTI-SELECT)
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q4', 'What excites you more about biology now? (Select all that apply)', 'Career Orientation', 'BSC_BIO', 2, 'psychological', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q4_A', 'BSC_BIO_Y2_Q4', 'A', 'Academic research - discovering new biology, publishing papers', 1),
('BSC_BIO_Y2_Q4_B', 'BSC_BIO_Y2_Q4', 'B', 'Industry R&D - applied biology, product development, biotechnology', 2),
('BSC_BIO_Y2_Q4_C', 'BSC_BIO_Y2_Q4', 'C', 'Teaching - sharing biology knowledge with students', 3),
('BSC_BIO_Y2_Q4_D', 'BSC_BIO_Y2_Q4', 'D', 'Bioinformatics/Data Science - combining biology with coding', 4),
('BSC_BIO_Y2_Q4_E', 'BSC_BIO_Y2_Q4', 'E', 'Medical/Healthcare applications - diagnostics, pharmaceuticals', 5),
('BSC_BIO_Y2_Q4_F', 'BSC_BIO_Y2_Q4', 'F', 'Environmental/Conservation - ecology, biodiversity, climate', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q5: Research Internships/Projects
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q5', 'Have you done any research internships or projects?', 'Research Experience', 'BSC_BIO', 2, 'academic', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q5_A', 'BSC_BIO_Y2_Q5', 'A', 'Yes, I''ve done multiple research internships/projects', 1),
('BSC_BIO_Y2_Q5_B', 'BSC_BIO_Y2_Q5', 'B', 'Yes, I''ve done one research internship/project', 2),
('BSC_BIO_Y2_Q5_C', 'BSC_BIO_Y2_Q5', 'C', 'Not yet, but I''m planning to do one soon', 3),
('BSC_BIO_Y2_Q5_D', 'BSC_BIO_Y2_Q5', 'D', 'No, and I''m not planning to do research internships', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q6: Advanced Lab Techniques Comfort
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q6', 'How comfortable are you with advanced lab techniques (PCR, gel electrophoresis, sequencing, etc.)?', 'Academic Foundation', 'BSC_BIO', 2, 'academic', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q6_A', 'BSC_BIO_Y2_Q6', 'A', 'Very comfortable - I''ve used these techniques multiple times', 1),
('BSC_BIO_Y2_Q6_B', 'BSC_BIO_Y2_Q6', 'B', 'Somewhat comfortable - I''ve used them a few times in labs', 2),
('BSC_BIO_Y2_Q6_C', 'BSC_BIO_Y2_Q6', 'C', 'Not very comfortable - I''ve only seen them demonstrated', 3),
('BSC_BIO_Y2_Q6_D', 'BSC_BIO_Y2_Q6', 'D', 'Not comfortable - I haven''t learned these techniques yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q7: Tech Pivot Consideration (MULTI-SELECT)
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q7', 'Are you considering a pivot to tech/data science? (Select all that apply)', 'Career Pivot', 'BSC_BIO', 2, 'career', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q7_A', 'BSC_BIO_Y2_Q7', 'A', 'Yes, I''m actively learning coding/bioinformatics for a pivot', 1),
('BSC_BIO_Y2_Q7_B', 'BSC_BIO_Y2_Q7', 'B', 'Maybe - I''m interested but haven''t started yet', 2),
('BSC_BIO_Y2_Q7_C', 'BSC_BIO_Y2_Q7', 'C', 'No, I want to stay in pure biology/research', 3),
('BSC_BIO_Y2_Q7_D', 'BSC_BIO_Y2_Q7', 'D', 'I want to combine biology with tech (bioinformatics)', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- ============================================================================
-- Q8: Primary Goal After B.Sc
-- ============================================================================

INSERT INTO questions (question_id, text, category, branch, year, domain, version) VALUES
('BSC_BIO_Y2_Q8', 'What''s your primary goal after B.Sc?', 'Career Planning', 'BSC_BIO', 2, 'career', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, domain = EXCLUDED.domain;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q8_A', 'BSC_BIO_Y2_Q8', 'A', 'M.Sc in Biology specialization → PhD → Research/Academia', 1),
('BSC_BIO_Y2_Q8_B', 'BSC_BIO_Y2_Q8', 'B', 'M.Sc/M.Tech in Biotechnology → Industry R&D job', 2),
('BSC_BIO_Y2_Q8_C', 'BSC_BIO_Y2_Q8', 'C', 'Job directly after B.Sc (industry/teaching/healthcare)', 3),
('BSC_BIO_Y2_Q8_D', 'BSC_BIO_Y2_Q8', 'D', 'Unsure - Still exploring my options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;







