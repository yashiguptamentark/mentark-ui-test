-- =====================================================
-- MIGRATION 071: Insert B.Sc. Mathematics Year 1 Questions and Options
-- B.Sc. Mathematics Year 1 - 20 Questions (Q1-Q20)
-- =====================================================
-- 
-- This migration inserts:
-- - 20 B.Sc. Mathematics Year 1 questions (BSC_MATH_Y1_Q1 to BSC_MATH_Y1_Q20)
-- - 80 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL)
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic')
-- - Year = 1 for all questions
-- - Branch = 'MATH' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. Mathematics YEAR 1 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_MATH_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_MATH_Y1_Q%' AND branch = 'MATH' AND year = 1;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- =====================================================

-- Q1: New abstract mathematical concept
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q1', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When you encounter a new mathematical concept that feels abstract, what helps you most initially?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q1_A', 'BSC_MATH_Y1_Q1', 'A', 'Understanding the logical idea behind it', 1),
('BSC_MATH_Y1_Q1_B', 'BSC_MATH_Y1_Q1', 'B', 'Seeing solved examples', 2),
('BSC_MATH_Y1_Q1_C', 'BSC_MATH_Y1_Q1', 'C', 'Memorising definitions or formulas', 3),
('BSC_MATH_Y1_Q1_D', 'BSC_MATH_Y1_Q1', 'D', 'Waiting until revision time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Proof not immediately understood
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q2', NULL, 'MATH', 1, 'Cognitive & Psychological', 'If a proof is presented in class and you do not follow it immediately, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q2_A', 'BSC_MATH_Y1_Q2', 'A', 'Go through each logical step slowly', 1),
('BSC_MATH_Y1_Q2_B', 'BSC_MATH_Y1_Q2', 'B', 'Look for a simpler explanation', 2),
('BSC_MATH_Y1_Q2_C', 'BSC_MATH_Y1_Q2', 'C', 'Feel doubtful about your ability', 3),
('BSC_MATH_Y1_Q2_D', 'BSC_MATH_Y1_Q2', 'D', 'Skip the proof for later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Dense mathematical notation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q3', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When mathematical notation becomes dense, you tend to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q3_A', 'BSC_MATH_Y1_Q3', 'A', 'Rewrite it in simpler logical form', 1),
('BSC_MATH_Y1_Q3_B', 'BSC_MATH_Y1_Q3', 'B', 'Refer to examples', 2),
('BSC_MATH_Y1_Q3_C', 'BSC_MATH_Y1_Q3', 'C', 'Feel mentally overloaded', 3),
('BSC_MATH_Y1_Q3_D', 'BSC_MATH_Y1_Q3', 'D', 'Memorise symbols without clarity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Abstraction anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q4', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When abstract mathematical concepts feel overwhelming, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q4_A', 'BSC_MATH_Y1_Q4', 'A', 'Break them down into smaller logical components', 1),
('BSC_MATH_Y1_Q4_B', 'BSC_MATH_Y1_Q4', 'B', 'Look for concrete examples or analogies', 2),
('BSC_MATH_Y1_Q4_C', 'BSC_MATH_Y1_Q4', 'C', 'Feel anxious and uncertain', 3),
('BSC_MATH_Y1_Q4_D', 'BSC_MATH_Y1_Q4', 'D', 'Postpone engaging with them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Effort sustainment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q5', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When working on mathematical problems takes longer than expected, your mental state usually becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q5_A', 'BSC_MATH_Y1_Q5', 'A', 'More focused and determined', 1),
('BSC_MATH_Y1_Q5_B', 'BSC_MATH_Y1_Q5', 'B', 'Slightly scattered but still engaged', 2),
('BSC_MATH_Y1_Q5_C', 'BSC_MATH_Y1_Q5', 'C', 'Frustrated and distracted', 3),
('BSC_MATH_Y1_Q5_D', 'BSC_MATH_Y1_Q5', 'D', 'Avoidant and demotivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Uncertainty tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q6', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When you are unsure about a mathematical approach, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q6_A', 'BSC_MATH_Y1_Q6', 'A', 'Explore different logical paths systematically', 1),
('BSC_MATH_Y1_Q6_B', 'BSC_MATH_Y1_Q6', 'B', 'Try a few approaches and see what works', 2),
('BSC_MATH_Y1_Q6_C', 'BSC_MATH_Y1_Q6', 'C', 'Feel uncertain and doubt your reasoning', 3),
('BSC_MATH_Y1_Q6_D', 'BSC_MATH_Y1_Q6', 'D', 'Avoid making a decision until forced', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q7', NULL, 'MATH', 1, 'Cognitive & Psychological', 'If you do not understand a mathematical concept immediately, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q7_A', 'BSC_MATH_Y1_Q7', 'A', 'Break it down patiently and logically', 1),
('BSC_MATH_Y1_Q7_B', 'BSC_MATH_Y1_Q7', 'B', 'Search for alternate explanations or resources', 2),
('BSC_MATH_Y1_Q7_C', 'BSC_MATH_Y1_Q7', 'C', 'Doubt your ability to understand it', 3),
('BSC_MATH_Y1_Q7_D', 'BSC_MATH_Y1_Q7', 'D', 'Skip it temporarily', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Recovery from difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q8', NULL, 'MATH', 1, 'Cognitive & Psychological', 'After struggling with a difficult mathematical problem, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q8_A', 'BSC_MATH_Y1_Q8', 'A', 'Reflect on what you learned and try again', 1),
('BSC_MATH_Y1_Q8_B', 'BSC_MATH_Y1_Q8', 'B', 'Take a break and return with fresh perspective', 2),
('BSC_MATH_Y1_Q8_C', 'BSC_MATH_Y1_Q8', 'C', 'Feel discouraged and avoid similar problems', 3),
('BSC_MATH_Y1_Q8_D', 'BSC_MATH_Y1_Q8', 'D', 'Move on to easier problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Decision-making under ambiguity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q9', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When facing multiple possible mathematical approaches, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q9_A', 'BSC_MATH_Y1_Q9', 'A', 'Analyze which approach is most logically sound', 1),
('BSC_MATH_Y1_Q9_B', 'BSC_MATH_Y1_Q9', 'B', 'Try the approach you are most familiar with', 2),
('BSC_MATH_Y1_Q9_C', 'BSC_MATH_Y1_Q9', 'C', 'Feel paralyzed by the choice', 3),
('BSC_MATH_Y1_Q9_D', 'BSC_MATH_Y1_Q9', 'D', 'Delay choosing until you have more information', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Focus maintenance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q10', NULL, 'MATH', 1, 'Cognitive & Psychological', 'When studying mathematics for extended periods, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q10_A', 'BSC_MATH_Y1_Q10', 'A', 'Maintaining logical consistency throughout', 1),
('BSC_MATH_Y1_Q10_B', 'BSC_MATH_Y1_Q10', 'B', 'Managing the volume of information', 2),
('BSC_MATH_Y1_Q10_C', 'BSC_MATH_Y1_Q10', 'C', 'Mental fatigue and loss of concentration', 3),
('BSC_MATH_Y1_Q10_D', 'BSC_MATH_Y1_Q10', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- =====================================================

-- Q11: Calculus concepts clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q11', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When learning calculus concepts, clarity comes most when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q11_A', 'BSC_MATH_Y1_Q11', 'A', 'You understand why the method works', 1),
('BSC_MATH_Y1_Q11_B', 'BSC_MATH_Y1_Q11', 'B', 'You practice many problems', 2),
('BSC_MATH_Y1_Q11_C', 'BSC_MATH_Y1_Q11', 'C', 'You memorise formulas', 3),
('BSC_MATH_Y1_Q11_D', 'BSC_MATH_Y1_Q11', 'D', 'You revise repeatedly before exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Linear algebra comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q12', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'In linear algebra, you feel most comfortable when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q12_A', 'BSC_MATH_Y1_Q12', 'A', 'You see how concepts relate structurally', 1),
('BSC_MATH_Y1_Q12_B', 'BSC_MATH_Y1_Q12', 'B', 'You solve numerical examples', 2),
('BSC_MATH_Y1_Q12_C', 'BSC_MATH_Y1_Q12', 'C', 'You memorise methods', 3),
('BSC_MATH_Y1_Q12_D', 'BSC_MATH_Y1_Q12', 'D', 'You follow solved models', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Sets and relations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q13', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When studying sets and relations, understanding comes easiest when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q13_A', 'BSC_MATH_Y1_Q13', 'A', 'You understand the logical structure and properties', 1),
('BSC_MATH_Y1_Q13_B', 'BSC_MATH_Y1_Q13', 'B', 'You work through many examples', 2),
('BSC_MATH_Y1_Q13_C', 'BSC_MATH_Y1_Q13', 'C', 'You memorise definitions and theorems', 3),
('BSC_MATH_Y1_Q13_D', 'BSC_MATH_Y1_Q13', 'D', 'You focus on exam-relevant problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Functions understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q14', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When learning about functions, clarity emerges when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q14_A', 'BSC_MATH_Y1_Q14', 'A', 'You understand the conceptual relationship between domain and range', 1),
('BSC_MATH_Y1_Q14_B', 'BSC_MATH_Y1_Q14', 'B', 'You graph and visualize functions', 2),
('BSC_MATH_Y1_Q14_C', 'BSC_MATH_Y1_Q14', 'C', 'You memorize function types and their properties', 3),
('BSC_MATH_Y1_Q14_D', 'BSC_MATH_Y1_Q14', 'D', 'You practice problems repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Proof initiation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q15', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When first learning to write proofs, you approach them by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q15_A', 'BSC_MATH_Y1_Q15', 'A', 'Understanding the logical structure step by step', 1),
('BSC_MATH_Y1_Q15_B', 'BSC_MATH_Y1_Q15', 'B', 'Following similar proof patterns from examples', 2),
('BSC_MATH_Y1_Q15_C', 'BSC_MATH_Y1_Q15', 'C', 'Memorizing proof templates', 3),
('BSC_MATH_Y1_Q15_D', 'BSC_MATH_Y1_Q15', 'D', 'Avoiding proofs and focusing on computation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Mathematical reasoning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q16', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When solving mathematical problems, you prefer to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q16_A', 'BSC_MATH_Y1_Q16', 'A', 'Reason through the problem logically from first principles', 1),
('BSC_MATH_Y1_Q16_B', 'BSC_MATH_Y1_Q16', 'B', 'Use methods you have seen work before', 2),
('BSC_MATH_Y1_Q16_C', 'BSC_MATH_Y1_Q16', 'C', 'Apply formulas directly', 3),
('BSC_MATH_Y1_Q16_D', 'BSC_MATH_Y1_Q16', 'D', 'Try different approaches until something works', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Abstract vs concrete
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q17', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When mathematical concepts feel too abstract, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q17_A', 'BSC_MATH_Y1_Q17', 'A', 'Break them into logical components you can understand', 1),
('BSC_MATH_Y1_Q17_B', 'BSC_MATH_Y1_Q17', 'B', 'Look for concrete examples or applications', 2),
('BSC_MATH_Y1_Q17_C', 'BSC_MATH_Y1_Q17', 'C', 'Memorize the abstract statements', 3),
('BSC_MATH_Y1_Q17_D', 'BSC_MATH_Y1_Q17', 'D', 'Focus only on computational aspects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Mathematical notation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q18', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When encountering new mathematical notation, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q18_A', 'BSC_MATH_Y1_Q18', 'A', 'Understand what the notation represents logically', 1),
('BSC_MATH_Y1_Q18_B', 'BSC_MATH_Y1_Q18', 'B', 'Learn it through examples', 2),
('BSC_MATH_Y1_Q18_C', 'BSC_MATH_Y1_Q18', 'C', 'Memorize the symbols and their meanings', 3),
('BSC_MATH_Y1_Q18_D', 'BSC_MATH_Y1_Q18', 'D', 'Refer to it only when needed', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Problem-solving approach
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q19', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When approaching a new type of mathematical problem, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q19_A', 'BSC_MATH_Y1_Q19', 'A', 'Analyze the problem structure and identify key components', 1),
('BSC_MATH_Y1_Q19_B', 'BSC_MATH_Y1_Q19', 'B', 'Look for similar problems you have solved', 2),
('BSC_MATH_Y1_Q19_C', 'BSC_MATH_Y1_Q19', 'C', 'Try to recall the method for this type', 3),
('BSC_MATH_Y1_Q19_D', 'BSC_MATH_Y1_Q19', 'D', 'Start with what seems easiest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Mathematical learning preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q20', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'You learn mathematics most effectively when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q20_A', 'BSC_MATH_Y1_Q20', 'A', 'You understand the underlying logic and reasoning', 1),
('BSC_MATH_Y1_Q20_B', 'BSC_MATH_Y1_Q20', 'B', 'You practice many problems of each type', 2),
('BSC_MATH_Y1_Q20_C', 'BSC_MATH_Y1_Q20', 'C', 'You memorize key formulas and methods', 3),
('BSC_MATH_Y1_Q20_D', 'BSC_MATH_Y1_Q20', 'D', 'You focus on exam-style questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

