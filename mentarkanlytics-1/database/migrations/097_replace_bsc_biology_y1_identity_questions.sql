-- Migration: 097_replace_bsc_biology_y1_identity_questions.sql
-- Description: Replace generic psychological questions (Q1-Q8) with Biology-specific identity questions
-- Adds multi-select support for identity questions
-- Based on Physics Y1 structure but tailored for Biology

-- ============================================================================
-- SECTION A: THE ORIGIN STORY (Q1-Q8) - Biology-Specific Identity Questions
-- ============================================================================

-- Delete old generic psychological questions Q1-Q8 and their options
DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y1_Q[1-8]_%';
DELETE FROM question_options WHERE question_id IN ('BSC_BIO_Y1_Q1', 'BSC_BIO_Y1_Q2', 'BSC_BIO_Y1_Q3', 'BSC_BIO_Y1_Q4', 'BSC_BIO_Y1_Q5', 'BSC_BIO_Y1_Q6', 'BSC_BIO_Y1_Q7', 'BSC_BIO_Y1_Q8');
DELETE FROM questions WHERE question_id IN ('BSC_BIO_Y1_Q1', 'BSC_BIO_Y1_Q2', 'BSC_BIO_Y1_Q3', 'BSC_BIO_Y1_Q4', 'BSC_BIO_Y1_Q5', 'BSC_BIO_Y1_Q6', 'BSC_BIO_Y1_Q7', 'BSC_BIO_Y1_Q8') AND branch = 'BSC_BIO' AND year = 1;

