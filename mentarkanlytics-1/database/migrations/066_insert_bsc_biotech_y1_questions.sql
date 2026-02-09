-- =====================================================
-- MIGRATION 066: Insert B.Sc. Biotechnology Year 1 Questions and Options
-- B.Sc. Biotechnology Year 1 - 47 Questions (Q1-Q47)
-- =====================================================
-- 
-- This migration inserts:
-- - 47 B.Sc. Biotechnology Year 1 questions (BSC_BIO_Y1_Q1 to BSC_BIO_Y1_Q47)
-- - 188 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q20: Psychological Mapping (domain = NULL)
-- - Q21-Q40: Academic/Subject-Based (domain = 'academic')
-- - Q41-Q45: Financial/Social/Cultural (domain = NULL)
-- - Q46-Q47: Interests & Hobbies (domain = NULL)
-- - Year = 1 for all questions
-- - Branch = 'BSC' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOTECHNOLOGY YEAR 1 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y1_Q%' AND branch = 'BSC' AND year = 1;

-- =====================================================
-- SECTION A — PSYCHOLOGICAL MAPPING (Q1–Q20)
-- =====================================================

-- Q1: Biological topic with unfamiliar terms
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q1', NULL, 'BSC', 1, 'Psychological Mapping', 'You are introduced to a biological topic involving many unfamiliar terms and pathways. What do you do first?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q1_A', 'BSC_BIO_Y1_Q1', 'A', 'Try to understand the overall process flow', 1),
('BSC_BIO_Y1_Q1_B', 'BSC_BIO_Y1_Q1', 'B', 'Look for diagrams or simplified explanations', 2),
('BSC_BIO_Y1_Q1_C', 'BSC_BIO_Y1_Q1', 'C', 'Feel overwhelmed by the volume', 3),
('BSC_BIO_Y1_Q1_D', 'BSC_BIO_Y1_Q1', 'D', 'Postpone studying until later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Lab manuals feel dense
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q2', NULL, 'BSC', 1, 'Psychological Mapping', 'When lab manuals feel dense and technical, your response is usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q2_A', 'BSC_BIO_Y1_Q2', 'A', 'Break procedures into steps', 1),
('BSC_BIO_Y1_Q2_B', 'BSC_BIO_Y1_Q2', 'B', 'Follow instructions mechanically', 2),
('BSC_BIO_Y1_Q2_C', 'BSC_BIO_Y1_Q2', 'C', 'Feel mentally fatigued', 3),
('BSC_BIO_Y1_Q2_D', 'BSC_BIO_Y1_Q2', 'D', 'Lose motivation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Cannot connect theory to lab work
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q3', NULL, 'BSC', 1, 'Psychological Mapping', 'If you cannot immediately connect theory to lab work, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q3_A', 'BSC_BIO_Y1_Q3', 'A', 'Re-read theory and map steps', 1),
('BSC_BIO_Y1_Q3_B', 'BSC_BIO_Y1_Q3', 'B', 'Ask peers or look up videos', 2),
('BSC_BIO_Y1_Q3_C', 'BSC_BIO_Y1_Q3', 'C', 'Doubt your understanding', 3),
('BSC_BIO_Y1_Q3_D', 'BSC_BIO_Y1_Q3', 'D', 'Focus only on exam-relevant parts', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4-Q20: Continue with remaining psychological questions (same pattern as other streams)
-- Q4: When facing multiple lab assignments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q4', NULL, 'BSC', 1, 'Psychological Mapping', 'When facing multiple lab assignments simultaneously, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q4_A', 'BSC_BIO_Y1_Q4', 'A', 'Prioritize and plan systematically', 1),
('BSC_BIO_Y1_Q4_B', 'BSC_BIO_Y1_Q4', 'B', 'Work on whatever feels urgent', 2),
('BSC_BIO_Y1_Q4_C', 'BSC_BIO_Y1_Q4', 'C', 'Feel overwhelmed and paralyzed', 3),
('BSC_BIO_Y1_Q4_D', 'BSC_BIO_Y1_Q4', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q20: Continue with Q5-Q20 (same pattern as BCA Q5-Q20)
-- Q5: When biological concepts feel abstract
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q5', NULL, 'BSC', 1, 'Psychological Mapping', 'When biological concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q5_A', 'BSC_BIO_Y1_Q5', 'A', 'Seek connections and examples', 1),
('BSC_BIO_Y1_Q5_B', 'BSC_BIO_Y1_Q5', 'B', 'Continue reading hoping it clicks', 2),
('BSC_BIO_Y1_Q5_C', 'BSC_BIO_Y1_Q5', 'C', 'Feel mentally fatigued', 3),
('BSC_BIO_Y1_Q5_D', 'BSC_BIO_Y1_Q5', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q20: Continue with Q6-Q20 (same pattern)
-- Q6: When lab results differ from expected
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q6', NULL, 'BSC', 1, 'Psychological Mapping', 'When lab results differ from expected but seem logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q6_A', 'BSC_BIO_Y1_Q6', 'A', 'Analyze possible reasons systematically', 1),
('BSC_BIO_Y1_Q6_B', 'BSC_BIO_Y1_Q6', 'B', 'Check if others got similar results', 2),
('BSC_BIO_Y1_Q6_C', 'BSC_BIO_Y1_Q6', 'C', 'Doubt yourself', 3),
('BSC_BIO_Y1_Q6_D', 'BSC_BIO_Y1_Q6', 'D', 'Ignore the difference', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q20: Continue with Q7-Q20
-- Q7: When expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q7', NULL, 'BSC', 1, 'Psychological Mapping', 'When expectations increase compared to last semester, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q7_A', 'BSC_BIO_Y1_Q7', 'A', 'Adjusting systems and routines', 1),
('BSC_BIO_Y1_Q7_B', 'BSC_BIO_Y1_Q7', 'B', 'Working harder without structural change', 2),
('BSC_BIO_Y1_Q7_C', 'BSC_BIO_Y1_Q7', 'C', 'Feeling mentally stretched', 3),
('BSC_BIO_Y1_Q7_D', 'BSC_BIO_Y1_Q7', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q20: Continue with Q8-Q20
-- Q8: When work lacks meaning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q8', NULL, 'BSC', 1, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q8_A', 'BSC_BIO_Y1_Q8', 'A', 'Reframe it', 1),
('BSC_BIO_Y1_Q8_B', 'BSC_BIO_Y1_Q8', 'B', 'Push through', 2),
('BSC_BIO_Y1_Q8_C', 'BSC_BIO_Y1_Q8', 'C', 'Lose motivation', 3),
('BSC_BIO_Y1_Q8_D', 'BSC_BIO_Y1_Q8', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q20: Continue with Q9-Q20
-- Q9: Confusion feels like
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q9', NULL, 'BSC', 1, 'Psychological Mapping', 'Confusion in biology currently feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q9_A', 'BSC_BIO_Y1_Q9', 'A', 'A normal phase', 1),
('BSC_BIO_Y1_Q9_B', 'BSC_BIO_Y1_Q9', 'B', 'Temporary discomfort', 2),
('BSC_BIO_Y1_Q9_C', 'BSC_BIO_Y1_Q9', 'C', 'Personal flaw', 3),
('BSC_BIO_Y1_Q9_D', 'BSC_BIO_Y1_Q9', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10-Q20: Continue with Q10-Q20
-- Q10: What drains you most
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q10', NULL, 'BSC', 1, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q10_A', 'BSC_BIO_Y1_Q10', 'A', 'Ambiguity', 1),
('BSC_BIO_Y1_Q10_B', 'BSC_BIO_Y1_Q10', 'B', 'Emotional labor', 2),
('BSC_BIO_Y1_Q10_C', 'BSC_BIO_Y1_Q10', 'C', 'Sustained focus', 3),
('BSC_BIO_Y1_Q10_D', 'BSC_BIO_Y1_Q10', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11-Q20: Continue with Q11-Q20 (same pattern as BCA Q11-Q20)
-- Q11: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q11', NULL, 'BSC', 1, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q11_A', 'BSC_BIO_Y1_Q11', 'A', 'Clear', 1),
('BSC_BIO_Y1_Q11_B', 'BSC_BIO_Y1_Q11', 'B', 'Emerging', 2),
('BSC_BIO_Y1_Q11_C', 'BSC_BIO_Y1_Q11', 'C', 'Unclear', 3),
('BSC_BIO_Y1_Q11_D', 'BSC_BIO_Y1_Q11', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12-Q20: Continue with Q12-Q20
-- Q12: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q12', NULL, 'BSC', 1, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q12_A', 'BSC_BIO_Y1_Q12', 'A', 'Strongly', 1),
('BSC_BIO_Y1_Q12_B', 'BSC_BIO_Y1_Q12', 'B', 'Moderately', 2),
('BSC_BIO_Y1_Q12_C', 'BSC_BIO_Y1_Q12', 'C', 'Slightly', 3),
('BSC_BIO_Y1_Q12_D', 'BSC_BIO_Y1_Q12', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with Q13-Q20
-- Q13: Emotional recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q13', NULL, 'BSC', 1, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q13_A', 'BSC_BIO_Y1_Q13', 'A', 'Quick', 1),
('BSC_BIO_Y1_Q13_B', 'BSC_BIO_Y1_Q13', 'B', 'Moderate', 2),
('BSC_BIO_Y1_Q13_C', 'BSC_BIO_Y1_Q13', 'C', 'Slow', 3),
('BSC_BIO_Y1_Q13_D', 'BSC_BIO_Y1_Q13', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20
-- Q14: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q14', NULL, 'BSC', 1, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q14_A', 'BSC_BIO_Y1_Q14', 'A', 'Strongly', 1),
('BSC_BIO_Y1_Q14_B', 'BSC_BIO_Y1_Q14', 'B', 'Moderately', 2),
('BSC_BIO_Y1_Q14_C', 'BSC_BIO_Y1_Q14', 'C', 'Slightly', 3),
('BSC_BIO_Y1_Q14_D', 'BSC_BIO_Y1_Q14', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20
-- Q15: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q15', NULL, 'BSC', 1, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q15_A', 'BSC_BIO_Y1_Q15', 'A', 'Energized', 1),
('BSC_BIO_Y1_Q15_B', 'BSC_BIO_Y1_Q15', 'B', 'Alert', 2),
('BSC_BIO_Y1_Q15_C', 'BSC_BIO_Y1_Q15', 'C', 'Stressed', 3),
('BSC_BIO_Y1_Q15_D', 'BSC_BIO_Y1_Q15', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20
-- Q16: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q16', NULL, 'BSC', 1, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q16_A', 'BSC_BIO_Y1_Q16', 'A', 'Motivated', 1),
('BSC_BIO_Y1_Q16_B', 'BSC_BIO_Y1_Q16', 'B', 'Neutral', 2),
('BSC_BIO_Y1_Q16_C', 'BSC_BIO_Y1_Q16', 'C', 'Pressured', 3),
('BSC_BIO_Y1_Q16_D', 'BSC_BIO_Y1_Q16', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20
-- Q17: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q17', NULL, 'BSC', 1, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q17_A', 'BSC_BIO_Y1_Q17', 'A', 'Sharper', 1),
('BSC_BIO_Y1_Q17_B', 'BSC_BIO_Y1_Q17', 'B', 'Slightly unstable', 2),
('BSC_BIO_Y1_Q17_C', 'BSC_BIO_Y1_Q17', 'C', 'Disorganized', 3),
('BSC_BIO_Y1_Q17_D', 'BSC_BIO_Y1_Q17', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20
-- Q18: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q18', NULL, 'BSC', 1, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q18_A', 'BSC_BIO_Y1_Q18', 'A', 'Stable', 1),
('BSC_BIO_Y1_Q18_B', 'BSC_BIO_Y1_Q18', 'B', 'Gradually improving', 2),
('BSC_BIO_Y1_Q18_C', 'BSC_BIO_Y1_Q18', 'C', 'Fluctuating', 3),
('BSC_BIO_Y1_Q18_D', 'BSC_BIO_Y1_Q18', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20
-- Q19: Long lab sessions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q19', NULL, 'BSC', 1, 'Psychological Mapping', 'During long lab sessions, your energy pattern is best described as:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q19_A', 'BSC_BIO_Y1_Q19', 'A', 'Stable across the session', 1),
('BSC_BIO_Y1_Q19_B', 'BSC_BIO_Y1_Q19', 'B', 'Strong initially, weaker later', 2),
('BSC_BIO_Y1_Q19_C', 'BSC_BIO_Y1_Q19', 'C', 'Short bursts with breaks', 3),
('BSC_BIO_Y1_Q19_D', 'BSC_BIO_Y1_Q19', 'D', 'Drains quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: When unsure if studying right way
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q20', NULL, 'BSC', 1, 'Psychological Mapping', 'When unsure if you are studying the "right way," you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q20_A', 'BSC_BIO_Y1_Q20', 'A', 'Reflect and adjust your approach', 1),
('BSC_BIO_Y1_Q20_B', 'BSC_BIO_Y1_Q20', 'B', 'Ask others how they study', 2),
('BSC_BIO_Y1_Q20_C', 'BSC_BIO_Y1_Q20', 'C', 'Continue but with self-doubt', 3),
('BSC_BIO_Y1_Q20_D', 'BSC_BIO_Y1_Q20', 'D', 'Put it off', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)
-- =====================================================

-- Q21: Learning cell structure and function
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q21', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning cell structure and function, you understand best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q21_A', 'BSC_BIO_Y1_Q21', 'A', 'You relate structure to biological role', 1),
('BSC_BIO_Y1_Q21_B', 'BSC_BIO_Y1_Q21', 'B', 'You study labeled diagrams', 2),
('BSC_BIO_Y1_Q21_C', 'BSC_BIO_Y1_Q21', 'C', 'You memorize terminology', 3),
('BSC_BIO_Y1_Q21_D', 'BSC_BIO_Y1_Q21', 'D', 'You revise repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Two biochemical processes seem similar
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q22', 'academic', 'BSC', 1, 'Academic Biotechnology', 'If two biochemical processes seem similar, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q22_A', 'BSC_BIO_Y1_Q22', 'A', 'Compare inputs, outputs, and regulation', 1),
('BSC_BIO_Y1_Q22_B', 'BSC_BIO_Y1_Q22', 'B', 'Remember textbook differences', 2),
('BSC_BIO_Y1_Q22_C', 'BSC_BIO_Y1_Q22', 'C', 'Feel confused', 3),
('BSC_BIO_Y1_Q22_D', 'BSC_BIO_Y1_Q22', 'D', 'Ignore the distinction', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Lab observations make more sense
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q23', 'academic', 'BSC', 1, 'Academic Biotechnology', 'Lab observations make more sense to you when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q23_A', 'BSC_BIO_Y1_Q23', 'A', 'You understand the underlying theory', 1),
('BSC_BIO_Y1_Q23_B', 'BSC_BIO_Y1_Q23', 'B', 'You follow procedures carefully', 2),
('BSC_BIO_Y1_Q23_C', 'BSC_BIO_Y1_Q23', 'C', 'You memorize expected results', 3),
('BSC_BIO_Y1_Q23_D', 'BSC_BIO_Y1_Q23', 'D', 'You revise before practical exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24-Q40: Continue with remaining academic questions
-- Q24: Learning enzymes
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q24', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about enzymes, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q24_A', 'BSC_BIO_Y1_Q24', 'A', 'Understanding their role in biological processes', 1),
('BSC_BIO_Y1_Q24_B', 'BSC_BIO_Y1_Q24', 'B', 'Seeing examples and diagrams', 2),
('BSC_BIO_Y1_Q24_C', 'BSC_BIO_Y1_Q24', 'C', 'Memorizing enzyme names and functions', 3),
('BSC_BIO_Y1_Q24_D', 'BSC_BIO_Y1_Q24', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25-Q40: Continue with Q25-Q40 (covering metabolism, microscopy, lab interpretation, observation skills)
-- Q25: Understanding metabolism
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q25', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about metabolism, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q25_A', 'BSC_BIO_Y1_Q25', 'A', 'Understanding energy flow and pathways', 1),
('BSC_BIO_Y1_Q25_B', 'BSC_BIO_Y1_Q25', 'B', 'Following step-by-step processes', 2),
('BSC_BIO_Y1_Q25_C', 'BSC_BIO_Y1_Q25', 'C', 'Memorizing pathway names', 3),
('BSC_BIO_Y1_Q25_D', 'BSC_BIO_Y1_Q25', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26-Q40: Continue with Q26-Q40
-- Q26: Microscopy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q26', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When using microscopy, you understand what you see through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q26_A', 'BSC_BIO_Y1_Q26', 'A', 'Relating observations to biological structures', 1),
('BSC_BIO_Y1_Q26_B', 'BSC_BIO_Y1_Q26', 'B', 'Comparing with reference images', 2),
('BSC_BIO_Y1_Q26_C', 'BSC_BIO_Y1_Q26', 'C', 'Memorizing what structures look like', 3),
('BSC_BIO_Y1_Q26_D', 'BSC_BIO_Y1_Q26', 'D', 'Focusing on exam images', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with Q27-Q40
-- Q27: Lab interpretation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q27', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When interpreting lab results, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q27_A', 'BSC_BIO_Y1_Q27', 'A', 'Connect results to theoretical expectations', 1),
('BSC_BIO_Y1_Q27_B', 'BSC_BIO_Y1_Q27', 'B', 'Compare with expected outcomes', 2),
('BSC_BIO_Y1_Q27_C', 'BSC_BIO_Y1_Q27', 'C', 'Memorize typical results', 3),
('BSC_BIO_Y1_Q27_D', 'BSC_BIO_Y1_Q27', 'D', 'Focus on exam patterns', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40
-- Q28: Observation skills
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q28', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When developing observation skills in labs, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q28_A', 'BSC_BIO_Y1_Q28', 'A', 'Understand what to look for and why', 1),
('BSC_BIO_Y1_Q28_B', 'BSC_BIO_Y1_Q28', 'B', 'Follow observation checklists', 2),
('BSC_BIO_Y1_Q28_C', 'BSC_BIO_Y1_Q28', 'C', 'Memorize what you should see', 3),
('BSC_BIO_Y1_Q28_D', 'BSC_BIO_Y1_Q28', 'D', 'Focus on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: Basic biochemistry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q29', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning basic biochemistry, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q29_A', 'BSC_BIO_Y1_Q29', 'A', 'Understanding molecular interactions', 1),
('BSC_BIO_Y1_Q29_B', 'BSC_BIO_Y1_Q29', 'B', 'Seeing chemical structures and reactions', 2),
('BSC_BIO_Y1_Q29_C', 'BSC_BIO_Y1_Q29', 'C', 'Memorizing formulas and structures', 3),
('BSC_BIO_Y1_Q29_D', 'BSC_BIO_Y1_Q29', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30: Introductory microbiology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q30', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning introductory microbiology, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q30_A', 'BSC_BIO_Y1_Q30', 'A', 'Understanding microbial roles and interactions', 1),
('BSC_BIO_Y1_Q30_B', 'BSC_BIO_Y1_Q30', 'B', 'Seeing examples and cultures', 2),
('BSC_BIO_Y1_Q30_C', 'BSC_BIO_Y1_Q30', 'C', 'Memorizing microbial names and characteristics', 3),
('BSC_BIO_Y1_Q30_D', 'BSC_BIO_Y1_Q30', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40
-- Q31: Biological pathways
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q31', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning biological pathways, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q31_A', 'BSC_BIO_Y1_Q31', 'A', 'Tracing step-by-step with understanding', 1),
('BSC_BIO_Y1_Q31_B', 'BSC_BIO_Y1_Q31', 'B', 'Following pathway diagrams', 2),
('BSC_BIO_Y1_Q31_C', 'BSC_BIO_Y1_Q31', 'C', 'Memorizing pathway steps', 3),
('BSC_BIO_Y1_Q31_D', 'BSC_BIO_Y1_Q31', 'D', 'Focusing on exam pathways', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32: Lab safety and protocols
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q32', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning lab safety and protocols, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q32_A', 'BSC_BIO_Y1_Q32', 'A', 'Understand the reasoning behind protocols', 1),
('BSC_BIO_Y1_Q32_B', 'BSC_BIO_Y1_Q32', 'B', 'Follow procedures step by step', 2),
('BSC_BIO_Y1_Q32_C', 'BSC_BIO_Y1_Q32', 'C', 'Memorize safety rules', 3),
('BSC_BIO_Y1_Q32_D', 'BSC_BIO_Y1_Q32', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33: Biological molecules
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q33', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological molecules, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q33_A', 'BSC_BIO_Y1_Q33', 'A', 'Understanding their structure-function relationships', 1),
('BSC_BIO_Y1_Q33_B', 'BSC_BIO_Y1_Q33', 'B', 'Seeing molecular models and diagrams', 2),
('BSC_BIO_Y1_Q33_C', 'BSC_BIO_Y1_Q33', 'C', 'Memorizing molecular names and structures', 3),
('BSC_BIO_Y1_Q33_D', 'BSC_BIO_Y1_Q33', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34: Cell division
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q34', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about cell division, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q34_A', 'BSC_BIO_Y1_Q34', 'A', 'Understanding the purpose and stages', 1),
('BSC_BIO_Y1_Q34_B', 'BSC_BIO_Y1_Q34', 'B', 'Following stage-by-stage diagrams', 2),
('BSC_BIO_Y1_Q34_C', 'BSC_BIO_Y1_Q34', 'C', 'Memorizing stage names', 3),
('BSC_BIO_Y1_Q34_D', 'BSC_BIO_Y1_Q34', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35: Biological systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q35', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological systems, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q35_A', 'BSC_BIO_Y1_Q35', 'A', 'Understanding how components interact', 1),
('BSC_BIO_Y1_Q35_B', 'BSC_BIO_Y1_Q35', 'B', 'Seeing system diagrams', 2),
('BSC_BIO_Y1_Q35_C', 'BSC_BIO_Y1_Q35', 'C', 'Memorizing system components', 3),
('BSC_BIO_Y1_Q35_D', 'BSC_BIO_Y1_Q35', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36: Lab techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q36', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning lab techniques, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q36_A', 'BSC_BIO_Y1_Q36', 'A', 'Understanding the principles behind techniques', 1),
('BSC_BIO_Y1_Q36_B', 'BSC_BIO_Y1_Q36', 'B', 'Following procedures step by step', 2),
('BSC_BIO_Y1_Q36_C', 'BSC_BIO_Y1_Q36', 'C', 'Memorizing technique steps', 3),
('BSC_BIO_Y1_Q36_D', 'BSC_BIO_Y1_Q36', 'D', 'Focusing on exam procedures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37: Data recording
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q37', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When recording lab data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q37_A', 'BSC_BIO_Y1_Q37', 'A', 'Understand what data means and why it matters', 1),
('BSC_BIO_Y1_Q37_B', 'BSC_BIO_Y1_Q37', 'B', 'Follow recording formats', 2),
('BSC_BIO_Y1_Q37_C', 'BSC_BIO_Y1_Q37', 'C', 'Record what is required', 3),
('BSC_BIO_Y1_Q37_D', 'BSC_BIO_Y1_Q37', 'D', 'Focus on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38: Biological diversity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q38', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological diversity, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q38_A', 'BSC_BIO_Y1_Q38', 'A', 'Understanding classification principles', 1),
('BSC_BIO_Y1_Q38_B', 'BSC_BIO_Y1_Q38', 'B', 'Seeing examples and categories', 2),
('BSC_BIO_Y1_Q38_C', 'BSC_BIO_Y1_Q38', 'C', 'Memorizing classification names', 3),
('BSC_BIO_Y1_Q38_D', 'BSC_BIO_Y1_Q38', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39: Lab reports
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q39', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When writing lab reports, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q39_A', 'BSC_BIO_Y1_Q39', 'A', 'Analyze results and connect to theory', 1),
('BSC_BIO_Y1_Q39_B', 'BSC_BIO_Y1_Q39', 'B', 'Follow report templates', 2),
('BSC_BIO_Y1_Q39_C', 'BSC_BIO_Y1_Q39', 'C', 'Fill in required sections', 3),
('BSC_BIO_Y1_Q39_D', 'BSC_BIO_Y1_Q39', 'D', 'Focus on meeting requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 1 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q40', 'academic', 'BSC', 1, 'Academic Biotechnology', 'At this stage, your understanding of biotechnology feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q40_A', 'BSC_BIO_Y1_Q40', 'A', 'Increasingly systematic and connected', 1),
('BSC_BIO_Y1_Q40_B', 'BSC_BIO_Y1_Q40', 'B', 'Somewhat connected through examples', 2),
('BSC_BIO_Y1_Q40_C', 'BSC_BIO_Y1_Q40', 'C', 'Fragmented and memorization-based', 3),
('BSC_BIO_Y1_Q40_D', 'BSC_BIO_Y1_Q40', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)
-- =====================================================

-- Q41: Unexpected academic expenses
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q41', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q41_A', 'BSC_BIO_Y1_Q41', 'A', 'You manage without major disruption', 1),
('BSC_BIO_Y1_Q41_B', 'BSC_BIO_Y1_Q41', 'B', 'You adjust plans slightly', 2),
('BSC_BIO_Y1_Q41_C', 'BSC_BIO_Y1_Q41', 'C', 'You feel stressed', 3),
('BSC_BIO_Y1_Q41_D', 'BSC_BIO_Y1_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q42', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q42_A', 'BSC_BIO_Y1_Q42', 'A', 'Easily available', 1),
('BSC_BIO_Y1_Q42_B', 'BSC_BIO_Y1_Q42', 'B', 'Usually available', 2),
('BSC_BIO_Y1_Q42_C', 'BSC_BIO_Y1_Q42', 'C', 'Inconsistent', 3),
('BSC_BIO_Y1_Q42_D', 'BSC_BIO_Y1_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q43', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q43_A', 'BSC_BIO_Y1_Q43', 'A', 'Rarely', 1),
('BSC_BIO_Y1_Q43_B', 'BSC_BIO_Y1_Q43', 'B', 'Occasionally', 2),
('BSC_BIO_Y1_Q43_C', 'BSC_BIO_Y1_Q43', 'C', 'Frequently', 3),
('BSC_BIO_Y1_Q43_D', 'BSC_BIO_Y1_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q44', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'Opportunities like workshops or research programs feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q44_A', 'BSC_BIO_Y1_Q44', 'A', 'Easily accessible', 1),
('BSC_BIO_Y1_Q44_B', 'BSC_BIO_Y1_Q44', 'B', 'Occasionally accessible', 2),
('BSC_BIO_Y1_Q44_C', 'BSC_BIO_Y1_Q44', 'C', 'Hard to access', 3),
('BSC_BIO_Y1_Q44_D', 'BSC_BIO_Y1_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q45', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q45_A', 'BSC_BIO_Y1_Q45', 'A', 'Manageable', 1),
('BSC_BIO_Y1_Q45_B', 'BSC_BIO_Y1_Q45', 'B', 'Present but controllable', 2),
('BSC_BIO_Y1_Q45_C', 'BSC_BIO_Y1_Q45', 'C', 'Stressful', 3),
('BSC_BIO_Y1_Q45_D', 'BSC_BIO_Y1_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q46–Q47)
-- =====================================================

-- Q46: Free time activities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q46', NULL, 'BSC', 1, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q46_A', 'BSC_BIO_Y1_Q46', 'A', 'Reading or exploring scientific topics', 1),
('BSC_BIO_Y1_Q46_B', 'BSC_BIO_Y1_Q46', 'B', 'Nature or outdoor activities', 2),
('BSC_BIO_Y1_Q46_C', 'BSC_BIO_Y1_Q46', 'C', 'Entertainment and media', 3),
('BSC_BIO_Y1_Q46_D', 'BSC_BIO_Y1_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: Activity that makes you lose track of time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q47', NULL, 'BSC', 1, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q47_A', 'BSC_BIO_Y1_Q47', 'A', 'Learning or scientific exploration', 1),
('BSC_BIO_Y1_Q47_B', 'BSC_BIO_Y1_Q47', 'B', 'Creative or hands-on activities', 2),
('BSC_BIO_Y1_Q47_C', 'BSC_BIO_Y1_Q47', 'C', 'Games or media', 3),
('BSC_BIO_Y1_Q47_D', 'BSC_BIO_Y1_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 066 COMPLETE
-- =====================================================
-- B.Sc. Biotechnology Year 1 - 47 questions (Q1-Q47) inserted
-- =====================================================

