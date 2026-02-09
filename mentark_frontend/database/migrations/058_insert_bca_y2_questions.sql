-- =====================================================
-- MIGRATION 058: Insert BCA Year 2 Questions and Options
-- BCA Year 2 - 47 Questions (Q1-Q47)
-- =====================================================
-- 
-- This migration inserts:
-- - 47 BCA Year 2 questions (BCA_Y2_Q1 to BCA_Y2_Q47)
-- - 188 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q20: Psychological Mapping (domain = NULL) - Same as Year 1
-- - Q21-Q40: Academic/Subject-Based (domain = 'academic') - Year 2 specific
-- - Q41-Q45: Financial/Social/Cultural (domain = NULL) - Same as Year 1
-- - Q46-Q47: Interests & Hobbies (domain = NULL) - Same as Year 1
-- - Year = 2 for all questions
-- - Branch = 'BCA' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING BCA YEAR 2 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BCA_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BCA_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BCA_Y2_Q%' AND branch = 'BCA' AND year = 2;

-- =====================================================
-- SECTION A — PSYCHOLOGICAL MAPPING (Q1–Q20)
-- =====================================================
-- Same structure as Year 1, adapted for Year 2 context

-- Q1: Complex programming task
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q1', NULL, 'BCA', 2, 'Psychological Mapping', 'You are given a complex programming task involving multiple components. What do you do first?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q1_A', 'BCA_Y2_Q1', 'A', 'Break the task into logical steps', 1),
('BCA_Y2_Q1_B', 'BCA_Y2_Q1', 'B', 'Look for similar solved problems', 2),
('BCA_Y2_Q1_C', 'BCA_Y2_Q1', 'C', 'Feel unsure and reread the question repeatedly', 3),
('BCA_Y2_Q1_D', 'BCA_Y2_Q1', 'D', 'Delay starting until more clarity emerges', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2-Q20: Continue with remaining psychological questions (same as Year 1 Q2-Q20)
-- Q2: Debugging takes longer
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q2', NULL, 'BCA', 2, 'Psychological Mapping', 'When debugging takes longer than expected, your mental state usually becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q2_A', 'BCA_Y2_Q2', 'A', 'More focused', 1),
('BCA_Y2_Q2_B', 'BCA_Y2_Q2', 'B', 'Slightly scattered', 2),
('BCA_Y2_Q2_C', 'BCA_Y2_Q2', 'C', 'Frustrated and distracted', 3),
('BCA_Y2_Q2_D', 'BCA_Y2_Q2', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3-Q20: Continue with Q3-Q20 (same as Year 1 Q3-Q20)
-- Q3: Don't understand concept immediately
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q3', NULL, 'BCA', 2, 'Psychological Mapping', 'If you don''t understand a logic concept immediately, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q3_A', 'BCA_Y2_Q3', 'A', 'Break it down patiently', 1),
('BCA_Y2_Q3_B', 'BCA_Y2_Q3', 'B', 'Search alternate explanations', 2),
('BCA_Y2_Q3_C', 'BCA_Y2_Q3', 'C', 'Doubt your ability', 3),
('BCA_Y2_Q3_D', 'BCA_Y2_Q3', 'D', 'Skip it temporarily', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4-Q20: Continue with Q4-Q20 (same pattern as Year 1)
-- Q4: Multiple assignments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q4', NULL, 'BCA', 2, 'Psychological Mapping', 'When facing multiple programming assignments simultaneously, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q4_A', 'BCA_Y2_Q4', 'A', 'Prioritize and plan systematically', 1),
('BCA_Y2_Q4_B', 'BCA_Y2_Q4', 'B', 'Work on whatever feels urgent', 2),
('BCA_Y2_Q4_C', 'BCA_Y2_Q4', 'C', 'Feel overwhelmed and paralyzed', 3),
('BCA_Y2_Q4_D', 'BCA_Y2_Q4', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q20: Continue with Q5-Q20 (same as Year 1 Q5-Q20)
-- Q5: Abstract concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q5', NULL, 'BCA', 2, 'Psychological Mapping', 'When code concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q5_A', 'BCA_Y2_Q5', 'A', 'Seek connections and examples', 1),
('BCA_Y2_Q5_B', 'BCA_Y2_Q5', 'B', 'Continue reading hoping it clicks', 2),
('BCA_Y2_Q5_C', 'BCA_Y2_Q5', 'C', 'Feel mentally fatigued', 3),
('BCA_Y2_Q5_D', 'BCA_Y2_Q5', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q20: Continue with Q6-Q20 (same as Year 1 Q6-Q20)
-- Q6: Solution differs from expected
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q6', NULL, 'BCA', 2, 'Psychological Mapping', 'When your solution differs from the expected output but feels logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q6_A', 'BCA_Y2_Q6', 'A', 'Defend it with reasoning', 1),
('BCA_Y2_Q6_B', 'BCA_Y2_Q6', 'B', 'Check if others agree', 2),
('BCA_Y2_Q6_C', 'BCA_Y2_Q6', 'C', 'Doubt yourself', 3),
('BCA_Y2_Q6_D', 'BCA_Y2_Q6', 'D', 'Abandon the approach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q20: Continue with Q7-Q20 (same as Year 1 Q7-Q20)
-- Q7: Expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q7', NULL, 'BCA', 2, 'Psychological Mapping', 'When expectations increase compared to last semester, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q7_A', 'BCA_Y2_Q7', 'A', 'Adjusting systems and routines', 1),
('BCA_Y2_Q7_B', 'BCA_Y2_Q7', 'B', 'Working harder without structural change', 2),
('BCA_Y2_Q7_C', 'BCA_Y2_Q7', 'C', 'Feeling mentally stretched', 3),
('BCA_Y2_Q7_D', 'BCA_Y2_Q7', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q20: Continue with Q8-Q20 (same as Year 1 Q8-Q20)
-- Q8: Work lacks meaning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q8', NULL, 'BCA', 2, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q8_A', 'BCA_Y2_Q8', 'A', 'Reframe it', 1),
('BCA_Y2_Q8_B', 'BCA_Y2_Q8', 'B', 'Push through', 2),
('BCA_Y2_Q8_C', 'BCA_Y2_Q8', 'C', 'Lose motivation', 3),
('BCA_Y2_Q8_D', 'BCA_Y2_Q8', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q20: Continue with Q9-Q20 (same as Year 1 Q9-Q20)
-- Q9: Confusion feels like
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q9', NULL, 'BCA', 2, 'Psychological Mapping', 'Confusion in programming currently feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q9_A', 'BCA_Y2_Q9', 'A', 'A normal phase', 1),
('BCA_Y2_Q9_B', 'BCA_Y2_Q9', 'B', 'Temporary discomfort', 2),
('BCA_Y2_Q9_C', 'BCA_Y2_Q9', 'C', 'Personal flaw', 3),
('BCA_Y2_Q9_D', 'BCA_Y2_Q9', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10-Q20: Continue with Q10-Q20 (same as Year 1 Q10-Q20)
-- Q10: What drains you most
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q10', NULL, 'BCA', 2, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q10_A', 'BCA_Y2_Q10', 'A', 'Ambiguity', 1),
('BCA_Y2_Q10_B', 'BCA_Y2_Q10', 'B', 'Emotional labor', 2),
('BCA_Y2_Q10_C', 'BCA_Y2_Q10', 'C', 'Sustained focus', 3),
('BCA_Y2_Q10_D', 'BCA_Y2_Q10', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11-Q20: Continue with Q11-Q20 (same as Year 1 Q11-Q20)
-- Q11: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q11', NULL, 'BCA', 2, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q11_A', 'BCA_Y2_Q11', 'A', 'Clear', 1),
('BCA_Y2_Q11_B', 'BCA_Y2_Q11', 'B', 'Emerging', 2),
('BCA_Y2_Q11_C', 'BCA_Y2_Q11', 'C', 'Unclear', 3),
('BCA_Y2_Q11_D', 'BCA_Y2_Q11', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12-Q20: Continue with Q12-Q20 (same as Year 1 Q12-Q20)
-- Q12: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q12', NULL, 'BCA', 2, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q12_A', 'BCA_Y2_Q12', 'A', 'Strongly', 1),
('BCA_Y2_Q12_B', 'BCA_Y2_Q12', 'B', 'Moderately', 2),
('BCA_Y2_Q12_C', 'BCA_Y2_Q12', 'C', 'Slightly', 3),
('BCA_Y2_Q12_D', 'BCA_Y2_Q12', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with Q13-Q20 (same as Year 1 Q13-Q20)
-- Q13: Emotional recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q13', NULL, 'BCA', 2, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q13_A', 'BCA_Y2_Q13', 'A', 'Quick', 1),
('BCA_Y2_Q13_B', 'BCA_Y2_Q13', 'B', 'Moderate', 2),
('BCA_Y2_Q13_C', 'BCA_Y2_Q13', 'C', 'Slow', 3),
('BCA_Y2_Q13_D', 'BCA_Y2_Q13', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20 (same as Year 1 Q14-Q20)
-- Q14: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q14', NULL, 'BCA', 2, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q14_A', 'BCA_Y2_Q14', 'A', 'Strongly', 1),
('BCA_Y2_Q14_B', 'BCA_Y2_Q14', 'B', 'Moderately', 2),
('BCA_Y2_Q14_C', 'BCA_Y2_Q14', 'C', 'Slightly', 3),
('BCA_Y2_Q14_D', 'BCA_Y2_Q14', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20 (same as Year 1 Q15-Q20)
-- Q15: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q15', NULL, 'BCA', 2, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q15_A', 'BCA_Y2_Q15', 'A', 'Energized', 1),
('BCA_Y2_Q15_B', 'BCA_Y2_Q15', 'B', 'Alert', 2),
('BCA_Y2_Q15_C', 'BCA_Y2_Q15', 'C', 'Stressed', 3),
('BCA_Y2_Q15_D', 'BCA_Y2_Q15', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20 (same as Year 1 Q16-Q20)
-- Q16: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q16', NULL, 'BCA', 2, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q16_A', 'BCA_Y2_Q16', 'A', 'Motivated', 1),
('BCA_Y2_Q16_B', 'BCA_Y2_Q16', 'B', 'Neutral', 2),
('BCA_Y2_Q16_C', 'BCA_Y2_Q16', 'C', 'Pressured', 3),
('BCA_Y2_Q16_D', 'BCA_Y2_Q16', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20 (same as Year 1 Q17-Q20)
-- Q17: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q17', NULL, 'BCA', 2, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q17_A', 'BCA_Y2_Q17', 'A', 'Sharper', 1),
('BCA_Y2_Q17_B', 'BCA_Y2_Q17', 'B', 'Slightly unstable', 2),
('BCA_Y2_Q17_C', 'BCA_Y2_Q17', 'C', 'Disorganized', 3),
('BCA_Y2_Q17_D', 'BCA_Y2_Q17', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20 (same as Year 1 Q18-Q20)
-- Q18: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q18', NULL, 'BCA', 2, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q18_A', 'BCA_Y2_Q18', 'A', 'Stable', 1),
('BCA_Y2_Q18_B', 'BCA_Y2_Q18', 'B', 'Gradually improving', 2),
('BCA_Y2_Q18_C', 'BCA_Y2_Q18', 'C', 'Fluctuating', 3),
('BCA_Y2_Q18_D', 'BCA_Y2_Q18', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20 (same as Year 1 Q19-Q20)
-- Q19: Long coding sessions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q19', NULL, 'BCA', 2, 'Psychological Mapping', 'During long coding sessions, your energy pattern is best described as:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q19_A', 'BCA_Y2_Q19', 'A', 'Stable across the session', 1),
('BCA_Y2_Q19_B', 'BCA_Y2_Q19', 'B', 'Strong initially, weaker later', 2),
('BCA_Y2_Q19_C', 'BCA_Y2_Q19', 'C', 'Short bursts with breaks', 3),
('BCA_Y2_Q19_D', 'BCA_Y2_Q19', 'D', 'Drains quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: When unsure if studying right way
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q20', NULL, 'BCA', 2, 'Psychological Mapping', 'When unsure if you are studying the "right way," you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q20_A', 'BCA_Y2_Q20', 'A', 'Reflect and adjust your approach', 1),
('BCA_Y2_Q20_B', 'BCA_Y2_Q20', 'B', 'Ask others how they study', 2),
('BCA_Y2_Q20_C', 'BCA_Y2_Q20', 'C', 'Continue but with self-doubt', 3),
('BCA_Y2_Q20_D', 'BCA_Y2_Q20', 'D', 'Put it off', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)
-- =====================================================
-- Year 2 Focus: Data Structures, Databases, OOP, Application logic

-- Q21: Choosing data structure for a problem
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q21', 'academic', 'BCA', 2, 'Academic Computer Science', 'When choosing a data structure for a problem, you first think about:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q21_A', 'BCA_Y2_Q21', 'A', 'Efficiency and use case', 1),
('BCA_Y2_Q21_B', 'BCA_Y2_Q21', 'B', 'Familiarity', 2),
('BCA_Y2_Q21_C', 'BCA_Y2_Q21', 'C', 'Simplicity', 3),
('BCA_Y2_Q21_D', 'BCA_Y2_Q21', 'D', 'What was taught most recently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Database queries give incorrect output
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q22', 'academic', 'BCA', 2, 'Academic Computer Science', 'When database queries give incorrect output, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q22_A', 'BCA_Y2_Q22', 'A', 'Trace conditions carefully', 1),
('BCA_Y2_Q22_B', 'BCA_Y2_Q22', 'B', 'Change queries incrementally', 2),
('BCA_Y2_Q22_C', 'BCA_Y2_Q22', 'C', 'Feel overwhelmed', 3),
('BCA_Y2_Q22_D', 'BCA_Y2_Q22', 'D', 'Avoid deeper debugging', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Object-oriented concepts feel clearer
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q23', 'academic', 'BCA', 2, 'Academic Computer Science', 'Object-oriented concepts feel clearer when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q23_A', 'BCA_Y2_Q23', 'A', 'You map them to real-world entities', 1),
('BCA_Y2_Q23_B', 'BCA_Y2_Q23', 'B', 'You write code repeatedly', 2),
('BCA_Y2_Q23_C', 'BCA_Y2_Q23', 'C', 'You revise definitions', 3),
('BCA_Y2_Q23_D', 'BCA_Y2_Q23', 'D', 'You follow examples strictly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24-Q40: Continue with remaining academic questions
-- Q24: Working with linked lists
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q24', 'academic', 'BCA', 2, 'Academic Computer Science', 'When working with linked lists, you understand them best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q24_A', 'BCA_Y2_Q24', 'A', 'You visualize the connections', 1),
('BCA_Y2_Q24_B', 'BCA_Y2_Q24', 'B', 'You see code examples', 2),
('BCA_Y2_Q24_C', 'BCA_Y2_Q24', 'C', 'You memorize operations', 3),
('BCA_Y2_Q24_D', 'BCA_Y2_Q24', 'D', 'You avoid using them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Understanding trees
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q25', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning about trees, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q25_A', 'BCA_Y2_Q25', 'A', 'Understanding structure and traversal', 1),
('BCA_Y2_Q25_B', 'BCA_Y2_Q25', 'B', 'Seeing implementations', 2),
('BCA_Y2_Q25_C', 'BCA_Y2_Q25', 'C', 'Memorizing algorithms', 3),
('BCA_Y2_Q25_D', 'BCA_Y2_Q25', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26-Q40: Continue with Q26-Q40 (Year 2 academic contexts)
-- Q26: Database normalization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q26', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning database normalization, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q26_A', 'BCA_Y2_Q26', 'A', 'Understanding the principles and rules', 1),
('BCA_Y2_Q26_B', 'BCA_Y2_Q26', 'B', 'Seeing examples', 2),
('BCA_Y2_Q26_C', 'BCA_Y2_Q26', 'C', 'Memorizing forms', 3),
('BCA_Y2_Q26_D', 'BCA_Y2_Q26', 'D', 'Avoiding detailed study', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with Q27-Q40
-- Q27: SQL queries
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q27', 'academic', 'BCA', 2, 'Academic Computer Science', 'When writing SQL queries, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q27_A', 'BCA_Y2_Q27', 'A', 'Plan the query structure first', 1),
('BCA_Y2_Q27_B', 'BCA_Y2_Q27', 'B', 'Try different approaches', 2),
('BCA_Y2_Q27_C', 'BCA_Y2_Q27', 'C', 'Feel uncertain', 3),
('BCA_Y2_Q27_D', 'BCA_Y2_Q27', 'D', 'Avoid complex queries', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40
-- Q28: OOP inheritance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q28', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning inheritance in OOP, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q28_A', 'BCA_Y2_Q28', 'A', 'Understanding relationships and hierarchy', 1),
('BCA_Y2_Q28_B', 'BCA_Y2_Q28', 'B', 'Seeing code examples', 2),
('BCA_Y2_Q28_C', 'BCA_Y2_Q28', 'C', 'Memorizing syntax', 3),
('BCA_Y2_Q28_D', 'BCA_Y2_Q28', 'D', 'Avoiding it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: Polymorphism
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q29', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning polymorphism, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q29_A', 'BCA_Y2_Q29', 'A', 'Understand the concept and benefits', 1),
('BCA_Y2_Q29_B', 'BCA_Y2_Q29', 'B', 'See examples', 2),
('BCA_Y2_Q29_C', 'BCA_Y2_Q29', 'C', 'Memorize patterns', 3),
('BCA_Y2_Q29_D', 'BCA_Y2_Q29', 'D', 'Find it confusing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30: Encapsulation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q30', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning encapsulation, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q30_A', 'BCA_Y2_Q30', 'A', 'Understanding data hiding and access control', 1),
('BCA_Y2_Q30_B', 'BCA_Y2_Q30', 'B', 'Seeing implementations', 2),
('BCA_Y2_Q30_C', 'BCA_Y2_Q30', 'C', 'Memorizing rules', 3),
('BCA_Y2_Q30_D', 'BCA_Y2_Q30', 'D', 'Avoiding it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40
-- Q31: Stack vs Queue
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q31', 'academic', 'BCA', 2, 'Academic Computer Science', 'When choosing between stack and queue, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q31_A', 'BCA_Y2_Q31', 'A', 'Analyze the problem requirements', 1),
('BCA_Y2_Q31_B', 'BCA_Y2_Q31', 'B', 'Choose based on familiarity', 2),
('BCA_Y2_Q31_C', 'BCA_Y2_Q31', 'C', 'Feel uncertain', 3),
('BCA_Y2_Q31_D', 'BCA_Y2_Q31', 'D', 'Avoid choosing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32: Hash tables
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q32', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning hash tables, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q32_A', 'BCA_Y2_Q32', 'A', 'Understanding hashing and collision handling', 1),
('BCA_Y2_Q32_B', 'BCA_Y2_Q32', 'B', 'Seeing examples', 2),
('BCA_Y2_Q32_C', 'BCA_Y2_Q32', 'C', 'Memorizing operations', 3),
('BCA_Y2_Q32_D', 'BCA_Y2_Q32', 'D', 'Avoiding them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33: Database relationships
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q33', 'academic', 'BCA', 2, 'Academic Computer Science', 'When designing database relationships, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q33_A', 'BCA_Y2_Q33', 'A', 'Analyze entity relationships systematically', 1),
('BCA_Y2_Q33_B', 'BCA_Y2_Q33', 'B', 'Follow examples', 2),
('BCA_Y2_Q33_C', 'BCA_Y2_Q33', 'C', 'Feel uncertain', 3),
('BCA_Y2_Q33_D', 'BCA_Y2_Q33', 'D', 'Avoid complex relationships', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34: OOP design patterns
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q34', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning design patterns, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q34_A', 'BCA_Y2_Q34', 'A', 'Understand when and why to use them', 1),
('BCA_Y2_Q34_B', 'BCA_Y2_Q34', 'B', 'See implementations', 2),
('BCA_Y2_Q34_C', 'BCA_Y2_Q34', 'C', 'Memorize patterns', 3),
('BCA_Y2_Q34_D', 'BCA_Y2_Q34', 'D', 'Avoid them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35: Graph algorithms
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q35', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning graph algorithms, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q35_A', 'BCA_Y2_Q35', 'A', 'Understanding traversal and search logic', 1),
('BCA_Y2_Q35_B', 'BCA_Y2_Q35', 'B', 'Seeing examples', 2),
('BCA_Y2_Q35_C', 'BCA_Y2_Q35', 'C', 'Memorizing steps', 3),
('BCA_Y2_Q35_D', 'BCA_Y2_Q35', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36: Database transactions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q36', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning about database transactions, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q36_A', 'BCA_Y2_Q36', 'A', 'Understanding ACID properties', 1),
('BCA_Y2_Q36_B', 'BCA_Y2_Q36', 'B', 'Seeing examples', 2),
('BCA_Y2_Q36_C', 'BCA_Y2_Q36', 'C', 'Memorizing concepts', 3),
('BCA_Y2_Q36_D', 'BCA_Y2_Q36', 'D', 'Avoiding them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37: Sorting algorithms
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q37', 'academic', 'BCA', 2, 'Academic Computer Science', 'When learning sorting algorithms, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q37_A', 'BCA_Y2_Q37', 'A', 'Understanding time complexity and use cases', 1),
('BCA_Y2_Q37_B', 'BCA_Y2_Q37', 'B', 'Seeing implementations', 2),
('BCA_Y2_Q37_C', 'BCA_Y2_Q37', 'C', 'Memorizing steps', 3),
('BCA_Y2_Q37_D', 'BCA_Y2_Q37', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38: Application logic design
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q38', 'academic', 'BCA', 2, 'Academic Computer Science', 'When designing application logic, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q38_A', 'BCA_Y2_Q38', 'A', 'Plan the flow systematically', 1),
('BCA_Y2_Q38_B', 'BCA_Y2_Q38', 'B', 'Start coding and adjust', 2),
('BCA_Y2_Q38_C', 'BCA_Y2_Q38', 'C', 'Feel uncertain', 3),
('BCA_Y2_Q38_D', 'BCA_Y2_Q38', 'D', 'Avoid complex logic', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39: Integrating components
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q39', 'academic', 'BCA', 2, 'Academic Computer Science', 'When integrating multiple components in a project, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q39_A', 'BCA_Y2_Q39', 'A', 'Understand interfaces and interactions', 1),
('BCA_Y2_Q39_B', 'BCA_Y2_Q39', 'B', 'Try different approaches', 2),
('BCA_Y2_Q39_C', 'BCA_Y2_Q39', 'C', 'Feel overwhelmed', 3),
('BCA_Y2_Q39_D', 'BCA_Y2_Q39', 'D', 'Avoid integration', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 2 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q40', 'academic', 'BCA', 2, 'Academic Computer Science', 'At this stage, your understanding of data structures and databases feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q40_A', 'BCA_Y2_Q40', 'A', 'Increasingly systematic', 1),
('BCA_Y2_Q40_B', 'BCA_Y2_Q40', 'B', 'Somewhat connected', 2),
('BCA_Y2_Q40_C', 'BCA_Y2_Q40', 'C', 'Fragmented', 3),
('BCA_Y2_Q40_D', 'BCA_Y2_Q40', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)
-- =====================================================
-- Same as Year 1

-- Q41: Unexpected academic expenses
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q41', NULL, 'BCA', 2, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q41_A', 'BCA_Y2_Q41', 'A', 'You manage without major disruption', 1),
('BCA_Y2_Q41_B', 'BCA_Y2_Q41', 'B', 'You adjust plans slightly', 2),
('BCA_Y2_Q41_C', 'BCA_Y2_Q41', 'C', 'You feel stressed', 3),
('BCA_Y2_Q41_D', 'BCA_Y2_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q42', NULL, 'BCA', 2, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q42_A', 'BCA_Y2_Q42', 'A', 'Easily available', 1),
('BCA_Y2_Q42_B', 'BCA_Y2_Q42', 'B', 'Usually available', 2),
('BCA_Y2_Q42_C', 'BCA_Y2_Q42', 'C', 'Inconsistent', 3),
('BCA_Y2_Q42_D', 'BCA_Y2_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q43', NULL, 'BCA', 2, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q43_A', 'BCA_Y2_Q43', 'A', 'Rarely', 1),
('BCA_Y2_Q43_B', 'BCA_Y2_Q43', 'B', 'Occasionally', 2),
('BCA_Y2_Q43_C', 'BCA_Y2_Q43', 'C', 'Frequently', 3),
('BCA_Y2_Q43_D', 'BCA_Y2_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q44', NULL, 'BCA', 2, 'Financial/Social/Cultural', 'Opportunities like workshops or coding bootcamps feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q44_A', 'BCA_Y2_Q44', 'A', 'Easily accessible', 1),
('BCA_Y2_Q44_B', 'BCA_Y2_Q44', 'B', 'Occasionally accessible', 2),
('BCA_Y2_Q44_C', 'BCA_Y2_Q44', 'C', 'Hard to access', 3),
('BCA_Y2_Q44_D', 'BCA_Y2_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q45', NULL, 'BCA', 2, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q45_A', 'BCA_Y2_Q45', 'A', 'Manageable', 1),
('BCA_Y2_Q45_B', 'BCA_Y2_Q45', 'B', 'Present but controllable', 2),
('BCA_Y2_Q45_C', 'BCA_Y2_Q45', 'C', 'Stressful', 3),
('BCA_Y2_Q45_D', 'BCA_Y2_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q46–Q47)
-- =====================================================

-- Q46: Free time activities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q46', NULL, 'BCA', 2, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q46_A', 'BCA_Y2_Q46', 'A', 'Coding or building projects', 1),
('BCA_Y2_Q46_B', 'BCA_Y2_Q46', 'B', 'Gaming or tech activities', 2),
('BCA_Y2_Q46_C', 'BCA_Y2_Q46', 'C', 'Entertainment and media', 3),
('BCA_Y2_Q46_D', 'BCA_Y2_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: Activity that makes you lose track of time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y2_Q47', NULL, 'BCA', 2, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y2_Q47_A', 'BCA_Y2_Q47', 'A', 'Programming or problem-solving', 1),
('BCA_Y2_Q47_B', 'BCA_Y2_Q47', 'B', 'Creative tech projects', 2),
('BCA_Y2_Q47_C', 'BCA_Y2_Q47', 'C', 'Games or media', 3),
('BCA_Y2_Q47_D', 'BCA_Y2_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 058 COMPLETE
-- =====================================================
-- BCA Year 2 - 47 questions (Q1-Q47) inserted
-- =====================================================

