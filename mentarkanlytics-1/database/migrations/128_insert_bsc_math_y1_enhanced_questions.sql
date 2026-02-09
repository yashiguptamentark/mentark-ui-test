-- =====================================================
-- MIGRATION 128: Insert B.Sc. Mathematics Year 1 Enhanced Questions (Q21-Q40)
-- B.Sc. Mathematics Year 1 - Adding Q21-Q40 to complete 40 questions
-- =====================================================
-- 
-- This migration adds Q21-Q40 to the existing 20 questions (Q1-Q20)
-- Following the pattern from B.Sc Chemistry and Biology Year 1
--
-- Structure:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL) - Already exists in migration 071
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic') - Already exists in migration 071
-- - Q21-Q30: Additional Academic / Subject Handling (domain = 'academic') - NEW
-- - Q31-Q37: Financial/Social/Cultural (domain = NULL) - 7 questions - NEW
-- - Q38-Q40: Interests & Hobbies (domain = NULL) - 3 questions - NEW
--
-- Total: 40 questions (20 existing + 20 new)
-- Branch = 'MATH' for all questions
-- Year = 1 for all questions
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- SECTION C — ADDITIONAL ACADEMIC / SUBJECT HANDLING (Q21–Q30)
-- =====================================================

-- Q21: Advanced calculus applications
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q21', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When learning advanced calculus applications (like optimization, related rates), you find clarity when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q21_A', 'BSC_MATH_Y1_Q21', 'A', 'You understand the geometric or physical interpretation', 1),
('BSC_MATH_Y1_Q21_B', 'BSC_MATH_Y1_Q21', 'B', 'You work through many practice problems', 2),
('BSC_MATH_Y1_Q21_C', 'BSC_MATH_Y1_Q21', 'C', 'You memorize the problem-solving steps', 3),
('BSC_MATH_Y1_Q21_D', 'BSC_MATH_Y1_Q21', 'D', 'You focus on exam-style questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Differential equations approach
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q22', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When first encountering differential equations, your approach is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q22_A', 'BSC_MATH_Y1_Q22', 'A', 'Understand the underlying physical or mathematical meaning', 1),
('BSC_MATH_Y1_Q22_B', 'BSC_MATH_Y1_Q22', 'B', 'Learn solution techniques through examples', 2),
('BSC_MATH_Y1_Q22_C', 'BSC_MATH_Y1_Q22', 'C', 'Memorize solution formulas', 3),
('BSC_MATH_Y1_Q22_D', 'BSC_MATH_Y1_Q22', 'D', 'Focus on standard types that appear in exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Number theory interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q23', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When studying number theory concepts, you find them:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q23_A', 'BSC_MATH_Y1_Q23', 'A', 'Fascinating - love the logical puzzles', 1),
('BSC_MATH_Y1_Q23_B', 'BSC_MATH_Y1_Q23', 'B', 'Interesting but challenging', 2),
('BSC_MATH_Y1_Q23_C', 'BSC_MATH_Y1_Q23', 'C', 'Abstract and difficult to connect with', 3),
('BSC_MATH_Y1_Q23_D', 'BSC_MATH_Y1_Q23', 'D', 'Not very engaging', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Geometry and topology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q24', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When learning geometric or topological concepts, you prefer:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q24_A', 'BSC_MATH_Y1_Q24', 'A', 'Visual and intuitive understanding first', 1),
('BSC_MATH_Y1_Q24_B', 'BSC_MATH_Y1_Q24', 'B', 'Rigorous definitions and proofs', 2),
('BSC_MATH_Y1_Q24_C', 'BSC_MATH_Y1_Q24', 'C', 'Examples and applications', 3),
('BSC_MATH_Y1_Q24_D', 'BSC_MATH_Y1_Q24', 'D', 'Focus on computational aspects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Mathematical modeling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q25', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When working on mathematical modeling problems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q25_A', 'BSC_MATH_Y1_Q25', 'A', 'Enjoy connecting math to real-world problems', 1),
('BSC_MATH_Y1_Q25_B', 'BSC_MATH_Y1_Q25', 'B', 'Find it interesting but prefer pure math', 2),
('BSC_MATH_Y1_Q25_C', 'BSC_MATH_Y1_Q25', 'C', 'Find it challenging to translate problems', 3),
('BSC_MATH_Y1_Q25_D', 'BSC_MATH_Y1_Q25', 'D', 'Prefer theoretical problems over applications', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Abstract algebra comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q26', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When first encountering abstract algebra (groups, rings, fields), you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q26_A', 'BSC_MATH_Y1_Q26', 'A', 'Appreciate the structural beauty and generality', 1),
('BSC_MATH_Y1_Q26_B', 'BSC_MATH_Y1_Q26', 'B', 'Work through examples to understand patterns', 2),
('BSC_MATH_Y1_Q26_C', 'BSC_MATH_Y1_Q26', 'C', 'Find it too abstract and disconnected', 3),
('BSC_MATH_Y1_Q26_D', 'BSC_MATH_Y1_Q26', 'D', 'Memorize definitions and theorems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Probability and statistics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q27', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When learning probability and statistics, you find clarity when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q27_A', 'BSC_MATH_Y1_Q27', 'A', 'You understand the underlying probabilistic reasoning', 1),
('BSC_MATH_Y1_Q27_B', 'BSC_MATH_Y1_Q27', 'B', 'You see real-world applications and examples', 2),
('BSC_MATH_Y1_Q27_C', 'BSC_MATH_Y1_Q27', 'C', 'You memorize formulas and distributions', 3),
('BSC_MATH_Y1_Q27_D', 'BSC_MATH_Y1_Q27', 'D', 'You focus on computational techniques', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Mathematical software and computation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q28', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When using mathematical software (MATLAB, Mathematica, Python) for math problems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q28_A', 'BSC_MATH_Y1_Q28', 'A', 'Enjoy exploring and experimenting computationally', 1),
('BSC_MATH_Y1_Q28_B', 'BSC_MATH_Y1_Q28', 'B', 'Use it as a tool to verify theoretical work', 2),
('BSC_MATH_Y1_Q28_C', 'BSC_MATH_Y1_Q28', 'C', 'Prefer doing calculations by hand', 3),
('BSC_MATH_Y1_Q28_D', 'BSC_MATH_Y1_Q28', 'D', 'Find it unnecessary for pure mathematics', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Mathematical communication
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q29', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'When explaining mathematical concepts to others, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q29_A', 'BSC_MATH_Y1_Q29', 'A', 'Enjoy breaking down complex ideas clearly', 1),
('BSC_MATH_Y1_Q29_B', 'BSC_MATH_Y1_Q29', 'B', 'Use examples and analogies', 2),
('BSC_MATH_Y1_Q29_C', 'BSC_MATH_Y1_Q29', 'C', 'Find it challenging to simplify', 3),
('BSC_MATH_Y1_Q29_D', 'BSC_MATH_Y1_Q29', 'D', 'Prefer working alone', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Research interest in mathematics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q30', 'academic', 'MATH', 1, 'Academic / Subject Handling', 'How interested are you in doing mathematical research?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q30_A', 'BSC_MATH_Y1_Q30', 'A', 'Very interested - want to discover new mathematics', 1),
('BSC_MATH_Y1_Q30_B', 'BSC_MATH_Y1_Q30', 'B', 'Somewhat interested - exploring the possibility', 2),
('BSC_MATH_Y1_Q30_C', 'BSC_MATH_Y1_Q30', 'C', 'Not sure - need to learn more first', 3),
('BSC_MATH_Y1_Q30_D', 'BSC_MATH_Y1_Q30', 'D', 'Not interested - prefer applied or teaching', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — FINANCIAL/SOCIAL/CULTURAL (Q31–Q37)
-- =====================================================

-- Q31: Family financial support for higher studies
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q31', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'Can your family support you financially for M.Sc or PhD in Mathematics?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q31_A', 'BSC_MATH_Y1_Q31', 'A', 'Yes, comfortably - can support ₹50k-1L per year', 1),
('BSC_MATH_Y1_Q31_B', 'BSC_MATH_Y1_Q31', 'B', 'Yes, with planning - can support ₹30-50k per year', 2),
('BSC_MATH_Y1_Q31_C', 'BSC_MATH_Y1_Q31', 'C', 'Limited support - only ₹10-30k per year', 3),
('BSC_MATH_Y1_Q31_D', 'BSC_MATH_Y1_Q31', 'D', 'Cannot support - I need to earn soon', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Income urgency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q32', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'How urgently do you need to start earning money?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q32_A', 'BSC_MATH_Y1_Q32', 'A', 'Very urgent - need income within 6 months', 1),
('BSC_MATH_Y1_Q32_B', 'BSC_MATH_Y1_Q32', 'B', 'Urgent - need income within 1-2 years', 2),
('BSC_MATH_Y1_Q32_C', 'BSC_MATH_Y1_Q32', 'C', 'Can wait 2-3 years - okay with M.Sc', 3),
('BSC_MATH_Y1_Q32_D', 'BSC_MATH_Y1_Q32', 'D', 'Can wait 5+ years - PhD is fine', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Family expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q33', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'What do your family members expect from your career?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q33_A', 'BSC_MATH_Y1_Q33', 'A', 'Do what makes you happy - no pressure', 1),
('BSC_MATH_Y1_Q33_B', 'BSC_MATH_Y1_Q33', 'B', 'We support you but need clarity on your plan', 2),
('BSC_MATH_Y1_Q33_C', 'BSC_MATH_Y1_Q33', 'C', 'You need to start earning soon', 3),
('BSC_MATH_Y1_Q33_D', 'BSC_MATH_Y1_Q33', 'D', 'We invested in your education - show results', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Social comparison
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q34', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'When you see your Engineering friends getting jobs, how do you feel?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q34_A', 'BSC_MATH_Y1_Q34', 'A', 'Happy for them - my path is different', 1),
('BSC_MATH_Y1_Q34_B', 'BSC_MATH_Y1_Q34', 'B', 'Slightly anxious but okay with my choice', 2),
('BSC_MATH_Y1_Q34_C', 'BSC_MATH_Y1_Q34', 'C', 'Very anxious - questioning my choice', 3),
('BSC_MATH_Y1_Q34_D', 'BSC_MATH_Y1_Q34', 'D', 'Regretful - should have done Engineering', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Location flexibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q35', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'How flexible are you about location for higher studies or job?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q35_A', 'BSC_MATH_Y1_Q35', 'A', 'Anywhere in India - fully flexible', 1),
('BSC_MATH_Y1_Q35_B', 'BSC_MATH_Y1_Q35', 'B', 'Metros and major cities only', 2),
('BSC_MATH_Y1_Q35_C', 'BSC_MATH_Y1_Q35', 'C', 'Specific regions only', 3),
('BSC_MATH_Y1_Q35_D', 'BSC_MATH_Y1_Q35', 'D', 'Same state/city - prefer staying close', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Career path awareness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q36', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'How much do you know about career paths for mathematics graduates?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q36_A', 'BSC_MATH_Y1_Q36', 'A', 'Very aware - researched multiple paths', 1),
('BSC_MATH_Y1_Q36_B', 'BSC_MATH_Y1_Q36', 'B', 'Somewhat aware - know basic options', 2),
('BSC_MATH_Y1_Q36_C', 'BSC_MATH_Y1_Q36', 'C', 'Limited awareness - need to explore', 3),
('BSC_MATH_Y1_Q36_D', 'BSC_MATH_Y1_Q36', 'D', 'Not aware - figuring it out', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Competitive exam interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q37', NULL, 'MATH', 1, 'Financial/Social/Cultural', 'Are you planning to take competitive exams (JAM, GATE, NET) for higher studies?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q37_A', 'BSC_MATH_Y1_Q37', 'A', 'Yes, definitely - already preparing', 1),
('BSC_MATH_Y1_Q37_B', 'BSC_MATH_Y1_Q37', 'B', 'Yes, planning to start soon', 2),
('BSC_MATH_Y1_Q37_C', 'BSC_MATH_Y1_Q37', 'C', 'Maybe - not sure yet', 3),
('BSC_MATH_Y1_Q37_D', 'BSC_MATH_Y1_Q37', 'D', 'No, not planning to take', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION E — INTERESTS & HOBBIES (Q38–Q40)
-- =====================================================

-- Q38: Mathematical puzzles and games
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q38', NULL, 'MATH', 1, 'Interests & Hobbies', 'Do you enjoy solving mathematical puzzles, brain teasers, or logic games in your free time?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q38_A', 'BSC_MATH_Y1_Q38', 'A', 'Yes, love them - do regularly', 1),
('BSC_MATH_Y1_Q38_B', 'BSC_MATH_Y1_Q38', 'B', 'Yes, occasionally enjoy them', 2),
('BSC_MATH_Y1_Q38_C', 'BSC_MATH_Y1_Q38', 'C', 'Not really - prefer other activities', 3),
('BSC_MATH_Y1_Q38_D', 'BSC_MATH_Y1_Q38', 'D', 'Never tried', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Reading mathematical content
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q39', NULL, 'MATH', 1, 'Interests & Hobbies', 'Do you read mathematical books, articles, or watch math-related content outside of coursework?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q39_A', 'BSC_MATH_Y1_Q39', 'A', 'Yes, regularly - it''s a hobby', 1),
('BSC_MATH_Y1_Q39_B', 'BSC_MATH_Y1_Q39', 'B', 'Yes, sometimes when interested', 2),
('BSC_MATH_Y1_Q39_C', 'BSC_MATH_Y1_Q39', 'C', 'Rarely - only for assignments', 3),
('BSC_MATH_Y1_Q39_D', 'BSC_MATH_Y1_Q39', 'D', 'Never - not interested', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Teaching or tutoring interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y1_Q40', NULL, 'MATH', 1, 'Interests & Hobbies', 'Have you ever helped others understand mathematics (tutoring, explaining to friends)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y1_Q40_A', 'BSC_MATH_Y1_Q40', 'A', 'Yes, regularly - enjoy teaching', 1),
('BSC_MATH_Y1_Q40_B', 'BSC_MATH_Y1_Q40', 'B', 'Yes, occasionally when asked', 2),
('BSC_MATH_Y1_Q40_C', 'BSC_MATH_Y1_Q40', 'C', 'Rarely - not comfortable explaining', 3),
('BSC_MATH_Y1_Q40_D', 'BSC_MATH_Y1_Q40', 'D', 'Never - prefer not to', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 128 COMPLETE
-- =====================================================
-- B.Sc. Mathematics Year 1 - Now has 40 questions (Q1-Q40)
-- - Q1-Q10: Cognitive & Psychological (existing)
-- - Q11-Q20: Academic / Subject Handling (existing)
-- - Q21-Q30: Additional Academic / Subject Handling (NEW)
-- - Q31-Q37: Financial/Social/Cultural (NEW - 7 questions)
-- - Q38-Q40: Interests & Hobbies (NEW - 3 questions)
-- =====================================================
