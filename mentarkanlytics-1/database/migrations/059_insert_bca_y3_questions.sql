-- =====================================================
-- MIGRATION 059: Insert BCA Year 3 Questions and Options
-- BCA Year 3 - 47 Questions (Q1-Q47)
-- =====================================================
-- 
-- This migration inserts:
-- - 47 BCA Year 3 questions (BCA_Y3_Q1 to BCA_Y3_Q47)
-- - 188 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q20: Psychological Mapping (domain = NULL) - Same as Year 1
-- - Q21-Q40: Academic/Subject-Based (domain = 'academic') - Year 3 specific
-- - Q41-Q45: Financial/Social/Cultural (domain = NULL) - Same as Year 1
-- - Q46-Q47: Interests & Hobbies (domain = NULL) - Same as Year 1
-- - Year = 3 for all questions
-- - Branch = 'BCA' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING BCA YEAR 3 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BCA_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BCA_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BCA_Y3_Q%' AND branch = 'BCA' AND year = 3;

-- =====================================================
-- SECTION A — PSYCHOLOGICAL MAPPING (Q1–Q20)
-- =====================================================
-- Same structure as Year 1, adapted for Year 3 context (transition readiness)

-- Q1: Long-term project challenge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q1', NULL, 'BCA', 3, 'Psychological Mapping', 'When working on a long-term project, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q1_A', 'BCA_Y3_Q1', 'A', 'Maintaining consistency', 1),
('BCA_Y3_Q1_B', 'BCA_Y3_Q1', 'B', 'Managing complexity', 2),
('BCA_Y3_Q1_C', 'BCA_Y3_Q1', 'C', 'Meeting deadlines', 3),
('BCA_Y3_Q1_D', 'BCA_Y3_Q1', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: System-level concepts complexity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q2', NULL, 'BCA', 3, 'Psychological Mapping', 'When system-level concepts become complex, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q2_A', 'BCA_Y3_Q2', 'A', 'Break them into layers', 1),
('BCA_Y3_Q2_B', 'BCA_Y3_Q2', 'B', 'Focus only on visible parts', 2),
('BCA_Y3_Q2_C', 'BCA_Y3_Q2', 'C', 'Feel mentally overloaded', 3),
('BCA_Y3_Q2_D', 'BCA_Y3_Q2', 'D', 'Avoid deep understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Trade-offs in software engineering
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q3', NULL, 'BCA', 3, 'Psychological Mapping', 'In software engineering, trade-offs between time, cost, and quality make you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q3_A', 'BCA_Y3_Q3', 'A', 'Engaged', 1),
('BCA_Y3_Q3_B', 'BCA_Y3_Q3', 'B', 'Slightly uneasy', 2),
('BCA_Y3_Q3_C', 'BCA_Y3_Q3', 'C', 'Stressed', 3),
('BCA_Y3_Q3_D', 'BCA_Y3_Q3', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4-Q20: Continue with remaining psychological questions (same pattern as Year 1 Q4-Q20)
-- Q4: Multiple assignments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q4', NULL, 'BCA', 3, 'Psychological Mapping', 'When facing multiple programming assignments simultaneously, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q4_A', 'BCA_Y3_Q4', 'A', 'Prioritize and plan systematically', 1),
('BCA_Y3_Q4_B', 'BCA_Y3_Q4', 'B', 'Work on whatever feels urgent', 2),
('BCA_Y3_Q4_C', 'BCA_Y3_Q4', 'C', 'Feel overwhelmed and paralyzed', 3),
('BCA_Y3_Q4_D', 'BCA_Y3_Q4', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q20: Continue with Q5-Q20 (same as Year 1 Q5-Q20)
-- Q5: Abstract concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q5', NULL, 'BCA', 3, 'Psychological Mapping', 'When code concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q5_A', 'BCA_Y3_Q5', 'A', 'Seek connections and examples', 1),
('BCA_Y3_Q5_B', 'BCA_Y3_Q5', 'B', 'Continue reading hoping it clicks', 2),
('BCA_Y3_Q5_C', 'BCA_Y3_Q5', 'C', 'Feel mentally fatigued', 3),
('BCA_Y3_Q5_D', 'BCA_Y3_Q5', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q20: Continue with Q6-Q20 (same as Year 1 Q6-Q20)
-- Q6: Solution differs from expected
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q6', NULL, 'BCA', 3, 'Psychological Mapping', 'When your solution differs from the expected output but feels logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q6_A', 'BCA_Y3_Q6', 'A', 'Defend it with reasoning', 1),
('BCA_Y3_Q6_B', 'BCA_Y3_Q6', 'B', 'Check if others agree', 2),
('BCA_Y3_Q6_C', 'BCA_Y3_Q6', 'C', 'Doubt yourself', 3),
('BCA_Y3_Q6_D', 'BCA_Y3_Q6', 'D', 'Abandon the approach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q20: Continue with Q7-Q20 (same as Year 1 Q7-Q20)
-- Q7: Expectations increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q7', NULL, 'BCA', 3, 'Psychological Mapping', 'When expectations increase compared to last semester, your response is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q7_A', 'BCA_Y3_Q7', 'A', 'Adjusting systems and routines', 1),
('BCA_Y3_Q7_B', 'BCA_Y3_Q7', 'B', 'Working harder without structural change', 2),
('BCA_Y3_Q7_C', 'BCA_Y3_Q7', 'C', 'Feeling mentally stretched', 3),
('BCA_Y3_Q7_D', 'BCA_Y3_Q7', 'D', 'Losing consistency', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q20: Continue with Q8-Q20 (same as Year 1 Q8-Q20)
-- Q8: Work lacks meaning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q8', NULL, 'BCA', 3, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q8_A', 'BCA_Y3_Q8', 'A', 'Reframe it', 1),
('BCA_Y3_Q8_B', 'BCA_Y3_Q8', 'B', 'Push through', 2),
('BCA_Y3_Q8_C', 'BCA_Y3_Q8', 'C', 'Lose motivation', 3),
('BCA_Y3_Q8_D', 'BCA_Y3_Q8', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q20: Continue with Q9-Q20 (same as Year 1 Q9-Q20)
-- Q9: Confusion feels like
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q9', NULL, 'BCA', 3, 'Psychological Mapping', 'Confusion in programming currently feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q9_A', 'BCA_Y3_Q9', 'A', 'A normal phase', 1),
('BCA_Y3_Q9_B', 'BCA_Y3_Q9', 'B', 'Temporary discomfort', 2),
('BCA_Y3_Q9_C', 'BCA_Y3_Q9', 'C', 'Personal flaw', 3),
('BCA_Y3_Q9_D', 'BCA_Y3_Q9', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10-Q20: Continue with Q10-Q20 (same as Year 1 Q10-Q20)
-- Q10: What drains you most
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q10', NULL, 'BCA', 3, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q10_A', 'BCA_Y3_Q10', 'A', 'Ambiguity', 1),
('BCA_Y3_Q10_B', 'BCA_Y3_Q10', 'B', 'Emotional labor', 2),
('BCA_Y3_Q10_C', 'BCA_Y3_Q10', 'C', 'Sustained focus', 3),
('BCA_Y3_Q10_D', 'BCA_Y3_Q10', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11-Q20: Continue with Q11-Q20 (same as Year 1 Q11-Q20)
-- Q11: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q11', NULL, 'BCA', 3, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q11_A', 'BCA_Y3_Q11', 'A', 'Clear', 1),
('BCA_Y3_Q11_B', 'BCA_Y3_Q11', 'B', 'Emerging', 2),
('BCA_Y3_Q11_C', 'BCA_Y3_Q11', 'C', 'Unclear', 3),
('BCA_Y3_Q11_D', 'BCA_Y3_Q11', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12-Q20: Continue with Q12-Q20 (same as Year 1 Q12-Q20)
-- Q12: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q12', NULL, 'BCA', 3, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q12_A', 'BCA_Y3_Q12', 'A', 'Strongly', 1),
('BCA_Y3_Q12_B', 'BCA_Y3_Q12', 'B', 'Moderately', 2),
('BCA_Y3_Q12_C', 'BCA_Y3_Q12', 'C', 'Slightly', 3),
('BCA_Y3_Q12_D', 'BCA_Y3_Q12', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with Q13-Q20 (same as Year 1 Q13-Q20)
-- Q13: Emotional recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q13', NULL, 'BCA', 3, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q13_A', 'BCA_Y3_Q13', 'A', 'Quick', 1),
('BCA_Y3_Q13_B', 'BCA_Y3_Q13', 'B', 'Moderate', 2),
('BCA_Y3_Q13_C', 'BCA_Y3_Q13', 'C', 'Slow', 3),
('BCA_Y3_Q13_D', 'BCA_Y3_Q13', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20 (same as Year 1 Q14-Q20)
-- Q14: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q14', NULL, 'BCA', 3, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q14_A', 'BCA_Y3_Q14', 'A', 'Strongly', 1),
('BCA_Y3_Q14_B', 'BCA_Y3_Q14', 'B', 'Moderately', 2),
('BCA_Y3_Q14_C', 'BCA_Y3_Q14', 'C', 'Slightly', 3),
('BCA_Y3_Q14_D', 'BCA_Y3_Q14', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20 (same as Year 1 Q15-Q20)
-- Q15: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q15', NULL, 'BCA', 3, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q15_A', 'BCA_Y3_Q15', 'A', 'Energized', 1),
('BCA_Y3_Q15_B', 'BCA_Y3_Q15', 'B', 'Alert', 2),
('BCA_Y3_Q15_C', 'BCA_Y3_Q15', 'C', 'Stressed', 3),
('BCA_Y3_Q15_D', 'BCA_Y3_Q15', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20 (same as Year 1 Q16-Q20)
-- Q16: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q16', NULL, 'BCA', 3, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q16_A', 'BCA_Y3_Q16', 'A', 'Motivated', 1),
('BCA_Y3_Q16_B', 'BCA_Y3_Q16', 'B', 'Neutral', 2),
('BCA_Y3_Q16_C', 'BCA_Y3_Q16', 'C', 'Pressured', 3),
('BCA_Y3_Q16_D', 'BCA_Y3_Q16', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20 (same as Year 1 Q17-Q20)
-- Q17: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q17', NULL, 'BCA', 3, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q17_A', 'BCA_Y3_Q17', 'A', 'Sharper', 1),
('BCA_Y3_Q17_B', 'BCA_Y3_Q17', 'B', 'Slightly unstable', 2),
('BCA_Y3_Q17_C', 'BCA_Y3_Q17', 'C', 'Disorganized', 3),
('BCA_Y3_Q17_D', 'BCA_Y3_Q17', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20 (same as Year 1 Q18-Q20)
-- Q18: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q18', NULL, 'BCA', 3, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q18_A', 'BCA_Y3_Q18', 'A', 'Stable', 1),
('BCA_Y3_Q18_B', 'BCA_Y3_Q18', 'B', 'Gradually improving', 2),
('BCA_Y3_Q18_C', 'BCA_Y3_Q18', 'C', 'Fluctuating', 3),
('BCA_Y3_Q18_D', 'BCA_Y3_Q18', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20 (same as Year 1 Q19-Q20)
-- Q19: Long coding sessions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q19', NULL, 'BCA', 3, 'Psychological Mapping', 'During long coding sessions, your energy pattern is best described as:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q19_A', 'BCA_Y3_Q19', 'A', 'Stable across the session', 1),
('BCA_Y3_Q19_B', 'BCA_Y3_Q19', 'B', 'Strong initially, weaker later', 2),
('BCA_Y3_Q19_C', 'BCA_Y3_Q19', 'C', 'Short bursts with breaks', 3),
('BCA_Y3_Q19_D', 'BCA_Y3_Q19', 'D', 'Drains quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: When unsure if studying right way
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q20', NULL, 'BCA', 3, 'Psychological Mapping', 'When unsure if you are studying the "right way," you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q20_A', 'BCA_Y3_Q20', 'A', 'Reflect and adjust your approach', 1),
('BCA_Y3_Q20_B', 'BCA_Y3_Q20', 'B', 'Ask others how they study', 2),
('BCA_Y3_Q20_C', 'BCA_Y3_Q20', 'C', 'Continue but with self-doubt', 3),
('BCA_Y3_Q20_D', 'BCA_Y3_Q20', 'D', 'Put it off', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)
-- =====================================================
-- Year 3 Focus: Operating Systems, Networks, Software Engineering, Projects

-- Q21: Long-term project challenge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q21', 'academic', 'BCA', 3, 'Academic Computer Science', 'When working on a long-term project, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q21_A', 'BCA_Y3_Q21', 'A', 'Maintaining consistency', 1),
('BCA_Y3_Q21_B', 'BCA_Y3_Q21', 'B', 'Managing complexity', 2),
('BCA_Y3_Q21_C', 'BCA_Y3_Q21', 'C', 'Meeting deadlines', 3),
('BCA_Y3_Q21_D', 'BCA_Y3_Q21', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: System-level concepts complexity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q22', 'academic', 'BCA', 3, 'Academic Computer Science', 'When system-level concepts become complex, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q22_A', 'BCA_Y3_Q22', 'A', 'Break them into layers', 1),
('BCA_Y3_Q22_B', 'BCA_Y3_Q22', 'B', 'Focus only on visible parts', 2),
('BCA_Y3_Q22_C', 'BCA_Y3_Q22', 'C', 'Feel mentally overloaded', 3),
('BCA_Y3_Q22_D', 'BCA_Y3_Q22', 'D', 'Avoid deep understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Trade-offs in software engineering
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q23', 'academic', 'BCA', 3, 'Academic Computer Science', 'In software engineering, trade-offs between time, cost, and quality make you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q23_A', 'BCA_Y3_Q23', 'A', 'Engaged', 1),
('BCA_Y3_Q23_B', 'BCA_Y3_Q23', 'B', 'Slightly uneasy', 2),
('BCA_Y3_Q23_C', 'BCA_Y3_Q23', 'C', 'Stressed', 3),
('BCA_Y3_Q23_D', 'BCA_Y3_Q23', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24-Q40: Continue with remaining academic questions
-- Q24: Operating system concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q24', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning operating system concepts, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q24_A', 'BCA_Y3_Q24', 'A', 'Understanding how components interact', 1),
('BCA_Y3_Q24_B', 'BCA_Y3_Q24', 'B', 'Seeing examples', 2),
('BCA_Y3_Q24_C', 'BCA_Y3_Q24', 'C', 'Memorizing concepts', 3),
('BCA_Y3_Q24_D', 'BCA_Y3_Q24', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Network protocols
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q25', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning network protocols, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q25_A', 'BCA_Y3_Q25', 'A', 'Understanding layers and interactions', 1),
('BCA_Y3_Q25_B', 'BCA_Y3_Q25', 'B', 'Seeing implementations', 2),
('BCA_Y3_Q25_C', 'BCA_Y3_Q25', 'C', 'Memorizing protocols', 3),
('BCA_Y3_Q25_D', 'BCA_Y3_Q25', 'D', 'Avoiding detailed study', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26-Q40: Continue with Q26-Q40 (Year 3 academic contexts)
-- Q26: Software development lifecycle
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q26', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning about software development lifecycle, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q26_A', 'BCA_Y3_Q26', 'A', 'Understanding phases and their relationships', 1),
('BCA_Y3_Q26_B', 'BCA_Y3_Q26', 'B', 'Seeing examples', 2),
('BCA_Y3_Q26_C', 'BCA_Y3_Q26', 'C', 'Memorizing phases', 3),
('BCA_Y3_Q26_D', 'BCA_Y3_Q26', 'D', 'Avoiding it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with Q27-Q40
-- Q27: Process scheduling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q27', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning process scheduling algorithms, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q27_A', 'BCA_Y3_Q27', 'A', 'Understand trade-offs and use cases', 1),
('BCA_Y3_Q27_B', 'BCA_Y3_Q27', 'B', 'See examples', 2),
('BCA_Y3_Q27_C', 'BCA_Y3_Q27', 'C', 'Memorize algorithms', 3),
('BCA_Y3_Q27_D', 'BCA_Y3_Q27', 'D', 'Avoid complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40
-- Q28: Memory management
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q28', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning memory management, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q28_A', 'BCA_Y3_Q28', 'A', 'Understanding allocation and deallocation', 1),
('BCA_Y3_Q28_B', 'BCA_Y3_Q28', 'B', 'Seeing examples', 2),
('BCA_Y3_Q28_C', 'BCA_Y3_Q28', 'C', 'Memorizing concepts', 3),
('BCA_Y3_Q28_D', 'BCA_Y3_Q28', 'D', 'Avoiding it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: TCP/IP model
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q29', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning TCP/IP model, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q29_A', 'BCA_Y3_Q29', 'A', 'Understanding layer functions and interactions', 1),
('BCA_Y3_Q29_B', 'BCA_Y3_Q29', 'B', 'Seeing examples', 2),
('BCA_Y3_Q29_C', 'BCA_Y3_Q29', 'C', 'Memorizing layers', 3),
('BCA_Y3_Q29_D', 'BCA_Y3_Q29', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30: Software testing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q30', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning software testing, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q30_A', 'BCA_Y3_Q30', 'A', 'Understanding test types and strategies', 1),
('BCA_Y3_Q30_B', 'BCA_Y3_Q30', 'B', 'Seeing examples', 2),
('BCA_Y3_Q30_C', 'BCA_Y3_Q30', 'C', 'Memorizing types', 3),
('BCA_Y3_Q30_D', 'BCA_Y3_Q30', 'D', 'Avoiding testing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40
-- Q31: Project management
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q31', 'academic', 'BCA', 3, 'Academic Computer Science', 'When managing a software project, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q31_A', 'BCA_Y3_Q31', 'A', 'Plan and organize systematically', 1),
('BCA_Y3_Q31_B', 'BCA_Y3_Q31', 'B', 'Adapt as you go', 2),
('BCA_Y3_Q31_C', 'BCA_Y3_Q31', 'C', 'Feel overwhelmed', 3),
('BCA_Y3_Q31_D', 'BCA_Y3_Q31', 'D', 'Avoid planning', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32: System architecture
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q32', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning system architecture, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q32_A', 'BCA_Y3_Q32', 'A', 'Understanding component relationships', 1),
('BCA_Y3_Q32_B', 'BCA_Y3_Q32', 'B', 'Seeing examples', 2),
('BCA_Y3_Q32_C', 'BCA_Y3_Q32', 'C', 'Memorizing patterns', 3),
('BCA_Y3_Q32_D', 'BCA_Y3_Q32', 'D', 'Avoiding complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33: Version control
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q33', 'academic', 'BCA', 3, 'Academic Computer Science', 'When using version control systems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q33_A', 'BCA_Y3_Q33', 'A', 'Understand branching and merging strategies', 1),
('BCA_Y3_Q33_B', 'BCA_Y3_Q33', 'B', 'Follow examples', 2),
('BCA_Y3_Q33_C', 'BCA_Y3_Q33', 'C', 'Use basic commands only', 3),
('BCA_Y3_Q33_D', 'BCA_Y3_Q33', 'D', 'Avoid using it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34: Security concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q34', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning security concepts, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q34_A', 'BCA_Y3_Q34', 'A', 'Understanding threats and countermeasures', 1),
('BCA_Y3_Q34_B', 'BCA_Y3_Q34', 'B', 'Seeing examples', 2),
('BCA_Y3_Q34_C', 'BCA_Y3_Q34', 'C', 'Memorizing concepts', 3),
('BCA_Y3_Q34_D', 'BCA_Y3_Q34', 'D', 'Avoiding it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35: Distributed systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q35', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning about distributed systems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q35_A', 'BCA_Y3_Q35', 'A', 'Understand challenges and solutions', 1),
('BCA_Y3_Q35_B', 'BCA_Y3_Q35', 'B', 'See examples', 2),
('BCA_Y3_Q35_C', 'BCA_Y3_Q35', 'C', 'Memorize concepts', 3),
('BCA_Y3_Q35_D', 'BCA_Y3_Q35', 'D', 'Avoid complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36: Cloud computing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q36', 'academic', 'BCA', 3, 'Academic Computer Science', 'When learning cloud computing, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q36_A', 'BCA_Y3_Q36', 'A', 'Understanding service models and deployment', 1),
('BCA_Y3_Q36_B', 'BCA_Y3_Q36', 'B', 'Seeing examples', 2),
('BCA_Y3_Q36_C', 'BCA_Y3_Q36', 'C', 'Memorizing models', 3),
('BCA_Y3_Q36_D', 'BCA_Y3_Q36', 'D', 'Avoiding it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37: API design
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q37', 'academic', 'BCA', 3, 'Academic Computer Science', 'When designing APIs, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q37_A', 'BCA_Y3_Q37', 'A', 'Plan structure and endpoints systematically', 1),
('BCA_Y3_Q37_B', 'BCA_Y3_Q37', 'B', 'Start coding and adjust', 2),
('BCA_Y3_Q37_C', 'BCA_Y3_Q37', 'C', 'Feel uncertain', 3),
('BCA_Y3_Q37_D', 'BCA_Y3_Q37', 'D', 'Avoid design', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38: Performance optimization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q38', 'academic', 'BCA', 3, 'Academic Computer Science', 'When optimizing code performance, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q38_A', 'BCA_Y3_Q38', 'A', 'Analyze bottlenecks systematically', 1),
('BCA_Y3_Q38_B', 'BCA_Y3_Q38', 'B', 'Try different approaches', 2),
('BCA_Y3_Q38_C', 'BCA_Y3_Q38', 'C', 'Feel uncertain', 3),
('BCA_Y3_Q38_D', 'BCA_Y3_Q38', 'D', 'Avoid optimization', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39: Code review
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q39', 'academic', 'BCA', 3, 'Academic Computer Science', 'When reviewing code, you focus on:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q39_A', 'BCA_Y3_Q39', 'A', 'Logic, efficiency, and maintainability', 1),
('BCA_Y3_Q39_B', 'BCA_Y3_Q39', 'B', 'Syntax and style', 2),
('BCA_Y3_Q39_C', 'BCA_Y3_Q39', 'C', 'Surface-level issues', 3),
('BCA_Y3_Q39_D', 'BCA_Y3_Q39', 'D', 'Avoid reviewing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 3 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q40', 'academic', 'BCA', 3, 'Academic Computer Science', 'At this stage, your understanding of systems and software engineering feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q40_A', 'BCA_Y3_Q40', 'A', 'Increasingly systematic', 1),
('BCA_Y3_Q40_B', 'BCA_Y3_Q40', 'B', 'Somewhat connected', 2),
('BCA_Y3_Q40_C', 'BCA_Y3_Q40', 'C', 'Fragmented', 3),
('BCA_Y3_Q40_D', 'BCA_Y3_Q40', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)
-- =====================================================
-- Same as Year 1

-- Q41: Unexpected academic expenses
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q41', NULL, 'BCA', 3, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q41_A', 'BCA_Y3_Q41', 'A', 'You manage without major disruption', 1),
('BCA_Y3_Q41_B', 'BCA_Y3_Q41', 'B', 'You adjust plans slightly', 2),
('BCA_Y3_Q41_C', 'BCA_Y3_Q41', 'C', 'You feel stressed', 3),
('BCA_Y3_Q41_D', 'BCA_Y3_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q42', NULL, 'BCA', 3, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q42_A', 'BCA_Y3_Q42', 'A', 'Easily available', 1),
('BCA_Y3_Q42_B', 'BCA_Y3_Q42', 'B', 'Usually available', 2),
('BCA_Y3_Q42_C', 'BCA_Y3_Q42', 'C', 'Inconsistent', 3),
('BCA_Y3_Q42_D', 'BCA_Y3_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q43', NULL, 'BCA', 3, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q43_A', 'BCA_Y3_Q43', 'A', 'Rarely', 1),
('BCA_Y3_Q43_B', 'BCA_Y3_Q43', 'B', 'Occasionally', 2),
('BCA_Y3_Q43_C', 'BCA_Y3_Q43', 'C', 'Frequently', 3),
('BCA_Y3_Q43_D', 'BCA_Y3_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q44', NULL, 'BCA', 3, 'Financial/Social/Cultural', 'Opportunities like workshops or coding bootcamps feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q44_A', 'BCA_Y3_Q44', 'A', 'Easily accessible', 1),
('BCA_Y3_Q44_B', 'BCA_Y3_Q44', 'B', 'Occasionally accessible', 2),
('BCA_Y3_Q44_C', 'BCA_Y3_Q44', 'C', 'Hard to access', 3),
('BCA_Y3_Q44_D', 'BCA_Y3_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q45', NULL, 'BCA', 3, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q45_A', 'BCA_Y3_Q45', 'A', 'Manageable', 1),
('BCA_Y3_Q45_B', 'BCA_Y3_Q45', 'B', 'Present but controllable', 2),
('BCA_Y3_Q45_C', 'BCA_Y3_Q45', 'C', 'Stressful', 3),
('BCA_Y3_Q45_D', 'BCA_Y3_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q46–Q47)
-- =====================================================

-- Q46: Free time activities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q46', NULL, 'BCA', 3, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q46_A', 'BCA_Y3_Q46', 'A', 'Coding or building projects', 1),
('BCA_Y3_Q46_B', 'BCA_Y3_Q46', 'B', 'Gaming or tech activities', 2),
('BCA_Y3_Q46_C', 'BCA_Y3_Q46', 'C', 'Entertainment and media', 3),
('BCA_Y3_Q46_D', 'BCA_Y3_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: Activity that makes you lose track of time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCA_Y3_Q47', NULL, 'BCA', 3, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCA_Y3_Q47_A', 'BCA_Y3_Q47', 'A', 'Programming or problem-solving', 1),
('BCA_Y3_Q47_B', 'BCA_Y3_Q47', 'B', 'Creative tech projects', 2),
('BCA_Y3_Q47_C', 'BCA_Y3_Q47', 'C', 'Games or media', 3),
('BCA_Y3_Q47_D', 'BCA_Y3_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 059 COMPLETE
-- =====================================================
-- BCA Year 3 - 47 questions (Q1-Q47) inserted
-- =====================================================

