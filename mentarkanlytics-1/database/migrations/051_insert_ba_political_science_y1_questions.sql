-- =====================================================
-- MIGRATION 051: Insert BA Political Science Year 1 Questions and Options
-- BA Political Science Year 1 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Political Science Year 1 questions (BA_POL_Y1_Q1 to BA_POL_Y1_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions are in multiple-choice format
-- - Options reflect different clarity levels for signal mapping
-- - Year = 1 for all questions
-- - Branch = 'BA' for all questions
-- - Domain: 'academic' for Q1-Q20, NULL for Q21-Q40 (psychological)
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 1: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Different meanings of politics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q1', 'academic', 'BA', 1, 'Academic Political Science', 'In your first semester, you study different meanings of politics. Later, while reading a news article, what do you instinctively do?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q1_A', 'BA_POL_Y1_Q1', 'A', 'Try linking the article to definitions you learned', 1),
('BA_POL_Y1_Q1_B', 'BA_POL_Y1_Q1', 'B', 'Focus only on the factual details', 2),
('BA_POL_Y1_Q1_C', 'BA_POL_Y1_Q1', 'C', 'Feel unsure how theory connects', 3),
('BA_POL_Y1_Q1_D', 'BA_POL_Y1_Q1', 'D', 'Ignore theory and read casually', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: State and nation overlapping meanings
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q2', 'academic', 'BA', 1, 'Academic Political Science', 'While learning concepts like state and nation, you notice overlapping meanings. Your response is to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q2_A', 'BA_POL_Y1_Q2', 'A', 'Compare definitions carefully', 1),
('BA_POL_Y1_Q2_B', 'BA_POL_Y1_Q2', 'B', 'Memorize textbook distinctions', 2),
('BA_POL_Y1_Q2_C', 'BA_POL_Y1_Q2', 'C', 'Feel confused by ambiguity', 3),
('BA_POL_Y1_Q2_D', 'BA_POL_Y1_Q2', 'D', 'Wait for exam guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Debate on politics outside government
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q3', 'academic', 'BA', 1, 'Academic Political Science', 'In class, a debate arises on whether politics exists outside government. You:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q3_A', 'BA_POL_Y1_Q3', 'A', 'Frame arguments using concepts', 1),
('BA_POL_Y1_Q3_B', 'BA_POL_Y1_Q3', 'B', 'Listen but hesitate to apply theory', 2),
('BA_POL_Y1_Q3_C', 'BA_POL_Y1_Q3', 'C', 'Feel unsure how to respond', 3),
('BA_POL_Y1_Q3_D', 'BA_POL_Y1_Q3', 'D', 'Avoid participation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: Political ideologies introduction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q4', 'academic', 'BA', 1, 'Academic Political Science', 'When introduced to political ideologies, what slows you down most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q4_A', 'BA_POL_Y1_Q4', 'A', 'Understanding core principles', 1),
('BA_POL_Y1_Q4_B', 'BA_POL_Y1_Q4', 'B', 'Comparing ideologies', 2),
('BA_POL_Y1_Q4_C', 'BA_POL_Y1_Q4', 'C', 'Applying them to real cases', 3),
('BA_POL_Y1_Q4_D', 'BA_POL_Y1_Q4', 'D', 'Remembering thinkers', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Reading Plato or Aristotle
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q5', 'academic', 'BA', 1, 'Academic Political Science', 'While reading Plato or Aristotle for the first time, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q5_A', 'BA_POL_Y1_Q5', 'A', 'Focus on underlying ideas', 1),
('BA_POL_Y1_Q5_B', 'BA_POL_Y1_Q5', 'B', 'Try to remember arguments', 2),
('BA_POL_Y1_Q5_C', 'BA_POL_Y1_Q5', 'C', 'Struggle with abstract language', 3),
('BA_POL_Y1_Q5_D', 'BA_POL_Y1_Q5', 'D', 'Lose interest quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Explaining democracy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q6', 'academic', 'BA', 1, 'Academic Political Science', 'If asked to explain democracy to a non-student, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q6_A', 'BA_POL_Y1_Q6', 'A', 'Explain core principles', 1),
('BA_POL_Y1_Q6_B', 'BA_POL_Y1_Q6', 'B', 'Give current examples', 2),
('BA_POL_Y1_Q6_C', 'BA_POL_Y1_Q6', 'C', 'Feel unsure how to simplify', 3),
('BA_POL_Y1_Q6_D', 'BA_POL_Y1_Q6', 'D', 'Avoid explanation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Liberty and equality together
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q7', 'academic', 'BA', 1, 'Academic Political Science', 'When studying liberty and equality together, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q7_A', 'BA_POL_Y1_Q7', 'A', 'Analyze tensions between them', 1),
('BA_POL_Y1_Q7_B', 'BA_POL_Y1_Q7', 'B', 'Study them separately', 2),
('BA_POL_Y1_Q7_C', 'BA_POL_Y1_Q7', 'C', 'Memorize definitions', 3),
('BA_POL_Y1_Q7_D', 'BA_POL_Y1_Q7', 'D', 'Feel conceptually overloaded', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Revision clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q8', 'academic', 'BA', 1, 'Academic Political Science', 'During revision, political theory feels clearer when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q8_A', 'BA_POL_Y1_Q8', 'A', 'Concepts are linked', 1),
('BA_POL_Y1_Q8_B', 'BA_POL_Y1_Q8', 'B', 'Examples are used', 2),
('BA_POL_Y1_Q8_C', 'BA_POL_Y1_Q8', 'C', 'Notes are summarized', 3),
('BA_POL_Y1_Q8_D', 'BA_POL_Y1_Q8', 'D', 'Answers are memorized', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Contradictory thinkers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q9', 'academic', 'BA', 1, 'Academic Political Science', 'You read a thinker who contradicts another you studied earlier. You:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q9_A', 'BA_POL_Y1_Q9', 'A', 'Compare assumptions', 1),
('BA_POL_Y1_Q9_B', 'BA_POL_Y1_Q9', 'B', 'Choose one view', 2),
('BA_POL_Y1_Q9_C', 'BA_POL_Y1_Q9', 'C', 'Feel uncertain', 3),
('BA_POL_Y1_Q9_D', 'BA_POL_Y1_Q9', 'D', 'Skip deeper reading', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: Writing short answers difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q10', 'academic', 'BA', 1, 'Academic Political Science', 'While writing short answers, your main difficulty is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q10_A', 'BA_POL_Y1_Q10', 'A', 'Structuring arguments', 1),
('BA_POL_Y1_Q10_B', 'BA_POL_Y1_Q10', 'B', 'Applying concepts', 2),
('BA_POL_Y1_Q10_C', 'BA_POL_Y1_Q10', 'C', 'Recalling terms', 3),
('BA_POL_Y1_Q10_D', 'BA_POL_Y1_Q10', 'D', 'Managing time', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Abstract syllabus
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q11', 'academic', 'BA', 1, 'Academic Political Science', 'When the syllabus feels abstract, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q11_A', 'BA_POL_Y1_Q11', 'A', 'Seek real-world parallels', 1),
('BA_POL_Y1_Q11_B', 'BA_POL_Y1_Q11', 'B', 'Continue reading anyway', 2),
('BA_POL_Y1_Q11_C', 'BA_POL_Y1_Q11', 'C', 'Feel disengaged', 3),
('BA_POL_Y1_Q11_D', 'BA_POL_Y1_Q11', 'D', 'Wait for exams', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Low internal assessment marks
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q12', 'academic', 'BA', 1, 'Academic Political Science', 'If internal assessment marks are low, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q12_A', 'BA_POL_Y1_Q12', 'A', 'Re-evaluate understanding', 1),
('BA_POL_Y1_Q12_B', 'BA_POL_Y1_Q12', 'B', 'Study harder without change', 2),
('BA_POL_Y1_Q12_C', 'BA_POL_Y1_Q12', 'C', 'Feel discouraged', 3),
('BA_POL_Y1_Q12_D', 'BA_POL_Y1_Q12', 'D', 'Accept it as fixed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Group discussions role
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q13', 'academic', 'BA', 1, 'Academic Political Science', 'In group discussions, your usual role is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q13_A', 'BA_POL_Y1_Q13', 'A', 'Conceptual framing', 1),
('BA_POL_Y1_Q13_B', 'BA_POL_Y1_Q13', 'B', 'Supporting arguments', 2),
('BA_POL_Y1_Q13_C', 'BA_POL_Y1_Q13', 'C', 'Observing silently', 3),
('BA_POL_Y1_Q13_D', 'BA_POL_Y1_Q13', 'D', 'Avoiding discussion', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: Preparing notes preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q14', 'academic', 'BA', 1, 'Academic Political Science', 'When preparing notes, you prefer to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q14_A', 'BA_POL_Y1_Q14', 'A', 'Write in your own words', 1),
('BA_POL_Y1_Q14_B', 'BA_POL_Y1_Q14', 'B', 'Highlight textbooks', 2),
('BA_POL_Y1_Q14_C', 'BA_POL_Y1_Q14', 'C', 'Use external notes', 3),
('BA_POL_Y1_Q14_D', 'BA_POL_Y1_Q14', 'D', 'Delay note-making', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Studying political theory over time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q15', 'academic', 'BA', 1, 'Academic Political Science', 'Studying political theory over time feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q15_A', 'BA_POL_Y1_Q15', 'A', 'Increasingly coherent', 1),
('BA_POL_Y1_Q15_B', 'BA_POL_Y1_Q15', 'B', 'Uneven', 2),
('BA_POL_Y1_Q15_C', 'BA_POL_Y1_Q15', 'C', 'Fragmented', 3),
('BA_POL_Y1_Q15_D', 'BA_POL_Y1_Q15', 'D', 'Heavy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: Open-ended questions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q16', 'academic', 'BA', 1, 'Academic Political Science', 'When asked open-ended questions, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q16_A', 'BA_POL_Y1_Q16', 'A', 'Energized', 1),
('BA_POL_Y1_Q16_B', 'BA_POL_Y1_Q16', 'B', 'Cautiously confident', 2),
('BA_POL_Y1_Q16_C', 'BA_POL_Y1_Q16', 'C', 'Anxious', 3),
('BA_POL_Y1_Q16_D', 'BA_POL_Y1_Q16', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: Understanding concept best
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q17', 'academic', 'BA', 1, 'Academic Political Science', 'You understand a concept best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q17_A', 'BA_POL_Y1_Q17', 'A', 'You explain it to others', 1),
('BA_POL_Y1_Q17_B', 'BA_POL_Y1_Q17', 'B', 'You apply it', 2),
('BA_POL_Y1_Q17_C', 'BA_POL_Y1_Q17', 'C', 'You revise it', 3),
('BA_POL_Y1_Q17_D', 'BA_POL_Y1_Q17', 'D', 'You memorize it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Overlapping concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q18', 'academic', 'BA', 1, 'Academic Political Science', 'If concepts overlap across chapters, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q18_A', 'BA_POL_Y1_Q18', 'A', 'Integrate them', 1),
('BA_POL_Y1_Q18_B', 'BA_POL_Y1_Q18', 'B', 'Separate them rigidly', 2),
('BA_POL_Y1_Q18_C', 'BA_POL_Y1_Q18', 'C', 'Get confused', 3),
('BA_POL_Y1_Q18_D', 'BA_POL_Y1_Q18', 'D', 'Ignore overlap', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Exam worries
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q19', 'academic', 'BA', 1, 'Academic Political Science', 'During exams, your main worry is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q19_A', 'BA_POL_Y1_Q19', 'A', 'Conceptual accuracy', 1),
('BA_POL_Y1_Q19_B', 'BA_POL_Y1_Q19', 'B', 'Answer structure', 2),
('BA_POL_Y1_Q19_C', 'BA_POL_Y1_Q19', 'C', 'Completing all questions', 3),
('BA_POL_Y1_Q19_D', 'BA_POL_Y1_Q19', 'D', 'Anxiety', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Overall political science feeling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q20', 'academic', 'BA', 1, 'Academic Political Science', 'Overall, political science currently feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q20_A', 'BA_POL_Y1_Q20', 'A', 'A lens to understand society', 1),
('BA_POL_Y1_Q20_B', 'BA_POL_Y1_Q20', 'B', 'Interesting but demanding', 2),
('BA_POL_Y1_Q20_C', 'BA_POL_Y1_Q20', 'C', 'Abstract and heavy', 3),
('BA_POL_Y1_Q20_D', 'BA_POL_Y1_Q20', 'D', 'Stressful', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 1: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Long reading without deadlines
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q21', NULL, 'BA', 1, 'Psychological Mapping', 'When given a long reading without deadlines, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q21_A', 'BA_POL_Y1_Q21', 'A', 'Plan and pace it', 1),
('BA_POL_Y1_Q21_B', 'BA_POL_Y1_Q21', 'B', 'Start but lose momentum', 2),
('BA_POL_Y1_Q21_C', 'BA_POL_Y1_Q21', 'C', 'Delay mentally', 3),
('BA_POL_Y1_Q21_D', 'BA_POL_Y1_Q21', 'D', 'Avoid until urgent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Unsure about answer
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q22', NULL, 'BA', 1, 'Psychological Mapping', 'When unsure about an answer, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q22_A', 'BA_POL_Y1_Q22', 'A', 'Reason through options', 1),
('BA_POL_Y1_Q22_B', 'BA_POL_Y1_Q22', 'B', 'Seek reassurance', 2),
('BA_POL_Y1_Q22_C', 'BA_POL_Y1_Q22', 'C', 'Freeze', 3),
('BA_POL_Y1_Q22_D', 'BA_POL_Y1_Q22', 'D', 'Avoid choosing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Sustained study energy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q23', NULL, 'BA', 1, 'Psychological Mapping', 'During sustained study, your energy:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q23_A', 'BA_POL_Y1_Q23', 'A', 'Remains stable', 1),
('BA_POL_Y1_Q23_B', 'BA_POL_Y1_Q23', 'B', 'Fluctuates', 2),
('BA_POL_Y1_Q23_C', 'BA_POL_Y1_Q23', 'C', 'Comes in bursts', 3),
('BA_POL_Y1_Q23_D', 'BA_POL_Y1_Q23', 'D', 'Drops quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Academic criticism response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q24', NULL, 'BA', 1, 'Psychological Mapping', 'After academic criticism, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q24_A', 'BA_POL_Y1_Q24', 'A', 'Reflect calmly', 1),
('BA_POL_Y1_Q24_B', 'BA_POL_Y1_Q24', 'B', 'Feel unsettled briefly', 2),
('BA_POL_Y1_Q24_C', 'BA_POL_Y1_Q24', 'C', 'Ruminate', 3),
('BA_POL_Y1_Q24_D', 'BA_POL_Y1_Q24', 'D', 'Withdraw', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q25', NULL, 'BA', 1, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q25_A', 'BA_POL_Y1_Q25', 'A', 'Motivated', 1),
('BA_POL_Y1_Q25_B', 'BA_POL_Y1_Q25', 'B', 'Neutral', 2),
('BA_POL_Y1_Q25_C', 'BA_POL_Y1_Q25', 'C', 'Pressured', 3),
('BA_POL_Y1_Q25_D', 'BA_POL_Y1_Q25', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: Exam pressure thinking
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q26', NULL, 'BA', 1, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q26_A', 'BA_POL_Y1_Q26', 'A', 'Sharper', 1),
('BA_POL_Y1_Q26_B', 'BA_POL_Y1_Q26', 'B', 'Slightly unstable', 2),
('BA_POL_Y1_Q26_C', 'BA_POL_Y1_Q26', 'C', 'Disorganized', 3),
('BA_POL_Y1_Q26_D', 'BA_POL_Y1_Q26', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q27', NULL, 'BA', 1, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q27_A', 'BA_POL_Y1_Q27', 'A', 'Stable', 1),
('BA_POL_Y1_Q27_B', 'BA_POL_Y1_Q27', 'B', 'Gradually improving', 2),
('BA_POL_Y1_Q27_C', 'BA_POL_Y1_Q27', 'C', 'Fluctuating', 3),
('BA_POL_Y1_Q27_D', 'BA_POL_Y1_Q27', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: Plans fail response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q28', NULL, 'BA', 1, 'Psychological Mapping', 'When plans fail, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q28_A', 'BA_POL_Y1_Q28', 'A', 'Re-plan', 1),
('BA_POL_Y1_Q28_B', 'BA_POL_Y1_Q28', 'B', 'Pause and reflect', 2),
('BA_POL_Y1_Q28_C', 'BA_POL_Y1_Q28', 'C', 'Feel stuck', 3),
('BA_POL_Y1_Q28_D', 'BA_POL_Y1_Q28', 'D', 'Avoid retrying', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Motivation source
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q29', NULL, 'BA', 1, 'Psychological Mapping', 'Your motivation to study comes mainly from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q29_A', 'BA_POL_Y1_Q29', 'A', 'Curiosity', 1),
('BA_POL_Y1_Q29_B', 'BA_POL_Y1_Q29', 'B', 'Long-term relevance', 2),
('BA_POL_Y1_Q29_C', 'BA_POL_Y1_Q29', 'C', 'External expectations', 3),
('BA_POL_Y1_Q29_D', 'BA_POL_Y1_Q29', 'D', 'Fear of failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Future paths unclear
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q30', NULL, 'BA', 1, 'Psychological Mapping', 'When future paths feel unclear, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q30_A', 'BA_POL_Y1_Q30', 'A', 'Explore calmly', 1),
('BA_POL_Y1_Q30_B', 'BA_POL_Y1_Q30', 'B', 'Seek guidance', 2),
('BA_POL_Y1_Q30_C', 'BA_POL_Y1_Q30', 'C', 'Feel anxious', 3),
('BA_POL_Y1_Q30_D', 'BA_POL_Y1_Q30', 'D', 'Avoid thinking', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: Environment preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q31', NULL, 'BA', 1, 'Psychological Mapping', 'You prefer environments that are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q31_A', 'BA_POL_Y1_Q31', 'A', 'Flexible', 1),
('BA_POL_Y1_Q31_B', 'BA_POL_Y1_Q31', 'B', 'Moderately structured', 2),
('BA_POL_Y1_Q31_C', 'BA_POL_Y1_Q31', 'C', 'Highly structured', 3),
('BA_POL_Y1_Q31_D', 'BA_POL_Y1_Q31', 'D', 'Predictable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Decision-making under uncertainty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q32', NULL, 'BA', 1, 'Psychological Mapping', 'Decision-making under uncertainty feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q32_A', 'BA_POL_Y1_Q32', 'A', 'Manageable', 1),
('BA_POL_Y1_Q32_B', 'BA_POL_Y1_Q32', 'B', 'Slightly uncomfortable', 2),
('BA_POL_Y1_Q32_C', 'BA_POL_Y1_Q32', 'C', 'Stressful', 3),
('BA_POL_Y1_Q32_D', 'BA_POL_Y1_Q32', 'D', 'Paralyzing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: Emotional recovery after stress
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q33', NULL, 'BA', 1, 'Psychological Mapping', 'Your emotional recovery after stress is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q33_A', 'BA_POL_Y1_Q33', 'A', 'Quick', 1),
('BA_POL_Y1_Q33_B', 'BA_POL_Y1_Q33', 'B', 'Moderate', 2),
('BA_POL_Y1_Q33_C', 'BA_POL_Y1_Q33', 'C', 'Slow', 3),
('BA_POL_Y1_Q33_D', 'BA_POL_Y1_Q33', 'D', 'Difficult', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: Trust academic judgment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q34', NULL, 'BA', 1, 'Psychological Mapping', 'You trust your academic judgment:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q34_A', 'BA_POL_Y1_Q34', 'A', 'Strongly', 1),
('BA_POL_Y1_Q34_B', 'BA_POL_Y1_Q34', 'B', 'Moderately', 2),
('BA_POL_Y1_Q34_C', 'BA_POL_Y1_Q34', 'C', 'Slightly', 3),
('BA_POL_Y1_Q34_D', 'BA_POL_Y1_Q34', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: Commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q35', NULL, 'BA', 1, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q35_A', 'BA_POL_Y1_Q35', 'A', 'Energized', 1),
('BA_POL_Y1_Q35_B', 'BA_POL_Y1_Q35', 'B', 'Alert', 2),
('BA_POL_Y1_Q35_C', 'BA_POL_Y1_Q35', 'C', 'Stressed', 3),
('BA_POL_Y1_Q35_D', 'BA_POL_Y1_Q35', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Confusion in life
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q36', NULL, 'BA', 1, 'Psychological Mapping', 'Confusion in life currently feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q36_A', 'BA_POL_Y1_Q36', 'A', 'A normal phase', 1),
('BA_POL_Y1_Q36_B', 'BA_POL_Y1_Q36', 'B', 'Temporary discomfort', 2),
('BA_POL_Y1_Q36_C', 'BA_POL_Y1_Q36', 'C', 'Personal flaw', 3),
('BA_POL_Y1_Q36_D', 'BA_POL_Y1_Q36', 'D', 'Failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: Work lacks meaning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q37', NULL, 'BA', 1, 'Psychological Mapping', 'When work lacks meaning, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q37_A', 'BA_POL_Y1_Q37', 'A', 'Reframe it', 1),
('BA_POL_Y1_Q37_B', 'BA_POL_Y1_Q37', 'B', 'Push through', 2),
('BA_POL_Y1_Q37_C', 'BA_POL_Y1_Q37', 'C', 'Lose motivation', 3),
('BA_POL_Y1_Q37_D', 'BA_POL_Y1_Q37', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Most drained by
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q38', NULL, 'BA', 1, 'Psychological Mapping', 'You feel most drained by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q38_A', 'BA_POL_Y1_Q38', 'A', 'Ambiguity', 1),
('BA_POL_Y1_Q38_B', 'BA_POL_Y1_Q38', 'B', 'Emotional labor', 2),
('BA_POL_Y1_Q38_C', 'BA_POL_Y1_Q38', 'C', 'Sustained focus', 3),
('BA_POL_Y1_Q38_D', 'BA_POL_Y1_Q38', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: Sense of direction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q39', NULL, 'BA', 1, 'Psychological Mapping', 'Your sense of direction currently is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q39_A', 'BA_POL_Y1_Q39', 'A', 'Clear', 1),
('BA_POL_Y1_Q39_B', 'BA_POL_Y1_Q39', 'B', 'Emerging', 2),
('BA_POL_Y1_Q39_C', 'BA_POL_Y1_Q39', 'C', 'Unclear', 3),
('BA_POL_Y1_Q39_D', 'BA_POL_Y1_Q39', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Trust yourself to adapt
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_POL_Y1_Q40', NULL, 'BA', 1, 'Psychological Mapping', 'Right now, you trust yourself to adapt:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_POL_Y1_Q40_A', 'BA_POL_Y1_Q40', 'A', 'Strongly', 1),
('BA_POL_Y1_Q40_B', 'BA_POL_Y1_Q40', 'B', 'Moderately', 2),
('BA_POL_Y1_Q40_C', 'BA_POL_Y1_Q40', 'C', 'Slightly', 3),
('BA_POL_Y1_Q40_D', 'BA_POL_Y1_Q40', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 051 COMPLETE
-- =====================================================
-- 
-- This migration inserts all 40 BA Political Science Year 1 questions
-- and their corresponding options (160 total options).
-- 
-- Next step: Create signal mappings for these questions (migration 052)
-- =====================================================

