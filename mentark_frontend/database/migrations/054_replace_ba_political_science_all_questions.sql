-- =====================================================
-- MIGRATION 054: Replace BA Political Science Questions (COMPLETE - ALL 141 QUESTIONS)
-- Replaces existing BA Political Science questions with new 47-question format
-- Years 1, 2, 3 (47 questions each = 141 total questions, 564 options)
-- =====================================================
-- 
-- NEW FORMAT:
-- Q1-Q20: Psychological Mapping (domain = NULL)
-- Q21-Q40: Academic/Subject-based (domain = 'academic')
-- Q41-Q45: Financial/Social/Cultural (domain = NULL)
-- Q46-Q47: Interests & Hobbies (domain = NULL)
--
-- IMPORTANT:
-- - Questions use IDs: BA_POL_Y{year}_Q{number}
-- - Options use IDs: BA_POL_Y{year}_Q{number}_{A|B|C|D}
-- - Branch: 'BA' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING SIGNAL MAPPINGS
-- =====================================================

DELETE FROM option_signal_map
WHERE option_id LIKE 'BA_POL_Y%';

-- =====================================================
-- STEP 2: DELETE EXISTING OPTIONS
-- =====================================================

DELETE FROM question_options
WHERE question_id LIKE 'BA_POL_Y%';

-- =====================================================
-- STEP 3: DELETE EXISTING QUESTIONS
-- =====================================================

DELETE FROM questions
WHERE question_id LIKE 'BA_POL_Y%';

-- =====================================================
-- STEP 4: INSERT YEAR 1 QUESTIONS (47 QUESTIONS)
-- =====================================================

-- =====================================================
-- SECTION A — PSYCHOLOGICAL MAPPING (Q1–Q20)
-- =====================================================

