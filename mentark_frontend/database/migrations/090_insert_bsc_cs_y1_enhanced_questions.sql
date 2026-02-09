-- =====================================================
-- MIGRATION 090: Insert B.Sc. Computer Science Year 1 Enhanced Questions
-- B.Sc. CS Year 1 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration replaces the existing 20 questions with 40 enhanced questions
-- Focus: Computational foundation, logic-first orientation, career awareness, identity
-- Date: 2026-01-27
-- Total Questions: 40 (with multi-select where appropriate)
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CS YEAR 1 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CS_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CS_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CS_Y1_Q%' AND branch = 'BSC' AND year = 1;

-- =====================================================
-- SECTION A — IDENTITY & CHOICE (Q1–Q6)
-- =====================================================

-- Q1: When you decided to pursue B.Sc Computer Science, how clear were you? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q1', NULL, 'BSC', 1, 'Identity & Choice', 'When you decided to pursue B.Sc Computer Science, how clear were you about this choice? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q1_A', 'BSC_CS_Y1_Q1', 'A', 'Very clear - had strong interest in programming/computing', 1),
('BSC_CS_Y1_Q1_B', 'BSC_CS_Y1_Q1', 'B', 'Moderately clear - seemed like a practical choice', 2),
('BSC_CS_Y1_Q1_C', 'BSC_CS_Y1_Q1', 'C', 'Uncertain - chose it as one of the available options', 3),
('BSC_CS_Y1_Q1_D', 'BSC_CS_Y1_Q1', 'D', 'Not clear - mainly followed others or family suggestion', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Did you consider or attempt to get into Engineering before choosing B.Sc CS?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q2', NULL, 'BSC', 1, 'Identity & Choice', 'Did you consider or attempt to get into Engineering (B.Tech/B.E.) before choosing B.Sc Computer Science?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q2_A', 'BSC_CS_Y1_Q2', 'A', 'No, I directly chose B.Sc CS', 1),
('BSC_CS_Y1_Q2_B', 'BSC_CS_Y1_Q2', 'B', 'Yes, but B.Sc CS was always my preference', 2),
('BSC_CS_Y1_Q2_C', 'BSC_CS_Y1_Q2', 'C', 'Yes, B.Sc CS was a backup option', 3),
('BSC_CS_Y1_Q2_D', 'BSC_CS_Y1_Q2', 'D', 'Yes, but could not get into Engineering', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: What excites you most about computer science? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q3', NULL, 'BSC', 1, 'Identity & Choice', 'What excites you most about computer science? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q3_A', 'BSC_CS_Y1_Q3', 'A', 'Problem-solving and logical thinking', 1),
('BSC_CS_Y1_Q3_B', 'BSC_CS_Y1_Q3', 'B', 'Building applications and creating things', 2),
('BSC_CS_Y1_Q3_C', 'BSC_CS_Y1_Q3', 'C', 'Understanding how computers work', 3),
('BSC_CS_Y1_Q3_D', 'BSC_CS_Y1_Q3', 'D', 'Career opportunities and job prospects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: When you chose Computer Science, how much did you know about career paths?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q4', NULL, 'BSC', 1, 'Identity & Choice', 'When you chose Computer Science, how much did you know about career paths for CS graduates?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q4_A', 'BSC_CS_Y1_Q4', 'A', 'Had good awareness of various CS career paths', 1),
('BSC_CS_Y1_Q4_B', 'BSC_CS_Y1_Q4', 'B', 'Knew about software engineering jobs', 2),
('BSC_CS_Y1_Q4_C', 'BSC_CS_Y1_Q4', 'C', 'Had limited awareness', 3),
('BSC_CS_Y1_Q4_D', 'BSC_CS_Y1_Q4', 'D', 'Did not know much about career options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Who or what influenced your decision to study computer science? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q5', NULL, 'BSC', 1, 'Identity & Choice', 'Who or what influenced your decision to study computer science? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q5_A', 'BSC_CS_Y1_Q5', 'A', 'Personal interest in technology/programming', 1),
('BSC_CS_Y1_Q5_B', 'BSC_CS_Y1_Q5', 'B', 'Family members or friends in tech', 2),
('BSC_CS_Y1_Q5_C', 'BSC_CS_Y1_Q5', 'C', 'Career prospects and earning potential', 3),
('BSC_CS_Y1_Q5_D', 'BSC_CS_Y1_Q5', 'D', 'Did not have other preferred options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Now that you are in B.Sc CS, how do you feel about your choice?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q6', NULL, 'BSC', 1, 'Identity & Choice', 'Now that you are in B.Sc Computer Science, how do you feel about your choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q6_A', 'BSC_CS_Y1_Q6', 'A', 'Very satisfied and confident', 1),
('BSC_CS_Y1_Q6_B', 'BSC_CS_Y1_Q6', 'B', 'Mostly satisfied, still exploring', 2),
('BSC_CS_Y1_Q6_C', 'BSC_CS_Y1_Q6', 'C', 'Uncertain, wondering if it was right', 3),
('BSC_CS_Y1_Q6_D', 'BSC_CS_Y1_Q6', 'D', 'Unsatisfied, considering alternatives', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — COMPUTATIONAL FOUNDATION (Q7–Q16)
-- =====================================================

-- Q7: When introduced to a new programming concept, what helps you most initially?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q7', 'academic', 'BSC', 1, 'Computational Foundation', 'When introduced to a new programming concept, what helps you most initially?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q7_A', 'BSC_CS_Y1_Q7', 'A', 'Understanding the logic and reasoning behind it', 1),
('BSC_CS_Y1_Q7_B', 'BSC_CS_Y1_Q7', 'B', 'Seeing worked code examples', 2),
('BSC_CS_Y1_Q7_C', 'BSC_CS_Y1_Q7', 'C', 'Memorising syntax and rules', 3),
('BSC_CS_Y1_Q7_D', 'BSC_CS_Y1_Q7', 'D', 'Waiting until exams to focus on it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: If your code does not work but gives no clear error, what do you usually do?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q8', 'academic', 'BSC', 1, 'Computational Foundation', 'If your code does not work but gives no clear error, what do you usually do?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q8_A', 'BSC_CS_Y1_Q8', 'A', 'Trace the logic step by step systematically', 1),
('BSC_CS_Y1_Q8_B', 'BSC_CS_Y1_Q8', 'B', 'Modify parts until something works', 2),
('BSC_CS_Y1_Q8_C', 'BSC_CS_Y1_Q8', 'C', 'Feel confused and stuck', 3),
('BSC_CS_Y1_Q8_D', 'BSC_CS_Y1_Q8', 'D', 'Leave it and return later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: When concepts feel abstract in class, your instinct is to:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q9', 'academic', 'BSC', 1, 'Computational Foundation', 'When concepts feel abstract in class, your instinct is to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q9_A', 'BSC_CS_Y1_Q9', 'A', 'Break them into smaller, understandable ideas', 1),
('BSC_CS_Y1_Q9_B', 'BSC_CS_Y1_Q9', 'B', 'Look for real-world analogies or examples', 2),
('BSC_CS_Y1_Q9_C', 'BSC_CS_Y1_Q9', 'C', 'Doubt whether you are "cut out" for CS', 3),
('BSC_CS_Y1_Q9_D', 'BSC_CS_Y1_Q9', 'D', 'Memorise without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: When a programming task feels overwhelming, you typically: (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q10', 'academic', 'BSC', 1, 'Computational Foundation', 'When a programming task feels overwhelming, you typically: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q10_A', 'BSC_CS_Y1_Q10', 'A', 'Break it into smaller tasks and plan', 1),
('BSC_CS_Y1_Q10_B', 'BSC_CS_Y1_Q10', 'B', 'Look for similar examples or solutions', 2),
('BSC_CS_Y1_Q10_C', 'BSC_CS_Y1_Q10', 'C', 'Feel anxious and uncertain', 3),
('BSC_CS_Y1_Q10_D', 'BSC_CS_Y1_Q10', 'D', 'Postpone working on it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: When your code has errors, you usually:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q11', 'academic', 'BSC', 1, 'Computational Foundation', 'When your code has errors, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q11_A', 'BSC_CS_Y1_Q11', 'A', 'Analyze the error message systematically', 1),
('BSC_CS_Y1_Q11_B', 'BSC_CS_Y1_Q11', 'B', 'Try different fixes quickly', 2),
('BSC_CS_Y1_Q11_C', 'BSC_CS_Y1_Q11', 'C', 'Feel frustrated and discouraged', 3),
('BSC_CS_Y1_Q11_D', 'BSC_CS_Y1_Q11', 'D', 'Ask someone else to fix it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: While learning algorithms, what makes an algorithm "clear" to you?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q12', 'academic', 'BSC', 1, 'Computational Foundation', 'While learning algorithms, what makes an algorithm "clear" to you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q12_A', 'BSC_CS_Y1_Q12', 'A', 'Knowing why it works and its logic', 1),
('BSC_CS_Y1_Q12_B', 'BSC_CS_Y1_Q12', 'B', 'Seeing it executed step by step', 2),
('BSC_CS_Y1_Q12_C', 'BSC_CS_Y1_Q12', 'C', 'Remembering its steps', 3),
('BSC_CS_Y1_Q12_D', 'BSC_CS_Y1_Q12', 'D', 'Practising similar questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: In mathematics for CS (sets, relations, logic), you feel most comfortable when:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q13', 'academic', 'BSC', 1, 'Computational Foundation', 'In mathematics for CS (sets, relations, logic), you feel most comfortable when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q13_A', 'BSC_CS_Y1_Q13', 'A', 'You see how it connects to computing problems', 1),
('BSC_CS_Y1_Q13_B', 'BSC_CS_Y1_Q13', 'B', 'You solve many practice problems', 2),
('BSC_CS_Y1_Q13_C', 'BSC_CS_Y1_Q13', 'C', 'You memorise definitions and rules', 3),
('BSC_CS_Y1_Q13_D', 'BSC_CS_Y1_Q13', 'D', 'You focus only on exam relevance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: When learning data structures, you understand them best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q14', 'academic', 'BSC', 1, 'Computational Foundation', 'When learning data structures (arrays, lists, stacks, queues), you understand them best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q14_A', 'BSC_CS_Y1_Q14', 'A', 'You understand how they organize and access data', 1),
('BSC_CS_Y1_Q14_B', 'BSC_CS_Y1_Q14', 'B', 'You see examples of operations', 2),
('BSC_CS_Y1_Q14_C', 'BSC_CS_Y1_Q14', 'C', 'You memorise operations and syntax', 3),
('BSC_CS_Y1_Q14_D', 'BSC_CS_Y1_Q14', 'D', 'You practice similar problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: When learning recursion, you understand it through: (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q15', 'academic', 'BSC', 1, 'Computational Foundation', 'When learning recursion, you understand it through: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q15_A', 'BSC_CS_Y1_Q15', 'A', 'Understanding the base case and recursive call logic', 1),
('BSC_CS_Y1_Q15_B', 'BSC_CS_Y1_Q15', 'B', 'Tracing through examples step by step', 2),
('BSC_CS_Y1_Q15_C', 'BSC_CS_Y1_Q15', 'C', 'Memorising recursive patterns', 3),
('BSC_CS_Y1_Q15_D', 'BSC_CS_Y1_Q15', 'D', 'Practising similar recursive problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: When learning object-oriented concepts, you understand them when:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q16', 'academic', 'BSC', 1, 'Computational Foundation', 'When learning object-oriented concepts (classes, objects, inheritance), you understand them when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q16_A', 'BSC_CS_Y1_Q16', 'A', 'You see how they model real-world entities', 1),
('BSC_CS_Y1_Q16_B', 'BSC_CS_Y1_Q16', 'B', 'You see code examples', 2),
('BSC_CS_Y1_Q16_C', 'BSC_CS_Y1_Q16', 'C', 'You memorise class definitions', 3),
('BSC_CS_Y1_Q16_D', 'BSC_CS_Y1_Q16', 'D', 'You focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — LEARNING STYLE & COGNITIVE (Q17–Q24)
-- =====================================================

-- Q17: When learning a new programming language, you focus on:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q17', NULL, 'BSC', 1, 'Learning Style', 'When learning a new programming language, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q17_A', 'BSC_CS_Y1_Q17', 'A', 'Understanding programming concepts that apply across languages', 1),
('BSC_CS_Y1_Q17_B', 'BSC_CS_Y1_Q17', 'B', 'Learning syntax through examples', 2),
('BSC_CS_Y1_Q17_C', 'BSC_CS_Y1_Q17', 'C', 'Memorizing syntax rules', 3),
('BSC_CS_Y1_Q17_D', 'BSC_CS_Y1_Q17', 'D', 'Avoiding it until necessary', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: When a programming concept does not make sense initially, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q18', NULL, 'BSC', 1, 'Learning Style', 'When a programming concept does not make sense initially, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q18_A', 'BSC_CS_Y1_Q18', 'A', 'Break it down and research the fundamentals', 1),
('BSC_CS_Y1_Q18_B', 'BSC_CS_Y1_Q18', 'B', 'Look for more examples', 2),
('BSC_CS_Y1_Q18_C', 'BSC_CS_Y1_Q18', 'C', 'Doubt your ability to learn programming', 3),
('BSC_CS_Y1_Q18_D', 'BSC_CS_Y1_Q18', 'D', 'Skip it and move on', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: When facing a complex programming problem, your approach is to:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q19', NULL, 'BSC', 1, 'Learning Style', 'When facing a complex programming problem, your approach is to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q19_A', 'BSC_CS_Y1_Q19', 'A', 'Plan the solution structure first', 1),
('BSC_CS_Y1_Q19_B', 'BSC_CS_Y1_Q19', 'B', 'Start coding and adjust as needed', 2),
('BSC_CS_Y1_Q19_C', 'BSC_CS_Y1_Q19', 'C', 'Feel overwhelmed by complexity', 3),
('BSC_CS_Y1_Q19_D', 'BSC_CS_Y1_Q19', 'D', 'Avoid tackling it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: When reading programming documentation, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q20', NULL, 'BSC', 1, 'Learning Style', 'When reading programming documentation, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q20_A', 'BSC_CS_Y1_Q20', 'A', 'Focus on understanding concepts and use cases', 1),
('BSC_CS_Y1_Q20_B', 'BSC_CS_Y1_Q20', 'B', 'Look for code examples', 2),
('BSC_CS_Y1_Q20_C', 'BSC_CS_Y1_Q20', 'C', 'Skip to syntax reference', 3),
('BSC_CS_Y1_Q20_D', 'BSC_CS_Y1_Q20', 'D', 'Avoid reading documentation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: When you get stuck on a programming problem, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q21', NULL, 'BSC', 1, 'Learning Style', 'When you get stuck on a programming problem, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q21_A', 'BSC_CS_Y1_Q21', 'A', 'Systematically analyze what might be wrong', 1),
('BSC_CS_Y1_Q21_B', 'BSC_CS_Y1_Q21', 'B', 'Try different approaches randomly', 2),
('BSC_CS_Y1_Q21_C', 'BSC_CS_Y1_Q21', 'C', 'Feel frustrated and give up temporarily', 3),
('BSC_CS_Y1_Q21_D', 'BSC_CS_Y1_Q21', 'D', 'Leave it for later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: How do you prefer to learn new programming concepts? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q22', NULL, 'BSC', 1, 'Learning Style', 'How do you prefer to learn new programming concepts? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q22_A', 'BSC_CS_Y1_Q22', 'A', 'Through lectures and theory', 1),
('BSC_CS_Y1_Q22_B', 'BSC_CS_Y1_Q22', 'B', 'By writing code and experimenting', 2),
('BSC_CS_Y1_Q22_C', 'BSC_CS_Y1_Q22', 'C', 'By watching video tutorials', 3),
('BSC_CS_Y1_Q22_D', 'BSC_CS_Y1_Q22', 'D', 'By reading textbooks and documentation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: When working on coding assignments, your typical approach is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q23', NULL, 'BSC', 1, 'Learning Style', 'When working on coding assignments, your typical approach is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q23_A', 'BSC_CS_Y1_Q23', 'A', 'Understand requirements fully before coding', 1),
('BSC_CS_Y1_Q23_B', 'BSC_CS_Y1_Q23', 'B', 'Start coding and iterate based on feedback', 2),
('BSC_CS_Y1_Q23_C', 'BSC_CS_Y1_Q23', 'C', 'Copy similar solutions and modify', 3),
('BSC_CS_Y1_Q23_D', 'BSC_CS_Y1_Q23', 'D', 'Wait until deadline approaches', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: At this stage, your understanding of programming feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q24', NULL, 'BSC', 1, 'Learning Style', 'At this stage, your understanding of programming feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q24_A', 'BSC_CS_Y1_Q24', 'A', 'Increasingly systematic and logical', 1),
('BSC_CS_Y1_Q24_B', 'BSC_CS_Y1_Q24', 'B', 'Somewhat connected through examples', 2),
('BSC_CS_Y1_Q24_C', 'BSC_CS_Y1_Q24', 'C', 'Fragmented and memorisation-based', 3),
('BSC_CS_Y1_Q24_D', 'BSC_CS_Y1_Q24', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — PERSISTENCE & RESILIENCE (Q25–Q28)
-- =====================================================

-- Q25: When code does not work after multiple attempts, you: (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q25', NULL, 'BSC', 1, 'Persistence & Resilience', 'When code does not work after multiple attempts, you: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q25_A', 'BSC_CS_Y1_Q25', 'A', 'Take a break and return with fresh perspective', 1),
('BSC_CS_Y1_Q25_B', 'BSC_CS_Y1_Q25', 'B', 'Try a completely different approach', 2),
('BSC_CS_Y1_Q25_C', 'BSC_CS_Y1_Q25', 'C', 'Feel discouraged and want to give up', 3),
('BSC_CS_Y1_Q25_D', 'BSC_CS_Y1_Q25', 'D', 'Ask for help immediately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: When you encounter a difficult concept that you cannot grasp quickly:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q26', NULL, 'BSC', 1, 'Persistence & Resilience', 'When you encounter a difficult concept that you cannot grasp quickly:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q26_A', 'BSC_CS_Y1_Q26', 'A', 'Keep trying different approaches until it clicks', 1),
('BSC_CS_Y1_Q26_B', 'BSC_CS_Y1_Q26', 'B', 'Look for additional resources and explanations', 2),
('BSC_CS_Y1_Q26_C', 'BSC_CS_Y1_Q26', 'C', 'Feel frustrated and question your ability', 3),
('BSC_CS_Y1_Q26_D', 'BSC_CS_Y1_Q26', 'D', 'Move on and come back later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: When debugging takes longer than expected:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q27', NULL, 'BSC', 1, 'Persistence & Resilience', 'When debugging takes longer than expected:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q27_A', 'BSC_CS_Y1_Q27', 'A', 'Stay patient and methodical', 1),
('BSC_CS_Y1_Q27_B', 'BSC_CS_Y1_Q27', 'B', 'Try random fixes hoping something works', 2),
('BSC_CS_Y1_Q27_C', 'BSC_CS_Y1_Q27', 'C', 'Feel anxious and stressed', 3),
('BSC_CS_Y1_Q27_D', 'BSC_CS_Y1_Q27', 'D', 'Consider abandoning the problem', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: When facing multiple programming assignments, you: (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q28', NULL, 'BSC', 1, 'Persistence & Resilience', 'When facing multiple programming assignments, you: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q28_A', 'BSC_CS_Y1_Q28', 'A', 'Prioritize and plan systematically', 1),
('BSC_CS_Y1_Q28_B', 'BSC_CS_Y1_Q28', 'B', 'Work on whatever feels urgent', 2),
('BSC_CS_Y1_Q28_C', 'BSC_CS_Y1_Q28', 'C', 'Feel overwhelmed and paralyzed', 3),
('BSC_CS_Y1_Q28_D', 'BSC_CS_Y1_Q28', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION E — CAREER ORIENTATION (Q29–Q34)
-- =====================================================

-- Q29: If you could work in any area of computer science after graduation, what would interest you? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q29', NULL, 'BSC', 1, 'Career Orientation', 'If you could work in any area of computer science after graduation, what would interest you? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q29_A', 'BSC_CS_Y1_Q29', 'A', 'Software development / Engineering', 1),
('BSC_CS_Y1_Q29_B', 'BSC_CS_Y1_Q29', 'B', 'Research and academia', 2),
('BSC_CS_Y1_Q29_C', 'BSC_CS_Y1_Q29', 'C', 'Data science / Machine learning', 3),
('BSC_CS_Y1_Q29_D', 'BSC_CS_Y1_Q29', 'D', 'Web development / Frontend/Backend', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: What motivates you most about a career in computer science?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q30', NULL, 'BSC', 1, 'Career Orientation', 'What motivates you most about a career in computer science?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q30_A', 'BSC_CS_Y1_Q30', 'A', 'Solving interesting problems', 1),
('BSC_CS_Y1_Q30_B', 'BSC_CS_Y1_Q30', 'B', 'Building useful applications', 2),
('BSC_CS_Y1_Q30_C', 'BSC_CS_Y1_Q30', 'C', 'High salary and job security', 3),
('BSC_CS_Y1_Q30_D', 'BSC_CS_Y1_Q30', 'D', 'Innovation and cutting-edge technology', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: Have you considered pursuing higher studies (M.Sc, M.Tech, or research) after B.Sc CS?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q31', NULL, 'BSC', 1, 'Career Orientation', 'Have you considered pursuing higher studies (M.Sc, M.Tech, or research) after B.Sc CS?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q31_A', 'BSC_CS_Y1_Q31', 'A', 'Yes, definitely planning for higher studies', 1),
('BSC_CS_Y1_Q31_B', 'BSC_CS_Y1_Q31', 'B', 'Maybe, still exploring options', 2),
('BSC_CS_Y1_Q31_C', 'BSC_CS_Y1_Q31', 'C', 'Not sure yet', 3),
('BSC_CS_Y1_Q31_D', 'BSC_CS_Y1_Q31', 'D', 'No, planning to work after graduation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: How interested are you in research vs industry work?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q32', NULL, 'BSC', 1, 'Career Orientation', 'How interested are you in research vs industry work?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q32_A', 'BSC_CS_Y1_Q32', 'A', 'Very interested in research', 1),
('BSC_CS_Y1_Q32_B', 'BSC_CS_Y1_Q32', 'B', 'Interested in both research and industry', 2),
('BSC_CS_Y1_Q32_C', 'BSC_CS_Y1_Q32', 'C', 'More interested in industry work', 3),
('BSC_CS_Y1_Q32_D', 'BSC_CS_Y1_Q32', 'D', 'Not sure about the difference', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Have you started learning any programming languages or technologies outside of coursework?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q33', NULL, 'BSC', 1, 'Career Orientation', 'Have you started learning any programming languages or technologies outside of coursework?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q33_A', 'BSC_CS_Y1_Q33', 'A', 'Yes, actively learning multiple technologies', 1),
('BSC_CS_Y1_Q33_B', 'BSC_CS_Y1_Q33', 'B', 'Yes, learning one or two things', 2),
('BSC_CS_Y1_Q33_C', 'BSC_CS_Y1_Q33', 'C', 'No, but planning to start', 3),
('BSC_CS_Y1_Q33_D', 'BSC_CS_Y1_Q33', 'D', 'No, focusing only on coursework', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: When you think about your future in computer science, you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q34', NULL, 'BSC', 1, 'Career Orientation', 'When you think about your future in computer science, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q34_A', 'BSC_CS_Y1_Q34', 'A', 'Excited and optimistic', 1),
('BSC_CS_Y1_Q34_B', 'BSC_CS_Y1_Q34', 'B', 'Cautiously optimistic', 2),
('BSC_CS_Y1_Q34_C', 'BSC_CS_Y1_Q34', 'C', 'Uncertain and anxious', 3),
('BSC_CS_Y1_Q34_D', 'BSC_CS_Y1_Q34', 'D', 'Not sure yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION F — FINANCIAL & PRACTICAL (Q35–Q38)
-- =====================================================

-- Q35: How important is financial stability in your career planning? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q35', NULL, 'BSC', 1, 'Financial & Practical', 'How important is financial stability in your career planning? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q35_A', 'BSC_CS_Y1_Q35', 'A', 'Very important - need to support family soon', 1),
('BSC_CS_Y1_Q35_B', 'BSC_CS_Y1_Q35', 'B', 'Important but not the only factor', 2),
('BSC_CS_Y1_Q35_C', 'BSC_CS_Y1_Q35', 'C', 'Moderately important', 3),
('BSC_CS_Y1_Q35_D', 'BSC_CS_Y1_Q35', 'D', 'Can prioritize other things for now', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: How flexible are you about working location after graduation?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q36', NULL, 'BSC', 1, 'Financial & Practical', 'How flexible are you about working location after graduation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q36_A', 'BSC_CS_Y1_Q36', 'A', 'Very flexible - willing to relocate anywhere', 1),
('BSC_CS_Y1_Q36_B', 'BSC_CS_Y1_Q36', 'B', 'Flexible within India', 2),
('BSC_CS_Y1_Q36_C', 'BSC_CS_Y1_Q36', 'C', 'Prefer to stay in current city/region', 3),
('BSC_CS_Y1_Q36_D', 'BSC_CS_Y1_Q36', 'D', 'Need to stay close to family', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: How much support do you have from family for pursuing CS and potentially higher studies?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q37', NULL, 'BSC', 1, 'Financial & Practical', 'How much support do you have from family for pursuing CS and potentially higher studies?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q37_A', 'BSC_CS_Y1_Q37', 'A', 'Very strong support', 1),
('BSC_CS_Y1_Q37_B', 'BSC_CS_Y1_Q37', 'B', 'Moderate support', 2),
('BSC_CS_Y1_Q37_C', 'BSC_CS_Y1_Q37', 'C', 'Limited support', 3),
('BSC_CS_Y1_Q37_D', 'BSC_CS_Y1_Q37', 'D', 'Pressure to earn soon', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Do you have access to a computer and internet for coding practice at home?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q38', NULL, 'BSC', 1, 'Financial & Practical', 'Do you have access to a computer and internet for coding practice at home?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q38_A', 'BSC_CS_Y1_Q38', 'A', 'Yes, good computer and reliable internet', 1),
('BSC_CS_Y1_Q38_B', 'BSC_CS_Y1_Q38', 'B', 'Yes, but limited or shared access', 2),
('BSC_CS_Y1_Q38_C', 'BSC_CS_Y1_Q38', 'C', 'Limited access, rely on college labs', 3),
('BSC_CS_Y1_Q38_D', 'BSC_CS_Y1_Q38', 'D', 'No reliable access at home', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION G — CONFIDENCE & SELF-PERCEPTION (Q39–Q40)
-- =====================================================

-- Q39: How confident do you feel about your programming abilities compared to your peers?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q39', NULL, 'BSC', 1, 'Confidence & Self-Perception', 'How confident do you feel about your programming abilities compared to your peers?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q39_A', 'BSC_CS_Y1_Q39', 'A', 'Very confident - feel ahead of most peers', 1),
('BSC_CS_Y1_Q39_B', 'BSC_CS_Y1_Q39', 'B', 'Moderately confident - on par with peers', 2),
('BSC_CS_Y1_Q39_C', 'BSC_CS_Y1_Q39', 'C', 'Less confident - feel behind many peers', 3),
('BSC_CS_Y1_Q39_D', 'BSC_CS_Y1_Q39', 'D', 'Not confident - struggle significantly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: When you see classmates solving problems quickly while you struggle, you: (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y1_Q40', NULL, 'BSC', 1, 'Confidence & Self-Perception', 'When you see classmates solving problems quickly while you struggle, you: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y1_Q40_A', 'BSC_CS_Y1_Q40', 'A', 'Try to learn from their approach', 1),
('BSC_CS_Y1_Q40_B', 'BSC_CS_Y1_Q40', 'B', 'Feel motivated to improve', 2),
('BSC_CS_Y1_Q40_C', 'BSC_CS_Y1_Q40', 'C', 'Feel discouraged and doubt yourself', 3),
('BSC_CS_Y1_Q40_D', 'BSC_CS_Y1_Q40', 'D', 'Avoid comparing and focus on your pace', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 090 COMPLETE
-- =====================================================
-- B.Sc. CS Year 1 - 40 questions (Q1-Q40) inserted
-- Multi-select questions: Q1, Q3, Q5, Q10, Q15, Q22, Q25, Q28, Q29, Q35, Q40 (11 questions)
-- =====================================================







