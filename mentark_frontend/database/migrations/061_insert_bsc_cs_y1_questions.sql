-- =====================================================
-- MIGRATION 061: Insert B.Sc. Computer Science Year 1 Questions and Options
-- B.Sc. CS Year 1 - 20 Questions (Q1-Q20)
-- =====================================================
-- 
-- This migration inserts:
-- - 20 B.Sc. CS Year 1 questions (BSC_CS_Y1_Q1 to BSC_CS_Y1_Q20)
-- - 80 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL)
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic')
-- - Year = 1 for all questions
-- - Branch = 'BSC' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CS YEAR 1 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CS_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CS_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CS_Y1_Q%' AND branch = 'BSC' AND year = 1;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- =====================================================

-- Q1: New programming concept introduction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q1', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When introduced to a new programming concept, what helps you most initially?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q1_A', 'BSC_CS_Y1_Q1', 'A', 'Understanding the logic behind it', 1),
('BSC_CS_Y1_Q1_B', 'BSC_CS_Y1_Q1', 'B', 'Seeing worked code examples', 2),
('BSC_CS_Y1_Q1_C', 'BSC_CS_Y1_Q1', 'C', 'Memorising syntax rules', 3),
('BSC_CS_Y1_Q1_D', 'BSC_CS_Y1_Q1', 'D', 'Waiting until exams to focus on it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Code doesn't work, no clear error
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q2', NULL, 'BSC', 1, 'Cognitive & Psychological', 'If your code does not work but gives no clear error, what do you usually do?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q2_A', 'BSC_CS_Y1_Q2', 'A', 'Trace the logic step by step', 1),
('BSC_CS_Y1_Q2_B', 'BSC_CS_Y1_Q2', 'B', 'Modify parts until something works', 2),
('BSC_CS_Y1_Q2_C', 'BSC_CS_Y1_Q2', 'C', 'Feel confused and stuck', 3),
('BSC_CS_Y1_Q2_D', 'BSC_CS_Y1_Q2', 'D', 'Leave it and return later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Abstract concepts in class
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q3', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When concepts feel abstract in class, your instinct is to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q3_A', 'BSC_CS_Y1_Q3', 'A', 'Break them into smaller ideas', 1),
('BSC_CS_Y1_Q3_B', 'BSC_CS_Y1_Q3', 'B', 'Look for real-world analogies', 2),
('BSC_CS_Y1_Q3_C', 'BSC_CS_Y1_Q3', 'C', 'Doubt whether you are "cut out" for CS', 3),
('BSC_CS_Y1_Q3_D', 'BSC_CS_Y1_Q3', 'D', 'Memorise without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: When code feels overwhelming
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q4', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When a programming task feels overwhelming, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q4_A', 'BSC_CS_Y1_Q4', 'A', 'Break it into smaller tasks', 1),
('BSC_CS_Y1_Q4_B', 'BSC_CS_Y1_Q4', 'B', 'Look for similar examples', 2),
('BSC_CS_Y1_Q4_C', 'BSC_CS_Y1_Q4', 'C', 'Feel anxious and uncertain', 3),
('BSC_CS_Y1_Q4_D', 'BSC_CS_Y1_Q4', 'D', 'Postpone working on it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Learning from mistakes
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q5', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When your code has errors, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q5_A', 'BSC_CS_Y1_Q5', 'A', 'Analyze the error message systematically', 1),
('BSC_CS_Y1_Q5_B', 'BSC_CS_Y1_Q5', 'B', 'Try different fixes quickly', 2),
('BSC_CS_Y1_Q5_C', 'BSC_CS_Y1_Q5', 'C', 'Feel frustrated and discouraged', 3),
('BSC_CS_Y1_Q5_D', 'BSC_CS_Y1_Q5', 'D', 'Ask someone else to fix it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Understanding new programming languages
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q6', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When learning a new programming language, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q6_A', 'BSC_CS_Y1_Q6', 'A', 'Understanding programming concepts that apply across languages', 1),
('BSC_CS_Y1_Q6_B', 'BSC_CS_Y1_Q6', 'B', 'Learning syntax through examples', 2),
('BSC_CS_Y1_Q6_C', 'BSC_CS_Y1_Q6', 'C', 'Memorizing syntax rules', 3),
('BSC_CS_Y1_Q6_D', 'BSC_CS_Y1_Q6', 'D', 'Avoiding it until necessary', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: When concepts don't make sense
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q7', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When a programming concept doesn''t make sense initially, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q7_A', 'BSC_CS_Y1_Q7', 'A', 'Break it down and research the fundamentals', 1),
('BSC_CS_Y1_Q7_B', 'BSC_CS_Y1_Q7', 'B', 'Look for more examples', 2),
('BSC_CS_Y1_Q7_C', 'BSC_CS_Y1_Q7', 'C', 'Doubt your ability to learn programming', 3),
('BSC_CS_Y1_Q7_D', 'BSC_CS_Y1_Q7', 'D', 'Skip it and move on', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Working with complex problems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q8', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When facing a complex programming problem, your approach is to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q8_A', 'BSC_CS_Y1_Q8', 'A', 'Plan the solution structure first', 1),
('BSC_CS_Y1_Q8_B', 'BSC_CS_Y1_Q8', 'B', 'Start coding and adjust as needed', 2),
('BSC_CS_Y1_Q8_C', 'BSC_CS_Y1_Q8', 'C', 'Feel overwhelmed by complexity', 3),
('BSC_CS_Y1_Q8_D', 'BSC_CS_Y1_Q8', 'D', 'Avoid tackling it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Learning from documentation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q9', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When reading programming documentation, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q9_A', 'BSC_CS_Y1_Q9', 'A', 'Focus on understanding concepts and use cases', 1),
('BSC_CS_Y1_Q9_B', 'BSC_CS_Y1_Q9', 'B', 'Look for code examples', 2),
('BSC_CS_Y1_Q9_C', 'BSC_CS_Y1_Q9', 'C', 'Skip to syntax reference', 3),
('BSC_CS_Y1_Q9_D', 'BSC_CS_Y1_Q9', 'D', 'Avoid reading documentation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: When stuck on a problem
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q10', NULL, 'BSC', 1, 'Cognitive & Psychological', 'When you get stuck on a programming problem, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q10_A', 'BSC_CS_Y1_Q10', 'A', 'Systematically analyze what might be wrong', 1),
('BSC_CS_Y1_Q10_B', 'BSC_CS_Y1_Q10', 'B', 'Try different approaches randomly', 2),
('BSC_CS_Y1_Q10_C', 'BSC_CS_Y1_Q10', 'C', 'Feel frustrated and give up temporarily', 3),
('BSC_CS_Y1_Q10_D', 'BSC_CS_Y1_Q10', 'D', 'Leave it for later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- =====================================================

-- Q11: Learning algorithms
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q11', 'academic', 'BSC', 1, 'Academic Computer Science', 'While learning algorithms, what makes an algorithm "clear" to you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q11_A', 'BSC_CS_Y1_Q11', 'A', 'Knowing why it works', 1),
('BSC_CS_Y1_Q11_B', 'BSC_CS_Y1_Q11', 'B', 'Seeing it executed step by step', 2),
('BSC_CS_Y1_Q11_C', 'BSC_CS_Y1_Q11', 'C', 'Remembering its steps', 3),
('BSC_CS_Y1_Q11_D', 'BSC_CS_Y1_Q11', 'D', 'Practising similar questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Mathematics for CS
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q12', 'academic', 'BSC', 1, 'Academic Computer Science', 'In mathematics for CS (sets, relations, logic), you feel most comfortable when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q12_A', 'BSC_CS_Y1_Q12', 'A', 'You see how it connects to computing', 1),
('BSC_CS_Y1_Q12_B', 'BSC_CS_Y1_Q12', 'B', 'You solve many practice problems', 2),
('BSC_CS_Y1_Q12_C', 'BSC_CS_Y1_Q12', 'C', 'You memorise definitions', 3),
('BSC_CS_Y1_Q12_D', 'BSC_CS_Y1_Q12', 'D', 'You focus only on exam relevance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Data types and variables
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q13', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning about data types and variables, you understand them best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q13_A', 'BSC_CS_Y1_Q13', 'A', 'You understand how they represent and store data', 1),
('BSC_CS_Y1_Q13_B', 'BSC_CS_Y1_Q13', 'B', 'You see examples of their usage', 2),
('BSC_CS_Y1_Q13_C', 'BSC_CS_Y1_Q13', 'C', 'You memorise their names and syntax', 3),
('BSC_CS_Y1_Q13_D', 'BSC_CS_Y1_Q13', 'D', 'You focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Control structures
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q14', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning control structures (if-else, loops), you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q14_A', 'BSC_CS_Y1_Q14', 'A', 'Understanding the logic flow and decision-making', 1),
('BSC_CS_Y1_Q14_B', 'BSC_CS_Y1_Q14', 'B', 'Seeing step-by-step execution', 2),
('BSC_CS_Y1_Q14_C', 'BSC_CS_Y1_Q14', 'C', 'Memorising syntax patterns', 3),
('BSC_CS_Y1_Q14_D', 'BSC_CS_Y1_Q14', 'D', 'Practising similar problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Functions and procedures
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q15', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning functions and procedures, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q15_A', 'BSC_CS_Y1_Q15', 'A', 'Understanding their purpose and modularity', 1),
('BSC_CS_Y1_Q15_B', 'BSC_CS_Y1_Q15', 'B', 'Seeing how they are called and used', 2),
('BSC_CS_Y1_Q15_C', 'BSC_CS_Y1_Q15', 'C', 'Memorising function definitions', 3),
('BSC_CS_Y1_Q15_D', 'BSC_CS_Y1_Q15', 'D', 'Focusing on exam patterns', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Arrays and lists
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q16', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning arrays and lists, you understand them best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q16_A', 'BSC_CS_Y1_Q16', 'A', 'You see how they organize and access data', 1),
('BSC_CS_Y1_Q16_B', 'BSC_CS_Y1_Q16', 'B', 'You see examples of operations', 2),
('BSC_CS_Y1_Q16_C', 'BSC_CS_Y1_Q16', 'C', 'You memorise operations and syntax', 3),
('BSC_CS_Y1_Q16_D', 'BSC_CS_Y1_Q16', 'D', 'You practice similar problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Recursion
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q17', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning recursion, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q17_A', 'BSC_CS_Y1_Q17', 'A', 'Understanding the base case and recursive call logic', 1),
('BSC_CS_Y1_Q17_B', 'BSC_CS_Y1_Q17', 'B', 'Tracing through examples step by step', 2),
('BSC_CS_Y1_Q17_C', 'BSC_CS_Y1_Q17', 'C', 'Memorising recursive patterns', 3),
('BSC_CS_Y1_Q17_D', 'BSC_CS_Y1_Q17', 'D', 'Practising similar recursive problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Object-oriented concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q18', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning object-oriented concepts, you understand them when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q18_A', 'BSC_CS_Y1_Q18', 'A', 'You see how they model real-world entities', 1),
('BSC_CS_Y1_Q18_B', 'BSC_CS_Y1_Q18', 'B', 'You see code examples', 2),
('BSC_CS_Y1_Q18_C', 'BSC_CS_Y1_Q18', 'C', 'You memorise class definitions', 3),
('BSC_CS_Y1_Q18_D', 'BSC_CS_Y1_Q18', 'D', 'You focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: File handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q19', 'academic', 'BSC', 1, 'Academic Computer Science', 'When learning file handling, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q19_A', 'BSC_CS_Y1_Q19', 'A', 'Understanding how files store and retrieve data', 1),
('BSC_CS_Y1_Q19_B', 'BSC_CS_Y1_Q19', 'B', 'Seeing examples of file operations', 2),
('BSC_CS_Y1_Q19_C', 'BSC_CS_Y1_Q19', 'C', 'Memorising file operation syntax', 3),
('BSC_CS_Y1_Q19_D', 'BSC_CS_Y1_Q19', 'D', 'Practising file handling problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Overall programming understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q20', 'academic', 'BSC', 1, 'Academic Computer Science', 'At this stage, your understanding of programming feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q20_A', 'BSC_CS_Y1_Q20', 'A', 'Increasingly systematic and logical', 1),
('BSC_CS_Y1_Q20_B', 'BSC_CS_Y1_Q20', 'B', 'Somewhat connected through examples', 2),
('BSC_CS_Y1_Q20_C', 'BSC_CS_Y1_Q20', 'C', 'Fragmented and memorisation-based', 3),
('BSC_CS_Y1_Q20_D', 'BSC_CS_Y1_Q20', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 061 COMPLETE
-- =====================================================
-- B.Sc. CS Year 1 - 20 questions (Q1-Q20) inserted
-- =====================================================

