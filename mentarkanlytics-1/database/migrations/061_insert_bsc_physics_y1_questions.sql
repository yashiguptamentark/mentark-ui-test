-- Migration: 061_insert_bsc_physics_y1_questions.sql
-- Description: Insert B.Sc Physics Year 1 diagnostic questions
-- Total Questions: 40
-- Sections: A (Identity), B (Math), C (Physics Triangle), D (Learning), E (Career), F (Financial)

-- ============================================================================
-- SECTION A: THE ORIGIN STORY (Q1-Q8)
-- ============================================================================

INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_PHYSICS_Y1_Q1', 'When you decided to pursue B.Sc Physics, how clear were you about this choice?', 'single_select', 'A', 'BSC_PHYSICS', 1, 'identity', 1),
  ('BSC_PHYSICS_Y1_Q2', 'Did you consider or attempt to get into Engineering before choosing Physics?', 'single_select', 'A', 'BSC_PHYSICS', 1, 'identity', 2),
  ('BSC_PHYSICS_Y1_Q3', 'What excites you most about physics?', 'multi_select', 'A', 'BSC_PHYSICS', 1, 'identity', 3),
  ('BSC_PHYSICS_Y1_Q4', 'When you chose Physics, how much did you know about career paths for physics graduates?', 'single_select', 'A', 'BSC_PHYSICS', 1, 'career', 4),
  ('BSC_PHYSICS_Y1_Q5', 'Who or what influenced your decision to study physics?', 'multi_select', 'A', 'BSC_PHYSICS', 1, 'identity', 5),
  ('BSC_PHYSICS_Y1_Q6', 'Now that you''re in B.Sc Physics, how do you feel about your choice?', 'single_select', 'A', 'BSC_PHYSICS', 1, 'orientation', 6),
  ('BSC_PHYSICS_Y1_Q7', 'If you could work anywhere after completing your physics education, where would it be?', 'multi_select', 'A', 'BSC_PHYSICS', 1, 'career', 7),
  ('BSC_PHYSICS_Y1_Q8', 'In high school, which aspect of physics did you enjoy most?', 'single_select', 'A', 'BSC_PHYSICS', 1, 'foundation', 8);

-- ============================================================================
-- SECTION B: THE MATH RELATIONSHIP (Q9-Q14)
-- ============================================================================

INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_PHYSICS_Y1_Q9', 'How comfortable are you with calculus (differentiation and integration)?', 'single_select', 'B', 'BSC_PHYSICS', 1, 'math', 9),
  ('BSC_PHYSICS_Y1_Q10', 'When a professor derives a long equation in class, what''s your reaction?', 'single_select', 'B', 'BSC_PHYSICS', 1, 'learning', 10),
  ('BSC_PHYSICS_Y1_Q11', 'When solving a physics problem, which describes you best?', 'single_select', 'B', 'BSC_PHYSICS', 1, 'problem_solving', 11),
  ('BSC_PHYSICS_Y1_Q12', 'How do you feel when you see a problem with heavy mathematical manipulation?', 'single_select', 'B', 'BSC_PHYSICS', 1, 'math_anxiety', 12),
  ('BSC_PHYSICS_Y1_Q13', 'How comfortable are you with algebraic manipulation and rearranging equations?', 'single_select', 'B', 'BSC_PHYSICS', 1, 'math', 13),
  ('BSC_PHYSICS_Y1_Q14', 'When physics introduces new mathematical tools (like vector calculus, differential equations), how do you adapt?', 'single_select', 'B', 'BSC_PHYSICS', 1, 'learning', 14);

-- ============================================================================
-- SECTION C: THE PHYSICS TRIANGLE (Q15-Q22)
-- ============================================================================

INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_PHYSICS_Y1_Q15', 'Which appeals to you more?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'orientation', 15),
  ('BSC_PHYSICS_Y1_Q16', 'Do you find yourself thinking about physics concepts outside of class?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'curiosity', 16),
  ('BSC_PHYSICS_Y1_Q17', 'Can you visualize abstract concepts like electric fields, magnetic flux, or wave functions?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'abstract_thinking', 17),
  ('BSC_PHYSICS_Y1_Q18', 'How do you feel about lab practicals?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'lab', 18),
  ('BSC_PHYSICS_Y1_Q19', 'When your experimental results don''t match the theoretical value, what do you do?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'lab_analysis', 19),
  ('BSC_PHYSICS_Y1_Q20', 'How confident are you handling lab equipment (multimeters, oscilloscopes, etc.)?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'lab_skills', 20),
  ('BSC_PHYSICS_Y1_Q21', 'How do you feel about analyzing experimental data (plotting graphs, calculating errors, etc.)?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'data_analysis', 21),
  ('BSC_PHYSICS_Y1_Q22', 'If you could spend a day doing physics, what would you choose?', 'single_select', 'C', 'BSC_PHYSICS', 1, 'orientation', 22);

-- ============================================================================
-- SECTION D: LEARNING & PERSISTENCE (Q23-Q28)
-- ============================================================================

INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_PHYSICS_Y1_Q23', 'When you don''t understand a concept immediately, how do you react?', 'single_select', 'D', 'BSC_PHYSICS', 1, 'resilience', 23),
  ('BSC_PHYSICS_Y1_Q24', 'When stuck on a difficult problem, how long do you typically persist before giving up?', 'single_select', 'D', 'BSC_PHYSICS', 1, 'persistence', 24),
  ('BSC_PHYSICS_Y1_Q25', 'If you perform poorly in a physics exam or lab, how do you bounce back?', 'single_select', 'D', 'BSC_PHYSICS', 1, 'resilience', 25),
  ('BSC_PHYSICS_Y1_Q26', 'Do you accept that mastering physics takes time and consistent effort?', 'single_select', 'D', 'BSC_PHYSICS', 1, 'patience', 26),
  ('BSC_PHYSICS_Y1_Q27', 'How do you prefer to study physics?', 'multi_select', 'D', 'BSC_PHYSICS', 1, 'learning_style', 27),
  ('BSC_PHYSICS_Y1_Q28', 'Beyond your textbook and class notes, what resources do you use?', 'multi_select', 'D', 'BSC_PHYSICS', 1, 'resources', 28);

-- ============================================================================
-- SECTION E: CAREER VISION (Q29-Q35)
-- ============================================================================

INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_PHYSICS_Y1_Q29', 'Do you see yourself more in research or industry?', 'single_select', 'E', 'BSC_PHYSICS', 1, 'career', 29),
  ('BSC_PHYSICS_Y1_Q30', 'Have you considered a career in teaching?', 'single_select', 'E', 'BSC_PHYSICS', 1, 'career', 30),
  ('BSC_PHYSICS_Y1_Q31', 'Are you already thinking about pursuing M.Sc after B.Sc?', 'single_select', 'E', 'BSC_PHYSICS', 1, 'career_planning', 31),
  ('BSC_PHYSICS_Y1_Q32', 'Have you considered transitioning to tech fields like Data Science or AI?', 'single_select', 'E', 'BSC_PHYSICS', 1, 'career', 32),
  ('BSC_PHYSICS_Y1_Q33', 'Which area of physics fascinates you most?', 'multi_select', 'E', 'BSC_PHYSICS', 1, 'specialization', 33),
  ('BSC_PHYSICS_Y1_Q34', 'Are you aware of research fellowships/scholarships for M.Sc and PhD students?', 'single_select', 'E', 'BSC_PHYSICS', 1, 'career_awareness', 34),
  ('BSC_PHYSICS_Y1_Q35', 'For career opportunities (research, jobs, higher studies), are you willing to relocate?', 'single_select', 'E', 'BSC_PHYSICS', 1, 'flexibility', 35);

-- ============================================================================
-- SECTION F: FINANCIAL & PRACTICAL (Q36-Q40)
-- ============================================================================

INSERT INTO questions (question_id, text, question_type, section, branch, year, domain, display_order)
VALUES 
  ('BSC_PHYSICS_Y1_Q36', 'How soon do you need to start earning after graduation?', 'single_select', 'F', 'BSC_PHYSICS', 1, 'financial', 36),
  ('BSC_PHYSICS_Y1_Q37', 'How supportive is your family of your physics education and career choice?', 'single_select', 'F', 'BSC_PHYSICS', 1, 'support', 37),
  ('BSC_PHYSICS_Y1_Q38', 'Do you have a backup career plan if physics doesn''t work out?', 'single_select', 'F', 'BSC_PHYSICS', 1, 'planning', 38),
  ('BSC_PHYSICS_Y1_Q39', 'If you had to choose between a low-paying research career you love vs a high-paying corporate job you don''t love, what would you pick?', 'single_select', 'F', 'BSC_PHYSICS', 1, 'values', 39),
  ('BSC_PHYSICS_Y1_Q40', 'Where do you see yourself 10 years from now?', 'multi_select', 'F', 'BSC_PHYSICS', 1, 'vision', 40);

-- Note: Options will be inserted in the next migration (062_map_bsc_physics_y1_options_to_signals.sql)
-- This migration only creates the question structure

