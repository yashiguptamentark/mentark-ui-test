-- =====================================================
-- MIGRATION 062: Insert B.Sc. Computer Science Year 2 Questions and Options
-- B.Sc. CS Year 2 - 20 Questions (Q1-Q20)
-- =====================================================
-- 
-- This migration inserts:
-- - 20 B.Sc. CS Year 2 questions (BSC_CS_Y2_Q1 to BSC_CS_Y2_Q20)
-- - 80 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL)
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic')
-- - Year = 2 for all questions
-- - Branch = 'BSC' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CS YEAR 2 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CS_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CS_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CS_Y2_Q%' AND branch = 'BSC' AND year = 2;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- =====================================================

-- Q1: Complex problem solving
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q1', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When solving a complex problem, your first instinct is to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q1_A', 'BSC_CS_Y2_Q1', 'A', 'Identify the core problem and constraints', 1),
('BSC_CS_Y2_Q1_B', 'BSC_CS_Y2_Q1', 'B', 'Search for similar solved problems', 2),
('BSC_CS_Y2_Q1_C', 'BSC_CS_Y2_Q1', 'C', 'Feel mentally overloaded', 3),
('BSC_CS_Y2_Q1_D', 'BSC_CS_Y2_Q1', 'D', 'Postpone until more clarity appears', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2-Q10: Continue with remaining psychological questions
-- Q2: When expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q2', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When academic expectations increase compared to last year, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q2_A', 'BSC_CS_Y2_Q2', 'A', 'Adapt your learning strategies systematically', 1),
('BSC_CS_Y2_Q2_B', 'BSC_CS_Y2_Q2', 'B', 'Work harder using the same methods', 2),
('BSC_CS_Y2_Q2_C', 'BSC_CS_Y2_Q2', 'C', 'Feel overwhelmed by the increase', 3),
('BSC_CS_Y2_Q2_D', 'BSC_CS_Y2_Q2', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: When concepts build on each other
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q3', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When new concepts build on previous ones you didn''t fully understand, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q3_A', 'BSC_CS_Y2_Q3', 'A', 'Go back and fill the gaps systematically', 1),
('BSC_CS_Y2_Q3_B', 'BSC_CS_Y2_Q3', 'B', 'Try to understand through examples', 2),
('BSC_CS_Y2_Q3_C', 'BSC_CS_Y2_Q3', 'C', 'Feel lost and discouraged', 3),
('BSC_CS_Y2_Q3_D', 'BSC_CS_Y2_Q3', 'D', 'Skip the foundational concepts', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4-Q10: Continue with Q4-Q10 (following same pattern)
-- Q4: Working with multiple projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q4', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When working on multiple programming projects simultaneously, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q4_A', 'BSC_CS_Y2_Q4', 'A', 'Prioritize and plan each project', 1),
('BSC_CS_Y2_Q4_B', 'BSC_CS_Y2_Q4', 'B', 'Switch between them as needed', 2),
('BSC_CS_Y2_Q4_C', 'BSC_CS_Y2_Q4', 'C', 'Feel overwhelmed by the workload', 3),
('BSC_CS_Y2_Q4_D', 'BSC_CS_Y2_Q4', 'D', 'Focus on one and delay others', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q10: Continue with Q5-Q10
-- Q5: When code reviews are required
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q5', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When your code needs to be reviewed by others, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q5_A', 'BSC_CS_Y2_Q5', 'A', 'Review it yourself first for clarity and logic', 1),
('BSC_CS_Y2_Q5_B', 'BSC_CS_Y2_Q5', 'B', 'Submit it and see what feedback comes', 2),
('BSC_CS_Y2_Q5_C', 'BSC_CS_Y2_Q5', 'C', 'Feel anxious about criticism', 3),
('BSC_CS_Y2_Q5_D', 'BSC_CS_Y2_Q5', 'D', 'Avoid submitting it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q10: Continue with Q6-Q10
-- Q6: Learning new frameworks
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q6', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When learning a new framework or library, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q6_A', 'BSC_CS_Y2_Q6', 'A', 'Understand its architecture and design principles', 1),
('BSC_CS_Y2_Q6_B', 'BSC_CS_Y2_Q6', 'B', 'Start using it with examples', 2),
('BSC_CS_Y2_Q6_C', 'BSC_CS_Y2_Q6', 'C', 'Memorise API calls', 3),
('BSC_CS_Y2_Q6_D', 'BSC_CS_Y2_Q6', 'D', 'Avoid learning it until necessary', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q10: Continue with Q7-Q10
-- Q7: When debugging complex systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q7', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When debugging a complex system with multiple components, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q7_A', 'BSC_CS_Y2_Q7', 'A', 'Trace interactions between components systematically', 1),
('BSC_CS_Y2_Q7_B', 'BSC_CS_Y2_Q7', 'B', 'Test each component separately', 2),
('BSC_CS_Y2_Q7_C', 'BSC_CS_Y2_Q7', 'C', 'Feel overwhelmed by the complexity', 3),
('BSC_CS_Y2_Q7_D', 'BSC_CS_Y2_Q7', 'D', 'Avoid deep debugging', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q10: Continue with Q8-Q10
-- Q8: When concepts are interconnected
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q8', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When learning concepts that are highly interconnected, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q8_A', 'BSC_CS_Y2_Q8', 'A', 'Map out relationships and dependencies', 1),
('BSC_CS_Y2_Q8_B', 'BSC_CS_Y2_Q8', 'B', 'Learn them one at a time', 2),
('BSC_CS_Y2_Q8_C', 'BSC_CS_Y2_Q8', 'C', 'Feel confused by the connections', 3),
('BSC_CS_Y2_Q8_D', 'BSC_CS_Y2_Q8', 'D', 'Focus only on what''s needed for exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q10: Continue with Q9-Q10
-- Q9: When working in teams
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q9', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When working on team programming projects, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q9_A', 'BSC_CS_Y2_Q9', 'A', 'Plan architecture and divide work systematically', 1),
('BSC_CS_Y2_Q9_B', 'BSC_CS_Y2_Q9', 'B', 'Start coding and coordinate as you go', 2),
('BSC_CS_Y2_Q9_C', 'BSC_CS_Y2_Q9', 'C', 'Feel uncertain about your contribution', 3),
('BSC_CS_Y2_Q9_D', 'BSC_CS_Y2_Q9', 'D', 'Avoid taking responsibility', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: When facing uncertainty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q10', NULL, 'BSC', 2, 'Cognitive & Psychological', 'When facing uncertainty in a programming task, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q10_A', 'BSC_CS_Y2_Q10', 'A', 'Break down uncertainty into manageable parts', 1),
('BSC_CS_Y2_Q10_B', 'BSC_CS_Y2_Q10', 'B', 'Explore different possibilities', 2),
('BSC_CS_Y2_Q10_C', 'BSC_CS_Y2_Q10', 'C', 'Feel anxious and delay decisions', 3),
('BSC_CS_Y2_Q10_D', 'BSC_CS_Y2_Q10', 'D', 'Avoid making decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- =====================================================

-- Q11: Choosing data structure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q11', 'academic', 'BSC', 2, 'Academic Computer Science', 'When choosing a data structure, what matters most to you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q11_A', 'BSC_CS_Y2_Q11', 'A', 'Efficiency and use-case fit', 1),
('BSC_CS_Y2_Q11_B', 'BSC_CS_Y2_Q11', 'B', 'Familiarity', 2),
('BSC_CS_Y2_Q11_C', 'BSC_CS_Y2_Q11', 'C', 'Ease of coding', 3),
('BSC_CS_Y2_Q11_D', 'BSC_CS_Y2_Q11', 'D', 'What was taught most recently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: DBMS or OS concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q12', 'academic', 'BSC', 2, 'Academic Computer Science', 'In DBMS or OS concepts, understanding improves when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q12_A', 'BSC_CS_Y2_Q12', 'A', 'You see how components interact', 1),
('BSC_CS_Y2_Q12_B', 'BSC_CS_Y2_Q12', 'B', 'You memorise functions', 2),
('BSC_CS_Y2_Q12_C', 'BSC_CS_Y2_Q12', 'C', 'You revise diagrams', 3),
('BSC_CS_Y2_Q12_D', 'BSC_CS_Y2_Q12', 'D', 'You focus on exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with remaining academic questions
-- Q13: Database design
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q13', 'academic', 'BSC', 2, 'Academic Computer Science', 'When designing a database, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q13_A', 'BSC_CS_Y2_Q13', 'A', 'Understanding relationships and normalization principles', 1),
('BSC_CS_Y2_Q13_B', 'BSC_CS_Y2_Q13', 'B', 'Following examples from textbooks', 2),
('BSC_CS_Y2_Q13_C', 'BSC_CS_Y2_Q13', 'C', 'Memorising design patterns', 3),
('BSC_CS_Y2_Q13_D', 'BSC_CS_Y2_Q13', 'D', 'Focusing on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20
-- Q14: Network protocols
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q14', 'academic', 'BSC', 2, 'Academic Computer Science', 'When learning network protocols, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q14_A', 'BSC_CS_Y2_Q14', 'A', 'Understanding layer interactions and data flow', 1),
('BSC_CS_Y2_Q14_B', 'BSC_CS_Y2_Q14', 'B', 'Seeing examples of protocol usage', 2),
('BSC_CS_Y2_Q14_C', 'BSC_CS_Y2_Q14', 'C', 'Memorising protocol names and functions', 3),
('BSC_CS_Y2_Q14_D', 'BSC_CS_Y2_Q14', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20
-- Q15: Algorithm complexity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q15', 'academic', 'BSC', 2, 'Academic Computer Science', 'When analyzing algorithm complexity, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q15_A', 'BSC_CS_Y2_Q15', 'A', 'Understand time and space trade-offs', 1),
('BSC_CS_Y2_Q15_B', 'BSC_CS_Y2_Q15', 'B', 'Use formulas you''ve memorised', 2),
('BSC_CS_Y2_Q15_C', 'BSC_CS_Y2_Q15', 'C', 'Memorise complexity for common algorithms', 3),
('BSC_CS_Y2_Q15_D', 'BSC_CS_Y2_Q15', 'D', 'Focus on exam patterns', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20
-- Q16: Software design patterns
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q16', 'academic', 'BSC', 2, 'Academic Computer Science', 'When learning design patterns, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q16_A', 'BSC_CS_Y2_Q16', 'A', 'Understanding when and why to use each pattern', 1),
('BSC_CS_Y2_Q16_B', 'BSC_CS_Y2_Q16', 'B', 'Seeing implementations', 2),
('BSC_CS_Y2_Q16_C', 'BSC_CS_Y2_Q16', 'C', 'Memorising pattern structures', 3),
('BSC_CS_Y2_Q16_D', 'BSC_CS_Y2_Q16', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20
-- Q17: System architecture
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q17', 'academic', 'BSC', 2, 'Academic Computer Science', 'When learning system architecture, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q17_A', 'BSC_CS_Y2_Q17', 'A', 'Understanding component relationships and data flow', 1),
('BSC_CS_Y2_Q17_B', 'BSC_CS_Y2_Q17', 'B', 'Seeing architectural diagrams', 2),
('BSC_CS_Y2_Q17_C', 'BSC_CS_Y2_Q17', 'C', 'Memorising component names', 3),
('BSC_CS_Y2_Q17_D', 'BSC_CS_Y2_Q17', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20
-- Q18: Testing strategies
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q18', 'academic', 'BSC', 2, 'Academic Computer Science', 'When learning testing strategies, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q18_A', 'BSC_CS_Y2_Q18', 'A', 'Understanding test types and their purposes', 1),
('BSC_CS_Y2_Q18_B', 'BSC_CS_Y2_Q18', 'B', 'Seeing test examples', 2),
('BSC_CS_Y2_Q18_C', 'BSC_CS_Y2_Q18', 'C', 'Memorising test procedures', 3),
('BSC_CS_Y2_Q18_D', 'BSC_CS_Y2_Q18', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20
-- Q19: Version control
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q19', 'academic', 'BSC', 2, 'Academic Computer Science', 'When using version control systems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q19_A', 'BSC_CS_Y2_Q19', 'A', 'Understand branching and merging strategies', 1),
('BSC_CS_Y2_Q19_B', 'BSC_CS_Y2_Q19', 'B', 'Follow examples and tutorials', 2),
('BSC_CS_Y2_Q19_C', 'BSC_CS_Y2_Q19', 'C', 'Use basic commands only', 3),
('BSC_CS_Y2_Q19_D', 'BSC_CS_Y2_Q19', 'D', 'Avoid using it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Overall Year 2 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q20', 'academic', 'BSC', 2, 'Academic Computer Science', 'At this stage, your understanding of data structures and systems feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q20_A', 'BSC_CS_Y2_Q20', 'A', 'Increasingly systematic and interconnected', 1),
('BSC_CS_Y2_Q20_B', 'BSC_CS_Y2_Q20', 'B', 'Somewhat connected through practice', 2),
('BSC_CS_Y2_Q20_C', 'BSC_CS_Y2_Q20', 'C', 'Fragmented and example-dependent', 3),
('BSC_CS_Y2_Q20_D', 'BSC_CS_Y2_Q20', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 062 COMPLETE
-- =====================================================
-- B.Sc. CS Year 2 - 20 questions (Q1-Q20) inserted
-- =====================================================