-- Q1: Choice Clarity
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q1', 'When you decided to pursue B.Sc Biology, how clear were you about this choice?', 'single_select', 'A', 'BSC_BIO', 1, 'identity', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q1_A', 'BSC_BIO_Y1_Q1', 'A', 'Very clear - Biology was always my passion', 1),
  ('BSC_BIO_Y1_Q1_B', 'BSC_BIO_Y1_Q1', 'B', 'Somewhat clear - I knew I liked biology but wasn''t sure about career paths', 2),
  ('BSC_BIO_Y1_Q1_C', 'BSC_BIO_Y1_Q1', 'C', 'Unclear - I chose it as a backup or because it seemed safe', 3),
  ('BSC_BIO_Y1_Q1_D', 'BSC_BIO_Y1_Q1', 'D', 'Very unclear - I''m still exploring if this is right for me', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q2: Medical/Professional Backup
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q2', 'Did you consider or attempt to get into Medical/Professional courses (MBBS, BDS, B.Pharm, etc.) before choosing Biology?', 'single_select', 'A', 'BSC_BIO', 1, 'identity', 2)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q2_A', 'BSC_BIO_Y1_Q2', 'A', 'Yes, I attempted but didn''t get in - Biology is my backup', 1),
  ('BSC_BIO_Y1_Q2_B', 'BSC_BIO_Y1_Q2', 'B', 'I considered it but chose Biology because I prefer research/teaching', 2),
  ('BSC_BIO_Y1_Q2_C', 'BSC_BIO_Y1_Q2', 'C', 'No, Biology was always my first choice', 3),
  ('BSC_BIO_Y1_Q2_D', 'BSC_BIO_Y1_Q2', 'D', 'I''m still planning to attempt medical/professional courses later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q3: What excites you about Biology (MULTI-SELECT)
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q3', 'What excites you most about biology? (Select all that apply)', 'multi_select', 'A', 'BSC_BIO', 1, 'identity', 3)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q3_A', 'BSC_BIO_Y1_Q3', 'A', 'Understanding how living organisms work at cellular/molecular level', 1),
  ('BSC_BIO_Y1_Q3_B', 'BSC_BIO_Y1_Q3', 'B', 'Exploring biodiversity and the variety of life forms', 2),
  ('BSC_BIO_Y1_Q3_C', 'BSC_BIO_Y1_Q3', 'C', 'Lab work - microscopy, experiments, and hands-on research', 3),
  ('BSC_BIO_Y1_Q3_D', 'BSC_BIO_Y1_Q3', 'D', 'Solving biological problems and understanding complex systems', 4),
  ('BSC_BIO_Y1_Q3_E', 'BSC_BIO_Y1_Q3', 'E', 'The potential to contribute to medicine, conservation, or biotechnology', 5),
  ('BSC_BIO_Y1_Q3_F', 'BSC_BIO_Y1_Q3', 'F', 'Teaching and sharing biological knowledge with others', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q4: Career Awareness
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q4', 'When you chose Biology, how much did you know about career paths for biology graduates?', 'single_select', 'A', 'BSC_BIO', 1, 'career', 4)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q4_A', 'BSC_BIO_Y1_Q4', 'A', 'Very aware - I researched research, teaching, industry, and other paths', 1),
  ('BSC_BIO_Y1_Q4_B', 'BSC_BIO_Y1_Q4', 'B', 'Somewhat aware - I know about research and teaching but not much else', 2),
  ('BSC_BIO_Y1_Q4_C', 'BSC_BIO_Y1_Q4', 'C', 'Not very aware - I assumed it leads to medical school or research only', 3),
  ('BSC_BIO_Y1_Q4_D', 'BSC_BIO_Y1_Q4', 'D', 'Very unaware - I''m still exploring what biology graduates can do', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q5: Influences on Decision (MULTI-SELECT)
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q5', 'Who or what influenced your decision to study biology? (Select all that apply)', 'multi_select', 'A', 'BSC_BIO', 1, 'identity', 5)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q5_A', 'BSC_BIO_Y1_Q5', 'A', 'Family members (parents, siblings) in medical/biology fields', 1),
  ('BSC_BIO_Y1_Q5_B', 'BSC_BIO_Y1_Q5', 'B', 'High school biology teacher or mentor', 2),
  ('BSC_BIO_Y1_Q5_C', 'BSC_BIO_Y1_Q5', 'C', 'Personal interest in nature, animals, or living systems', 3),
  ('BSC_BIO_Y1_Q5_D', 'BSC_BIO_Y1_Q5', 'D', 'Documentaries, books, or media about biology/nature', 4),
  ('BSC_BIO_Y1_Q5_E', 'BSC_BIO_Y1_Q5', 'E', 'Career prospects (research, teaching, industry)', 5),
  ('BSC_BIO_Y1_Q5_F', 'BSC_BIO_Y1_Q5', 'F', 'It seemed like a safe or practical choice', 6),
  ('BSC_BIO_Y1_Q5_G', 'BSC_BIO_Y1_Q5', 'G', 'I didn''t get into my preferred course, so chose Biology', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q6: Current Feelings About Choice
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q6', 'Now that you''re in B.Sc Biology, how do you feel about your choice?', 'single_select', 'A', 'BSC_BIO', 1, 'orientation', 6)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q6_A', 'BSC_BIO_Y1_Q6', 'A', 'Very confident - This is exactly what I want to do', 1),
  ('BSC_BIO_Y1_Q6_B', 'BSC_BIO_Y1_Q6', 'B', 'Somewhat confident - I like it but have some doubts', 2),
  ('BSC_BIO_Y1_Q6_C', 'BSC_BIO_Y1_Q6', 'C', 'Uncertain - I''m not sure if this is the right path', 3),
  ('BSC_BIO_Y1_Q6_D', 'BSC_BIO_Y1_Q6', 'D', 'Regretful - I wish I had chosen something else', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q7: Ideal Work Environment (MULTI-SELECT)
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q7', 'If you could work anywhere after completing your biology education, where would it be? (Select all that apply)', 'multi_select', 'A', 'BSC_BIO', 1, 'career', 7)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q7_A', 'BSC_BIO_Y1_Q7', 'A', 'Research laboratories (universities, research institutes)', 1),
  ('BSC_BIO_Y1_Q7_B', 'BSC_BIO_Y1_Q7', 'B', 'Biotechnology/pharmaceutical companies', 2),
  ('BSC_BIO_Y1_Q7_C', 'BSC_BIO_Y1_Q7', 'C', 'Hospitals or clinical settings', 3),
  ('BSC_BIO_Y1_Q7_D', 'BSC_BIO_Y1_Q7', 'D', 'Educational institutions (teaching)', 4),
  ('BSC_BIO_Y1_Q7_E', 'BSC_BIO_Y1_Q7', 'E', 'Wildlife/conservation organizations', 5),
  ('BSC_BIO_Y1_Q7_F', 'BSC_BIO_Y1_Q7', 'F', 'Government agencies (agriculture, environment, health)', 6),
  ('BSC_BIO_Y1_Q7_G', 'BSC_BIO_Y1_Q7', 'G', 'International research organizations abroad', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Q8: High School Biology Interest
INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_BIO_Y1_Q8', 'In high school, which aspect of biology did you enjoy most?', 'single_select', 'A', 'BSC_BIO', 1, 'foundation', 8)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, question_type = EXCLUDED.question_type, section = EXCLUDED.section, domain = EXCLUDED.domain, display_order = EXCLUDED.display_order;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
  ('BSC_BIO_Y1_Q8_A', 'BSC_BIO_Y1_Q8', 'A', 'Cell biology and molecular processes', 1),
  ('BSC_BIO_Y1_Q8_B', 'BSC_BIO_Y1_Q8', 'B', 'Plant and animal diversity (taxonomy, classification)', 2),
  ('BSC_BIO_Y1_Q8_C', 'BSC_BIO_Y1_Q8', 'C', 'Human physiology and anatomy', 3),
  ('BSC_BIO_Y1_Q8_D', 'BSC_BIO_Y1_Q8', 'D', 'Ecology and environmental biology', 4),
  ('BSC_BIO_Y1_Q8_E', 'BSC_BIO_Y1_Q8', 'E', 'Genetics and heredity', 5),
  ('BSC_BIO_Y1_Q8_F', 'BSC_BIO_Y1_Q8', 'F', 'Lab practicals and experiments', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text, display_order = EXCLUDED.display_order;

-- Note: Signal mappings for these questions will be added in a separate migration
-- This migration only creates the question structure with multi-select support

