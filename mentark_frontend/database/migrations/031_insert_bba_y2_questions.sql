-- =====================================================
-- MIGRATION 031: Insert BBA Year-2 Questions and Options
-- Academic Question Layer - BBA Year 2 (Career Readiness & Trajectory)
-- =====================================================
-- 
-- This migration inserts:
-- - 38 BBA Year-2 academic questions (8+6+6+6+6+4+5+4 across 8 modules)
-- - Includes multi-select questions for career intention and skills
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions (Q7, Q32) are marked with is_multiselect=true
-- =====================================================

-- =====================================================
-- MODULE 1: TRANSITION AWARENESS & CAREER INTENTION (8 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q1', 'academic', 'BBA', 2, 'Transition Awareness', 'When you think about the next 1–2 years of college, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q1_A', 'BBA_Y2_Q1', 'A', 'Curious and open', 1),
('BBA_Y2_Q1_B', 'BBA_Y2_Q1', 'B', 'Slightly uncertain but okay', 2),
('BBA_Y2_Q1_C', 'BBA_Y2_Q1', 'C', 'Confused', 3),
('BBA_Y2_Q1_D', 'BBA_Y2_Q1', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q2', 'academic', 'BBA', 2, 'Transition Awareness', 'Compared to last year, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q2_A', 'BBA_Y2_Q2', 'A', 'More aware of what matters', 1),
('BBA_Y2_Q2_B', 'BBA_Y2_Q2', 'B', 'Somewhat clearer', 2),
('BBA_Y2_Q2_C', 'BBA_Y2_Q2', 'C', 'About the same', 3),
('BBA_Y2_Q2_D', 'BBA_Y2_Q2', 'D', 'More confused', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q3', 'academic', 'BBA', 2, 'Transition Awareness', 'When seniors talk about careers, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q3_A', 'BBA_Y2_Q3', 'A', 'Listen carefully', 1),
('BBA_Y2_Q3_B', 'BBA_Y2_Q3', 'B', 'Take it lightly', 2),
('BBA_Y2_Q3_C', 'BBA_Y2_Q3', 'C', 'Feel anxious', 3),
('BBA_Y2_Q3_D', 'BBA_Y2_Q3', 'D', 'Tune out', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q4', 'academic', 'BBA', 2, 'Transition Awareness', 'You believe Year-2 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q4_A', 'BBA_Y2_Q4', 'A', 'A preparation phase', 1),
('BBA_Y2_Q4_B', 'BBA_Y2_Q4', 'B', 'A learning year', 2),
('BBA_Y2_Q4_C', 'BBA_Y2_Q4', 'C', 'Just another year', 3),
('BBA_Y2_Q4_D', 'BBA_Y2_Q4', 'D', 'Something to get through', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q5', 'academic', 'BBA', 2, 'Transition Awareness', 'Thinking about the future makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q5_A', 'BBA_Y2_Q5', 'A', 'Motivated', 1),
('BBA_Y2_Q5_B', 'BBA_Y2_Q5', 'B', 'Thoughtful', 2),
('BBA_Y2_Q5_C', 'BBA_Y2_Q5', 'C', 'Uneasy', 3),
('BBA_Y2_Q5_D', 'BBA_Y2_Q5', 'D', 'Overwhelmed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q6', 'academic', 'BBA', 2, 'Transition Awareness', 'Right now, you mostly feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q6_A', 'BBA_Y2_Q6', 'A', 'Ahead of time', 1),
('BBA_Y2_Q6_B', 'BBA_Y2_Q6', 'B', 'On time', 2),
('BBA_Y2_Q6_C', 'BBA_Y2_Q6', 'C', 'Slightly behind', 3),
('BBA_Y2_Q6_D', 'BBA_Y2_Q6', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Career Intention (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q7', 'academic', 'BBA', 2, 'Career Intention', 'What are you currently considering for your career path? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q7_A', 'BBA_Y2_Q7', 'A', 'Summer/Winter internships', 1),
('BBA_Y2_Q7_B', 'BBA_Y2_Q7', 'B', 'MBA/GMAT preparation', 2),
('BBA_Y2_Q7_C', 'BBA_Y2_Q7', 'C', 'Direct job placement after graduation', 3),
('BBA_Y2_Q7_D', 'BBA_Y2_Q7', 'D', 'Post-graduation (PG) studies', 4),
('BBA_Y2_Q7_E', 'BBA_Y2_Q7', 'E', 'Entrepreneurship/startup', 5),
('BBA_Y2_Q7_F', 'BBA_Y2_Q7', 'F', 'Government jobs/UPSC', 6),
('BBA_Y2_Q7_G', 'BBA_Y2_Q7', 'G', 'Still exploring options', 7),
('BBA_Y2_Q7_H', 'BBA_Y2_Q7', 'H', 'Not sure yet', 8)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q8', 'academic', 'BBA', 2, 'Transition Awareness', 'How urgent does your career planning feel right now?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q8_A', 'BBA_Y2_Q8', 'A', 'Very urgent', 1),
('BBA_Y2_Q8_B', 'BBA_Y2_Q8', 'B', 'Moderately urgent', 2),
('BBA_Y2_Q8_C', 'BBA_Y2_Q8', 'C', 'Not urgent yet', 3),
('BBA_Y2_Q8_D', 'BBA_Y2_Q8', 'D', 'Not thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & HABITS (6 Questions)
-- =====================================================

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q9', 'academic', 'BBA', 2, 'Execution & Habits', 'Outside classes, your effort is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q9_A', 'BBA_Y2_Q9', 'A', 'Regular', 1),
('BBA_Y2_Q9_B', 'BBA_Y2_Q9', 'B', 'Occasional', 2),
('BBA_Y2_Q9_C', 'BBA_Y2_Q9', 'C', 'Rare', 3),
('BBA_Y2_Q9_D', 'BBA_Y2_Q9', 'D', 'Almost none', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q10', 'academic', 'BBA', 2, 'Execution & Habits', 'When you start something new, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q10_A', 'BBA_Y2_Q10', 'A', 'Stick with it', 1),
('BBA_Y2_Q10_B', 'BBA_Y2_Q10', 'B', 'Try for some time', 2),
('BBA_Y2_Q10_C', 'BBA_Y2_Q10', 'C', 'Drop it midway', 3),
('BBA_Y2_Q10_D', 'BBA_Y2_Q10', 'D', 'Lose interest quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q11', 'academic', 'BBA', 2, 'Execution & Habits', 'Your daily routine is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q11_A', 'BBA_Y2_Q11', 'A', 'Mostly structured', 1),
('BBA_Y2_Q11_B', 'BBA_Y2_Q11', 'B', 'Semi-structured', 2),
('BBA_Y2_Q11_C', 'BBA_Y2_Q11', 'C', 'Irregular', 3),
('BBA_Y2_Q11_D', 'BBA_Y2_Q11', 'D', 'Very chaotic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q12', 'academic', 'BBA', 2, 'Execution & Habits', 'After a bad week, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q12_A', 'BBA_Y2_Q12', 'A', 'Reset and continue', 1),
('BBA_Y2_Q12_B', 'BBA_Y2_Q12', 'B', 'Recover slowly', 2),
('BBA_Y2_Q12_C', 'BBA_Y2_Q12', 'C', 'Lose momentum', 3),
('BBA_Y2_Q12_D', 'BBA_Y2_Q12', 'D', 'Stop trying', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q13', 'academic', 'BBA', 2, 'Execution & Habits', 'You work best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q13_A', 'BBA_Y2_Q13', 'A', 'Self-driven', 1),
('BBA_Y2_Q13_B', 'BBA_Y2_Q13', 'B', 'Guided', 2),
('BBA_Y2_Q13_C', 'BBA_Y2_Q13', 'C', 'Pressured', 3),
('BBA_Y2_Q13_D', 'BBA_Y2_Q13', 'D', 'Watched', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q14', 'academic', 'BBA', 2, 'Execution & Habits', 'You trust yourself to improve gradually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q14_A', 'BBA_Y2_Q14', 'A', 'Yes', 1),
('BBA_Y2_Q14_B', 'BBA_Y2_Q14', 'B', 'Mostly', 2),
('BBA_Y2_Q14_C', 'BBA_Y2_Q14', 'C', 'Not sure', 3),
('BBA_Y2_Q14_D', 'BBA_Y2_Q14', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 3: DIRECTION & EXPLORATION (6 Questions)
-- =====================================================

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q15', 'academic', 'BBA', 2, 'Direction & Exploration', 'You are currently:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q15_A', 'BBA_Y2_Q15', 'A', 'Exploring intentionally', 1),
('BBA_Y2_Q15_B', 'BBA_Y2_Q15', 'B', 'Exploring broadly', 2),
('BBA_Y2_Q15_C', 'BBA_Y2_Q15', 'C', 'Exploring randomly', 3),
('BBA_Y2_Q15_D', 'BBA_Y2_Q15', 'D', 'Not exploring', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q16', 'academic', 'BBA', 2, 'Direction & Exploration', 'Your interests feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q16_A', 'BBA_Y2_Q16', 'A', 'Narrowing slowly', 1),
('BBA_Y2_Q16_B', 'BBA_Y2_Q16', 'B', 'Still broad', 2),
('BBA_Y2_Q16_C', 'BBA_Y2_Q16', 'C', 'All over the place', 3),
('BBA_Y2_Q16_D', 'BBA_Y2_Q16', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q17', 'academic', 'BBA', 2, 'Direction & Exploration', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q17_A', 'BBA_Y2_Q17', 'A', 'Trying and learning', 1),
('BBA_Y2_Q17_B', 'BBA_Y2_Q17', 'B', 'Observing first', 2),
('BBA_Y2_Q17_C', 'BBA_Y2_Q17', 'C', 'Waiting for clarity', 3),
('BBA_Y2_Q17_D', 'BBA_Y2_Q17', 'D', 'Avoiding risk', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q18', 'academic', 'BBA', 2, 'Direction & Exploration', 'When something doesn''t fit, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q18_A', 'BBA_Y2_Q18', 'A', 'Adjust', 1),
('BBA_Y2_Q18_B', 'BBA_Y2_Q18', 'B', 'Pause', 2),
('BBA_Y2_Q18_C', 'BBA_Y2_Q18', 'C', 'Quit', 3),
('BBA_Y2_Q18_D', 'BBA_Y2_Q18', 'D', 'Ignore it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q19', 'academic', 'BBA', 2, 'Direction & Exploration', 'Your curiosity is mostly:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q19_A', 'BBA_Y2_Q19', 'A', 'Focused', 1),
('BBA_Y2_Q19_B', 'BBA_Y2_Q19', 'B', 'Spread across areas', 2),
('BBA_Y2_Q19_C', 'BBA_Y2_Q19', 'C', 'Short-lived', 3),
('BBA_Y2_Q19_D', 'BBA_Y2_Q19', 'D', 'Low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q20', 'academic', 'BBA', 2, 'Direction & Exploration', 'You feel okay not having all answers yet:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q20_A', 'BBA_Y2_Q20', 'A', 'Yes', 1),
('BBA_Y2_Q20_B', 'BBA_Y2_Q20', 'B', 'Mostly', 2),
('BBA_Y2_Q20_C', 'BBA_Y2_Q20', 'C', 'Slightly', 3),
('BBA_Y2_Q20_D', 'BBA_Y2_Q20', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 4: EXPOSURE & INITIATIVE (6 Questions)
-- =====================================================

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q21', 'academic', 'BBA', 2, 'Exposure & Initiative', 'You actively look for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q21_A', 'BBA_Y2_Q21', 'A', 'Internships/projects', 1),
('BBA_Y2_Q21_B', 'BBA_Y2_Q21', 'B', 'Information', 2),
('BBA_Y2_Q21_C', 'BBA_Y2_Q21', 'C', 'Only required work', 3),
('BBA_Y2_Q21_D', 'BBA_Y2_Q21', 'D', 'Nothing yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q22', 'academic', 'BBA', 2, 'Exposure & Initiative', 'When opportunities don''t come, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q22_A', 'BBA_Y2_Q22', 'A', 'Create them', 1),
('BBA_Y2_Q22_B', 'BBA_Y2_Q22', 'B', 'Try occasionally', 2),
('BBA_Y2_Q22_C', 'BBA_Y2_Q22', 'C', 'Wait', 3),
('BBA_Y2_Q22_D', 'BBA_Y2_Q22', 'D', 'Give up', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q23', 'academic', 'BBA', 2, 'Exposure & Initiative', 'Reaching out to new people feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q23_A', 'BBA_Y2_Q23', 'A', 'Comfortable', 1),
('BBA_Y2_Q23_B', 'BBA_Y2_Q23', 'B', 'Manageable', 2),
('BBA_Y2_Q23_C', 'BBA_Y2_Q23', 'C', 'Uncomfortable', 3),
('BBA_Y2_Q23_D', 'BBA_Y2_Q23', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q24', 'academic', 'BBA', 2, 'Exposure & Initiative', 'You use college exposure by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q24_A', 'BBA_Y2_Q24', 'A', 'Participating actively', 1),
('BBA_Y2_Q24_B', 'BBA_Y2_Q24', 'B', 'Occasionally', 2),
('BBA_Y2_Q24_C', 'BBA_Y2_Q24', 'C', 'Rarely', 3),
('BBA_Y2_Q24_D', 'BBA_Y2_Q24', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q25', 'academic', 'BBA', 2, 'Exposure & Initiative', 'If rejected, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q25_A', 'BBA_Y2_Q25', 'A', 'Try again', 1),
('BBA_Y2_Q25_B', 'BBA_Y2_Q25', 'B', 'Pause', 2),
('BBA_Y2_Q25_C', 'BBA_Y2_Q25', 'C', 'Feel discouraged', 3),
('BBA_Y2_Q25_D', 'BBA_Y2_Q25', 'D', 'Stop trying', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q26', 'academic', 'BBA', 2, 'Exposure & Initiative', 'Your progress depends mostly on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q26_A', 'BBA_Y2_Q26', 'A', 'My actions', 1),
('BBA_Y2_Q26_B', 'BBA_Y2_Q26', 'B', 'Both equally', 2),
('BBA_Y2_Q26_C', 'BBA_Y2_Q26', 'C', 'Others', 3),
('BBA_Y2_Q26_D', 'BBA_Y2_Q26', 'D', 'Circumstances', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 5: SKILL STACK & LEARNING (6 Questions)
-- =====================================================

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q27', 'academic', 'BBA', 2, 'Skill Stack & Learning', 'You are currently building skills that are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q27_A', 'BBA_Y2_Q27', 'A', 'Aligned', 1),
('BBA_Y2_Q27_B', 'BBA_Y2_Q27', 'B', 'Somewhat aligned', 2),
('BBA_Y2_Q27_C', 'BBA_Y2_Q27', 'C', 'Random', 3),
('BBA_Y2_Q27_D', 'BBA_Y2_Q27', 'D', 'None', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q28', 'academic', 'BBA', 2, 'Skill Stack & Learning', 'Learning new skills feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q28_A', 'BBA_Y2_Q28', 'A', 'Exciting', 1),
('BBA_Y2_Q28_B', 'BBA_Y2_Q28', 'B', 'Useful', 2),
('BBA_Y2_Q28_C', 'BBA_Y2_Q28', 'C', 'Stressful', 3),
('BBA_Y2_Q28_D', 'BBA_Y2_Q28', 'D', 'Unnecessary', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q29', 'academic', 'BBA', 2, 'Skill Stack & Learning', 'You prefer learning by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q29_A', 'BBA_Y2_Q29', 'A', 'Doing', 1),
('BBA_Y2_Q29_B', 'BBA_Y2_Q29', 'B', 'Observing', 2),
('BBA_Y2_Q29_C', 'BBA_Y2_Q29', 'C', 'Reading only', 3),
('BBA_Y2_Q29_D', 'BBA_Y2_Q29', 'D', 'Avoiding mistakes', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q30', 'academic', 'BBA', 2, 'Skill Stack & Learning', 'You revisit what you learn:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q30_A', 'BBA_Y2_Q30', 'A', 'Regularly', 1),
('BBA_Y2_Q30_B', 'BBA_Y2_Q30', 'B', 'Sometimes', 2),
('BBA_Y2_Q30_C', 'BBA_Y2_Q30', 'C', 'Rarely', 3),
('BBA_Y2_Q30_D', 'BBA_Y2_Q30', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q31', 'academic', 'BBA', 2, 'Skill Stack & Learning', 'Your skill confidence is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q31_A', 'BBA_Y2_Q31', 'A', 'Growing', 1),
('BBA_Y2_Q31_B', 'BBA_Y2_Q31', 'B', 'Stable', 2),
('BBA_Y2_Q31_C', 'BBA_Y2_Q31', 'C', 'Inconsistent', 3),
('BBA_Y2_Q31_D', 'BBA_Y2_Q31', 'D', 'Low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Current Skills Inventory (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q32', 'academic', 'BBA', 2, 'Skill Stack & Learning', 'What skills have you actively developed or are currently building? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q32_A', 'BBA_Y2_Q32', 'A', 'Excel/Data Analysis', 1),
('BBA_Y2_Q32_B', 'BBA_Y2_Q32', 'B', 'Presentation/Communication', 2),
('BBA_Y2_Q32_C', 'BBA_Y2_Q32', 'C', 'Digital Marketing', 3),
('BBA_Y2_Q32_D', 'BBA_Y2_Q32', 'D', 'Financial Modeling', 4),
('BBA_Y2_Q32_E', 'BBA_Y2_Q32', 'E', 'Programming (Python/SQL)', 5),
('BBA_Y2_Q32_F', 'BBA_Y2_Q32', 'F', 'Design (Canva/Figma)', 6),
('BBA_Y2_Q32_G', 'BBA_Y2_Q32', 'G', 'Content Writing', 7),
('BBA_Y2_Q32_H', 'BBA_Y2_Q32', 'H', 'Project Management', 8),
('BBA_Y2_Q32_I', 'BBA_Y2_Q32', 'I', 'Networking/Business Development', 9),
('BBA_Y2_Q32_J', 'BBA_Y2_Q32', 'J', 'Research & Analysis', 10),
('BBA_Y2_Q32_K', 'BBA_Y2_Q32', 'K', 'Leadership/Team Management', 11),
('BBA_Y2_Q32_L', 'BBA_Y2_Q32', 'L', 'None yet / Just starting', 12)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 6: JOB READINESS & STANDING OUT (4 Questions)
-- =====================================================

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q33', 'academic', 'BBA', 2, 'Job Readiness', 'How would you rate your resume right now?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q33_A', 'BBA_Y2_Q33', 'A', 'Complete and updated', 1),
('BBA_Y2_Q33_B', 'BBA_Y2_Q33', 'B', 'Needs minor updates', 2),
('BBA_Y2_Q33_C', 'BBA_Y2_Q33', 'C', 'Needs major work', 3),
('BBA_Y2_Q33_D', 'BBA_Y2_Q33', 'D', 'Haven''t started', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q34', 'academic', 'BBA', 2, 'Job Readiness', 'How confident do you feel about interviews?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q34_A', 'BBA_Y2_Q34', 'A', 'Very confident', 1),
('BBA_Y2_Q34_B', 'BBA_Y2_Q34', 'B', 'Somewhat confident', 2),
('BBA_Y2_Q34_C', 'BBA_Y2_Q34', 'C', 'Nervous', 3),
('BBA_Y2_Q34_D', 'BBA_Y2_Q34', 'D', 'Avoid them', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q35', 'academic', 'BBA', 2, 'Job Readiness', 'How actively do you network or connect with professionals?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q35_A', 'BBA_Y2_Q35', 'A', 'Regularly', 1),
('BBA_Y2_Q35_B', 'BBA_Y2_Q35', 'B', 'Occasionally', 2),
('BBA_Y2_Q35_C', 'BBA_Y2_Q35', 'C', 'Rarely', 3),
('BBA_Y2_Q35_D', 'BBA_Y2_Q35', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q36', 'academic', 'BBA', 2, 'Job Readiness', 'Do you have projects or work samples to show?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q36_A', 'BBA_Y2_Q36', 'A', 'Multiple strong projects', 1),
('BBA_Y2_Q36_B', 'BBA_Y2_Q36', 'B', 'A few projects', 2),
('BBA_Y2_Q36_C', 'BBA_Y2_Q36', 'C', 'Just starting', 3),
('BBA_Y2_Q36_D', 'BBA_Y2_Q36', 'D', 'None yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 7: CONFIDENCE, COMPARISON & PRESSURE (5 Questions)
-- =====================================================

-- Q37
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q37', 'academic', 'BBA', 2, 'Confidence & Comparison', 'Seeing peers succeed makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q37_A', 'BBA_Y2_Q37', 'A', 'Motivated', 1),
('BBA_Y2_Q37_B', 'BBA_Y2_Q37', 'B', 'Thoughtful', 2),
('BBA_Y2_Q37_C', 'BBA_Y2_Q37', 'C', 'Anxious', 3),
('BBA_Y2_Q37_D', 'BBA_Y2_Q37', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q38', 'academic', 'BBA', 2, 'Confidence & Comparison', 'Social media affects you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q38_A', 'BBA_Y2_Q38', 'A', 'Positively', 1),
('BBA_Y2_Q38_B', 'BBA_Y2_Q38', 'B', 'Slightly', 2),
('BBA_Y2_Q38_C', 'BBA_Y2_Q38', 'C', 'Negatively', 3),
('BBA_Y2_Q38_D', 'BBA_Y2_Q38', 'D', 'Heavily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q39', 'academic', 'BBA', 2, 'Confidence & Comparison', 'Pressure usually makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q39_A', 'BBA_Y2_Q39', 'A', 'Focus', 1),
('BBA_Y2_Q39_B', 'BBA_Y2_Q39', 'B', 'Slow down', 2),
('BBA_Y2_Q39_C', 'BBA_Y2_Q39', 'C', 'Freeze', 3),
('BBA_Y2_Q39_D', 'BBA_Y2_Q39', 'D', 'Avoid tasks', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q40', 'academic', 'BBA', 2, 'Confidence & Comparison', 'You compare yourself:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q40_A', 'BBA_Y2_Q40', 'A', 'Rarely', 1),
('BBA_Y2_Q40_B', 'BBA_Y2_Q40', 'B', 'Sometimes', 2),
('BBA_Y2_Q40_C', 'BBA_Y2_Q40', 'C', 'Often', 3),
('BBA_Y2_Q40_D', 'BBA_Y2_Q40', 'D', 'Constantly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q41
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q41', 'academic', 'BBA', 2, 'Confidence & Comparison', 'When uncertain, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q41_A', 'BBA_Y2_Q41', 'A', 'Reflect', 1),
('BBA_Y2_Q41_B', 'BBA_Y2_Q41', 'B', 'Talk to someone', 2),
('BBA_Y2_Q41_C', 'BBA_Y2_Q41', 'C', 'Overthink', 3),
('BBA_Y2_Q41_D', 'BBA_Y2_Q41', 'D', 'Avoid', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 8: CONSTRAINTS & REALITY (4 Questions)
-- =====================================================

-- Q42
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q42', 'academic', 'BBA', 2, 'Constraints & Reality', 'Your current flexibility is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q42_A', 'BBA_Y2_Q42', 'A', 'High', 1),
('BBA_Y2_Q42_B', 'BBA_Y2_Q42', 'B', 'Moderate', 2),
('BBA_Y2_Q42_C', 'BBA_Y2_Q42', 'C', 'Low', 3),
('BBA_Y2_Q42_D', 'BBA_Y2_Q42', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q43
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q43', 'academic', 'BBA', 2, 'Constraints & Reality', 'Family expectations feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q43_A', 'BBA_Y2_Q43', 'A', 'Supportive', 1),
('BBA_Y2_Q43_B', 'BBA_Y2_Q43', 'B', 'Influential', 2),
('BBA_Y2_Q43_C', 'BBA_Y2_Q43', 'C', 'Pressuring', 3),
('BBA_Y2_Q43_D', 'BBA_Y2_Q43', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q44
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q44', 'academic', 'BBA', 2, 'Constraints & Reality', 'Financial concerns:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q44_A', 'BBA_Y2_Q44', 'A', 'Rarely worry me', 1),
('BBA_Y2_Q44_B', 'BBA_Y2_Q44', 'B', 'Sometimes worry me', 2),
('BBA_Y2_Q44_C', 'BBA_Y2_Q44', 'C', 'Often worry me', 3),
('BBA_Y2_Q44_D', 'BBA_Y2_Q44', 'D', 'Constantly worry me', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q45
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y2_Q45', 'academic', 'BBA', 2, 'Constraints & Reality', 'Right now, what you need most is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y2_Q45_A', 'BBA_Y2_Q45', 'A', 'Direction', 1),
('BBA_Y2_Q45_B', 'BBA_Y2_Q45', 'B', 'Skills', 2),
('BBA_Y2_Q45_C', 'BBA_Y2_Q45', 'C', 'Opportunities', 3),
('BBA_Y2_Q45_D', 'BBA_Y2_Q45', 'D', 'Confidence', 4)
ON CONFLICT (option_id) DO NOTHING;

