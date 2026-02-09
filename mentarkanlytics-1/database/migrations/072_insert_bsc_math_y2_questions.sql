-- =====================================================
-- MIGRATION 072: Insert B.Sc. Mathematics Year 2 Questions and Options
-- B.Sc. Mathematics Year 2 - 20 Questions (Q1-Q20)
-- =====================================================
-- 
-- This migration inserts:
-- - 20 B.Sc. Mathematics Year 2 questions (BSC_MATH_Y2_Q1 to BSC_MATH_Y2_Q20)
-- - 80 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL)
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic')
-- - Year = 2 for all questions
-- - Branch = 'MATH' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. Mathematics YEAR 2 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_MATH_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_MATH_Y2_Q%' AND branch = 'MATH' AND year = 2;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- =====================================================

-- Q1: Long proofs challenge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q1', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When working on long proofs, your biggest internal challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q1_A', 'BSC_MATH_Y2_Q1', 'A', 'Sustaining logical focus', 1),
('BSC_MATH_Y2_Q1_B', 'BSC_MATH_Y2_Q1', 'B', 'Managing complexity', 2),
('BSC_MATH_Y2_Q1_C', 'BSC_MATH_Y2_Q1', 'C', 'Mental fatigue', 3),
('BSC_MATH_Y2_Q1_D', 'BSC_MATH_Y2_Q1', 'D', 'Losing motivation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Abstract algebra complexity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q2', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When abstract algebra concepts become complex, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q2_A', 'BSC_MATH_Y2_Q2', 'A', 'Break them into axiomatic components', 1),
('BSC_MATH_Y2_Q2_B', 'BSC_MATH_Y2_Q2', 'B', 'Work through examples systematically', 2),
('BSC_MATH_Y2_Q2_C', 'BSC_MATH_Y2_Q2', 'C', 'Feel mentally overloaded', 3),
('BSC_MATH_Y2_Q2_D', 'BSC_MATH_Y2_Q2', 'D', 'Memorize definitions without deep understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Real analysis difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q3', NULL, 'MATH', 2, 'Cognitive & Psychological', 'In real analysis, difficulty usually arises from:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q3_A', 'BSC_MATH_Y2_Q3', 'A', 'High level of abstraction', 1),
('BSC_MATH_Y2_Q3_B', 'BSC_MATH_Y2_Q3', 'B', 'Retaining definitions', 2),
('BSC_MATH_Y2_Q3_C', 'BSC_MATH_Y2_Q3', 'C', 'Time pressure', 3),
('BSC_MATH_Y2_Q3_D', 'BSC_MATH_Y2_Q3', 'D', 'Loss of focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Proof complexity management
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q4', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When proofs become very complex, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q4_A', 'BSC_MATH_Y2_Q4', 'A', 'Navigate through the complexity step by step', 1),
('BSC_MATH_Y2_Q4_B', 'BSC_MATH_Y2_Q4', 'B', 'Look for simpler proof strategies', 2),
('BSC_MATH_Y2_Q4_C', 'BSC_MATH_Y2_Q4', 'C', 'Feel cognitively fatigued', 3),
('BSC_MATH_Y2_Q4_D', 'BSC_MATH_Y2_Q4', 'D', 'Avoid deep engagement with complex proofs', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Sustained mathematical work
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q5', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When working on mathematics for extended periods, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q5_A', 'BSC_MATH_Y2_Q5', 'A', 'Maintain proof endurance throughout', 1),
('BSC_MATH_Y2_Q5_B', 'BSC_MATH_Y2_Q5', 'B', 'Take breaks to manage complexity', 2),
('BSC_MATH_Y2_Q5_C', 'BSC_MATH_Y2_Q5', 'C', 'Experience cognitive fatigue', 3),
('BSC_MATH_Y2_Q5_D', 'BSC_MATH_Y2_Q5', 'D', 'Lose motivation over time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Abstract structure understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q6', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When learning about abstract mathematical structures, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q6_A', 'BSC_MATH_Y2_Q6', 'A', 'Understand how axioms interact logically', 1),
('BSC_MATH_Y2_Q6_B', 'BSC_MATH_Y2_Q6', 'B', 'Use examples to support abstraction', 2),
('BSC_MATH_Y2_Q6_C', 'BSC_MATH_Y2_Q6', 'C', 'Depend heavily on memorizing definitions', 3),
('BSC_MATH_Y2_Q6_D', 'BSC_MATH_Y2_Q6', 'D', 'Revise repeatedly to build confidence', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Analytical maturity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q7', NULL, 'MATH', 2, 'Cognitive & Psychological', 'As you progress in mathematics, your approach to problems becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q7_A', 'BSC_MATH_Y2_Q7', 'A', 'More structurally oriented and logically rigorous', 1),
('BSC_MATH_Y2_Q7_B', 'BSC_MATH_Y2_Q7', 'B', 'More example-driven and practice-based', 2),
('BSC_MATH_Y2_Q7_C', 'BSC_MATH_Y2_Q7', 'C', 'More dependent on memorization', 3),
('BSC_MATH_Y2_Q7_D', 'BSC_MATH_Y2_Q7', 'D', 'More focused on exam preparation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Definition management
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q8', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When managing many mathematical definitions, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q8_A', 'BSC_MATH_Y2_Q8', 'A', 'Understand their logical relationships', 1),
('BSC_MATH_Y2_Q8_B', 'BSC_MATH_Y2_Q8', 'B', 'Organize them through examples', 2),
('BSC_MATH_Y2_Q8_C', 'BSC_MATH_Y2_Q8', 'C', 'Feel pressure from definition load', 3),
('BSC_MATH_Y2_Q8_D', 'BSC_MATH_Y2_Q8', 'D', 'Rely on revision to retain them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Time pressure handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q9', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When facing time pressure in mathematics, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q9_A', 'BSC_MATH_Y2_Q9', 'A', 'Maintain logical reasoning despite pressure', 1),
('BSC_MATH_Y2_Q9_B', 'BSC_MATH_Y2_Q9', 'B', 'Focus on familiar approaches', 2),
('BSC_MATH_Y2_Q9_C', 'BSC_MATH_Y2_Q9', 'C', 'Feel stressed and perform worse', 3),
('BSC_MATH_Y2_Q9_D', 'BSC_MATH_Y2_Q9', 'D', 'Experience attention drift', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Focus maintenance Year 2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q10', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When studying advanced mathematics, maintaining focus becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q10_A', 'BSC_MATH_Y2_Q10', 'A', 'Easier as logical structures become clearer', 1),
('BSC_MATH_Y2_Q10_B', 'BSC_MATH_Y2_Q10', 'B', 'Manageable with regular breaks', 2),
('BSC_MATH_Y2_Q10_C', 'BSC_MATH_Y2_Q10', 'C', 'Challenging due to complexity', 3),
('BSC_MATH_Y2_Q10_D', 'BSC_MATH_Y2_Q10', 'D', 'Difficult due to attention drift', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- =====================================================

-- Q11: Abstract algebra clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q11', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In abstract algebra, concepts feel clearest when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q11_A', 'BSC_MATH_Y2_Q11', 'A', 'You understand how axioms interact', 1),
('BSC_MATH_Y2_Q11_B', 'BSC_MATH_Y2_Q11', 'B', 'You work through examples', 2),
('BSC_MATH_Y2_Q11_C', 'BSC_MATH_Y2_Q11', 'C', 'You memorise definitions', 3),
('BSC_MATH_Y2_Q11_D', 'BSC_MATH_Y2_Q11', 'D', 'You revise repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Real analysis difficulty source
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q12', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In real analysis, difficulty usually arises from:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q12_A', 'BSC_MATH_Y2_Q12', 'A', 'High level of abstraction', 1),
('BSC_MATH_Y2_Q12_B', 'BSC_MATH_Y2_Q12', 'B', 'Retaining definitions', 2),
('BSC_MATH_Y2_Q12_C', 'BSC_MATH_Y2_Q12', 'C', 'Time pressure', 3),
('BSC_MATH_Y2_Q12_D', 'BSC_MATH_Y2_Q12', 'D', 'Loss of focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Group theory understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q13', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When learning group theory, understanding comes when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q13_A', 'BSC_MATH_Y2_Q13', 'A', 'You see the structural relationships between groups', 1),
('BSC_MATH_Y2_Q13_B', 'BSC_MATH_Y2_Q13', 'B', 'You study concrete examples of groups', 2),
('BSC_MATH_Y2_Q13_C', 'BSC_MATH_Y2_Q13', 'C', 'You memorize group properties', 3),
('BSC_MATH_Y2_Q13_D', 'BSC_MATH_Y2_Q13', 'D', 'You practice problems repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Topology concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q14', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When studying topology, you understand best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q14_A', 'BSC_MATH_Y2_Q14', 'A', 'You understand the abstract structure of topological spaces', 1),
('BSC_MATH_Y2_Q14_B', 'BSC_MATH_Y2_Q14', 'B', 'You visualize topological concepts', 2),
('BSC_MATH_Y2_Q14_C', 'BSC_MATH_Y2_Q14', 'C', 'You memorize definitions and theorems', 3),
('BSC_MATH_Y2_Q14_D', 'BSC_MATH_Y2_Q14', 'D', 'You focus on computational aspects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Complex analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q15', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In complex analysis, clarity emerges when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q15_A', 'BSC_MATH_Y2_Q15', 'A', 'You understand the logical structure of complex functions', 1),
('BSC_MATH_Y2_Q15_B', 'BSC_MATH_Y2_Q15', 'B', 'You work through computational examples', 2),
('BSC_MATH_Y2_Q15_C', 'BSC_MATH_Y2_Q15', 'C', 'You memorize key formulas', 3),
('BSC_MATH_Y2_Q15_D', 'BSC_MATH_Y2_Q15', 'D', 'You practice problem-solving techniques', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Proof techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q16', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When learning new proof techniques, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q16_A', 'BSC_MATH_Y2_Q16', 'A', 'Understand the logical reasoning behind the technique', 1),
('BSC_MATH_Y2_Q16_B', 'BSC_MATH_Y2_Q16', 'B', 'Study examples of the technique in use', 2),
('BSC_MATH_Y2_Q16_C', 'BSC_MATH_Y2_Q16', 'C', 'Memorize when to apply the technique', 3),
('BSC_MATH_Y2_Q16_D', 'BSC_MATH_Y2_Q16', 'D', 'Practice problems using the technique', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Mathematical structures
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q17', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When studying mathematical structures, you prefer to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q17_A', 'BSC_MATH_Y2_Q17', 'A', 'Understand their axiomatic foundations', 1),
('BSC_MATH_Y2_Q17_B', 'BSC_MATH_Y2_Q17', 'B', 'Explore them through concrete examples', 2),
('BSC_MATH_Y2_Q17_C', 'BSC_MATH_Y2_Q17', 'C', 'Learn their properties through memorization', 3),
('BSC_MATH_Y2_Q17_D', 'BSC_MATH_Y2_Q17', 'D', 'Focus on their applications', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Advanced calculus
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q18', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In advanced calculus topics, understanding comes when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q18_A', 'BSC_MATH_Y2_Q18', 'A', 'You understand the theoretical foundations', 1),
('BSC_MATH_Y2_Q18_B', 'BSC_MATH_Y2_Q18', 'B', 'You solve many computational problems', 2),
('BSC_MATH_Y2_Q18_C', 'BSC_MATH_Y2_Q18', 'C', 'You memorize key theorems', 3),
('BSC_MATH_Y2_Q18_D', 'BSC_MATH_Y2_Q18', 'D', 'You practice exam-style questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Differential equations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q19', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When learning differential equations, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q19_A', 'BSC_MATH_Y2_Q19', 'A', 'Understand the underlying mathematical theory', 1),
('BSC_MATH_Y2_Q19_B', 'BSC_MATH_Y2_Q19', 'B', 'Focus on solving techniques through examples', 2),
('BSC_MATH_Y2_Q19_C', 'BSC_MATH_Y2_Q19', 'C', 'Memorize solution methods', 3),
('BSC_MATH_Y2_Q19_D', 'BSC_MATH_Y2_Q19', 'D', 'Practice standard problem types', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Mathematical maturity Year 2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q20', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'At this stage, your mathematical learning is characterized by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q20_A', 'BSC_MATH_Y2_Q20', 'A', 'Deeper structural understanding and proof reasoning', 1),
('BSC_MATH_Y2_Q20_B', 'BSC_MATH_Y2_Q20', 'B', 'Increased comfort with examples and applications', 2),
('BSC_MATH_Y2_Q20_C', 'BSC_MATH_Y2_Q20', 'C', 'Greater reliance on memorization', 3),
('BSC_MATH_Y2_Q20_D', 'BSC_MATH_Y2_Q20', 'D', 'More exam-focused preparation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

