-- =====================================================
-- MIGRATION 075: Insert B.Sc. Mathematics Year 2 Enhanced Questions and Options
-- B.Sc. Mathematics Year 2 - 45 Questions (Q1-Q45)
-- =====================================================
-- 
-- This migration inserts:
-- - 45 B.Sc. Mathematics Year 2 questions (BSC_MATH_Y2_Q1 to BSC_MATH_Y2_Q45)
-- - 15 questions kept from previous set (Q1-Q7, Q9, Q11-Q16, Q20)
-- - 30 new context-aware questions (Q21-Q45)
-- - 5 questions removed (Q8, Q10, Q17, Q18, Q19)
-- - Multi-select questions: Q22 (max 3), Q23 (max 2), Q24 (max 2), Q31 (all that apply)
-- - 180+ options (varies per question, 4-6 options each)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions detected via isMultiSelectQuestion() function in code
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. Mathematics YEAR 2 QUESTIONS
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_MATH_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_MATH_Y2_Q%' AND branch = 'MATH' AND year = 2;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- Keep Q1-Q7, Q9 (Remove Q8, Q10)
-- =====================================================

-- Q1: Long proofs challenge (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q1', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When working on long proofs, your biggest internal challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q1_A', 'BSC_MATH_Y2_Q1', 'A', 'Sustaining logical focus', 1),
('BSC_MATH_Y2_Q1_B', 'BSC_MATH_Y2_Q1', 'B', 'Managing complexity', 2),
('BSC_MATH_Y2_Q1_C', 'BSC_MATH_Y2_Q1', 'C', 'Mental fatigue', 3),
('BSC_MATH_Y2_Q1_D', 'BSC_MATH_Y2_Q1', 'D', 'Losing motivation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Abstract algebra complexity (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q2', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When abstract algebra concepts become complex, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q2_A', 'BSC_MATH_Y2_Q2', 'A', 'Break them into axiomatic components', 1),
('BSC_MATH_Y2_Q2_B', 'BSC_MATH_Y2_Q2', 'B', 'Work through examples systematically', 2),
('BSC_MATH_Y2_Q2_C', 'BSC_MATH_Y2_Q2', 'C', 'Feel mentally overloaded', 3),
('BSC_MATH_Y2_Q2_D', 'BSC_MATH_Y2_Q2', 'D', 'Memorize definitions without deep understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Real analysis difficulty (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q3', NULL, 'MATH', 2, 'Cognitive & Psychological', 'In real analysis, difficulty usually arises from:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q3_A', 'BSC_MATH_Y2_Q3', 'A', 'High level of abstraction', 1),
('BSC_MATH_Y2_Q3_B', 'BSC_MATH_Y2_Q3', 'B', 'Retaining definitions', 2),
('BSC_MATH_Y2_Q3_C', 'BSC_MATH_Y2_Q3', 'C', 'Time pressure', 3),
('BSC_MATH_Y2_Q3_D', 'BSC_MATH_Y2_Q3', 'D', 'Loss of focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Proof complexity management (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q4', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When proofs become very complex, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q4_A', 'BSC_MATH_Y2_Q4', 'A', 'Navigate through the complexity step by step', 1),
('BSC_MATH_Y2_Q4_B', 'BSC_MATH_Y2_Q4', 'B', 'Look for simpler proof strategies', 2),
('BSC_MATH_Y2_Q4_C', 'BSC_MATH_Y2_Q4', 'C', 'Feel cognitively fatigued', 3),
('BSC_MATH_Y2_Q4_D', 'BSC_MATH_Y2_Q4', 'D', 'Avoid deep engagement with complex proofs', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Sustained mathematical work (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q5', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When working on mathematics for extended periods, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q5_A', 'BSC_MATH_Y2_Q5', 'A', 'Maintain proof endurance throughout', 1),
('BSC_MATH_Y2_Q5_B', 'BSC_MATH_Y2_Q5', 'B', 'Take breaks to manage complexity', 2),
('BSC_MATH_Y2_Q5_C', 'BSC_MATH_Y2_Q5', 'C', 'Experience cognitive fatigue', 3),
('BSC_MATH_Y2_Q5_D', 'BSC_MATH_Y2_Q5', 'D', 'Lose motivation over time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Abstract structure understanding (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q6', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When learning about abstract mathematical structures, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q6_A', 'BSC_MATH_Y2_Q6', 'A', 'Understand how axioms interact logically', 1),
('BSC_MATH_Y2_Q6_B', 'BSC_MATH_Y2_Q6', 'B', 'Use examples to support abstraction', 2),
('BSC_MATH_Y2_Q6_C', 'BSC_MATH_Y2_Q6', 'C', 'Depend heavily on memorizing definitions', 3),
('BSC_MATH_Y2_Q6_D', 'BSC_MATH_Y2_Q6', 'D', 'Revise repeatedly to build confidence', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Analytical maturity (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q7', NULL, 'MATH', 2, 'Cognitive & Psychological', 'As you progress in mathematics, your approach to problems becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q7_A', 'BSC_MATH_Y2_Q7', 'A', 'More structurally oriented and logically rigorous', 1),
('BSC_MATH_Y2_Q7_B', 'BSC_MATH_Y2_Q7', 'B', 'More example-driven and practice-based', 2),
('BSC_MATH_Y2_Q7_C', 'BSC_MATH_Y2_Q7', 'C', 'More dependent on memorization', 3),
('BSC_MATH_Y2_Q7_D', 'BSC_MATH_Y2_Q7', 'D', 'More focused on exam preparation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: REMOVED (Definition management - redundant with Q6, Q11)

-- Q9: Time pressure handling (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q9', NULL, 'MATH', 2, 'Cognitive & Psychological', 'When facing time pressure in mathematics, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q9_A', 'BSC_MATH_Y2_Q9', 'A', 'Maintain logical reasoning despite pressure', 1),
('BSC_MATH_Y2_Q9_B', 'BSC_MATH_Y2_Q9', 'B', 'Focus on familiar approaches', 2),
('BSC_MATH_Y2_Q9_C', 'BSC_MATH_Y2_Q9', 'C', 'Feel stressed and perform worse', 3),
('BSC_MATH_Y2_Q9_D', 'BSC_MATH_Y2_Q9', 'D', 'Experience attention drift', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: REMOVED (Focus maintenance - covered in Q1, Q5)

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- Keep Q11-Q16, Q20 (Remove Q17, Q18, Q19)
-- =====================================================

-- Q11: Abstract algebra clarity (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q11', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In abstract algebra, concepts feel clearest when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q11_A', 'BSC_MATH_Y2_Q11', 'A', 'You understand how axioms interact', 1),
('BSC_MATH_Y2_Q11_B', 'BSC_MATH_Y2_Q11', 'B', 'You work through examples', 2),
('BSC_MATH_Y2_Q11_C', 'BSC_MATH_Y2_Q11', 'C', 'You memorise definitions', 3),
('BSC_MATH_Y2_Q11_D', 'BSC_MATH_Y2_Q11', 'D', 'You revise repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Real analysis difficulty source (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q12', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In real analysis, difficulty usually arises from:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q12_A', 'BSC_MATH_Y2_Q12', 'A', 'High level of abstraction', 1),
('BSC_MATH_Y2_Q12_B', 'BSC_MATH_Y2_Q12', 'B', 'Retaining definitions', 2),
('BSC_MATH_Y2_Q12_C', 'BSC_MATH_Y2_Q12', 'C', 'Time pressure', 3),
('BSC_MATH_Y2_Q12_D', 'BSC_MATH_Y2_Q12', 'D', 'Loss of focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Group theory understanding (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q13', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When learning group theory, understanding comes when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q13_A', 'BSC_MATH_Y2_Q13', 'A', 'You see the structural relationships between groups', 1),
('BSC_MATH_Y2_Q13_B', 'BSC_MATH_Y2_Q13', 'B', 'You study concrete examples of groups', 2),
('BSC_MATH_Y2_Q13_C', 'BSC_MATH_Y2_Q13', 'C', 'You memorize group properties', 3),
('BSC_MATH_Y2_Q13_D', 'BSC_MATH_Y2_Q13', 'D', 'You practice problems repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Topology concepts (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q14', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When studying topology, you understand best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q14_A', 'BSC_MATH_Y2_Q14', 'A', 'You understand the abstract structure of topological spaces', 1),
('BSC_MATH_Y2_Q14_B', 'BSC_MATH_Y2_Q14', 'B', 'You visualize topological concepts', 2),
('BSC_MATH_Y2_Q14_C', 'BSC_MATH_Y2_Q14', 'C', 'You memorize definitions and theorems', 3),
('BSC_MATH_Y2_Q14_D', 'BSC_MATH_Y2_Q14', 'D', 'You focus on computational aspects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Complex analysis (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q15', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'In complex analysis, clarity emerges when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q15_A', 'BSC_MATH_Y2_Q15', 'A', 'You understand the logical structure of complex functions', 1),
('BSC_MATH_Y2_Q15_B', 'BSC_MATH_Y2_Q15', 'B', 'You work through computational examples', 2),
('BSC_MATH_Y2_Q15_C', 'BSC_MATH_Y2_Q15', 'C', 'You memorize key formulas', 3),
('BSC_MATH_Y2_Q15_D', 'BSC_MATH_Y2_Q15', 'D', 'You practice problem-solving techniques', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Proof techniques (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q16', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'When learning new proof techniques, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q16_A', 'BSC_MATH_Y2_Q16', 'A', 'Understand the logical reasoning behind the technique', 1),
('BSC_MATH_Y2_Q16_B', 'BSC_MATH_Y2_Q16', 'B', 'Study examples of the technique in use', 2),
('BSC_MATH_Y2_Q16_C', 'BSC_MATH_Y2_Q16', 'C', 'Memorize when to apply the technique', 3),
('BSC_MATH_Y2_Q16_D', 'BSC_MATH_Y2_Q16', 'D', 'Practice problems using the technique', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: REMOVED (Mathematical structures - redundant with Q13, Q14)
-- Q18: REMOVED (Advanced calculus - too generic)
-- Q19: REMOVED (Differential equations - not Year 2 specific)

-- Q20: Mathematical maturity Year 2 (KEEP)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q20', 'academic', 'MATH', 2, 'Academic / Subject Handling', 'At this stage, your mathematical learning is characterized by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q20_A', 'BSC_MATH_Y2_Q20', 'A', 'Deeper structural understanding and proof reasoning', 1),
('BSC_MATH_Y2_Q20_B', 'BSC_MATH_Y2_Q20', 'B', 'Increased comfort with examples and applications', 2),
('BSC_MATH_Y2_Q20_C', 'BSC_MATH_Y2_Q20', 'C', 'Greater reliance on memorization', 3),
('BSC_MATH_Y2_Q20_D', 'BSC_MATH_Y2_Q20', 'D', 'More exam-focused preparation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — SPECIALIZATION DISCOVERY (Q21–Q25)
-- 5 new questions for discovering specialization preferences
-- =====================================================

-- Q21: Pure vs Applied Preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q21', 'academic', 'MATH', 2, 'Specialization Discovery', 'When you think about mathematics, what excites you more?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q21_A', 'BSC_MATH_Y2_Q21', 'A', 'Pure mathematics - proofs, structures, abstract beauty', 1),
('BSC_MATH_Y2_Q21_B', 'BSC_MATH_Y2_Q21', 'B', 'Applied mathematics - solving real-world problems', 2),
('BSC_MATH_Y2_Q21_C', 'BSC_MATH_Y2_Q21', 'C', 'Both equally - I love both aspects', 3),
('BSC_MATH_Y2_Q21_D', 'BSC_MATH_Y2_Q21', 'D', 'Computational mathematics - algorithms, numerical methods', 4),
('BSC_MATH_Y2_Q21_E', 'BSC_MATH_Y2_Q21', 'E', 'Statistics & data science - modeling and analysis', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Favorite Branch Discovery (MULTI-SELECT: max 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q22', 'academic', 'MATH', 2, 'Specialization Discovery', 'Among these Year 2 courses, which areas make you lose track of time? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q22_A', 'BSC_MATH_Y2_Q22', 'A', 'Abstract Algebra - groups, rings, fields', 1),
('BSC_MATH_Y2_Q22_B', 'BSC_MATH_Y2_Q22', 'B', 'Real Analysis - limits, continuity, differentiation', 2),
('BSC_MATH_Y2_Q22_C', 'BSC_MATH_Y2_Q22', 'C', 'Complex Analysis - complex functions, residues', 3),
('BSC_MATH_Y2_Q22_D', 'BSC_MATH_Y2_Q22', 'D', 'Linear Algebra - vector spaces, transformations', 4),
('BSC_MATH_Y2_Q22_E', 'BSC_MATH_Y2_Q22', 'E', 'Topology - spaces, continuity, compactness', 5),
('BSC_MATH_Y2_Q22_F', 'BSC_MATH_Y2_Q22', 'F', 'None really - I''m just getting through them', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Research vs Industry Path (MULTI-SELECT: max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q23', 'academic', 'MATH', 2, 'Specialization Discovery', 'When you imagine your future in mathematics, what visions excite you? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q23_A', 'BSC_MATH_Y2_Q23', 'A', 'Proving new theorems and advancing mathematical knowledge', 1),
('BSC_MATH_Y2_Q23_B', 'BSC_MATH_Y2_Q23', 'B', 'Solving industry problems with mathematical methods', 2),
('BSC_MATH_Y2_Q23_C', 'BSC_MATH_Y2_Q23', 'C', 'Teaching mathematics and inspiring future mathematicians', 3),
('BSC_MATH_Y2_Q23_D', 'BSC_MATH_Y2_Q23', 'D', 'Building mathematical software and computational tools', 4),
('BSC_MATH_Y2_Q23_E', 'BSC_MATH_Y2_Q23', 'E', 'Data analysis, modeling, and machine learning', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Interdisciplinary Interest (MULTI-SELECT: max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q24', 'academic', 'MATH', 2, 'Specialization Discovery', 'If you could combine mathematics with other fields, what would excite you most? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q24_A', 'BSC_MATH_Y2_Q24', 'A', 'Physics - mathematical physics, quantum mechanics', 1),
('BSC_MATH_Y2_Q24_B', 'BSC_MATH_Y2_Q24', 'B', 'Computer Science - algorithms, complexity theory', 2),
('BSC_MATH_Y2_Q24_C', 'BSC_MATH_Y2_Q24', 'C', 'Economics - mathematical economics, game theory', 3),
('BSC_MATH_Y2_Q24_D', 'BSC_MATH_Y2_Q24', 'D', 'Biology - mathematical biology, modeling', 4),
('BSC_MATH_Y2_Q24_E', 'BSC_MATH_Y2_Q24', 'E', 'Finance - quantitative finance, risk modeling', 5),
('BSC_MATH_Y2_Q24_F', 'BSC_MATH_Y2_Q24', 'F', 'Pure mathematics only - no interest in combining fields', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Specialization Clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q25', 'academic', 'MATH', 2, 'Specialization Discovery', 'If someone asks "What kind of mathematician do you want to be?" can you answer?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q25_A', 'BSC_MATH_Y2_Q25', 'A', 'Yes, clearly (e.g., algebraic geometer, number theorist)', 1),
('BSC_MATH_Y2_Q25_B', 'BSC_MATH_Y2_Q25', 'B', 'Sort of - I have 2-3 areas I''m considering', 2),
('BSC_MATH_Y2_Q25_C', 'BSC_MATH_Y2_Q25', 'C', 'Not really - I''m still exploring different areas', 3),
('BSC_MATH_Y2_Q25_D', 'BSC_MATH_Y2_Q25', 'D', 'No clue - everything feels confusing', 4),
('BSC_MATH_Y2_Q25_E', 'BSC_MATH_Y2_Q25', 'E', 'Not sure I want to be a mathematician anymore', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — RESEARCH & ACADEMIC PATH (Q26–Q29)
-- 4 new questions for research readiness and academic path
-- =====================================================

-- Q26: Research Paper Experience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q26', 'academic', 'MATH', 2, 'Research & Academic Path', 'Have you ever read a full research paper (not textbook, actual journal paper) in mathematics?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q26_A', 'BSC_MATH_Y2_Q26', 'A', 'Yes, multiple papers - I find them interesting', 1),
('BSC_MATH_Y2_Q26_B', 'BSC_MATH_Y2_Q26', 'B', 'Yes, 1-2 papers - for project or curiosity', 2),
('BSC_MATH_Y2_Q26_C', 'BSC_MATH_Y2_Q26', 'C', 'Tried but couldn''t understand much', 3),
('BSC_MATH_Y2_Q26_D', 'BSC_MATH_Y2_Q26', 'D', 'Never tried - seems too advanced', 4),
('BSC_MATH_Y2_Q26_E', 'BSC_MATH_Y2_Q26', 'E', 'Not interested in reading research papers', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Project/Thesis Engagement
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q27', 'academic', 'MATH', 2, 'Research & Academic Path', 'If you have any project/mini-thesis this year, how involved are you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q27_A', 'BSC_MATH_Y2_Q27', 'A', 'Very involved - I''m excited and spending extra time on it', 1),
('BSC_MATH_Y2_Q27_B', 'BSC_MATH_Y2_Q27', 'B', 'Moderately involved - doing what''s required', 2),
('BSC_MATH_Y2_Q27_C', 'BSC_MATH_Y2_Q27', 'C', 'Minimally involved - just trying to complete it', 3),
('BSC_MATH_Y2_Q27_D', 'BSC_MATH_Y2_Q27', 'D', 'Not involved - copying from internet/friends', 4),
('BSC_MATH_Y2_Q27_E', 'BSC_MATH_Y2_Q27', 'E', 'No project yet OR I don''t have one', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Professor Interaction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q28', 'academic', 'MATH', 2, 'Research & Academic Path', 'How often do you approach professors with doubts or to discuss mathematics topics?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q28_A', 'BSC_MATH_Y2_Q28', 'A', 'Regularly - I ask questions after class or visit their office', 1),
('BSC_MATH_Y2_Q28_B', 'BSC_MATH_Y2_Q28', 'B', 'Sometimes - only when really confused', 2),
('BSC_MATH_Y2_Q28_C', 'BSC_MATH_Y2_Q28', 'C', 'Rarely - I feel nervous approaching them', 3),
('BSC_MATH_Y2_Q28_D', 'BSC_MATH_Y2_Q28', 'D', 'Never - I manage with friends or internet', 4),
('BSC_MATH_Y2_Q28_E', 'BSC_MATH_Y2_Q28', 'E', 'Never thought of approaching professors', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: M.Sc/PhD Intention Strength
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q29', 'academic', 'MATH', 2, 'Research & Academic Path', 'Are you planning to do M.Sc in Mathematics after B.Sc?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q29_A', 'BSC_MATH_Y2_Q29', 'A', 'Yes, definitely - already preparing for entrance exams', 1),
('BSC_MATH_Y2_Q29_B', 'BSC_MATH_Y2_Q29', 'B', 'Yes, probably - still deciding between M.Sc/M.Tech', 2),
('BSC_MATH_Y2_Q29_C', 'BSC_MATH_Y2_Q29', 'C', 'Maybe - not sure if research is for me', 3),
('BSC_MATH_Y2_Q29_D', 'BSC_MATH_Y2_Q29', 'D', 'Probably not - looking at jobs or other fields', 4),
('BSC_MATH_Y2_Q29_E', 'BSC_MATH_Y2_Q29', 'E', 'Definitely not - I''m done with pure mathematics', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION E — SKILLS & COMPUTATIONAL READINESS (Q30–Q33)
-- 4 new questions for computational skills and tool proficiency
-- =====================================================

-- Q30: Coding Proficiency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q30', 'academic', 'MATH', 2, 'Skills & Computational Readiness', 'How would you rate your coding skills right now? (Python, MATLAB, R, Mathematica, etc.)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q30_A', 'BSC_MATH_Y2_Q30', 'A', 'Good - I can write programs to solve math problems', 1),
('BSC_MATH_Y2_Q30_B', 'BSC_MATH_Y2_Q30', 'B', 'Basic - I know syntax but struggle with complex problems', 2),
('BSC_MATH_Y2_Q30_C', 'BSC_MATH_Y2_Q30', 'C', 'Very basic - only ran example codes from internet', 3),
('BSC_MATH_Y2_Q30_D', 'BSC_MATH_Y2_Q30', 'D', 'None - I''ve never written code', 4),
('BSC_MATH_Y2_Q30_E', 'BSC_MATH_Y2_Q30', 'E', 'None and not interested in learning', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: Software Tools Usage (MULTI-SELECT: all that apply)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q31', 'academic', 'MATH', 2, 'Skills & Computational Readiness', 'Which mathematical software tools have you used? (Select all that apply)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q31_A', 'BSC_MATH_Y2_Q31', 'A', 'MATLAB', 1),
('BSC_MATH_Y2_Q31_B', 'BSC_MATH_Y2_Q31', 'B', 'Python (NumPy, SciPy)', 2),
('BSC_MATH_Y2_Q31_C', 'BSC_MATH_Y2_Q31', 'C', 'Mathematica', 3),
('BSC_MATH_Y2_Q31_D', 'BSC_MATH_Y2_Q31', 'D', 'R', 4),
('BSC_MATH_Y2_Q31_E', 'BSC_MATH_Y2_Q31', 'E', 'LaTeX (for typesetting)', 5),
('BSC_MATH_Y2_Q31_F', 'BSC_MATH_Y2_Q31', 'F', 'None', 6),
('BSC_MATH_Y2_Q31_G', 'BSC_MATH_Y2_Q31', 'G', 'Not familiar with any', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Online Learning Activity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q32', 'academic', 'MATH', 2, 'Skills & Computational Readiness', 'Have you completed any online courses (Coursera, edX, NPTEL, MIT OCW) in mathematics or related fields in the last 6 months?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q32_A', 'BSC_MATH_Y2_Q32', 'A', 'Yes, 3 or more courses - I actively learn online', 1),
('BSC_MATH_Y2_Q32_B', 'BSC_MATH_Y2_Q32', 'B', 'Yes, 1-2 courses - tried to upskill', 2),
('BSC_MATH_Y2_Q32_C', 'BSC_MATH_Y2_Q32', 'C', 'Started but didn''t complete any', 3),
('BSC_MATH_Y2_Q32_D', 'BSC_MATH_Y2_Q32', 'D', 'No - don''t have time for online courses', 4),
('BSC_MATH_Y2_Q32_E', 'BSC_MATH_Y2_Q32', 'E', 'No - not interested in online learning', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Project Portfolio
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q33', 'academic', 'MATH', 2, 'Skills & Computational Readiness', 'Apart from college assignments, have you built any personal projects (coding, simulations, visualizations, problem-solving)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q33_A', 'BSC_MATH_Y2_Q33', 'A', 'Yes, 3+ projects - I have a portfolio to show', 1),
('BSC_MATH_Y2_Q33_B', 'BSC_MATH_Y2_Q33', 'B', 'Yes, 1-2 projects - small things I tried', 2),
('BSC_MATH_Y2_Q33_C', 'BSC_MATH_Y2_Q33', 'C', 'Started one but never finished', 3),
('BSC_MATH_Y2_Q33_D', 'BSC_MATH_Y2_Q33', 'D', 'No - don''t know what projects to build', 4),
('BSC_MATH_Y2_Q33_E', 'BSC_MATH_Y2_Q33', 'E', 'No - not interested in building projects', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION F — COMPETITIVE POSITIONING (Q34–Q36)
-- 3 new questions for competitive exam preparation
-- =====================================================

-- Q34: Exam Preparation (JAM, NET, GATE)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q34', 'academic', 'MATH', 2, 'Competitive Positioning', 'These entrance exams for M.Sc/PhD (JAM, NET, GATE) are coming in 4-6 months. Where are you with preparation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q34_A', 'BSC_MATH_Y2_Q34', 'A', 'Preparing seriously - studying daily, taking mock tests', 1),
('BSC_MATH_Y2_Q34_B', 'BSC_MATH_Y2_Q34', 'B', 'Started preparation - still building momentum', 2),
('BSC_MATH_Y2_Q34_C', 'BSC_MATH_Y2_Q34', 'C', 'Planning to start soon - haven''t begun yet', 3),
('BSC_MATH_Y2_Q34_D', 'BSC_MATH_Y2_Q34', 'D', 'Not preparing - will study in last 1-2 months', 4),
('BSC_MATH_Y2_Q34_E', 'BSC_MATH_Y2_Q34', 'E', 'Not planning to appear for these exams', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Mock Test Performance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q35', 'academic', 'MATH', 2, 'Competitive Positioning', 'Have you taken any mock tests for JAM/NET/GATE? If yes, how did you perform?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q35_A', 'BSC_MATH_Y2_Q35', 'A', 'Yes, scoring above 70% - feeling confident', 1),
('BSC_MATH_Y2_Q35_B', 'BSC_MATH_Y2_Q35', 'B', 'Yes, scoring 50-70% - need more practice', 2),
('BSC_MATH_Y2_Q35_C', 'BSC_MATH_Y2_Q35', 'C', 'Yes, scoring below 50% - struggling', 3),
('BSC_MATH_Y2_Q35_D', 'BSC_MATH_Y2_Q35', 'D', 'Took one but scored very low, feeling demotivated', 4),
('BSC_MATH_Y2_Q35_E', 'BSC_MATH_Y2_Q35', 'E', 'Haven''t taken any mock tests yet', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Competitive Stress
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q36', 'academic', 'MATH', 2, 'Competitive Positioning', 'The competitive environment (exam pressure, peer comparison) - how much stress does it cause you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q36_A', 'BSC_MATH_Y2_Q36', 'A', 'Very low stress - I thrive in competitive environments', 1),
('BSC_MATH_Y2_Q36_B', 'BSC_MATH_Y2_Q36', 'B', 'Moderate stress - manageable, keeps me motivated', 2),
('BSC_MATH_Y2_Q36_C', 'BSC_MATH_Y2_Q36', 'C', 'High stress - affects my sleep/health sometimes', 3),
('BSC_MATH_Y2_Q36_D', 'BSC_MATH_Y2_Q36', 'D', 'Very high stress - constant anxiety, overwhelming', 4),
('BSC_MATH_Y2_Q36_E', 'BSC_MATH_Y2_Q36', 'E', 'No stress - I''m not in the competitive race', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION G — FINANCIAL & CAREER TIMELINE (Q37–Q40)
-- 4 new questions for financial planning and career timeline
-- =====================================================

-- Q37: Earning Urgency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q37', 'academic', 'MATH', 2, 'Financial & Career Timeline', 'How urgent is it for you to start earning money after graduation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q37_A', 'BSC_MATH_Y2_Q37', 'A', 'Very urgent - family needs financial support', 1),
('BSC_MATH_Y2_Q37_B', 'BSC_MATH_Y2_Q37', 'B', 'Somewhat urgent - want to be financially independent', 2),
('BSC_MATH_Y2_Q37_C', 'BSC_MATH_Y2_Q37', 'C', 'Not urgent - family is supportive of higher studies', 3),
('BSC_MATH_Y2_Q37_D', 'BSC_MATH_Y2_Q37', 'D', 'No urgency - can focus on studies for few more years', 4),
('BSC_MATH_Y2_Q37_E', 'BSC_MATH_Y2_Q37', 'E', 'Flexible - depends on opportunities', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Family Expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q38', 'academic', 'MATH', 2, 'Financial & Career Timeline', 'What does your family expect you to do after B.Sc?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q38_A', 'BSC_MATH_Y2_Q38', 'A', 'Get a job immediately - they want me to start earning', 1),
('BSC_MATH_Y2_Q38_B', 'BSC_MATH_Y2_Q38', 'B', 'Do M.Sc/PhD - they support higher education', 2),
('BSC_MATH_Y2_Q38_C', 'BSC_MATH_Y2_Q38', 'C', 'It''s my choice - they''ll support whatever I decide', 3),
('BSC_MATH_Y2_Q38_D', 'BSC_MATH_Y2_Q38', 'D', 'Not sure - they haven''t said clearly', 4),
('BSC_MATH_Y2_Q38_E', 'BSC_MATH_Y2_Q38', 'E', 'They expect job but I want to study more', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Stipend Acceptance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q39', 'academic', 'MATH', 2, 'Financial & Career Timeline', 'M.Sc and PhD students get ₹30,000-40,000 per month as stipend. Are you okay with living on that for 5-7 years?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q39_A', 'BSC_MATH_Y2_Q39', 'A', 'Yes, absolutely - research is more important than money', 1),
('BSC_MATH_Y2_Q39_B', 'BSC_MATH_Y2_Q39', 'B', 'Yes, manageable - I can adjust my lifestyle', 2),
('BSC_MATH_Y2_Q39_C', 'BSC_MATH_Y2_Q39', 'C', 'Not sure - seems very low compared to job salaries', 3),
('BSC_MATH_Y2_Q39_D', 'BSC_MATH_Y2_Q39', 'D', 'Probably not - I''d rather earn more sooner', 4),
('BSC_MATH_Y2_Q39_E', 'BSC_MATH_Y2_Q39', 'E', 'Definitely not - I need higher income', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Career Timeline
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q40', 'academic', 'MATH', 2, 'Financial & Career Timeline', 'What''s your ideal timeline to get settled in a career?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q40_A', 'BSC_MATH_Y2_Q40', 'A', 'By 25 years - want to start earning soon', 1),
('BSC_MATH_Y2_Q40_B', 'BSC_MATH_Y2_Q40', 'B', 'By 28 years - okay with M.Sc + 1-2 years work', 2),
('BSC_MATH_Y2_Q40_C', 'BSC_MATH_Y2_Q40', 'C', 'By 30 years - fine with PhD and then career', 3),
('BSC_MATH_Y2_Q40_D', 'BSC_MATH_Y2_Q40', 'D', 'By 32+ years - willing to invest time in research', 4),
('BSC_MATH_Y2_Q40_E', 'BSC_MATH_Y2_Q40', 'E', 'Haven''t thought about timeline', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- ADDITIONAL QUESTIONS (Q41-Q45) FOR COMPREHENSIVE COVERAGE
-- =====================================================

-- Q41: Research Question Formulation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q41', 'academic', 'MATH', 2, 'Research & Academic Path', 'Can you think of a mathematics question/problem that interests you and hasn''t been solved yet?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q41_A', 'BSC_MATH_Y2_Q41', 'A', 'Yes - I have specific questions I''m curious about', 1),
('BSC_MATH_Y2_Q41_B', 'BSC_MATH_Y2_Q41', 'B', 'Sort of - I have vague ideas but not concrete questions', 2),
('BSC_MATH_Y2_Q41_C', 'BSC_MATH_Y2_Q41', 'C', 'No - I don''t know what''s unsolved vs solved', 3),
('BSC_MATH_Y2_Q41_D', 'BSC_MATH_Y2_Q41', 'D', 'Never thought about it', 4),
('BSC_MATH_Y2_Q41_E', 'BSC_MATH_Y2_Q41', 'E', 'I''m not interested in unsolved problems', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Scientific Writing Interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q42', 'academic', 'MATH', 2, 'Research & Academic Path', 'Writing project reports or mathematical proofs - how do you feel about it?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q42_A', 'BSC_MATH_Y2_Q42', 'A', 'I enjoy it - organizing thoughts and presenting findings', 1),
('BSC_MATH_Y2_Q42_B', 'BSC_MATH_Y2_Q42', 'B', 'It''s okay - necessary part of the work', 2),
('BSC_MATH_Y2_Q42_C', 'BSC_MATH_Y2_Q42', 'C', 'Don''t enjoy it but I do it properly', 3),
('BSC_MATH_Y2_Q42_D', 'BSC_MATH_Y2_Q42', 'D', 'Hate it - I copy from others or write minimum', 4),
('BSC_MATH_Y2_Q42_E', 'BSC_MATH_Y2_Q42', 'E', 'I avoid writing as much as possible', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Skill Building Time Investment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q43', 'academic', 'MATH', 2, 'Skills & Computational Readiness', 'In the last month, how much time did you spend learning skills outside your syllabus (coding, software, career prep)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q43_A', 'BSC_MATH_Y2_Q43', 'A', '10+ hours per week - I''m serious about building skills', 1),
('BSC_MATH_Y2_Q43_B', 'BSC_MATH_Y2_Q43', 'B', '5-10 hours per week - making some effort', 2),
('BSC_MATH_Y2_Q43_C', 'BSC_MATH_Y2_Q43', 'C', '1-5 hours per week - very little time', 3),
('BSC_MATH_Y2_Q43_D', 'BSC_MATH_Y2_Q43', 'D', 'Less than 1 hour per week - almost nothing', 4),
('BSC_MATH_Y2_Q43_E', 'BSC_MATH_Y2_Q43', 'E', 'Zero - I only focus on college syllabus', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: IIT/IISER Confidence Level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q44', 'academic', 'MATH', 2, 'Competitive Positioning', 'Realistically, do you think you can get into IIT or IISER for M.Sc through JAM?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q44_A', 'BSC_MATH_Y2_Q44', 'A', 'Yes, I''m confident - my preparation is on track', 1),
('BSC_MATH_Y2_Q44_B', 'BSC_MATH_Y2_Q44', 'B', 'Maybe - if I work hard in next few months', 2),
('BSC_MATH_Y2_Q44_C', 'BSC_MATH_Y2_Q44', 'C', 'Unlikely - I''m not at that level', 3),
('BSC_MATH_Y2_Q44_D', 'BSC_MATH_Y2_Q44', 'D', 'No - I''ll try for other good colleges', 4),
('BSC_MATH_Y2_Q44_E', 'BSC_MATH_Y2_Q44', 'E', 'Not aiming for IIT/IISER - have different plans', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial Independence Importance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y2_Q45', 'academic', 'MATH', 2, 'Financial & Career Timeline', 'How important is it for you to become financially independent soon?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y2_Q45_A', 'BSC_MATH_Y2_Q45', 'A', 'Extremely important - it''s my top priority', 1),
('BSC_MATH_Y2_Q45_B', 'BSC_MATH_Y2_Q45', 'B', 'Very important - but not at cost of career goals', 2),
('BSC_MATH_Y2_Q45_C', 'BSC_MATH_Y2_Q45', 'C', 'Moderately important - I can wait few years', 3),
('BSC_MATH_Y2_Q45_D', 'BSC_MATH_Y2_Q45', 'D', 'Not very important - passion matters more than money', 4),
('BSC_MATH_Y2_Q45_E', 'BSC_MATH_Y2_Q45', 'E', 'Not important - family is financially stable', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION COMPLETE
-- Total: 45 questions
-- - 15 kept (Q1-Q7, Q9, Q11-Q16, Q20)
-- - 30 new (Q21-Q45)
-- - 5 removed (Q8, Q10, Q17, Q18, Q19)
-- Multi-select: Q22 (max 3), Q23 (max 2), Q24 (max 2), Q31 (all that apply)
-- =====================================================