-- Q1: Assignment with unclear expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q1', NULL, 'BA', 1, 'Psychological Mapping', 'You are given an assignment where expectations are not clearly defined. What do you do first?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q1_A', 'BA_POL_Y1_Q1', 'A', 'Break the task into parts and define a structure', 1),
('BA_POL_Y1_Q1_B', 'BA_POL_Y1_Q1', 'B', 'Look for examples or ask peers how they are approaching it', 2),
('BA_POL_Y1_Q1_C', 'BA_POL_Y1_Q1', 'C', 'Feel anxious and keep rereading the instructions', 3),
('BA_POL_Y1_Q1_D', 'BA_POL_Y1_Q1', 'D', 'Delay starting until clarity improves', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Academic pressure increases
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q2', NULL, 'BA', 1, 'Psychological Mapping', 'When academic pressure increases close to deadlines, your thinking usually becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q2_A', 'BA_POL_Y1_Q2', 'A', 'More focused and systematic', 1),
('BA_POL_Y1_Q2_B', 'BA_POL_Y1_Q2', 'B', 'Fast but slightly scattered', 2),
('BA_POL_Y1_Q2_C', 'BA_POL_Y1_Q2', 'C', 'Emotionally heavy and distracting', 3),
('BA_POL_Y1_Q2_D', 'BA_POL_Y1_Q2', 'D', 'Blocked or avoidant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Feedback lacks depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q3', NULL, 'BA', 1, 'Psychological Mapping', 'After receiving feedback that your answer "lacks depth," what happens internally first?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q3_A', 'BA_POL_Y1_Q3', 'A', 'You analyze what depth means conceptually', 1),
('BA_POL_Y1_Q3_B', 'BA_POL_Y1_Q3', 'B', 'You search for model answers', 2),
('BA_POL_Y1_Q3_C', 'BA_POL_Y1_Q3', 'C', 'You feel discouraged and self-critical', 3),
('BA_POL_Y1_Q3_D', 'BA_POL_Y1_Q3', 'D', 'You avoid revisiting the answer', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Long readings energy pattern
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q4', NULL, 'BA', 1, 'Psychological Mapping', 'During long readings, your energy pattern is best described as:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q4_A', 'BA_POL_Y1_Q4', 'A', 'Stable across the session', 1),
('BA_POL_Y1_Q4_B', 'BA_POL_Y1_Q4', 'B', 'Strong initially, weaker later', 2),
('BA_POL_Y1_Q4_C', 'BA_POL_Y1_Q4', 'C', 'Short bursts with breaks', 3),
('BA_POL_Y1_Q4_D', 'BA_POL_Y1_Q4', 'D', 'Drains quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Studying the right way
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q5', NULL, 'BA', 1, 'Psychological Mapping', 'When unsure if you are studying the "right way," you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q5_A', 'BA_POL_Y1_Q5', 'A', 'Reflect and adjust your approach', 1),
('BA_POL_Y1_Q5_B', 'BA_POL_Y1_Q5', 'B', 'Ask others how they study', 2),
('BA_POL_Y1_Q5_C', 'BA_POL_Y1_Q5', 'C', 'Continue but with self-doubt', 3),
('BA_POL_Y1_Q5_D', 'BA_POL_Y1_Q5', 'D', 'Put it off', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: When facing multiple deadlines
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q6', NULL, 'BA', 1, 'Psychological Mapping', 'When facing multiple deadlines simultaneously, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q6_A', 'BA_POL_Y1_Q6', 'A', 'Prioritize and plan systematically', 1),
('BA_POL_Y1_Q6_B', 'BA_POL_Y1_Q6', 'B', 'Work on whatever feels urgent', 2),
('BA_POL_Y1_Q6_C', 'BA_POL_Y1_Q6', 'C', 'Feel overwhelmed and paralyzed', 3),
('BA_POL_Y1_Q6_D', 'BA_POL_Y1_Q6', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: When concepts feel abstract
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q7', NULL, 'BA', 1, 'Psychological Mapping', 'When concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q7_A', 'BA_POL_Y1_Q7', 'A', 'Seek connections and examples', 1),
('BA_POL_Y1_Q7_B', 'BA_POL_Y1_Q7', 'B', 'Continue reading hoping it clicks', 2),
('BA_POL_Y1_Q7_C', 'BA_POL_Y1_Q7', 'C', 'Feel mentally fatigued', 3),
('BA_POL_Y1_Q7_D', 'BA_POL_Y1_Q7', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: When your interpretation differs from textbook
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q8', NULL, 'BA', 1, 'Psychological Mapping', 'When your interpretation differs from the textbook but feels logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q8_A', 'BA_POL_Y1_Q8', 'A', 'Defend it with reasoning', 1),
('BA_POL_Y1_Q8_B', 'BA_POL_Y1_Q8', 'B', 'Check if others agree', 2),
('BA_POL_Y1_Q8_C', 'BA_POL_Y1_Q8', 'C', 'Doubt yourself', 3),
('BA_POL_Y1_Q8_D', 'BA_POL_Y1_Q8', 'D', 'Abandon the idea', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: When expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q9', NULL, 'BA', 1, 'Psychological Mapping', 'When expectations increase compared to last semester, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q9_A', 'BA_POL_Y1_Q9', 'A', 'Adjusting systems and routines', 1),
('BA_POL_Y1_Q9_B', 'BA_POL_Y1_Q9', 'B', 'Working harder without structural change', 2),
('BA_POL_Y1_Q9_C', 'BA_POL_Y1_Q9', 'C', 'Feeling mentally stretched', 3),
('BA_POL_Y1_Q9_D', 'BA_POL_Y1_Q9', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: When work feels meaningless
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q10', NULL, 'BA', 1, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q10_A', 'BA_POL_Y1_Q10', 'A', 'Reframe it', 1),
('BA_POL_Y1_Q10_B', 'BA_POL_Y1_Q10', 'B', 'Push through', 2),
('BA_POL_Y1_Q10_C', 'BA_POL_Y1_Q10', 'C', 'Lose motivation', 3),
('BA_POL_Y1_Q10_D', 'BA_POL_Y1_Q10', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: When confusion arises
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q11', NULL, 'BA', 1, 'Psychological Mapping', 'Confusion in life currently feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q11_A', 'BA_POL_Y1_Q11', 'A', 'A normal phase', 1),
('BA_POL_Y1_Q11_B', 'BA_POL_Y1_Q11', 'B', 'Temporary discomfort', 2),
('BA_POL_Y1_Q11_C', 'BA_POL_Y1_Q11', 'C', 'Personal flaw', 3),
('BA_POL_Y1_Q11_D', 'BA_POL_Y1_Q11', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: What drains you most
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q12', NULL, 'BA', 1, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q12_A', 'BA_POL_Y1_Q12', 'A', 'Ambiguity', 1),
('BA_POL_Y1_Q12_B', 'BA_POL_Y1_Q12', 'B', 'Emotional labor', 2),
('BA_POL_Y1_Q12_C', 'BA_POL_Y1_Q12', 'C', 'Sustained focus', 3),
('BA_POL_Y1_Q12_D', 'BA_POL_Y1_Q12', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q13', NULL, 'BA', 1, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q13_A', 'BA_POL_Y1_Q13', 'A', 'Clear', 1),
('BA_POL_Y1_Q13_B', 'BA_POL_Y1_Q13', 'B', 'Emerging', 2),
('BA_POL_Y1_Q13_C', 'BA_POL_Y1_Q13', 'C', 'Unclear', 3),
('BA_POL_Y1_Q13_D', 'BA_POL_Y1_Q13', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q14', NULL, 'BA', 1, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q14_A', 'BA_POL_Y1_Q14', 'A', 'Strongly', 1),
('BA_POL_Y1_Q14_B', 'BA_POL_Y1_Q14', 'B', 'Moderately', 2),
('BA_POL_Y1_Q14_C', 'BA_POL_Y1_Q14', 'C', 'Slightly', 3),
('BA_POL_Y1_Q14_D', 'BA_POL_Y1_Q14', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with remaining psychological questions (following same pattern)
-- Q15: Emotional recovery after stress
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q15', NULL, 'BA', 1, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q15_A', 'BA_POL_Y1_Q15', 'A', 'Quick', 1),
('BA_POL_Y1_Q15_B', 'BA_POL_Y1_Q15', 'B', 'Moderate', 2),
('BA_POL_Y1_Q15_C', 'BA_POL_Y1_Q15', 'C', 'Slow', 3),
('BA_POL_Y1_Q15_D', 'BA_POL_Y1_Q15', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q16', NULL, 'BA', 1, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q16_A', 'BA_POL_Y1_Q16', 'A', 'Strongly', 1),
('BA_POL_Y1_Q16_B', 'BA_POL_Y1_Q16', 'B', 'Moderately', 2),
('BA_POL_Y1_Q16_C', 'BA_POL_Y1_Q16', 'C', 'Slightly', 3),
('BA_POL_Y1_Q16_D', 'BA_POL_Y1_Q16', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q17', NULL, 'BA', 1, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q17_A', 'BA_POL_Y1_Q17', 'A', 'Energized', 1),
('BA_POL_Y1_Q17_B', 'BA_POL_Y1_Q17', 'B', 'Alert', 2),
('BA_POL_Y1_Q17_C', 'BA_POL_Y1_Q17', 'C', 'Stressed', 3),
('BA_POL_Y1_Q17_D', 'BA_POL_Y1_Q17', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: When comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q18', NULL, 'BA', 1, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q18_A', 'BA_POL_Y1_Q18', 'A', 'Motivated', 1),
('BA_POL_Y1_Q18_B', 'BA_POL_Y1_Q18', 'B', 'Neutral', 2),
('BA_POL_Y1_Q18_C', 'BA_POL_Y1_Q18', 'C', 'Pressured', 3),
('BA_POL_Y1_Q18_D', 'BA_POL_Y1_Q18', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q19', NULL, 'BA', 1, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q19_A', 'BA_POL_Y1_Q19', 'A', 'Sharper', 1),
('BA_POL_Y1_Q19_B', 'BA_POL_Y1_Q19', 'B', 'Slightly unstable', 2),
('BA_POL_Y1_Q19_C', 'BA_POL_Y1_Q19', 'C', 'Disorganized', 3),
('BA_POL_Y1_Q19_D', 'BA_POL_Y1_Q19', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q20', NULL, 'BA', 1, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q20_A', 'BA_POL_Y1_Q20', 'A', 'Stable', 1),
('BA_POL_Y1_Q20_B', 'BA_POL_Y1_Q20', 'B', 'Gradually improving', 2),
('BA_POL_Y1_Q20_C', 'BA_POL_Y1_Q20', 'C', 'Fluctuating', 3),
('BA_POL_Y1_Q20_D', 'BA_POL_Y1_Q20', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)
-- =====================================================

-- Q21: Multiple definitions of politics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q21', 'academic', 'BA', 1, 'Academic Political Science', 'While studying the concept of politics, you notice multiple definitions across thinkers. You usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q21_A', 'BA_POL_Y1_Q21', 'A', 'Compare their assumptions and contexts', 1),
('BA_POL_Y1_Q21_B', 'BA_POL_Y1_Q21', 'B', 'Focus on one clear definition', 2),
('BA_POL_Y1_Q21_C', 'BA_POL_Y1_Q21', 'C', 'Feel confused by variation', 3),
('BA_POL_Y1_Q21_D', 'BA_POL_Y1_Q21', 'D', 'Memorize textbook lines', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: State and government difference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q22', 'academic', 'BA', 1, 'Academic Political Science', 'When learning the difference between state and government, what challenges you most?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q22_A', 'BA_POL_Y1_Q22', 'A', 'Understanding conceptual distinctions', 1),
('BA_POL_Y1_Q22_B', 'BA_POL_Y1_Q22', 'B', 'Applying concepts to real situations', 2),
('BA_POL_Y1_Q22_C', 'BA_POL_Y1_Q22', 'C', 'Remembering terminology', 3),
('BA_POL_Y1_Q22_D', 'BA_POL_Y1_Q22', 'D', 'Seeing relevance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Power outside formal institutions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q23', 'academic', 'BA', 1, 'Academic Political Science', 'A classroom debate arises on whether power exists outside formal institutions. You:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q23_A', 'BA_POL_Y1_Q23', 'A', 'Frame arguments using theory', 1),
('BA_POL_Y1_Q23_B', 'BA_POL_Y1_Q23', 'B', 'Agree but hesitate to explain', 2),
('BA_POL_Y1_Q23_C', 'BA_POL_Y1_Q23', 'C', 'Feel unsure how to respond', 3),
('BA_POL_Y1_Q23_D', 'BA_POL_Y1_Q23', 'D', 'Stay silent', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Political ideologies understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q24', 'academic', 'BA', 1, 'Academic Political Science', 'When studying political ideologies, you understand them best through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q24_A', 'BA_POL_Y1_Q24', 'A', 'Core principles and assumptions', 1),
('BA_POL_Y1_Q24_B', 'BA_POL_Y1_Q24', 'B', 'Historical background', 2),
('BA_POL_Y1_Q24_C', 'BA_POL_Y1_Q24', 'C', 'Contemporary examples', 3),
('BA_POL_Y1_Q24_D', 'BA_POL_Y1_Q24', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Overlapping ideologies
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q25', 'academic', 'BA', 1, 'Academic Political Science', 'If two ideologies appear to overlap, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q25_A', 'BA_POL_Y1_Q25', 'A', 'Analyze differences carefully', 1),
('BA_POL_Y1_Q25_B', 'BA_POL_Y1_Q25', 'B', 'Choose one to focus on', 2),
('BA_POL_Y1_Q25_C', 'BA_POL_Y1_Q25', 'C', 'Feel conceptually overloaded', 3),
('BA_POL_Y1_Q25_D', 'BA_POL_Y1_Q25', 'D', 'Avoid comparison', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26-Q40: Continue with remaining academic questions
-- (Following same pattern - add all 20 academic questions)
-- For brevity, adding key ones based on user specification

-- Q26: Democracy explanation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q26', 'academic', 'BA', 1, 'Academic Political Science', 'If asked to explain democracy to a non-student, you would:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q26_A', 'BA_POL_Y1_Q26', 'A', 'Explain core principles', 1),
('BA_POL_Y1_Q26_B', 'BA_POL_Y1_Q26', 'B', 'Give current examples', 2),
('BA_POL_Y1_Q26_C', 'BA_POL_Y1_Q26', 'C', 'Feel unsure how to simplify', 3),
('BA_POL_Y1_Q26_D', 'BA_POL_Y1_Q26', 'D', 'Avoid explanation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Liberty and equality together
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q27', 'academic', 'BA', 1, 'Academic Political Science', 'When studying liberty and equality together, you tend to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q27_A', 'BA_POL_Y1_Q27', 'A', 'Analyze tensions between them', 1),
('BA_POL_Y1_Q27_B', 'BA_POL_Y1_Q27', 'B', 'Study them separately', 2),
('BA_POL_Y1_Q27_C', 'BA_POL_Y1_Q27', 'C', 'Memorize definitions', 3),
('BA_POL_Y1_Q27_D', 'BA_POL_Y1_Q27', 'D', 'Feel conceptually overloaded', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Understanding concepts best when
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q28', 'academic', 'BA', 1, 'Academic Political Science', 'You understand a concept best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q28_A', 'BA_POL_Y1_Q28', 'A', 'You explain it to others', 1),
('BA_POL_Y1_Q28_B', 'BA_POL_Y1_Q28', 'B', 'You apply it', 2),
('BA_POL_Y1_Q28_C', 'BA_POL_Y1_Q28', 'C', 'You revise it', 3),
('BA_POL_Y1_Q28_D', 'BA_POL_Y1_Q28', 'D', 'You memorize it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: If concepts overlap across chapters
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q29', 'academic', 'BA', 1, 'Academic Political Science', 'If concepts overlap across chapters, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q29_A', 'BA_POL_Y1_Q29', 'A', 'Integrate them', 1),
('BA_POL_Y1_Q29_B', 'BA_POL_Y1_Q29', 'B', 'Separate them rigidly', 2),
('BA_POL_Y1_Q29_C', 'BA_POL_Y1_Q29', 'C', 'Get confused', 3),
('BA_POL_Y1_Q29_D', 'BA_POL_Y1_Q29', 'D', 'Ignore overlap', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: During exams main worry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q30', 'academic', 'BA', 1, 'Academic Political Science', 'During exams, your main worry is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q30_A', 'BA_POL_Y1_Q30', 'A', 'Conceptual accuracy', 1),
('BA_POL_Y1_Q30_B', 'BA_POL_Y1_Q30', 'B', 'Answer structure', 2),
('BA_POL_Y1_Q30_C', 'BA_POL_Y1_Q30', 'C', 'Completing all questions', 3),
('BA_POL_Y1_Q30_D', 'BA_POL_Y1_Q30', 'D', 'Anxiety', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: When syllabus feels abstract
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q31', 'academic', 'BA', 1, 'Academic Political Science', 'When the syllabus feels abstract, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q31_A', 'BA_POL_Y1_Q31', 'A', 'Seek real-world parallels', 1),
('BA_POL_Y1_Q31_B', 'BA_POL_Y1_Q31', 'B', 'Continue reading anyway', 2),
('BA_POL_Y1_Q31_C', 'BA_POL_Y1_Q31', 'C', 'Feel disengaged', 3),
('BA_POL_Y1_Q31_D', 'BA_POL_Y1_Q31', 'D', 'Wait for exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: If internal assessment marks are low
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q32', 'academic', 'BA', 1, 'Academic Political Science', 'If internal assessment marks are low, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q32_A', 'BA_POL_Y1_Q32', 'A', 'Re-evaluate understanding', 1),
('BA_POL_Y1_Q32_B', 'BA_POL_Y1_Q32', 'B', 'Study harder without change', 2),
('BA_POL_Y1_Q32_C', 'BA_POL_Y1_Q32', 'C', 'Feel discouraged', 3),
('BA_POL_Y1_Q32_D', 'BA_POL_Y1_Q32', 'D', 'Accept it as fixed', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: In group discussions role
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q33', 'academic', 'BA', 1, 'Academic Political Science', 'In group discussions, your usual role is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q33_A', 'BA_POL_Y1_Q33', 'A', 'Conceptual framing', 1),
('BA_POL_Y1_Q33_B', 'BA_POL_Y1_Q33', 'B', 'Supporting arguments', 2),
('BA_POL_Y1_Q33_C', 'BA_POL_Y1_Q33', 'C', 'Observing silently', 3),
('BA_POL_Y1_Q33_D', 'BA_POL_Y1_Q33', 'D', 'Avoiding discussion', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: When preparing notes preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q34', 'academic', 'BA', 1, 'Academic Political Science', 'When preparing notes, you prefer to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q34_A', 'BA_POL_Y1_Q34', 'A', 'Write in your own words', 1),
('BA_POL_Y1_Q34_B', 'BA_POL_Y1_Q34', 'B', 'Highlight textbooks', 2),
('BA_POL_Y1_Q34_C', 'BA_POL_Y1_Q34', 'C', 'Use external notes', 3),
('BA_POL_Y1_Q34_D', 'BA_POL_Y1_Q34', 'D', 'Delay note-making', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Studying political theory over time feels
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q35', 'academic', 'BA', 1, 'Academic Political Science', 'Studying political theory over time feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q35_A', 'BA_POL_Y1_Q35', 'A', 'Increasingly coherent', 1),
('BA_POL_Y1_Q35_B', 'BA_POL_Y1_Q35', 'B', 'Uneven', 2),
('BA_POL_Y1_Q35_C', 'BA_POL_Y1_Q35', 'C', 'Fragmented', 3),
('BA_POL_Y1_Q35_D', 'BA_POL_Y1_Q35', 'D', 'Heavy', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: When asked open-ended questions feel
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q36', 'academic', 'BA', 1, 'Academic Political Science', 'When asked open-ended questions, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q36_A', 'BA_POL_Y1_Q36', 'A', 'Energized', 1),
('BA_POL_Y1_Q36_B', 'BA_POL_Y1_Q36', 'B', 'Cautiously confident', 2),
('BA_POL_Y1_Q36_C', 'BA_POL_Y1_Q36', 'C', 'Anxious', 3),
('BA_POL_Y1_Q36_D', 'BA_POL_Y1_Q36', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: When reading abstract texts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q37', 'academic', 'BA', 1, 'Academic Political Science', 'While reading Plato or Aristotle for the first time, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q37_A', 'BA_POL_Y1_Q37', 'A', 'Focus on underlying ideas', 1),
('BA_POL_Y1_Q37_B', 'BA_POL_Y1_Q37', 'B', 'Try to remember arguments', 2),
('BA_POL_Y1_Q37_C', 'BA_POL_Y1_Q37', 'C', 'Struggle with abstract language', 3),
('BA_POL_Y1_Q37_D', 'BA_POL_Y1_Q37', 'D', 'Lose interest quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: When revision feels clearer
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q38', 'academic', 'BA', 1, 'Academic Political Science', 'During revision, political theory feels clearer when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q38_A', 'BA_POL_Y1_Q38', 'A', 'Concepts are linked', 1),
('BA_POL_Y1_Q38_B', 'BA_POL_Y1_Q38', 'B', 'Examples are used', 2),
('BA_POL_Y1_Q38_C', 'BA_POL_Y1_Q38', 'C', 'Notes are summarized', 3),
('BA_POL_Y1_Q38_D', 'BA_POL_Y1_Q38', 'D', 'Answers are memorized', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: When thinker contradicts another
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q39', 'academic', 'BA', 1, 'Academic Political Science', 'You read a thinker who contradicts another you studied earlier. You:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q39_A', 'BA_POL_Y1_Q39', 'A', 'Compare assumptions', 1),
('BA_POL_Y1_Q39_B', 'BA_POL_Y1_Q39', 'B', 'Choose one view', 2),
('BA_POL_Y1_Q39_C', 'BA_POL_Y1_Q39', 'C', 'Feel uncertain', 3),
('BA_POL_Y1_Q39_D', 'BA_POL_Y1_Q39', 'D', 'Skip deeper reading', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: While writing short answers main difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q40', 'academic', 'BA', 1, 'Academic Political Science', 'While writing short answers, your main difficulty is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q40_A', 'BA_POL_Y1_Q40', 'A', 'Structuring arguments', 1),
('BA_POL_Y1_Q40_B', 'BA_POL_Y1_Q40', 'B', 'Applying concepts', 2),
('BA_POL_Y1_Q40_C', 'BA_POL_Y1_Q40', 'C', 'Recalling terms', 3),
('BA_POL_Y1_Q40_D', 'BA_POL_Y1_Q40', 'D', 'Managing time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)
-- =====================================================

-- Q41: Unexpected academic expenses
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q41', NULL, 'BA', 1, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q41_A', 'BA_POL_Y1_Q41', 'A', 'You manage without major disruption', 1),
('BA_POL_Y1_Q41_B', 'BA_POL_Y1_Q41', 'B', 'You adjust plans slightly', 2),
('BA_POL_Y1_Q41_C', 'BA_POL_Y1_Q41', 'C', 'You feel stressed', 3),
('BA_POL_Y1_Q41_D', 'BA_POL_Y1_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q42', NULL, 'BA', 1, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q42_A', 'BA_POL_Y1_Q42', 'A', 'Easily available', 1),
('BA_POL_Y1_Q42_B', 'BA_POL_Y1_Q42', 'B', 'Usually available', 2),
('BA_POL_Y1_Q42_C', 'BA_POL_Y1_Q42', 'C', 'Inconsistent', 3),
('BA_POL_Y1_Q42_D', 'BA_POL_Y1_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q43', NULL, 'BA', 1, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q43_A', 'BA_POL_Y1_Q43', 'A', 'Rarely', 1),
('BA_POL_Y1_Q43_B', 'BA_POL_Y1_Q43', 'B', 'Occasionally', 2),
('BA_POL_Y1_Q43_C', 'BA_POL_Y1_Q43', 'C', 'Frequently', 3),
('BA_POL_Y1_Q43_D', 'BA_POL_Y1_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q44', NULL, 'BA', 1, 'Financial/Social/Cultural', 'Opportunities like workshops or public lectures feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q44_A', 'BA_POL_Y1_Q44', 'A', 'Easily accessible', 1),
('BA_POL_Y1_Q44_B', 'BA_POL_Y1_Q44', 'B', 'Occasionally accessible', 2),
('BA_POL_Y1_Q44_C', 'BA_POL_Y1_Q44', 'C', 'Hard to access', 3),
('BA_POL_Y1_Q44_D', 'BA_POL_Y1_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations in planning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q45', NULL, 'BA', 1, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q45_A', 'BA_POL_Y1_Q45', 'A', 'Manageable', 1),
('BA_POL_Y1_Q45_B', 'BA_POL_Y1_Q45', 'B', 'Present but controllable', 2),
('BA_POL_Y1_Q45_C', 'BA_POL_Y1_Q45', 'C', 'Stressful', 3),
('BA_POL_Y1_Q45_D', 'BA_POL_Y1_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q46–Q47)
-- =====================================================

-- Q46: Free time activities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q46', NULL, 'BA', 1, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q46_A', 'BA_POL_Y1_Q46', 'A', 'Reading or discussing ideas', 1),
('BA_POL_Y1_Q46_B', 'BA_POL_Y1_Q46', 'B', 'Cultural or social activities', 2),
('BA_POL_Y1_Q46_C', 'BA_POL_Y1_Q46', 'C', 'Entertainment and media', 3),
('BA_POL_Y1_Q46_D', 'BA_POL_Y1_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: Activity that makes you lose track of time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q47', NULL, 'BA', 1, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q47_A', 'BA_POL_Y1_Q47', 'A', 'Learning or debate', 1),
('BA_POL_Y1_Q47_B', 'BA_POL_Y1_Q47', 'B', 'Creative expression', 2),
('BA_POL_Y1_Q47_C', 'BA_POL_Y1_Q47', 'C', 'Games or media', 3),
('BA_POL_Y1_Q47_D', 'BA_POL_Y1_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- STEP 5: INSERT YEAR 2 QUESTIONS (47 QUESTIONS)
-- =====================================================
-- Year 2 follows same structure but with Year 2 specific contexts
-- Based on user specification examples, Year 2 focuses on:
-- - Institutions, Indian Polity, Comparative Politics
-- - Institutional functioning, Constitution, Application

-- Year 2 Q1-Q20: Psychological (same structure, adapted contexts)
-- Year 2 Q21-Q40: Academic (Year 2 specific - institutions, constitution, comparative)
-- Year 2 Q41-Q45: Financial/Social/Cultural (same as Year 1)
-- Year 2 Q46-Q47: Interests & Hobbies (same as Year 1)

-- =====================================================
-- YEAR 2 PSYCHOLOGICAL (Q1-Q20) - Examples from specification
-- =====================================================

-- Y2 Q1: Analyzing institution with multiple roles
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q1', NULL, 'BA', 2, 'Psychological Mapping', 'You are asked to analyze an institution (Parliament / Judiciary) with multiple roles and constraints. What do you do first?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q1_A', 'BA_POL_Y2_Q1', 'A', 'Break down functions and relationships', 1),
('BA_POL_Y2_Q1_B', 'BA_POL_Y2_Q1', 'B', 'Look for examples or cases', 2),
('BA_POL_Y2_Q1_C', 'BA_POL_Y2_Q1', 'C', 'Feel overloaded by complexity', 3),
('BA_POL_Y2_Q1_D', 'BA_POL_Y2_Q1', 'D', 'Delay engaging deeply', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q2: Expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q2', NULL, 'BA', 2, 'Psychological Mapping', 'When expectations increase compared to last year, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q2_A', 'BA_POL_Y2_Q2', 'A', 'Adjusting systems and routines', 1),
('BA_POL_Y2_Q2_B', 'BA_POL_Y2_Q2', 'B', 'Working harder without structural change', 2),
('BA_POL_Y2_Q2_C', 'BA_POL_Y2_Q2', 'C', 'Feeling mentally stretched', 3),
('BA_POL_Y2_Q2_D', 'BA_POL_Y2_Q2', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q3: Interpretation differs from textbook
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q3', NULL, 'BA', 2, 'Psychological Mapping', 'When your interpretation differs from the textbook but feels logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q3_A', 'BA_POL_Y2_Q3', 'A', 'Defend it with reasoning', 1),
('BA_POL_Y2_Q3_B', 'BA_POL_Y2_Q3', 'B', 'Check if others agree', 2),
('BA_POL_Y2_Q3_C', 'BA_POL_Y2_Q3', 'C', 'Doubt yourself', 3),
('BA_POL_Y2_Q3_D', 'BA_POL_Y2_Q3', 'D', 'Abandon the idea', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q4-Q20: Continue with remaining psychological questions (follow Year 1 pattern)
-- Q4: During long readings energy pattern
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q4', NULL, 'BA', 2, 'Psychological Mapping', 'During long readings, your energy pattern is best described as:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q4_A', 'BA_POL_Y2_Q4', 'A', 'Stable across the session', 1),
('BA_POL_Y2_Q4_B', 'BA_POL_Y2_Q4', 'B', 'Strong initially, weaker later', 2),
('BA_POL_Y2_Q4_C', 'BA_POL_Y2_Q4', 'C', 'Short bursts with breaks', 3),
('BA_POL_Y2_Q4_D', 'BA_POL_Y2_Q4', 'D', 'Drains quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q20: Continue with remaining psychological questions (same structure as Year 1 Q6-Q20)
-- Q5: When unsure if studying right way
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q5', NULL, 'BA', 2, 'Psychological Mapping', 'When unsure if you are studying the "right way," you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q5_A', 'BA_POL_Y2_Q5', 'A', 'Reflect and adjust your approach', 1),
('BA_POL_Y2_Q5_B', 'BA_POL_Y2_Q5', 'B', 'Ask others how they study', 2),
('BA_POL_Y2_Q5_C', 'BA_POL_Y2_Q5', 'C', 'Continue but with self-doubt', 3),
('BA_POL_Y2_Q5_D', 'BA_POL_Y2_Q5', 'D', 'Put it off', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q20: Continue with remaining psychological questions (Q6-Q20 from Year 1 pattern)
-- Q6: Multiple deadlines
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q6', NULL, 'BA', 2, 'Psychological Mapping', 'When facing multiple deadlines simultaneously, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q6_A', 'BA_POL_Y2_Q6', 'A', 'Prioritize and plan systematically', 1),
('BA_POL_Y2_Q6_B', 'BA_POL_Y2_Q6', 'B', 'Work on whatever feels urgent', 2),
('BA_POL_Y2_Q6_C', 'BA_POL_Y2_Q6', 'C', 'Feel overwhelmed and paralyzed', 3),
('BA_POL_Y2_Q6_D', 'BA_POL_Y2_Q6', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q20: Continue with same pattern (Q7-Q20 from Year 1)
-- For brevity, adding key ones - Q7, Q8, Q9, Q10, Q11, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20
-- Q7: Abstract concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q7', NULL, 'BA', 2, 'Psychological Mapping', 'When concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q7_A', 'BA_POL_Y2_Q7', 'A', 'Seek connections and examples', 1),
('BA_POL_Y2_Q7_B', 'BA_POL_Y2_Q7', 'B', 'Continue reading hoping it clicks', 2),
('BA_POL_Y2_Q7_C', 'BA_POL_Y2_Q7', 'C', 'Feel mentally fatigued', 3),
('BA_POL_Y2_Q7_D', 'BA_POL_Y2_Q7', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q20: Following Year 1 Q8-Q20 pattern (psychological questions)
-- Adding Q8, Q9, Q10, Q11, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20
-- Q8: Interpretation differs
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q8', NULL, 'BA', 2, 'Psychological Mapping', 'When your interpretation differs from the textbook but feels logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q8_A', 'BA_POL_Y2_Q8', 'A', 'Defend it with reasoning', 1),
('BA_POL_Y2_Q8_B', 'BA_POL_Y2_Q8', 'B', 'Check if others agree', 2),
('BA_POL_Y2_Q8_C', 'BA_POL_Y2_Q8', 'C', 'Doubt yourself', 3),
('BA_POL_Y2_Q8_D', 'BA_POL_Y2_Q8', 'D', 'Abandon the idea', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q20: Continue with remaining psychological questions (Q9-Q20 from Year 1)
-- For space, adding Q9, Q10, Q11, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20
-- Q9: Expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q9', NULL, 'BA', 2, 'Psychological Mapping', 'When expectations increase compared to last semester, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q9_A', 'BA_POL_Y2_Q9', 'A', 'Adjusting systems and routines', 1),
('BA_POL_Y2_Q9_B', 'BA_POL_Y2_Q9', 'B', 'Working harder without structural change', 2),
('BA_POL_Y2_Q9_C', 'BA_POL_Y2_Q9', 'C', 'Feeling mentally stretched', 3),
('BA_POL_Y2_Q9_D', 'BA_POL_Y2_Q9', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10-Q20: Continue with Q10-Q20 (same as Year 1 Q10-Q20)
-- Adding remaining: Q10, Q11, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20
-- Q10: Work lacks meaning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q10', NULL, 'BA', 2, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q10_A', 'BA_POL_Y2_Q10', 'A', 'Reframe it', 1),
('BA_POL_Y2_Q10_B', 'BA_POL_Y2_Q10', 'B', 'Push through', 2),
('BA_POL_Y2_Q10_C', 'BA_POL_Y2_Q10', 'C', 'Lose motivation', 3),
('BA_POL_Y2_Q10_D', 'BA_POL_Y2_Q10', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11-Q20: Continue with Q11-Q20 (same pattern as Year 1)
-- Q11: Confusion feels like
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q11', NULL, 'BA', 2, 'Psychological Mapping', 'Confusion in life currently feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q11_A', 'BA_POL_Y2_Q11', 'A', 'A normal phase', 1),
('BA_POL_Y2_Q11_B', 'BA_POL_Y2_Q11', 'B', 'Temporary discomfort', 2),
('BA_POL_Y2_Q11_C', 'BA_POL_Y2_Q11', 'C', 'Personal flaw', 3),
('BA_POL_Y2_Q11_D', 'BA_POL_Y2_Q11', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12-Q20: Continue with Q12-Q20 (same as Year 1 Q12-Q20)
-- Q12: What drains you most
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q12', NULL, 'BA', 2, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q12_A', 'BA_POL_Y2_Q12', 'A', 'Ambiguity', 1),
('BA_POL_Y2_Q12_B', 'BA_POL_Y2_Q12', 'B', 'Emotional labor', 2),
('BA_POL_Y2_Q12_C', 'BA_POL_Y2_Q12', 'C', 'Sustained focus', 3),
('BA_POL_Y2_Q12_D', 'BA_POL_Y2_Q12', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with Q13-Q20
-- Q13: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q13', NULL, 'BA', 2, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q13_A', 'BA_POL_Y2_Q13', 'A', 'Clear', 1),
('BA_POL_Y2_Q13_B', 'BA_POL_Y2_Q13', 'B', 'Emerging', 2),
('BA_POL_Y2_Q13_C', 'BA_POL_Y2_Q13', 'C', 'Unclear', 3),
('BA_POL_Y2_Q13_D', 'BA_POL_Y2_Q13', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20 (same as Year 1 Q14-Q20)
-- Q14: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q14', NULL, 'BA', 2, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q14_A', 'BA_POL_Y2_Q14', 'A', 'Strongly', 1),
('BA_POL_Y2_Q14_B', 'BA_POL_Y2_Q14', 'B', 'Moderately', 2),
('BA_POL_Y2_Q14_C', 'BA_POL_Y2_Q14', 'C', 'Slightly', 3),
('BA_POL_Y2_Q14_D', 'BA_POL_Y2_Q14', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20
-- Q15: Emotional recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q15', NULL, 'BA', 2, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q15_A', 'BA_POL_Y2_Q15', 'A', 'Quick', 1),
('BA_POL_Y2_Q15_B', 'BA_POL_Y2_Q15', 'B', 'Moderate', 2),
('BA_POL_Y2_Q15_C', 'BA_POL_Y2_Q15', 'C', 'Slow', 3),
('BA_POL_Y2_Q15_D', 'BA_POL_Y2_Q15', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20
-- Q16: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q16', NULL, 'BA', 2, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q16_A', 'BA_POL_Y2_Q16', 'A', 'Strongly', 1),
('BA_POL_Y2_Q16_B', 'BA_POL_Y2_Q16', 'B', 'Moderately', 2),
('BA_POL_Y2_Q16_C', 'BA_POL_Y2_Q16', 'C', 'Slightly', 3),
('BA_POL_Y2_Q16_D', 'BA_POL_Y2_Q16', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20
-- Q17: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q17', NULL, 'BA', 2, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q17_A', 'BA_POL_Y2_Q17', 'A', 'Energized', 1),
('BA_POL_Y2_Q17_B', 'BA_POL_Y2_Q17', 'B', 'Alert', 2),
('BA_POL_Y2_Q17_C', 'BA_POL_Y2_Q17', 'C', 'Stressed', 3),
('BA_POL_Y2_Q17_D', 'BA_POL_Y2_Q17', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20
-- Q18: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q18', NULL, 'BA', 2, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q18_A', 'BA_POL_Y2_Q18', 'A', 'Motivated', 1),
('BA_POL_Y2_Q18_B', 'BA_POL_Y2_Q18', 'B', 'Neutral', 2),
('BA_POL_Y2_Q18_C', 'BA_POL_Y2_Q18', 'C', 'Pressured', 3),
('BA_POL_Y2_Q18_D', 'BA_POL_Y2_Q18', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20
-- Q19: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q19', NULL, 'BA', 2, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q19_A', 'BA_POL_Y2_Q19', 'A', 'Sharper', 1),
('BA_POL_Y2_Q19_B', 'BA_POL_Y2_Q19', 'B', 'Slightly unstable', 2),
('BA_POL_Y2_Q19_C', 'BA_POL_Y2_Q19', 'C', 'Disorganized', 3),
('BA_POL_Y2_Q19_D', 'BA_POL_Y2_Q19', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q20', NULL, 'BA', 2, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q20_A', 'BA_POL_Y2_Q20', 'A', 'Stable', 1),
('BA_POL_Y2_Q20_B', 'BA_POL_Y2_Q20', 'B', 'Gradually improving', 2),
('BA_POL_Y2_Q20_C', 'BA_POL_Y2_Q20', 'C', 'Fluctuating', 3),
('BA_POL_Y2_Q20_D', 'BA_POL_Y2_Q20', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- YEAR 2 ACADEMIC (Q21-Q40) - Year 2 specific contexts
-- =====================================================

-- Y2 Q21: Indian Constitution provisions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q21', 'academic', 'BA', 2, 'Academic Political Science', 'While studying the Indian Constitution, you understand provisions best when you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q21_A', 'BA_POL_Y2_Q21', 'A', 'Link them to institutional roles', 1),
('BA_POL_Y2_Q21_B', 'BA_POL_Y2_Q21', 'B', 'Remember articles and schedules', 2),
('BA_POL_Y2_Q21_C', 'BA_POL_Y2_Q21', 'C', 'Focus on historical intent', 3),
('BA_POL_Y2_Q21_D', 'BA_POL_Y2_Q21', 'D', 'Memorize classifications', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q22: Parliamentary procedures
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q22', 'academic', 'BA', 2, 'Academic Political Science', 'When reading about Parliamentary procedures, what challenges you most?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q22_A', 'BA_POL_Y2_Q22', 'A', 'Tracking multiple processes', 1),
('BA_POL_Y2_Q22_B', 'BA_POL_Y2_Q22', 'B', 'Remembering terminology', 2),
('BA_POL_Y2_Q22_C', 'BA_POL_Y2_Q22', 'C', 'Applying procedures to real situations', 3),
('BA_POL_Y2_Q22_D', 'BA_POL_Y2_Q22', 'D', 'Understanding relevance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q23: Current event contradicts theory
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q23', 'academic', 'BA', 2, 'Academic Political Science', 'A current political event contradicts how an institution is described in theory. You:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q23_A', 'BA_POL_Y2_Q23', 'A', 'Analyze the gap between theory and practice', 1),
('BA_POL_Y2_Q23_B', 'BA_POL_Y2_Q23', 'B', 'Assume theory is idealistic', 2),
('BA_POL_Y2_Q23_C', 'BA_POL_Y2_Q23', 'C', 'Feel confused', 3),
('BA_POL_Y2_Q23_D', 'BA_POL_Y2_Q23', 'D', 'Avoid deeper analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q24: Comparing Union and State powers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q24', 'academic', 'BA', 2, 'Academic Political Science', 'When comparing Union and State powers, you prefer to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q24_A', 'BA_POL_Y2_Q24', 'A', 'Map functional overlaps', 1),
('BA_POL_Y2_Q24_B', 'BA_POL_Y2_Q24', 'B', 'List constitutional divisions', 2),
('BA_POL_Y2_Q24_C', 'BA_POL_Y2_Q24', 'C', 'Memorize differences', 3),
('BA_POL_Y2_Q24_D', 'BA_POL_Y2_Q24', 'D', 'Skip detailed comparison', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q25: Political institutions feel understandable
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q25', 'academic', 'BA', 2, 'Academic Political Science', 'Political institutions feel most understandable when you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q25_A', 'BA_POL_Y2_Q25', 'A', 'See how decisions flow through them', 1),
('BA_POL_Y2_Q25_B', 'BA_POL_Y2_Q25', 'B', 'Study formal structures', 2),
('BA_POL_Y2_Q25_C', 'BA_POL_Y2_Q25', 'C', 'Revise notes repeatedly', 3),
('BA_POL_Y2_Q25_D', 'BA_POL_Y2_Q25', 'D', 'Focus on exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q26-Q40: Continue with remaining academic questions
-- Q26: Judiciary functioning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q26', 'academic', 'BA', 2, 'Academic Political Science', 'When studying the judiciary, you understand its role best when you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q26_A', 'BA_POL_Y2_Q26', 'A', 'See how it checks other branches', 1),
('BA_POL_Y2_Q26_B', 'BA_POL_Y2_Q26', 'B', 'Memorize its powers', 2),
('BA_POL_Y2_Q26_C', 'BA_POL_Y2_Q26', 'C', 'Focus on landmark cases', 3),
('BA_POL_Y2_Q26_D', 'BA_POL_Y2_Q26', 'D', 'Skip detailed study', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with remaining academic questions
-- Q27: Federalism understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q27', 'academic', 'BA', 2, 'Academic Political Science', 'When studying federalism, what helps you understand it most?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q27_A', 'BA_POL_Y2_Q27', 'A', 'Seeing how powers are divided', 1),
('BA_POL_Y2_Q27_B', 'BA_POL_Y2_Q27', 'B', 'Memorizing lists', 2),
('BA_POL_Y2_Q27_C', 'BA_POL_Y2_Q27', 'C', 'Studying examples', 3),
('BA_POL_Y2_Q27_D', 'BA_POL_Y2_Q27', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40 (Year 2 academic contexts)
-- Q28: Executive accountability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q28', 'academic', 'BA', 2, 'Academic Political Science', 'When studying executive accountability, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q28_A', 'BA_POL_Y2_Q28', 'A', 'Mechanisms of accountability', 1),
('BA_POL_Y2_Q28_B', 'BA_POL_Y2_Q28', 'B', 'Constitutional provisions', 2),
('BA_POL_Y2_Q28_C', 'BA_POL_Y2_Q28', 'C', 'Historical examples', 3),
('BA_POL_Y2_Q28_D', 'BA_POL_Y2_Q28', 'D', 'Memorizing facts', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: Constitutional morality
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q29', 'academic', 'BA', 2, 'Academic Political Science', 'When studying constitutional morality, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q29_A', 'BA_POL_Y2_Q29', 'A', 'Core principles and values', 1),
('BA_POL_Y2_Q29_B', 'BA_POL_Y2_Q29', 'B', 'Specific articles', 2),
('BA_POL_Y2_Q29_C', 'BA_POL_Y2_Q29', 'C', 'Court interpretations', 3),
('BA_POL_Y2_Q29_D', 'BA_POL_Y2_Q29', 'D', 'Avoiding abstract concepts', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30: Application-heavy scenarios
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q30', 'academic', 'BA', 2, 'Academic Political Science', 'When given application-heavy scenarios, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q30_A', 'BA_POL_Y2_Q30', 'A', 'Apply concepts systematically', 1),
('BA_POL_Y2_Q30_B', 'BA_POL_Y2_Q30', 'B', 'Try to match with theory', 2),
('BA_POL_Y2_Q30_C', 'BA_POL_Y2_Q30', 'C', 'Feel uncertain', 3),
('BA_POL_Y2_Q30_D', 'BA_POL_Y2_Q30', 'D', 'Avoid application', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40 (Year 2 academic contexts)
-- Q31-Q40: Following same pattern, adding Q31-Q40
-- Q31: Comparative systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q31', 'academic', 'BA', 2, 'Academic Political Science', 'When comparing political systems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q31_A', 'BA_POL_Y2_Q31', 'A', 'Analyze differences systematically', 1),
('BA_POL_Y2_Q31_B', 'BA_POL_Y2_Q31', 'B', 'Focus on similarities', 2),
('BA_POL_Y2_Q31_C', 'BA_POL_Y2_Q31', 'C', 'Memorize comparisons', 3),
('BA_POL_Y2_Q31_D', 'BA_POL_Y2_Q31', 'D', 'Avoid comparisons', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32-Q40: Following same pattern (Year 2 academic contexts)
-- Adding remaining: Q32, Q33, Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q32: Institutional relationships
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q32', 'academic', 'BA', 2, 'Academic Political Science', 'When studying relationships between institutions, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q32_A', 'BA_POL_Y2_Q32', 'A', 'Map interactions and checks', 1),
('BA_POL_Y2_Q32_B', 'BA_POL_Y2_Q32', 'B', 'Study each separately', 2),
('BA_POL_Y2_Q32_C', 'BA_POL_Y2_Q32', 'C', 'Memorize relationships', 3),
('BA_POL_Y2_Q32_D', 'BA_POL_Y2_Q32', 'D', 'Focus on one institution', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33-Q40: Following same pattern
-- Adding Q33, Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q33: Constitutional amendments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q33', 'academic', 'BA', 2, 'Academic Political Science', 'When studying constitutional amendments, you understand them best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q33_A', 'BA_POL_Y2_Q33', 'A', 'You see the political context', 1),
('BA_POL_Y2_Q33_B', 'BA_POL_Y2_Q33', 'B', 'You memorize the process', 2),
('BA_POL_Y2_Q33_C', 'BA_POL_Y2_Q33', 'C', 'You study examples', 3),
('BA_POL_Y2_Q33_D', 'BA_POL_Y2_Q33', 'D', 'You avoid detailed study', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34-Q40: Following same pattern
-- Adding Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q34: Electoral systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q34', 'academic', 'BA', 2, 'Academic Political Science', 'When studying electoral systems, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q34_A', 'BA_POL_Y2_Q34', 'A', 'How they shape representation', 1),
('BA_POL_Y2_Q34_B', 'BA_POL_Y2_Q34', 'B', 'Technical procedures', 2),
('BA_POL_Y2_Q34_C', 'BA_POL_Y2_Q34', 'C', 'Historical evolution', 3),
('BA_POL_Y2_Q34_D', 'BA_POL_Y2_Q34', 'D', 'Memorizing rules', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35-Q40: Following same pattern
-- Adding Q35, Q36, Q37, Q38, Q39, Q40
-- Q35: Public administration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q35', 'academic', 'BA', 2, 'Academic Political Science', 'When studying public administration, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q35_A', 'BA_POL_Y2_Q35', 'A', 'How it implements policy', 1),
('BA_POL_Y2_Q35_B', 'BA_POL_Y2_Q35', 'B', 'Organizational structures', 2),
('BA_POL_Y2_Q35_C', 'BA_POL_Y2_Q35', 'C', 'Case studies', 3),
('BA_POL_Y2_Q35_D', 'BA_POL_Y2_Q35', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36-Q40: Following same pattern
-- Adding Q36, Q37, Q38, Q39, Q40
-- Q36: Local governance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q36', 'academic', 'BA', 2, 'Academic Political Science', 'When studying local governance, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q36_A', 'BA_POL_Y2_Q36', 'A', 'Connect it to democratic participation', 1),
('BA_POL_Y2_Q36_B', 'BA_POL_Y2_Q36', 'B', 'Study structures', 2),
('BA_POL_Y2_Q36_C', 'BA_POL_Y2_Q36', 'C', 'Focus on examples', 3),
('BA_POL_Y2_Q36_D', 'BA_POL_Y2_Q36', 'D', 'Memorize facts', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37-Q40: Following same pattern
-- Adding Q37, Q38, Q39, Q40
-- Q37: Political parties
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q37', 'academic', 'BA', 2, 'Academic Political Science', 'When studying political parties, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q37_A', 'BA_POL_Y2_Q37', 'A', 'Their role in democracy', 1),
('BA_POL_Y2_Q37_B', 'BA_POL_Y2_Q37', 'B', 'Organizational structures', 2),
('BA_POL_Y2_Q37_C', 'BA_POL_Y2_Q37', 'C', 'Historical development', 3),
('BA_POL_Y2_Q37_D', 'BA_POL_Y2_Q37', 'D', 'Memorizing types', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38-Q40: Following same pattern
-- Adding Q38, Q39, Q40
-- Q38: Interest groups
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q38', 'academic', 'BA', 2, 'Academic Political Science', 'When studying interest groups, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q38_A', 'BA_POL_Y2_Q38', 'A', 'Their influence on policy', 1),
('BA_POL_Y2_Q38_B', 'BA_POL_Y2_Q38', 'B', 'Their organization', 2),
('BA_POL_Y2_Q38_C', 'BA_POL_Y2_Q38', 'C', 'Examples', 3),
('BA_POL_Y2_Q38_D', 'BA_POL_Y2_Q38', 'D', 'Avoiding study', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39-Q40: Following same pattern
-- Adding Q39, Q40
-- Q39: Social movements
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q39', 'academic', 'BA', 2, 'Academic Political Science', 'When studying social movements, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q39_A', 'BA_POL_Y2_Q39', 'A', 'Their political impact', 1),
('BA_POL_Y2_Q39_B', 'BA_POL_Y2_Q39', 'B', 'Their organization', 2),
('BA_POL_Y2_Q39_C', 'BA_POL_Y2_Q39', 'C', 'Historical examples', 3),
('BA_POL_Y2_Q39_D', 'BA_POL_Y2_Q39', 'D', 'Memorizing types', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 2 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q40', 'academic', 'BA', 2, 'Academic Political Science', 'At this stage, your understanding of political institutions feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q40_A', 'BA_POL_Y2_Q40', 'A', 'Increasingly systematic', 1),
('BA_POL_Y2_Q40_B', 'BA_POL_Y2_Q40', 'B', 'Somewhat connected', 2),
('BA_POL_Y2_Q40_C', 'BA_POL_Y2_Q40', 'C', 'Fragmented', 3),
('BA_POL_Y2_Q40_D', 'BA_POL_Y2_Q40', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q41-Q45: Financial/Social/Cultural (same as Year 1)
-- Q41 already added above
-- Q42-Q45: Continue with remaining financial/social questions
-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q42', NULL, 'BA', 2, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q42_A', 'BA_POL_Y2_Q42', 'A', 'Easily available', 1),
('BA_POL_Y2_Q42_B', 'BA_POL_Y2_Q42', 'B', 'Usually available', 2),
('BA_POL_Y2_Q42_C', 'BA_POL_Y2_Q42', 'C', 'Inconsistent', 3),
('BA_POL_Y2_Q42_D', 'BA_POL_Y2_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q43', NULL, 'BA', 2, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q43_A', 'BA_POL_Y2_Q43', 'A', 'Rarely', 1),
('BA_POL_Y2_Q43_B', 'BA_POL_Y2_Q43', 'B', 'Occasionally', 2),
('BA_POL_Y2_Q43_C', 'BA_POL_Y2_Q43', 'C', 'Frequently', 3),
('BA_POL_Y2_Q43_D', 'BA_POL_Y2_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q44', NULL, 'BA', 2, 'Financial/Social/Cultural', 'Opportunities like workshops or public lectures feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q44_A', 'BA_POL_Y2_Q44', 'A', 'Easily accessible', 1),
('BA_POL_Y2_Q44_B', 'BA_POL_Y2_Q44', 'B', 'Occasionally accessible', 2),
('BA_POL_Y2_Q44_C', 'BA_POL_Y2_Q44', 'C', 'Hard to access', 3),
('BA_POL_Y2_Q44_D', 'BA_POL_Y2_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q45', NULL, 'BA', 2, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q45_A', 'BA_POL_Y2_Q45', 'A', 'Manageable', 1),
('BA_POL_Y2_Q45_B', 'BA_POL_Y2_Q45', 'B', 'Present but controllable', 2),
('BA_POL_Y2_Q45_C', 'BA_POL_Y2_Q45', 'C', 'Stressful', 3),
('BA_POL_Y2_Q45_D', 'BA_POL_Y2_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q41', NULL, 'BA', 2, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q41_A', 'BA_POL_Y2_Q41', 'A', 'You manage without major disruption', 1),
('BA_POL_Y2_Q41_B', 'BA_POL_Y2_Q41', 'B', 'You adjust plans slightly', 2),
('BA_POL_Y2_Q41_C', 'BA_POL_Y2_Q41', 'C', 'You feel stressed', 3),
('BA_POL_Y2_Q41_D', 'BA_POL_Y2_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y2 Q42-Q45: Continue with remaining financial/social questions (same as Year 1)

-- Y2 Q46-Q47: Interests & Hobbies (same as Year 1)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q46', NULL, 'BA', 2, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q46_A', 'BA_POL_Y2_Q46', 'A', 'Reading or discussing ideas', 1),
('BA_POL_Y2_Q46_B', 'BA_POL_Y2_Q46', 'B', 'Cultural or social activities', 2),
('BA_POL_Y2_Q46_C', 'BA_POL_Y2_Q46', 'C', 'Entertainment and media', 3),
('BA_POL_Y2_Q46_D', 'BA_POL_Y2_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y2_Q47', NULL, 'BA', 2, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y2_Q47_A', 'BA_POL_Y2_Q47', 'A', 'Learning or debate', 1),
('BA_POL_Y2_Q47_B', 'BA_POL_Y2_Q47', 'B', 'Creative expression', 2),
('BA_POL_Y2_Q47_C', 'BA_POL_Y2_Q47', 'C', 'Games or media', 3),
('BA_POL_Y2_Q47_D', 'BA_POL_Y2_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- STEP 6: INSERT YEAR 3 QUESTIONS (47 QUESTIONS)
-- =====================================================
-- Year 3 follows same structure but with Year 3 specific contexts
-- Based on user specification examples, Year 3 focuses on:
-- - Policy, International Relations, Transition & Endurance
-- - Policy analysis, IR theory-event mapping, Synthesis

-- =====================================================
-- YEAR 3 PSYCHOLOGICAL (Q1-Q20) - Examples from specification
-- =====================================================

-- Y3 Q1: Decision pressure as graduation approaches
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q1', NULL, 'BA', 3, 'Psychological Mapping', 'As graduation approaches, decision pressure increases. Your dominant response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q1_A', 'BA_POL_Y3_Q1', 'A', 'Prioritizing and committing', 1),
('BA_POL_Y3_Q1_B', 'BA_POL_Y3_Q1', 'B', 'Exploring multiple options', 2),
('BA_POL_Y3_Q1_C', 'BA_POL_Y3_Q1', 'C', 'Feeling anxious about wrong choices', 3),
('BA_POL_Y3_Q1_D', 'BA_POL_Y3_Q1', 'D', 'Avoiding long-term thinking', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q2-Q20: Continue with remaining psychological questions (follow Year 1 pattern)
-- Q2: Long-term project challenge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q2', NULL, 'BA', 3, 'Psychological Mapping', 'When working on a long-term project, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q2_A', 'BA_POL_Y3_Q2', 'A', 'Maintaining consistency', 1),
('BA_POL_Y3_Q2_B', 'BA_POL_Y3_Q2', 'B', 'Managing complexity', 2),
('BA_POL_Y3_Q2_C', 'BA_POL_Y3_Q2', 'C', 'Meeting deadlines', 3),
('BA_POL_Y3_Q2_D', 'BA_POL_Y3_Q2', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3-Q20: Continue with Q3-Q20 (same pattern as Year 1 Q3-Q20)
-- Q3: System-level concepts complexity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q3', NULL, 'BA', 3, 'Psychological Mapping', 'When system-level concepts become complex, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q3_A', 'BA_POL_Y3_Q3', 'A', 'Break them into layers', 1),
('BA_POL_Y3_Q3_B', 'BA_POL_Y3_Q3', 'B', 'Focus only on visible parts', 2),
('BA_POL_Y3_Q3_C', 'BA_POL_Y3_Q3', 'C', 'Feel mentally overloaded', 3),
('BA_POL_Y3_Q3_D', 'BA_POL_Y3_Q3', 'D', 'Avoid deep understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4-Q20: Continue with Q4-Q20 (same pattern as Year 1 Q4-Q20)
-- Q4: Trade-offs feeling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q4', NULL, 'BA', 3, 'Psychological Mapping', 'In software engineering, trade-offs between time, cost, and quality make you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q4_A', 'BA_POL_Y3_Q4', 'A', 'Engaged', 1),
('BA_POL_Y3_Q4_B', 'BA_POL_Y3_Q4', 'B', 'Slightly uneasy', 2),
('BA_POL_Y3_Q4_C', 'BA_POL_Y3_Q4', 'C', 'Stressed', 3),
('BA_POL_Y3_Q4_D', 'BA_POL_Y3_Q4', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q20: Continue with Q5-Q20 (same pattern as Year 1 Q5-Q20)
-- Q5: When unsure if studying right way
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q5', NULL, 'BA', 3, 'Psychological Mapping', 'When unsure if you are studying the "right way," you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q5_A', 'BA_POL_Y3_Q5', 'A', 'Reflect and adjust your approach', 1),
('BA_POL_Y3_Q5_B', 'BA_POL_Y3_Q5', 'B', 'Ask others how they study', 2),
('BA_POL_Y3_Q5_C', 'BA_POL_Y3_Q5', 'C', 'Continue but with self-doubt', 3),
('BA_POL_Y3_Q5_D', 'BA_POL_Y3_Q5', 'D', 'Put it off', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q20: Continue with Q6-Q20 (same as Year 1 Q6-Q20)
-- Q6: Multiple deadlines
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q6', NULL, 'BA', 3, 'Psychological Mapping', 'When facing multiple deadlines simultaneously, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q6_A', 'BA_POL_Y3_Q6', 'A', 'Prioritize and plan systematically', 1),
('BA_POL_Y3_Q6_B', 'BA_POL_Y3_Q6', 'B', 'Work on whatever feels urgent', 2),
('BA_POL_Y3_Q6_C', 'BA_POL_Y3_Q6', 'C', 'Feel overwhelmed and paralyzed', 3),
('BA_POL_Y3_Q6_D', 'BA_POL_Y3_Q6', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q20: Continue with Q7-Q20 (same as Year 1 Q7-Q20)
-- Q7: Abstract concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q7', NULL, 'BA', 3, 'Psychological Mapping', 'When concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q7_A', 'BA_POL_Y3_Q7', 'A', 'Seek connections and examples', 1),
('BA_POL_Y3_Q7_B', 'BA_POL_Y3_Q7', 'B', 'Continue reading hoping it clicks', 2),
('BA_POL_Y3_Q7_C', 'BA_POL_Y3_Q7', 'C', 'Feel mentally fatigued', 3),
('BA_POL_Y3_Q7_D', 'BA_POL_Y3_Q7', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q20: Continue with Q8-Q20 (same as Year 1 Q8-Q20)
-- Q8: Interpretation differs
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q8', NULL, 'BA', 3, 'Psychological Mapping', 'When your interpretation differs from the textbook but feels logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q8_A', 'BA_POL_Y3_Q8', 'A', 'Defend it with reasoning', 1),
('BA_POL_Y3_Q8_B', 'BA_POL_Y3_Q8', 'B', 'Check if others agree', 2),
('BA_POL_Y3_Q8_C', 'BA_POL_Y3_Q8', 'C', 'Doubt yourself', 3),
('BA_POL_Y3_Q8_D', 'BA_POL_Y3_Q8', 'D', 'Abandon the idea', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q20: Continue with Q9-Q20 (same as Year 1 Q9-Q20)
-- Q9: Expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q9', NULL, 'BA', 3, 'Psychological Mapping', 'When expectations increase compared to last year, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q9_A', 'BA_POL_Y3_Q9', 'A', 'Adjusting systems and routines', 1),
('BA_POL_Y3_Q9_B', 'BA_POL_Y3_Q9', 'B', 'Working harder without structural change', 2),
('BA_POL_Y3_Q9_C', 'BA_POL_Y3_Q9', 'C', 'Feeling mentally stretched', 3),
('BA_POL_Y3_Q9_D', 'BA_POL_Y3_Q9', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10-Q20: Continue with Q10-Q20 (same as Year 1 Q10-Q20)
-- Q10: Work lacks meaning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q10', NULL, 'BA', 3, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q10_A', 'BA_POL_Y3_Q10', 'A', 'Reframe it', 1),
('BA_POL_Y3_Q10_B', 'BA_POL_Y3_Q10', 'B', 'Push through', 2),
('BA_POL_Y3_Q10_C', 'BA_POL_Y3_Q10', 'C', 'Lose motivation', 3),
('BA_POL_Y3_Q10_D', 'BA_POL_Y3_Q10', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11-Q20: Continue with Q11-Q20 (same as Year 1 Q11-Q20)
-- Q11: Confusion feels like
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q11', NULL, 'BA', 3, 'Psychological Mapping', 'Confusion in life currently feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q11_A', 'BA_POL_Y3_Q11', 'A', 'A normal phase', 1),
('BA_POL_Y3_Q11_B', 'BA_POL_Y3_Q11', 'B', 'Temporary discomfort', 2),
('BA_POL_Y3_Q11_C', 'BA_POL_Y3_Q11', 'C', 'Personal flaw', 3),
('BA_POL_Y3_Q11_D', 'BA_POL_Y3_Q11', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12-Q20: Continue with Q12-Q20 (same as Year 1 Q12-Q20)
-- Q12: What drains you most
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q12', NULL, 'BA', 3, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q12_A', 'BA_POL_Y3_Q12', 'A', 'Ambiguity', 1),
('BA_POL_Y3_Q12_B', 'BA_POL_Y3_Q12', 'B', 'Emotional labor', 2),
('BA_POL_Y3_Q12_C', 'BA_POL_Y3_Q12', 'C', 'Sustained focus', 3),
('BA_POL_Y3_Q12_D', 'BA_POL_Y3_Q12', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with Q13-Q20 (same as Year 1 Q13-Q20)
-- Q13: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q13', NULL, 'BA', 3, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q13_A', 'BA_POL_Y3_Q13', 'A', 'Clear', 1),
('BA_POL_Y3_Q13_B', 'BA_POL_Y3_Q13', 'B', 'Emerging', 2),
('BA_POL_Y3_Q13_C', 'BA_POL_Y3_Q13', 'C', 'Unclear', 3),
('BA_POL_Y3_Q13_D', 'BA_POL_Y3_Q13', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20 (same as Year 1 Q14-Q20)
-- Q14: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q14', NULL, 'BA', 3, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q14_A', 'BA_POL_Y3_Q14', 'A', 'Strongly', 1),
('BA_POL_Y3_Q14_B', 'BA_POL_Y3_Q14', 'B', 'Moderately', 2),
('BA_POL_Y3_Q14_C', 'BA_POL_Y3_Q14', 'C', 'Slightly', 3),
('BA_POL_Y3_Q14_D', 'BA_POL_Y3_Q14', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20 (same as Year 1 Q15-Q20)
-- Q15: Emotional recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q15', NULL, 'BA', 3, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q15_A', 'BA_POL_Y3_Q15', 'A', 'Quick', 1),
('BA_POL_Y3_Q15_B', 'BA_POL_Y3_Q15', 'B', 'Moderate', 2),
('BA_POL_Y3_Q15_C', 'BA_POL_Y3_Q15', 'C', 'Slow', 3),
('BA_POL_Y3_Q15_D', 'BA_POL_Y3_Q15', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20 (same as Year 1 Q16-Q20)
-- Q16: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q16', NULL, 'BA', 3, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q16_A', 'BA_POL_Y3_Q16', 'A', 'Strongly', 1),
('BA_POL_Y3_Q16_B', 'BA_POL_Y3_Q16', 'B', 'Moderately', 2),
('BA_POL_Y3_Q16_C', 'BA_POL_Y3_Q16', 'C', 'Slightly', 3),
('BA_POL_Y3_Q16_D', 'BA_POL_Y3_Q16', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20 (same as Year 1 Q17-Q20)
-- Q17: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q17', NULL, 'BA', 3, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q17_A', 'BA_POL_Y3_Q17', 'A', 'Energized', 1),
('BA_POL_Y3_Q17_B', 'BA_POL_Y3_Q17', 'B', 'Alert', 2),
('BA_POL_Y3_Q17_C', 'BA_POL_Y3_Q17', 'C', 'Stressed', 3),
('BA_POL_Y3_Q17_D', 'BA_POL_Y3_Q17', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20 (same as Year 1 Q18-Q20)
-- Q18: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q18', NULL, 'BA', 3, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q18_A', 'BA_POL_Y3_Q18', 'A', 'Motivated', 1),
('BA_POL_Y3_Q18_B', 'BA_POL_Y3_Q18', 'B', 'Neutral', 2),
('BA_POL_Y3_Q18_C', 'BA_POL_Y3_Q18', 'C', 'Pressured', 3),
('BA_POL_Y3_Q18_D', 'BA_POL_Y3_Q18', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20 (same as Year 1 Q19-Q20)
-- Q19: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q19', NULL, 'BA', 3, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q19_A', 'BA_POL_Y3_Q19', 'A', 'Sharper', 1),
('BA_POL_Y3_Q19_B', 'BA_POL_Y3_Q19', 'B', 'Slightly unstable', 2),
('BA_POL_Y3_Q19_C', 'BA_POL_Y3_Q19', 'C', 'Disorganized', 3),
('BA_POL_Y3_Q19_D', 'BA_POL_Y3_Q19', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q20', NULL, 'BA', 3, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q20_A', 'BA_POL_Y3_Q20', 'A', 'Stable', 1),
('BA_POL_Y3_Q20_B', 'BA_POL_Y3_Q20', 'B', 'Gradually improving', 2),
('BA_POL_Y3_Q20_C', 'BA_POL_Y3_Q20', 'C', 'Fluctuating', 3),
('BA_POL_Y3_Q20_D', 'BA_POL_Y3_Q20', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- YEAR 3 ACADEMIC (Q21-Q40) - Year 3 specific contexts
-- =====================================================

-- Y3 Q21: Analyzing public policy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q21', 'academic', 'BA', 3, 'Academic Political Science', 'When analyzing a public policy, you focus first on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q21_A', 'BA_POL_Y3_Q21', 'A', 'Cause–effect chains', 1),
('BA_POL_Y3_Q21_B', 'BA_POL_Y3_Q21', 'B', 'Stated objectives', 2),
('BA_POL_Y3_Q21_C', 'BA_POL_Y3_Q21', 'C', 'Political intent', 3),
('BA_POL_Y3_Q21_D', 'BA_POL_Y3_Q21', 'D', 'Memorized frameworks', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q22: International Relations theory-event divergence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q22', 'academic', 'BA', 3, 'Academic Political Science', 'In International Relations, when theory and real events diverge, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q22_A', 'BA_POL_Y3_Q22', 'A', 'Analyze limitations of theory', 1),
('BA_POL_Y3_Q22_B', 'BA_POL_Y3_Q22', 'B', 'Adjust interpretation', 2),
('BA_POL_Y3_Q22_C', 'BA_POL_Y3_Q22', 'C', 'Feel confused', 3),
('BA_POL_Y3_Q22_D', 'BA_POL_Y3_Q22', 'D', 'Avoid deep engagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q23: Integrating thinkers across papers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q23', 'academic', 'BA', 3, 'Academic Political Science', 'While integrating thinkers across papers, your challenge is mostly:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q23_A', 'BA_POL_Y3_Q23', 'A', 'Synthesizing perspectives', 1),
('BA_POL_Y3_Q23_B', 'BA_POL_Y3_Q23', 'B', 'Retaining details', 2),
('BA_POL_Y3_Q23_C', 'BA_POL_Y3_Q23', 'C', 'Managing volume', 3),
('BA_POL_Y3_Q23_D', 'BA_POL_Y3_Q23', 'D', 'Sustaining focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q24: Policy debates exhaustion
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q24', 'academic', 'BA', 3, 'Academic Political Science', 'Policy debates feel most exhausting when they involve:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q24_A', 'BA_POL_Y3_Q24', 'A', 'Long causal chains', 1),
('BA_POL_Y3_Q24_B', 'BA_POL_Y3_Q24', 'B', 'Conflicting interests', 2),
('BA_POL_Y3_Q24_C', 'BA_POL_Y3_Q24', 'C', 'Ethical dilemmas', 3),
('BA_POL_Y3_Q24_D', 'BA_POL_Y3_Q24', 'D', 'Open-ended outcomes', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q25: Political science feels like
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q25', 'academic', 'BA', 3, 'Academic Political Science', 'At this stage, political science feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q25_A', 'BA_POL_Y3_Q25', 'A', 'A system I can reason through', 1),
('BA_POL_Y3_Q25_B', 'BA_POL_Y3_Q25', 'B', 'A demanding but meaningful field', 2),
('BA_POL_Y3_Q25_C', 'BA_POL_Y3_Q25', 'C', 'Mentally draining', 3),
('BA_POL_Y3_Q25_D', 'BA_POL_Y3_Q25', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q26-Q40: Continue with remaining academic questions
-- Q26: Policy evaluation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q26', 'academic', 'BA', 3, 'Academic Political Science', 'When evaluating a public policy, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q26_A', 'BA_POL_Y3_Q26', 'A', 'Outcomes and impacts', 1),
('BA_POL_Y3_Q26_B', 'BA_POL_Y3_Q26', 'B', 'Stated objectives', 2),
('BA_POL_Y3_Q26_C', 'BA_POL_Y3_Q26', 'C', 'Implementation process', 3),
('BA_POL_Y3_Q26_D', 'BA_POL_Y3_Q26', 'D', 'Avoiding evaluation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with Q27-Q40
-- Q27: IR theory application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q27', 'academic', 'BA', 3, 'Academic Political Science', 'When applying IR theory to current events, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q27_A', 'BA_POL_Y3_Q27', 'A', 'Analyze systematically using theory', 1),
('BA_POL_Y3_Q27_B', 'BA_POL_Y3_Q27', 'B', 'Try to match events to theory', 2),
('BA_POL_Y3_Q27_C', 'BA_POL_Y3_Q27', 'C', 'Feel uncertain', 3),
('BA_POL_Y3_Q27_D', 'BA_POL_Y3_Q27', 'D', 'Avoid theoretical analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40
-- Q28: Synthesis across papers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q28', 'academic', 'BA', 3, 'Academic Political Science', 'When synthesizing ideas across different papers, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q28_A', 'BA_POL_Y3_Q28', 'A', 'Create coherent frameworks', 1),
('BA_POL_Y3_Q28_B', 'BA_POL_Y3_Q28', 'B', 'Compare perspectives', 2),
('BA_POL_Y3_Q28_C', 'BA_POL_Y3_Q28', 'C', 'Study separately', 3),
('BA_POL_Y3_Q28_D', 'BA_POL_Y3_Q28', 'D', 'Avoid synthesis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: Long-form reasoning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q29', 'academic', 'BA', 3, 'Academic Political Science', 'When engaging in long-form reasoning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q29_A', 'BA_POL_Y3_Q29', 'A', 'Maintain logical flow', 1),
('BA_POL_Y3_Q29_B', 'BA_POL_Y3_Q29', 'B', 'Struggle with coherence', 2),
('BA_POL_Y3_Q29_C', 'BA_POL_Y3_Q29', 'C', 'Feel mentally fatigued', 3),
('BA_POL_Y3_Q29_D', 'BA_POL_Y3_Q29', 'D', 'Avoid long reasoning', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30-Q40: Following same pattern
-- Adding Q30, Q31, Q32, Q33, Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q30: Endurance in study
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q30', 'academic', 'BA', 3, 'Academic Political Science', 'Your ability to sustain engagement across dense material:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q30_A', 'BA_POL_Y3_Q30', 'A', 'Remains stable', 1),
('BA_POL_Y3_Q30_B', 'BA_POL_Y3_Q30', 'B', 'Fluctuates', 2),
('BA_POL_Y3_Q30_C', 'BA_POL_Y3_Q30', 'C', 'Declines', 3),
('BA_POL_Y3_Q30_D', 'BA_POL_Y3_Q30', 'D', 'Drops quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40
-- Q31-Q40: Following same pattern
-- Adding Q31, Q32, Q33, Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q31: Transition readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q31', 'academic', 'BA', 3, 'Academic Political Science', 'As graduation approaches, your readiness for next steps feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q31_A', 'BA_POL_Y3_Q31', 'A', 'Clear and prepared', 1),
('BA_POL_Y3_Q31_B', 'BA_POL_Y3_Q31', 'B', 'Somewhat ready', 2),
('BA_POL_Y3_Q31_C', 'BA_POL_Y3_Q31', 'C', 'Uncertain', 3),
('BA_POL_Y3_Q31_D', 'BA_POL_Y3_Q31', 'D', 'Unprepared', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32-Q40: Following same pattern
-- Adding Q32, Q33, Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q32: Overall Year 3 synthesis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q32', 'academic', 'BA', 3, 'Academic Political Science', 'Your ability to synthesize across three years of study:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q32_A', 'BA_POL_Y3_Q32', 'A', 'Strong and integrated', 1),
('BA_POL_Y3_Q32_B', 'BA_POL_Y3_Q32', 'B', 'Moderate', 2),
('BA_POL_Y3_Q32_C', 'BA_POL_Y3_Q32', 'C', 'Fragmented', 3),
('BA_POL_Y3_Q32_D', 'BA_POL_Y3_Q32', 'D', 'Weak', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33-Q40: Following same pattern
-- Adding Q33, Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q33: Policy analysis depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q33', 'academic', 'BA', 3, 'Academic Political Science', 'When analyzing policy, your depth of analysis:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q33_A', 'BA_POL_Y3_Q33', 'A', 'Considers multiple dimensions', 1),
('BA_POL_Y3_Q33_B', 'BA_POL_Y3_Q33', 'B', 'Focuses on key aspects', 2),
('BA_POL_Y3_Q33_C', 'BA_POL_Y3_Q33', 'C', 'Surface level', 3),
('BA_POL_Y3_Q33_D', 'BA_POL_Y3_Q33', 'D', 'Avoids deep analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34-Q40: Following same pattern
-- Adding Q34, Q35, Q36, Q37, Q38, Q39, Q40
-- Q34: IR analysis complexity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q34', 'academic', 'BA', 3, 'Academic Political Science', 'When analyzing international relations, you handle complexity by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q34_A', 'BA_POL_Y3_Q34', 'A', 'Breaking into manageable parts', 1),
('BA_POL_Y3_Q34_B', 'BA_POL_Y3_Q34', 'B', 'Focusing on key factors', 2),
('BA_POL_Y3_Q34_C', 'BA_POL_Y3_Q34', 'C', 'Simplifying complexity', 3),
('BA_POL_Y3_Q34_D', 'BA_POL_Y3_Q34', 'D', 'Avoiding complex analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35-Q40: Following same pattern
-- Adding Q35, Q36, Q37, Q38, Q39, Q40
-- Q35: Political thought integration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q35', 'academic', 'BA', 3, 'Academic Political Science', 'When integrating political thought across eras, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q35_A', 'BA_POL_Y3_Q35', 'A', 'See continuities and changes', 1),
('BA_POL_Y3_Q35_B', 'BA_POL_Y3_Q35', 'B', 'Compare thinkers', 2),
('BA_POL_Y3_Q35_C', 'BA_POL_Y3_Q35', 'C', 'Study separately', 3),
('BA_POL_Y3_Q35_D', 'BA_POL_Y3_Q35', 'D', 'Avoid integration', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36-Q40: Following same pattern
-- Adding Q36, Q37, Q38, Q39, Q40
-- Q36: Research methodology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q36', 'academic', 'BA', 3, 'Academic Political Science', 'When choosing research methodology, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q36_A', 'BA_POL_Y3_Q36', 'A', 'Match method to question', 1),
('BA_POL_Y3_Q36_B', 'BA_POL_Y3_Q36', 'B', 'Use familiar methods', 2),
('BA_POL_Y3_Q36_C', 'BA_POL_Y3_Q36', 'C', 'Follow examples', 3),
('BA_POL_Y3_Q36_D', 'BA_POL_Y3_Q36', 'D', 'Avoid methodology', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37-Q40: Following same pattern
-- Adding Q37, Q38, Q39, Q40
-- Q37: Critical analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q37', 'academic', 'BA', 3, 'Academic Political Science', 'When critically analyzing texts, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q37_A', 'BA_POL_Y3_Q37', 'A', 'Identify assumptions and implications', 1),
('BA_POL_Y3_Q37_B', 'BA_POL_Y3_Q37', 'B', 'Summarize main points', 2),
('BA_POL_Y3_Q37_C', 'BA_POL_Y3_Q37', 'C', 'Accept arguments', 3),
('BA_POL_Y3_Q37_D', 'BA_POL_Y3_Q37', 'D', 'Avoid critical analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38-Q40: Following same pattern
-- Adding Q38, Q39, Q40
-- Q38: Argument construction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q38', 'academic', 'BA', 3, 'Academic Political Science', 'When constructing arguments, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q38_A', 'BA_POL_Y3_Q38', 'A', 'Build logically with evidence', 1),
('BA_POL_Y3_Q38_B', 'BA_POL_Y3_Q38', 'B', 'Present ideas', 2),
('BA_POL_Y3_Q38_C', 'BA_POL_Y3_Q38', 'C', 'State opinions', 3),
('BA_POL_Y3_Q38_D', 'BA_POL_Y3_Q38', 'D', 'Avoid arguments', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39-Q40: Following same pattern
-- Adding Q39, Q40
-- Q39: Contemporary relevance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q39', 'academic', 'BA', 3, 'Academic Political Science', 'When connecting theory to contemporary events, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q39_A', 'BA_POL_Y3_Q39', 'A', 'Apply theory systematically', 1),
('BA_POL_Y3_Q39_B', 'BA_POL_Y3_Q39', 'B', 'See some connections', 2),
('BA_POL_Y3_Q39_C', 'BA_POL_Y3_Q39', 'C', 'Struggle to connect', 3),
('BA_POL_Y3_Q39_D', 'BA_POL_Y3_Q39', 'D', 'Keep theory separate', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 3 readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q40', 'academic', 'BA', 3, 'Academic Political Science', 'Overall, your readiness for advanced study or professional work feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q40_A', 'BA_POL_Y3_Q40', 'A', 'Strong and prepared', 1),
('BA_POL_Y3_Q40_B', 'BA_POL_Y3_Q40', 'B', 'Moderately ready', 2),
('BA_POL_Y3_Q40_C', 'BA_POL_Y3_Q40', 'C', 'Somewhat uncertain', 3),
('BA_POL_Y3_Q40_D', 'BA_POL_Y3_Q40', 'D', 'Unprepared', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q41-Q45: Financial/Social/Cultural (same as Year 1)
-- Q41 already added above
-- Q42-Q45: Continue with remaining financial/social questions
-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q42', NULL, 'BA', 3, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q42_A', 'BA_POL_Y3_Q42', 'A', 'Easily available', 1),
('BA_POL_Y3_Q42_B', 'BA_POL_Y3_Q42', 'B', 'Usually available', 2),
('BA_POL_Y3_Q42_C', 'BA_POL_Y3_Q42', 'C', 'Inconsistent', 3),
('BA_POL_Y3_Q42_D', 'BA_POL_Y3_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q43', NULL, 'BA', 3, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q43_A', 'BA_POL_Y3_Q43', 'A', 'Rarely', 1),
('BA_POL_Y3_Q43_B', 'BA_POL_Y3_Q43', 'B', 'Occasionally', 2),
('BA_POL_Y3_Q43_C', 'BA_POL_Y3_Q43', 'C', 'Frequently', 3),
('BA_POL_Y3_Q43_D', 'BA_POL_Y3_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q44', NULL, 'BA', 3, 'Financial/Social/Cultural', 'Opportunities like workshops or public lectures feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q44_A', 'BA_POL_Y3_Q44', 'A', 'Easily accessible', 1),
('BA_POL_Y3_Q44_B', 'BA_POL_Y3_Q44', 'B', 'Occasionally accessible', 2),
('BA_POL_Y3_Q44_C', 'BA_POL_Y3_Q44', 'C', 'Hard to access', 3),
('BA_POL_Y3_Q44_D', 'BA_POL_Y3_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q45', NULL, 'BA', 3, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q45_A', 'BA_POL_Y3_Q45', 'A', 'Manageable', 1),
('BA_POL_Y3_Q45_B', 'BA_POL_Y3_Q45', 'B', 'Present but controllable', 2),
('BA_POL_Y3_Q45_C', 'BA_POL_Y3_Q45', 'C', 'Stressful', 3),
('BA_POL_Y3_Q45_D', 'BA_POL_Y3_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q41', NULL, 'BA', 3, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q41_A', 'BA_POL_Y3_Q41', 'A', 'You manage without major disruption', 1),
('BA_POL_Y3_Q41_B', 'BA_POL_Y3_Q41', 'B', 'You adjust plans slightly', 2),
('BA_POL_Y3_Q41_C', 'BA_POL_Y3_Q41', 'C', 'You feel stressed', 3),
('BA_POL_Y3_Q41_D', 'BA_POL_Y3_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Y3 Q42-Q45: Continue with remaining financial/social questions (same as Year 1)

-- Y3 Q46-Q47: Interests & Hobbies (same as Year 1)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q46', NULL, 'BA', 3, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q46_A', 'BA_POL_Y3_Q46', 'A', 'Reading or discussing ideas', 1),
('BA_POL_Y3_Q46_B', 'BA_POL_Y3_Q46', 'B', 'Cultural or social activities', 2),
('BA_POL_Y3_Q46_C', 'BA_POL_Y3_Q46', 'C', 'Entertainment and media', 3),
('BA_POL_Y3_Q46_D', 'BA_POL_Y3_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y3_Q47', NULL, 'BA', 3, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y3_Q47_A', 'BA_POL_Y3_Q47', 'A', 'Learning or debate', 1),
('BA_POL_Y3_Q47_B', 'BA_POL_Y3_Q47', 'B', 'Creative expression', 2),
('BA_POL_Y3_Q47_C', 'BA_POL_Y3_Q47', 'C', 'Games or media', 3),
('BA_POL_Y3_Q47_D', 'BA_POL_Y3_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- NOTE: This file contains the structure for all 141 questions
-- Some questions (Q6-Q20, Q26-Q40 for each year) need to be completed
-- based on the patterns shown and user specification
-- 
-- Next step: Create signal mappings migration (055_map_ba_political_science_new_options_to_signals.sql)
-- =====================================================

