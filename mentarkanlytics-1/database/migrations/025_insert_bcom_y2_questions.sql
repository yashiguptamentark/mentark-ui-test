-- =====================================================
-- MIGRATION 025: Insert B.Com Year-2 Questions and Options
-- Academic Question Layer - B.Com Year 2 (Decision Readiness)
-- =====================================================
-- 
-- This migration inserts:
-- - 35 B.Com Year-2 academic questions (7+6+6+6+10 across 5 modules)
-- - 140 options (4 per question)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- MODULE 1: DECISION PRESSURE & CLARITY (7 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q1', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'Right now, your career direction feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q1_A', 'BCOM_Y2_Q1', 'A', 'Clear', 1),
('BCOM_Y2_Q1_B', 'BCOM_Y2_Q1', 'B', 'Forming', 2),
('BCOM_Y2_Q1_C', 'BCOM_Y2_Q1', 'C', 'Confusing', 3),
('BCOM_Y2_Q1_D', 'BCOM_Y2_Q1', 'D', 'Avoided', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q2', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'When people ask about your plans, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q2_A', 'BCOM_Y2_Q2', 'A', 'Confident', 1),
('BCOM_Y2_Q2_B', 'BCOM_Y2_Q2', 'B', 'Neutral', 2),
('BCOM_Y2_Q2_C', 'BCOM_Y2_Q2', 'C', 'Uneasy', 3),
('BCOM_Y2_Q2_D', 'BCOM_Y2_Q2', 'D', 'Pressured', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q3', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'You delay decisions mostly because:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q3_A', 'BCOM_Y2_Q3', 'A', 'You want more clarity', 1),
('BCOM_Y2_Q3_B', 'BCOM_Y2_Q3', 'B', 'You fear choosing wrong', 2),
('BCOM_Y2_Q3_C', 'BCOM_Y2_Q3', 'C', 'You hope things settle', 3),
('BCOM_Y2_Q3_D', 'BCOM_Y2_Q3', 'D', 'You avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q4', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'You feel it''s time to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q4_A', 'BCOM_Y2_Q4', 'A', 'Commit to a direction', 1),
('BCOM_Y2_Q4_B', 'BCOM_Y2_Q4', 'B', 'Narrow options', 2),
('BCOM_Y2_Q4_C', 'BCOM_Y2_Q4', 'C', 'Keep exploring', 3),
('BCOM_Y2_Q4_D', 'BCOM_Y2_Q4', 'D', 'Not decide yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q5', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'Compared to last year, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q5_A', 'BCOM_Y2_Q5', 'A', 'More certain', 1),
('BCOM_Y2_Q5_B', 'BCOM_Y2_Q5', 'B', 'Slightly clearer', 2),
('BCOM_Y2_Q5_C', 'BCOM_Y2_Q5', 'C', 'Same confusion', 3),
('BCOM_Y2_Q5_D', 'BCOM_Y2_Q5', 'D', 'More confused', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q6', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'If forced to choose today, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q6_A', 'BCOM_Y2_Q6', 'A', 'Commit confidently', 1),
('BCOM_Y2_Q6_B', 'BCOM_Y2_Q6', 'B', 'Choose safe option', 2),
('BCOM_Y2_Q6_C', 'BCOM_Y2_Q6', 'C', 'Panic', 3),
('BCOM_Y2_Q6_D', 'BCOM_Y2_Q6', 'D', 'Avoid answering', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q7', 'academic', 'COMMERCE', 2, 'Decision Pressure', 'You believe delaying decisions:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q7_A', 'BCOM_Y2_Q7', 'A', 'Helps clarity', 1),
('BCOM_Y2_Q7_B', 'BCOM_Y2_Q7', 'B', 'Sometimes helps', 2),
('BCOM_Y2_Q7_C', 'BCOM_Y2_Q7', 'C', 'Usually harms', 3),
('BCOM_Y2_Q7_D', 'BCOM_Y2_Q7', 'D', 'Always harms', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & FOLLOW-THROUGH (6 Questions)
-- =====================================================

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q8', 'academic', 'COMMERCE', 2, 'Execution', 'Your effort outside syllabus is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q8_A', 'BCOM_Y2_Q8', 'A', 'Consistent', 1),
('BCOM_Y2_Q8_B', 'BCOM_Y2_Q8', 'B', 'On-off', 2),
('BCOM_Y2_Q8_C', 'BCOM_Y2_Q8', 'C', 'Reactive', 3),
('BCOM_Y2_Q8_D', 'BCOM_Y2_Q8', 'D', 'Rare', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q9', 'academic', 'COMMERCE', 2, 'Execution', 'You usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q9_A', 'BCOM_Y2_Q9', 'A', 'Finish what you start', 1),
('BCOM_Y2_Q9_B', 'BCOM_Y2_Q9', 'B', 'Finish important things', 2),
('BCOM_Y2_Q9_C', 'BCOM_Y2_Q9', 'C', 'Abandon often', 3),
('BCOM_Y2_Q9_D', 'BCOM_Y2_Q9', 'D', 'Start many, finish few', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q10', 'academic', 'COMMERCE', 2, 'Execution', 'Your routine feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q10_A', 'BCOM_Y2_Q10', 'A', 'Structured', 1),
('BCOM_Y2_Q10_B', 'BCOM_Y2_Q10', 'B', 'Semi-structured', 2),
('BCOM_Y2_Q10_C', 'BCOM_Y2_Q10', 'C', 'Chaotic', 3),
('BCOM_Y2_Q10_D', 'BCOM_Y2_Q10', 'D', 'Non-existent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q11', 'academic', 'COMMERCE', 2, 'Execution', 'When progress is slow, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q11_A', 'BCOM_Y2_Q11', 'A', 'Stay patient', 1),
('BCOM_Y2_Q11_B', 'BCOM_Y2_Q11', 'B', 'Switch approach', 2),
('BCOM_Y2_Q11_C', 'BCOM_Y2_Q11', 'C', 'Lose discipline', 3),
('BCOM_Y2_Q11_D', 'BCOM_Y2_Q11', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q12', 'academic', 'COMMERCE', 2, 'Execution', 'Your biggest execution problem is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q12_A', 'BCOM_Y2_Q12', 'A', 'Time management', 1),
('BCOM_Y2_Q12_B', 'BCOM_Y2_Q12', 'B', 'Overthinking', 2),
('BCOM_Y2_Q12_C', 'BCOM_Y2_Q12', 'C', 'Inconsistency', 3),
('BCOM_Y2_Q12_D', 'BCOM_Y2_Q12', 'D', 'Avoidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q13', 'academic', 'COMMERCE', 2, 'Execution', 'You trust yourself to follow through:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q13_A', 'BCOM_Y2_Q13', 'A', 'Strongly', 1),
('BCOM_Y2_Q13_B', 'BCOM_Y2_Q13', 'B', 'Mostly', 2),
('BCOM_Y2_Q13_C', 'BCOM_Y2_Q13', 'C', 'Slightly', 3),
('BCOM_Y2_Q13_D', 'BCOM_Y2_Q13', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 3: THINKING STYLE & FIT (6 Questions)
-- =====================================================

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q14', 'academic', 'COMMERCE', 2, 'Thinking Style', 'You enjoy commerce most when it involves:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q14_A', 'BCOM_Y2_Q14', 'A', 'Strategy & decisions', 1),
('BCOM_Y2_Q14_B', 'BCOM_Y2_Q14', 'B', 'Numbers & analysis', 2),
('BCOM_Y2_Q14_C', 'BCOM_Y2_Q14', 'C', 'Execution & operations', 3),
('BCOM_Y2_Q14_D', 'BCOM_Y2_Q14', 'D', 'None clearly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q15', 'academic', 'COMMERCE', 2, 'Thinking Style', 'You feel more suited to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q15_A', 'BCOM_Y2_Q15', 'A', 'Analytical roles', 1),
('BCOM_Y2_Q15_B', 'BCOM_Y2_Q15', 'B', 'Operational roles', 2),
('BCOM_Y2_Q15_C', 'BCOM_Y2_Q15', 'C', 'People-centric roles', 3),
('BCOM_Y2_Q15_D', 'BCOM_Y2_Q15', 'D', 'Unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q16', 'academic', 'COMMERCE', 2, 'Thinking Style', 'When faced with complex problems, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q16_A', 'BCOM_Y2_Q16', 'A', 'Break them down', 1),
('BCOM_Y2_Q16_B', 'BCOM_Y2_Q16', 'B', 'Look for patterns', 2),
('BCOM_Y2_Q16_C', 'BCOM_Y2_Q16', 'C', 'Feel overwhelmed', 3),
('BCOM_Y2_Q16_D', 'BCOM_Y2_Q16', 'D', 'Avoid them', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q17', 'academic', 'COMMERCE', 2, 'Thinking Style', 'You feel your thinking style is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q17_A', 'BCOM_Y2_Q17', 'A', 'Clearly defined', 1),
('BCOM_Y2_Q17_B', 'BCOM_Y2_Q17', 'B', 'Somewhat clear', 2),
('BCOM_Y2_Q17_C', 'BCOM_Y2_Q17', 'C', 'Unclear', 3),
('BCOM_Y2_Q17_D', 'BCOM_Y2_Q17', 'D', 'Conflicting', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q18', 'academic', 'COMMERCE', 2, 'Thinking Style', 'You believe your degree:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q18_A', 'BCOM_Y2_Q18', 'A', 'Fits how you think', 1),
('BCOM_Y2_Q18_B', 'BCOM_Y2_Q18', 'B', 'Can fit with effort', 2),
('BCOM_Y2_Q18_C', 'BCOM_Y2_Q18', 'C', 'Feels misaligned', 3),
('BCOM_Y2_Q18_D', 'BCOM_Y2_Q18', 'D', 'Feels accidental', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q19', 'academic', 'COMMERCE', 2, 'Thinking Style', 'You learn best by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q19_A', 'BCOM_Y2_Q19', 'A', 'Applying concepts', 1),
('BCOM_Y2_Q19_B', 'BCOM_Y2_Q19', 'B', 'Understanding theory', 2),
('BCOM_Y2_Q19_C', 'BCOM_Y2_Q19', 'C', 'Observing others', 3),
('BCOM_Y2_Q19_D', 'BCOM_Y2_Q19', 'D', 'Trial and error', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 4: AWARENESS & OPTIONS (6 Questions)
-- =====================================================

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q20', 'academic', 'COMMERCE', 2, 'Awareness', 'You are aware of:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q20_A', 'BCOM_Y2_Q20', 'A', 'Clear paths from B.Com', 1),
('BCOM_Y2_Q20_B', 'BCOM_Y2_Q20', 'B', 'Some possible paths', 2),
('BCOM_Y2_Q20_C', 'BCOM_Y2_Q20', 'C', 'Only common options', 3),
('BCOM_Y2_Q20_D', 'BCOM_Y2_Q20', 'D', 'Almost none', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q21', 'academic', 'COMMERCE', 2, 'Awareness', 'You actively explore options by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q21_A', 'BCOM_Y2_Q21', 'A', 'Research', 1),
('BCOM_Y2_Q21_B', 'BCOM_Y2_Q21', 'B', 'Conversations', 2),
('BCOM_Y2_Q21_C', 'BCOM_Y2_Q21', 'C', 'Passive consumption', 3),
('BCOM_Y2_Q21_D', 'BCOM_Y2_Q21', 'D', 'Not exploring', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q22', 'academic', 'COMMERCE', 2, 'Awareness', 'When you hear about new paths, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q22_A', 'BCOM_Y2_Q22', 'A', 'Curious', 1),
('BCOM_Y2_Q22_B', 'BCOM_Y2_Q22', 'B', 'Interested but unsure', 2),
('BCOM_Y2_Q22_C', 'BCOM_Y2_Q22', 'C', 'Overwhelmed', 3),
('BCOM_Y2_Q22_D', 'BCOM_Y2_Q22', 'D', 'Detached', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q23', 'academic', 'COMMERCE', 2, 'Awareness', 'MBA currently feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q23_A', 'BCOM_Y2_Q23', 'A', 'A planned step', 1),
('BCOM_Y2_Q23_B', 'BCOM_Y2_Q23', 'B', 'One option', 2),
('BCOM_Y2_Q23_C', 'BCOM_Y2_Q23', 'C', 'A safety net', 3),
('BCOM_Y2_Q23_D', 'BCOM_Y2_Q23', 'D', 'An escape', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q24', 'academic', 'COMMERCE', 2, 'Awareness', 'You feel pressured to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q24_A', 'BCOM_Y2_Q24', 'A', 'Decide now', 1),
('BCOM_Y2_Q24_B', 'BCOM_Y2_Q24', 'B', 'Decide soon', 2),
('BCOM_Y2_Q24_C', 'BCOM_Y2_Q24', 'C', 'Wait longer', 3),
('BCOM_Y2_Q24_D', 'BCOM_Y2_Q24', 'D', 'Avoid decision', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q25', 'academic', 'COMMERCE', 2, 'Awareness', 'You believe clarity comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q25_A', 'BCOM_Y2_Q25', 'A', 'Action', 1),
('BCOM_Y2_Q25_B', 'BCOM_Y2_Q25', 'B', 'Time', 2),
('BCOM_Y2_Q25_C', 'BCOM_Y2_Q25', 'C', 'Guidance', 3),
('BCOM_Y2_Q25_D', 'BCOM_Y2_Q25', 'D', 'Luck', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 5: CONFIDENCE, RISK & REALITY (10 Questions)
-- =====================================================

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q26', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'You compare yourself to peers:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q26_A', 'BCOM_Y2_Q26', 'A', 'Rarely', 1),
('BCOM_Y2_Q26_B', 'BCOM_Y2_Q26', 'B', 'Sometimes', 2),
('BCOM_Y2_Q26_C', 'BCOM_Y2_Q26', 'C', 'Often', 3),
('BCOM_Y2_Q26_D', 'BCOM_Y2_Q26', 'D', 'Constantly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q27', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'Comparison usually makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q27_A', 'BCOM_Y2_Q27', 'A', 'Focused', 1),
('BCOM_Y2_Q27_B', 'BCOM_Y2_Q27', 'B', 'Neutral', 2),
('BCOM_Y2_Q27_C', 'BCOM_Y2_Q27', 'C', 'Anxious', 3),
('BCOM_Y2_Q27_D', 'BCOM_Y2_Q27', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q28', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'You are willing to commit even if unsure:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q28_A', 'BCOM_Y2_Q28', 'A', 'Yes', 1),
('BCOM_Y2_Q28_B', 'BCOM_Y2_Q28', 'B', 'Maybe', 2),
('BCOM_Y2_Q28_C', 'BCOM_Y2_Q28', 'C', 'Rarely', 3),
('BCOM_Y2_Q28_D', 'BCOM_Y2_Q28', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q29', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q29_A', 'BCOM_Y2_Q29', 'A', 'Stable progress', 1),
('BCOM_Y2_Q29_B', 'BCOM_Y2_Q29', 'B', 'Balanced risk', 2),
('BCOM_Y2_Q29_C', 'BCOM_Y2_Q29', 'C', 'Fast outcomes', 3),
('BCOM_Y2_Q29_D', 'BCOM_Y2_Q29', 'D', 'Safety only', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q30', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'Family expectations are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q30_A', 'BCOM_Y2_Q30', 'A', 'Supportive', 1),
('BCOM_Y2_Q30_B', 'BCOM_Y2_Q30', 'B', 'Influential', 2),
('BCOM_Y2_Q30_C', 'BCOM_Y2_Q30', 'C', 'Pressuring', 3),
('BCOM_Y2_Q30_D', 'BCOM_Y2_Q30', 'D', 'Dominating', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q31', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'Financial constraints:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q31_A', 'BCOM_Y2_Q31', 'A', 'Minimal', 1),
('BCOM_Y2_Q31_B', 'BCOM_Y2_Q31', 'B', 'Moderate', 2),
('BCOM_Y2_Q31_C', 'BCOM_Y2_Q31', 'C', 'High', 3),
('BCOM_Y2_Q31_D', 'BCOM_Y2_Q31', 'D', 'Critical', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q32', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'Right now, your biggest fear is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q32_A', 'BCOM_Y2_Q32', 'A', 'Choosing wrong', 1),
('BCOM_Y2_Q32_B', 'BCOM_Y2_Q32', 'B', 'Wasting time', 2),
('BCOM_Y2_Q32_C', 'BCOM_Y2_Q32', 'C', 'Falling behind', 3),
('BCOM_Y2_Q32_D', 'BCOM_Y2_Q32', 'D', 'Being average', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q33', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'You feel confident about your future:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q33_A', 'BCOM_Y2_Q33', 'A', 'Yes', 1),
('BCOM_Y2_Q33_B', 'BCOM_Y2_Q33', 'B', 'Somewhat', 2),
('BCOM_Y2_Q33_C', 'BCOM_Y2_Q33', 'C', 'Rarely', 3),
('BCOM_Y2_Q33_D', 'BCOM_Y2_Q33', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q34', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'If your path takes longer, you would feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q34_A', 'BCOM_Y2_Q34', 'A', 'Accepting', 1),
('BCOM_Y2_Q34_B', 'BCOM_Y2_Q34', 'B', 'Uneasy', 2),
('BCOM_Y2_Q34_C', 'BCOM_Y2_Q34', 'C', 'Very uneasy', 3),
('BCOM_Y2_Q34_D', 'BCOM_Y2_Q34', 'D', 'Ashamed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y2_Q35', 'academic', 'COMMERCE', 2, 'Confidence & Risk', 'What you need most right now:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y2_Q35_A', 'BCOM_Y2_Q35', 'A', 'Direction', 1),
('BCOM_Y2_Q35_B', 'BCOM_Y2_Q35', 'B', 'Commitment', 2),
('BCOM_Y2_Q35_C', 'BCOM_Y2_Q35', 'C', 'Confidence', 3),
('BCOM_Y2_Q35_D', 'BCOM_Y2_Q35', 'D', 'Reassurance', 4)
ON CONFLICT (option_id) DO NOTHING;


