-- =====================================================
-- MIGRATION 029: Insert BBA Year-1 Questions and Options
-- Academic Question Layer - BBA Year 1 (Foundation & Adjustment)
-- =====================================================
-- 
-- This migration inserts:
-- - 35 BBA Year-1 academic questions (6+5+5+5+5+4+5 across 7 modules)
-- - 140 options (4 per question for single-select, multiple options for multi-select)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions (Q31-Q35) are marked with is_multiselect=true
-- =====================================================

-- =====================================================
-- MODULE 1: COLLEGE ADJUSTMENT & ROUTINE (6 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q1', 'academic', 'BBA', 1, 'College Adjustment', 'Your daily college routine feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q1_A', 'BBA_Y1_Q1', 'A', 'Mostly settled', 1),
('BBA_Y1_Q1_B', 'BBA_Y1_Q1', 'B', 'Settling slowly', 2),
('BBA_Y1_Q1_C', 'BBA_Y1_Q1', 'C', 'Unpredictable', 3),
('BBA_Y1_Q1_D', 'BBA_Y1_Q1', 'D', 'Very chaotic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q2', 'academic', 'BBA', 1, 'College Adjustment', 'Managing your time independently feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q2_A', 'BBA_Y1_Q2', 'A', 'Comfortable', 1),
('BBA_Y1_Q2_B', 'BBA_Y1_Q2', 'B', 'Manageable', 2),
('BBA_Y1_Q2_C', 'BBA_Y1_Q2', 'C', 'Difficult', 3),
('BBA_Y1_Q2_D', 'BBA_Y1_Q2', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q3', 'academic', 'BBA', 1, 'College Adjustment', 'Compared to school life, college feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q3_A', 'BBA_Y1_Q3', 'A', 'More freeing', 1),
('BBA_Y1_Q3_B', 'BBA_Y1_Q3', 'B', 'Slightly different', 2),
('BBA_Y1_Q3_C', 'BBA_Y1_Q3', 'C', 'Confusing', 3),
('BBA_Y1_Q3_D', 'BBA_Y1_Q3', 'D', 'Stressful', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q4', 'academic', 'BBA', 1, 'College Adjustment', 'Your attendance and punctuality are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q4_A', 'BBA_Y1_Q4', 'A', 'Consistent', 1),
('BBA_Y1_Q4_B', 'BBA_Y1_Q4', 'B', 'Mostly okay', 2),
('BBA_Y1_Q4_C', 'BBA_Y1_Q4', 'C', 'Irregular', 3),
('BBA_Y1_Q4_D', 'BBA_Y1_Q4', 'D', 'Poor', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q5', 'academic', 'BBA', 1, 'College Adjustment', 'Living with college freedom makes you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q5_A', 'BBA_Y1_Q5', 'A', 'Responsible', 1),
('BBA_Y1_Q5_B', 'BBA_Y1_Q5', 'B', 'Neutral', 2),
('BBA_Y1_Q5_C', 'BBA_Y1_Q5', 'C', 'Distracted', 3),
('BBA_Y1_Q5_D', 'BBA_Y1_Q5', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q6', 'academic', 'BBA', 1, 'College Adjustment', 'When a day goes unplanned, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q6_A', 'BBA_Y1_Q6', 'A', 'Adjust calmly', 1),
('BBA_Y1_Q6_B', 'BBA_Y1_Q6', 'B', 'Manage somehow', 2),
('BBA_Y1_Q6_C', 'BBA_Y1_Q6', 'C', 'Feel stressed', 3),
('BBA_Y1_Q6_D', 'BBA_Y1_Q6', 'D', 'Shut down', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 2: LEARNING ORIENTATION (5 Questions)
-- =====================================================

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q7', 'academic', 'BBA', 1, 'Learning Orientation', 'In class, you mostly:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q7_A', 'BBA_Y1_Q7', 'A', 'Engage actively', 1),
('BBA_Y1_Q7_B', 'BBA_Y1_Q7', 'B', 'Listen attentively', 2),
('BBA_Y1_Q7_C', 'BBA_Y1_Q7', 'C', 'Zone out', 3),
('BBA_Y1_Q7_D', 'BBA_Y1_Q7', 'D', 'Feel disconnected', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q8', 'academic', 'BBA', 1, 'Learning Orientation', 'After classes, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q8_A', 'BBA_Y1_Q8', 'A', 'Reflect or revise', 1),
('BBA_Y1_Q8_B', 'BBA_Y1_Q8', 'B', 'Review sometimes', 2),
('BBA_Y1_Q8_C', 'BBA_Y1_Q8', 'C', 'Rarely revisit', 3),
('BBA_Y1_Q8_D', 'BBA_Y1_Q8', 'D', 'Never revisit', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q9', 'academic', 'BBA', 1, 'Learning Orientation', 'Learning new concepts feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q9_A', 'BBA_Y1_Q9', 'A', 'Interesting', 1),
('BBA_Y1_Q9_B', 'BBA_Y1_Q9', 'B', 'Okay', 2),
('BBA_Y1_Q9_C', 'BBA_Y1_Q9', 'C', 'Heavy', 3),
('BBA_Y1_Q9_D', 'BBA_Y1_Q9', 'D', 'Boring', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q10', 'academic', 'BBA', 1, 'Learning Orientation', 'When you don''t understand something, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q10_A', 'BBA_Y1_Q10', 'A', 'Ask or research', 1),
('BBA_Y1_Q10_B', 'BBA_Y1_Q10', 'B', 'Wait', 2),
('BBA_Y1_Q10_C', 'BBA_Y1_Q10', 'C', 'Ignore it', 3),
('BBA_Y1_Q10_D', 'BBA_Y1_Q10', 'D', 'Feel anxious', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q11', 'academic', 'BBA', 1, 'Learning Orientation', 'Your learning style is mostly:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q11_A', 'BBA_Y1_Q11', 'A', 'Curious', 1),
('BBA_Y1_Q11_B', 'BBA_Y1_Q11', 'B', 'Requirement-based', 2),
('BBA_Y1_Q11_C', 'BBA_Y1_Q11', 'C', 'Passive', 3),
('BBA_Y1_Q11_D', 'BBA_Y1_Q11', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 3: HABIT SEEDS & CONSISTENCY (5 Questions)
-- =====================================================

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q12', 'academic', 'BBA', 1, 'Habit Seeds', 'Outside academics, your effort is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q12_A', 'BBA_Y1_Q12', 'A', 'Regular', 1),
('BBA_Y1_Q12_B', 'BBA_Y1_Q12', 'B', 'Occasional', 2),
('BBA_Y1_Q12_C', 'BBA_Y1_Q12', 'C', 'Rare', 3),
('BBA_Y1_Q12_D', 'BBA_Y1_Q12', 'D', 'Almost none', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q13', 'academic', 'BBA', 1, 'Habit Seeds', 'When you start something new, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q13_A', 'BBA_Y1_Q13', 'A', 'Continue steadily', 1),
('BBA_Y1_Q13_B', 'BBA_Y1_Q13', 'B', 'Try for some time', 2),
('BBA_Y1_Q13_C', 'BBA_Y1_Q13', 'C', 'Drop quickly', 3),
('BBA_Y1_Q13_D', 'BBA_Y1_Q13', 'D', 'Lose interest fast', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q14', 'academic', 'BBA', 1, 'Habit Seeds', 'Your energy levels during the week feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q14_A', 'BBA_Y1_Q14', 'A', 'Balanced', 1),
('BBA_Y1_Q14_B', 'BBA_Y1_Q14', 'B', 'Mixed', 2),
('BBA_Y1_Q14_C', 'BBA_Y1_Q14', 'C', 'Drained', 3),
('BBA_Y1_Q14_D', 'BBA_Y1_Q14', 'D', 'Exhausted', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q15', 'academic', 'BBA', 1, 'Habit Seeds', 'Small daily efforts feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q15_A', 'BBA_Y1_Q15', 'A', 'Valuable', 1),
('BBA_Y1_Q15_B', 'BBA_Y1_Q15', 'B', 'Okay', 2),
('BBA_Y1_Q15_C', 'BBA_Y1_Q15', 'C', 'Pointless', 3),
('BBA_Y1_Q15_D', 'BBA_Y1_Q15', 'D', 'Burdensome', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q16', 'academic', 'BBA', 1, 'Habit Seeds', 'When you miss a day of effort, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q16_A', 'BBA_Y1_Q16', 'A', 'Resume next day', 1),
('BBA_Y1_Q16_B', 'BBA_Y1_Q16', 'B', 'Resume later', 2),
('BBA_Y1_Q16_C', 'BBA_Y1_Q16', 'C', 'Lose momentum', 3),
('BBA_Y1_Q16_D', 'BBA_Y1_Q16', 'D', 'Give up', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 4: CURIOSITY & EXPLORATION (5 Questions)
-- =====================================================

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q17', 'academic', 'BBA', 1, 'Curiosity & Exploration', 'You feel curious about:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q17_A', 'BBA_Y1_Q17', 'A', 'Many college activities', 1),
('BBA_Y1_Q17_B', 'BBA_Y1_Q17', 'B', 'A few areas', 2),
('BBA_Y1_Q17_C', 'BBA_Y1_Q17', 'C', 'Very little', 3),
('BBA_Y1_Q17_D', 'BBA_Y1_Q17', 'D', 'Nothing yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q18', 'academic', 'BBA', 1, 'Curiosity & Exploration', 'Trying new things feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q18_A', 'BBA_Y1_Q18', 'A', 'Exciting', 1),
('BBA_Y1_Q18_B', 'BBA_Y1_Q18', 'B', 'Okay', 2),
('BBA_Y1_Q18_C', 'BBA_Y1_Q18', 'C', 'Intimidating', 3),
('BBA_Y1_Q18_D', 'BBA_Y1_Q18', 'D', 'Unnecessary', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q19', 'academic', 'BBA', 1, 'Curiosity & Exploration', 'You participate in:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q19_A', 'BBA_Y1_Q19', 'A', 'Clubs/events', 1),
('BBA_Y1_Q19_B', 'BBA_Y1_Q19', 'B', 'Occasionally', 2),
('BBA_Y1_Q19_C', 'BBA_Y1_Q19', 'C', 'Rarely', 3),
('BBA_Y1_Q19_D', 'BBA_Y1_Q19', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q20', 'academic', 'BBA', 1, 'Curiosity & Exploration', 'If unsure about joining something, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q20_A', 'BBA_Y1_Q20', 'A', 'Try anyway', 1),
('BBA_Y1_Q20_B', 'BBA_Y1_Q20', 'B', 'Ask others', 2),
('BBA_Y1_Q20_C', 'BBA_Y1_Q20', 'C', 'Wait', 3),
('BBA_Y1_Q20_D', 'BBA_Y1_Q20', 'D', 'Avoid it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q21', 'academic', 'BBA', 1, 'Curiosity & Exploration', 'Exploration for you is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q21_A', 'BBA_Y1_Q21', 'A', 'Enjoyable', 1),
('BBA_Y1_Q21_B', 'BBA_Y1_Q21', 'B', 'Neutral', 2),
('BBA_Y1_Q21_C', 'BBA_Y1_Q21', 'C', 'Stressful', 3),
('BBA_Y1_Q21_D', 'BBA_Y1_Q21', 'D', 'Pointless', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 5: CONFIDENCE & COMPARISON (5 Questions)
-- =====================================================

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q22', 'academic', 'BBA', 1, 'Confidence & Comparison', 'Seeing peers do well makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q22_A', 'BBA_Y1_Q22', 'A', 'Motivated', 1),
('BBA_Y1_Q22_B', 'BBA_Y1_Q22', 'B', 'Thoughtful', 2),
('BBA_Y1_Q22_C', 'BBA_Y1_Q22', 'C', 'Anxious', 3),
('BBA_Y1_Q22_D', 'BBA_Y1_Q22', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q23', 'academic', 'BBA', 1, 'Confidence & Comparison', 'Social media affects you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q23_A', 'BBA_Y1_Q23', 'A', 'Positively', 1),
('BBA_Y1_Q23_B', 'BBA_Y1_Q23', 'B', 'Slightly', 2),
('BBA_Y1_Q23_C', 'BBA_Y1_Q23', 'C', 'Negatively', 3),
('BBA_Y1_Q23_D', 'BBA_Y1_Q23', 'D', 'Heavily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q24', 'academic', 'BBA', 1, 'Confidence & Comparison', 'When you don''t know something, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q24_A', 'BBA_Y1_Q24', 'A', 'Okay', 1),
('BBA_Y1_Q24_B', 'BBA_Y1_Q24', 'B', 'Slightly uneasy', 2),
('BBA_Y1_Q24_C', 'BBA_Y1_Q24', 'C', 'Embarrassed', 3),
('BBA_Y1_Q24_D', 'BBA_Y1_Q24', 'D', 'Inferior', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q25', 'academic', 'BBA', 1, 'Confidence & Comparison', 'You believe it''s okay to figure things out slowly:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q25_A', 'BBA_Y1_Q25', 'A', 'Yes', 1),
('BBA_Y1_Q25_B', 'BBA_Y1_Q25', 'B', 'Mostly', 2),
('BBA_Y1_Q25_C', 'BBA_Y1_Q25', 'C', 'Not really', 3),
('BBA_Y1_Q25_D', 'BBA_Y1_Q25', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q26', 'academic', 'BBA', 1, 'Confidence & Comparison', 'When confused, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q26_A', 'BBA_Y1_Q26', 'A', 'Reflect', 1),
('BBA_Y1_Q26_B', 'BBA_Y1_Q26', 'B', 'Talk to someone', 2),
('BBA_Y1_Q26_C', 'BBA_Y1_Q26', 'C', 'Overthink', 3),
('BBA_Y1_Q26_D', 'BBA_Y1_Q26', 'D', 'Avoid', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 6: CONSTRAINTS & SAFETY (4 Questions)
-- =====================================================

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q27', 'academic', 'BBA', 1, 'Constraints & Safety', 'Your current life feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q27_A', 'BBA_Y1_Q27', 'A', 'Stable', 1),
('BBA_Y1_Q27_B', 'BBA_Y1_Q27', 'B', 'Mostly stable', 2),
('BBA_Y1_Q27_C', 'BBA_Y1_Q27', 'C', 'Unstable', 3),
('BBA_Y1_Q27_D', 'BBA_Y1_Q27', 'D', 'Very unstable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q28', 'academic', 'BBA', 1, 'Constraints & Safety', 'Family expectations feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q28_A', 'BBA_Y1_Q28', 'A', 'Supportive', 1),
('BBA_Y1_Q28_B', 'BBA_Y1_Q28', 'B', 'Influential', 2),
('BBA_Y1_Q28_C', 'BBA_Y1_Q28', 'C', 'Pressuring', 3),
('BBA_Y1_Q28_D', 'BBA_Y1_Q28', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q29', 'academic', 'BBA', 1, 'Constraints & Safety', 'Financial concerns:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q29_A', 'BBA_Y1_Q29', 'A', 'Rarely worry me', 1),
('BBA_Y1_Q29_B', 'BBA_Y1_Q29', 'B', 'Sometimes worry me', 2),
('BBA_Y1_Q29_C', 'BBA_Y1_Q29', 'C', 'Often worry me', 3),
('BBA_Y1_Q29_D', 'BBA_Y1_Q29', 'D', 'Constantly worry me', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q30', 'academic', 'BBA', 1, 'Constraints & Safety', 'Right now, you need:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q30_A', 'BBA_Y1_Q30', 'A', 'Reassurance', 1),
('BBA_Y1_Q30_B', 'BBA_Y1_Q30', 'B', 'Structure', 2),
('BBA_Y1_Q30_C', 'BBA_Y1_Q30', 'C', 'Clarity', 3),
('BBA_Y1_Q30_D', 'BBA_Y1_Q30', 'D', 'Time', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 7: INTERESTS & HOBBIES (5 Multi-Select Questions)
-- =====================================================
-- Note: These are multi-select questions. Options can be selected multiple times.
-- The frontend will handle multi-select UI, and responses will be stored as JSON arrays.

-- Q31: What interests you most? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q31', 'academic', 'BBA', 1, 'Interests & Hobbies', 'What interests you most? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q31_A', 'BBA_Y1_Q31', 'A', 'Business strategy & case studies', 1),
('BBA_Y1_Q31_B', 'BBA_Y1_Q31', 'B', 'Leadership & team management', 2),
('BBA_Y1_Q31_C', 'BBA_Y1_Q31', 'C', 'Marketing & branding', 3),
('BBA_Y1_Q31_D', 'BBA_Y1_Q31', 'D', 'Finance & investments', 4),
('BBA_Y1_Q31_E', 'BBA_Y1_Q31', 'E', 'Operations & supply chain', 5),
('BBA_Y1_Q31_F', 'BBA_Y1_Q31', 'F', 'Human resources & people management', 6),
('BBA_Y1_Q31_G', 'BBA_Y1_Q31', 'G', 'Entrepreneurship & startups', 7),
('BBA_Y1_Q31_H', 'BBA_Y1_Q31', 'H', 'Data analytics & numbers', 8),
('BBA_Y1_Q31_I', 'BBA_Y1_Q31', 'I', 'Technology & innovation', 9),
('BBA_Y1_Q31_J', 'BBA_Y1_Q31', 'J', 'Social impact & sustainability', 10),
('BBA_Y1_Q31_K', 'BBA_Y1_Q31', 'K', 'Sports & fitness', 11),
('BBA_Y1_Q31_L', 'BBA_Y1_Q31', 'L', 'Arts & creativity', 12),
('BBA_Y1_Q31_M', 'BBA_Y1_Q31', 'M', 'Travel & culture', 13),
('BBA_Y1_Q31_N', 'BBA_Y1_Q31', 'N', 'Gaming & entertainment', 14),
('BBA_Y1_Q31_O', 'BBA_Y1_Q31', 'O', 'None of these yet', 15)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: What hobbies or activities do you enjoy? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q32', 'academic', 'BBA', 1, 'Interests & Hobbies', 'What hobbies or activities do you enjoy? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q32_A', 'BBA_Y1_Q32', 'A', 'Reading (books, articles, blogs)', 1),
('BBA_Y1_Q32_B', 'BBA_Y1_Q32', 'B', 'Writing (journaling, content, stories)', 2),
('BBA_Y1_Q32_C', 'BBA_Y1_Q32', 'C', 'Sports & physical activities', 3),
('BBA_Y1_Q32_D', 'BBA_Y1_Q32', 'D', 'Music (listening, playing, creating)', 4),
('BBA_Y1_Q32_E', 'BBA_Y1_Q32', 'E', 'Art & design', 5),
('BBA_Y1_Q32_F', 'BBA_Y1_Q32', 'F', 'Cooking & food', 6),
('BBA_Y1_Q32_G', 'BBA_Y1_Q32', 'G', 'Socializing & networking', 7),
('BBA_Y1_Q32_H', 'BBA_Y1_Q32', 'H', 'Volunteering & community work', 8),
('BBA_Y1_Q32_I', 'BBA_Y1_Q32', 'I', 'Learning new skills online', 9),
('BBA_Y1_Q32_J', 'BBA_Y1_Q32', 'J', 'Building projects (DIY, coding, etc.)', 10),
('BBA_Y1_Q32_K', 'BBA_Y1_Q32', 'K', 'Watching documentaries/educational content', 11),
('BBA_Y1_Q32_L', 'BBA_Y1_Q32', 'L', 'Gaming (video games, board games)', 12),
('BBA_Y1_Q32_M', 'BBA_Y1_Q32', 'M', 'Photography or videography', 13),
('BBA_Y1_Q32_N', 'BBA_Y1_Q32', 'N', 'None of these regularly', 14)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: What topics do you naturally explore? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q33', 'academic', 'BBA', 1, 'Interests & Hobbies', 'What topics do you naturally explore? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q33_A', 'BBA_Y1_Q33', 'A', 'Business news & trends', 1),
('BBA_Y1_Q33_B', 'BBA_Y1_Q33', 'B', 'Management case studies', 2),
('BBA_Y1_Q33_C', 'BBA_Y1_Q33', 'C', 'Personal development', 3),
('BBA_Y1_Q33_D', 'BBA_Y1_Q33', 'D', 'Technology updates', 4),
('BBA_Y1_Q33_E', 'BBA_Y1_Q33', 'E', 'Financial markets', 5),
('BBA_Y1_Q33_F', 'BBA_Y1_Q33', 'F', 'Marketing campaigns', 6),
('BBA_Y1_Q33_G', 'BBA_Y1_Q33', 'G', 'Leadership stories', 7),
('BBA_Y1_Q33_H', 'BBA_Y1_Q33', 'H', 'Startup journeys', 8),
('BBA_Y1_Q33_I', 'BBA_Y1_Q33', 'I', 'Industry reports', 9),
('BBA_Y1_Q33_J', 'BBA_Y1_Q33', 'J', 'Career paths & options', 10),
('BBA_Y1_Q33_K', 'BBA_Y1_Q33', 'K', 'Social issues & impact', 11),
('BBA_Y1_Q33_L', 'BBA_Y1_Q33', 'L', 'Science & innovation', 12),
('BBA_Y1_Q33_M', 'BBA_Y1_Q33', 'M', 'Entertainment & pop culture', 13),
('BBA_Y1_Q33_N', 'BBA_Y1_Q33', 'N', 'Sports & competitions', 14),
('BBA_Y1_Q33_O', 'BBA_Y1_Q33', 'O', 'Not exploring much yet', 15)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: What type of content do you consume most? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q34', 'academic', 'BBA', 1, 'Interests & Hobbies', 'What type of content do you consume most? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q34_A', 'BBA_Y1_Q34', 'A', 'Educational videos (YouTube, courses)', 1),
('BBA_Y1_Q34_B', 'BBA_Y1_Q34', 'B', 'Business podcasts', 2),
('BBA_Y1_Q34_C', 'BBA_Y1_Q34', 'C', 'News & articles', 3),
('BBA_Y1_Q34_D', 'BBA_Y1_Q34', 'D', 'Books (non-fiction)', 4),
('BBA_Y1_Q34_E', 'BBA_Y1_Q34', 'E', 'Social media (LinkedIn, Twitter/X)', 5),
('BBA_Y1_Q34_F', 'BBA_Y1_Q34', 'F', 'Entertainment content', 6),
('BBA_Y1_Q34_G', 'BBA_Y1_Q34', 'G', 'Sports content', 7),
('BBA_Y1_Q34_H', 'BBA_Y1_Q34', 'H', 'Gaming content', 8),
('BBA_Y1_Q34_I', 'BBA_Y1_Q34', 'I', 'Creative content (design, art)', 9),
('BBA_Y1_Q34_J', 'BBA_Y1_Q34', 'J', 'Motivational/inspirational content', 10),
('BBA_Y1_Q34_K', 'BBA_Y1_Q34', 'K', 'Technical tutorials', 11),
('BBA_Y1_Q34_L', 'BBA_Y1_Q34', 'L', 'Case study videos', 12),
('BBA_Y1_Q34_M', 'BBA_Y1_Q34', 'M', 'Not consuming much content', 13)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: What would you like to explore more? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y1_Q35', 'academic', 'BBA', 1, 'Interests & Hobbies', 'What would you like to explore more? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y1_Q35_A', 'BBA_Y1_Q35', 'A', 'Business skills (presentation, negotiation)', 1),
('BBA_Y1_Q35_B', 'BBA_Y1_Q35', 'B', 'Leadership development', 2),
('BBA_Y1_Q35_C', 'BBA_Y1_Q35', 'C', 'Industry knowledge', 3),
('BBA_Y1_Q35_D', 'BBA_Y1_Q35', 'D', 'Networking & connections', 4),
('BBA_Y1_Q35_E', 'BBA_Y1_Q35', 'E', 'Personal branding', 5),
('BBA_Y1_Q35_F', 'BBA_Y1_Q35', 'F', 'Financial literacy', 6),
('BBA_Y1_Q35_G', 'BBA_Y1_Q35', 'G', 'Technology skills', 7),
('BBA_Y1_Q35_H', 'BBA_Y1_Q35', 'H', 'Creative skills', 8),
('BBA_Y1_Q35_I', 'BBA_Y1_Q35', 'I', 'Communication skills', 9),
('BBA_Y1_Q35_J', 'BBA_Y1_Q35', 'J', 'Problem-solving methods', 10),
('BBA_Y1_Q35_K', 'BBA_Y1_Q35', 'K', 'Career planning', 11),
('BBA_Y1_Q35_L', 'BBA_Y1_Q35', 'L', 'Entrepreneurship basics', 12),
('BBA_Y1_Q35_M', 'BBA_Y1_Q35', 'M', 'Not sure yet', 13)
ON CONFLICT (option_id) DO NOTHING;

