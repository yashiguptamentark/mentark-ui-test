-- =====================================================
-- MIGRATION 027: Insert B.Com Year-1 Questions and Options
-- Academic Question Layer - B.Com Year 1 (Orientation & Belonging)
-- =====================================================
-- 
-- This migration inserts:
-- - 35 B.Com Year-1 academic questions (7+6+6+6+10 across 5 modules)
-- - 140 options (4 per question)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- MODULE 1: DEGREE ORIENTATION & BELONGING (7 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q1', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'When you think about studying commerce, you mostly feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q1_A', 'BCOM_Y1_Q1', 'A', 'Interested', 1),
('BCOM_Y1_Q1_B', 'BCOM_Y1_Q1', 'B', 'Neutral', 2),
('BCOM_Y1_Q1_C', 'BCOM_Y1_Q1', 'C', 'Uncertain', 3),
('BCOM_Y1_Q1_D', 'BCOM_Y1_Q1', 'D', 'Disconnected', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q2', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'Why did you choose B.Com?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q2_A', 'BCOM_Y1_Q2', 'A', 'Genuine interest', 1),
('BCOM_Y1_Q2_B', 'BCOM_Y1_Q2', 'B', 'Seemed practical', 2),
('BCOM_Y1_Q2_C', 'BCOM_Y1_Q2', 'C', 'Family suggestion', 3),
('BCOM_Y1_Q2_D', 'BCOM_Y1_Q2', 'D', 'Didn''t know what else to choose', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q3', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'Compared to other streams, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q3_A', 'BCOM_Y1_Q3', 'A', 'Confident in my choice', 1),
('BCOM_Y1_Q3_B', 'BCOM_Y1_Q3', 'B', 'Mostly okay', 2),
('BCOM_Y1_Q3_C', 'BCOM_Y1_Q3', 'C', 'Slightly inferior', 3),
('BCOM_Y1_Q3_D', 'BCOM_Y1_Q3', 'D', 'Clearly behind', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q4', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'In class, commerce topics feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q4_A', 'BCOM_Y1_Q4', 'A', 'Relevant to real life', 1),
('BCOM_Y1_Q4_B', 'BCOM_Y1_Q4', 'B', 'Understandable but dry', 2),
('BCOM_Y1_Q4_C', 'BCOM_Y1_Q4', 'C', 'Abstract and boring', 3),
('BCOM_Y1_Q4_D', 'BCOM_Y1_Q4', 'D', 'Confusing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q5', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'If no one judged degrees, would you still choose commerce?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q5_A', 'BCOM_Y1_Q5', 'A', 'Yes', 1),
('BCOM_Y1_Q5_B', 'BCOM_Y1_Q5', 'B', 'Probably', 2),
('BCOM_Y1_Q5_C', 'BCOM_Y1_Q5', 'C', 'Not sure', 3),
('BCOM_Y1_Q5_D', 'BCOM_Y1_Q5', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q6', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'When people ask "What are you studying?", you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q6_A', 'BCOM_Y1_Q6', 'A', 'Proud', 1),
('BCOM_Y1_Q6_B', 'BCOM_Y1_Q6', 'B', 'Neutral', 2),
('BCOM_Y1_Q6_C', 'BCOM_Y1_Q6', 'C', 'Awkward', 3),
('BCOM_Y1_Q6_D', 'BCOM_Y1_Q6', 'D', 'Defensive', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q7', 'academic', 'COMMERCE', 1, 'Degree Orientation', 'Right now, B.Com feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q7_A', 'BCOM_Y1_Q7', 'A', 'A foundation', 1),
('BCOM_Y1_Q7_B', 'BCOM_Y1_Q7', 'B', 'A safe option', 2),
('BCOM_Y1_Q7_C', 'BCOM_Y1_Q7', 'C', 'A compromise', 3),
('BCOM_Y1_Q7_D', 'BCOM_Y1_Q7', 'D', 'A mistake', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 2: THINKING STYLE (6 Questions)
-- =====================================================

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q8', 'academic', 'COMMERCE', 1, 'Thinking Style', 'You enjoy topics more when they involve:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q8_A', 'BCOM_Y1_Q8', 'A', 'Money & value', 1),
('BCOM_Y1_Q8_B', 'BCOM_Y1_Q8', 'B', 'Analysis & numbers', 2),
('BCOM_Y1_Q8_C', 'BCOM_Y1_Q8', 'C', 'Organizing people/processes', 3),
('BCOM_Y1_Q8_D', 'BCOM_Y1_Q8', 'D', 'None in particular', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q9', 'academic', 'COMMERCE', 1, 'Thinking Style', 'When given a business scenario, you focus on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q9_A', 'BCOM_Y1_Q9', 'A', 'Profit & cost', 1),
('BCOM_Y1_Q9_B', 'BCOM_Y1_Q9', 'B', 'Data & logic', 2),
('BCOM_Y1_Q9_C', 'BCOM_Y1_Q9', 'C', 'Execution steps', 3),
('BCOM_Y1_Q9_D', 'BCOM_Y1_Q9', 'D', 'I feel unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q10', 'academic', 'COMMERCE', 1, 'Thinking Style', 'Numbers make you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q10_A', 'BCOM_Y1_Q10', 'A', 'Comfortable', 1),
('BCOM_Y1_Q10_B', 'BCOM_Y1_Q10', 'B', 'Okay', 2),
('BCOM_Y1_Q10_C', 'BCOM_Y1_Q10', 'C', 'Anxious', 3),
('BCOM_Y1_Q10_D', 'BCOM_Y1_Q10', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q11', 'academic', 'COMMERCE', 1, 'Thinking Style', 'You prefer learning that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q11_A', 'BCOM_Y1_Q11', 'A', 'Practical & real', 1),
('BCOM_Y1_Q11_B', 'BCOM_Y1_Q11', 'B', 'Conceptual', 2),
('BCOM_Y1_Q11_C', 'BCOM_Y1_Q11', 'C', 'Structured', 3),
('BCOM_Y1_Q11_D', 'BCOM_Y1_Q11', 'D', 'I struggle regardless', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q12', 'academic', 'COMMERCE', 1, 'Thinking Style', 'When faced with ambiguity, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q12_A', 'BCOM_Y1_Q12', 'A', 'Explore', 1),
('BCOM_Y1_Q12_B', 'BCOM_Y1_Q12', 'B', 'Wait for clarity', 2),
('BCOM_Y1_Q12_C', 'BCOM_Y1_Q12', 'C', 'Feel anxious', 3),
('BCOM_Y1_Q12_D', 'BCOM_Y1_Q12', 'D', 'Avoid thinking', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q13', 'academic', 'COMMERCE', 1, 'Thinking Style', 'You see yourself more as:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q13_A', 'BCOM_Y1_Q13', 'A', 'A decision-maker', 1),
('BCOM_Y1_Q13_B', 'BCOM_Y1_Q13', 'B', 'An analyzer', 2),
('BCOM_Y1_Q13_C', 'BCOM_Y1_Q13', 'C', 'An executor', 3),
('BCOM_Y1_Q13_D', 'BCOM_Y1_Q13', 'D', 'Not sure yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 3: MOTIVATION & ENERGY (6 Questions)
-- =====================================================

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q14', 'academic', 'COMMERCE', 1, 'Motivation & Energy', 'Your motivation to study comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q14_A', 'BCOM_Y1_Q14', 'A', 'Curiosity', 1),
('BCOM_Y1_Q14_B', 'BCOM_Y1_Q14', 'B', 'Future goals', 2),
('BCOM_Y1_Q14_C', 'BCOM_Y1_Q14', 'C', 'External pressure', 3),
('BCOM_Y1_Q14_D', 'BCOM_Y1_Q14', 'D', 'Fear of failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q15', 'academic', 'COMMERCE', 1, 'Motivation & Energy', 'When results are slow, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q15_A', 'BCOM_Y1_Q15', 'A', 'Stay patient', 1),
('BCOM_Y1_Q15_B', 'BCOM_Y1_Q15', 'B', 'Try harder briefly', 2),
('BCOM_Y1_Q15_C', 'BCOM_Y1_Q15', 'C', 'Lose motivation', 3),
('BCOM_Y1_Q15_D', 'BCOM_Y1_Q15', 'D', 'Disengage', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q16', 'academic', 'COMMERCE', 1, 'Motivation & Energy', 'Your effort pattern is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q16_A', 'BCOM_Y1_Q16', 'A', 'Consistent', 1),
('BCOM_Y1_Q16_B', 'BCOM_Y1_Q16', 'B', 'On-off', 2),
('BCOM_Y1_Q16_C', 'BCOM_Y1_Q16', 'C', 'Reactive', 3),
('BCOM_Y1_Q16_D', 'BCOM_Y1_Q16', 'D', 'Mostly absent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q17', 'academic', 'COMMERCE', 1, 'Motivation & Energy', 'You feel energized by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q17_A', 'BCOM_Y1_Q17', 'A', 'Learning something useful', 1),
('BCOM_Y1_Q17_B', 'BCOM_Y1_Q17', 'B', 'Achieving grades', 2),
('BCOM_Y1_Q17_C', 'BCOM_Y1_Q17', 'C', 'Recognition', 3),
('BCOM_Y1_Q17_D', 'BCOM_Y1_Q17', 'D', 'Rarely feel energized', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q18', 'academic', 'COMMERCE', 1, 'Motivation & Energy', 'If nobody checked attendance, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q18_A', 'BCOM_Y1_Q18', 'A', 'Still attend', 1),
('BCOM_Y1_Q18_B', 'BCOM_Y1_Q18', 'B', 'Attend sometimes', 2),
('BCOM_Y1_Q18_C', 'BCOM_Y1_Q18', 'C', 'Attend rarely', 3),
('BCOM_Y1_Q18_D', 'BCOM_Y1_Q18', 'D', 'Stop attending', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q19', 'academic', 'COMMERCE', 1, 'Motivation & Energy', 'You feel tired of studies:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q19_A', 'BCOM_Y1_Q19', 'A', 'Rarely', 1),
('BCOM_Y1_Q19_B', 'BCOM_Y1_Q19', 'B', 'Sometimes', 2),
('BCOM_Y1_Q19_C', 'BCOM_Y1_Q19', 'C', 'Often', 3),
('BCOM_Y1_Q19_D', 'BCOM_Y1_Q19', 'D', 'Almost always', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 4: AWARENESS & EXPLORATION (6 Questions)
-- =====================================================

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q20', 'academic', 'COMMERCE', 1, 'Awareness & Exploration', 'How aware are you of real career options from B.Com?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q20_A', 'BCOM_Y1_Q20', 'A', 'Very aware', 1),
('BCOM_Y1_Q20_B', 'BCOM_Y1_Q20', 'B', 'Somewhat', 2),
('BCOM_Y1_Q20_C', 'BCOM_Y1_Q20', 'C', 'Slightly', 3),
('BCOM_Y1_Q20_D', 'BCOM_Y1_Q20', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q21', 'academic', 'COMMERCE', 1, 'Awareness & Exploration', 'You actively explore opportunities by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q21_A', 'BCOM_Y1_Q21', 'A', 'Reading / researching', 1),
('BCOM_Y1_Q21_B', 'BCOM_Y1_Q21', 'B', 'Talking to people', 2),
('BCOM_Y1_Q21_C', 'BCOM_Y1_Q21', 'C', 'Watching others', 3),
('BCOM_Y1_Q21_D', 'BCOM_Y1_Q21', 'D', 'Not exploring', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q22', 'academic', 'COMMERCE', 1, 'Awareness & Exploration', 'When you hear about new paths (finance, analytics, etc.), you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q22_A', 'BCOM_Y1_Q22', 'A', 'Curious', 1),
('BCOM_Y1_Q22_B', 'BCOM_Y1_Q22', 'B', 'Interested but unsure', 2),
('BCOM_Y1_Q22_C', 'BCOM_Y1_Q22', 'C', 'Overwhelmed', 3),
('BCOM_Y1_Q22_D', 'BCOM_Y1_Q22', 'D', 'Disconnected', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q23', 'academic', 'COMMERCE', 1, 'Awareness & Exploration', 'You believe success in commerce is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q23_A', 'BCOM_Y1_Q23', 'A', 'Skill-based', 1),
('BCOM_Y1_Q23_B', 'BCOM_Y1_Q23', 'B', 'Network-based', 2),
('BCOM_Y1_Q23_C', 'BCOM_Y1_Q23', 'C', 'Luck-based', 3),
('BCOM_Y1_Q23_D', 'BCOM_Y1_Q23', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q24', 'academic', 'COMMERCE', 1, 'Awareness & Exploration', 'You mostly learn about careers from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q24_A', 'BCOM_Y1_Q24', 'A', 'Self-research', 1),
('BCOM_Y1_Q24_B', 'BCOM_Y1_Q24', 'B', 'Seniors', 2),
('BCOM_Y1_Q24_C', 'BCOM_Y1_Q24', 'C', 'Social media', 3),
('BCOM_Y1_Q24_D', 'BCOM_Y1_Q24', 'D', 'Family assumptions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q25', 'academic', 'COMMERCE', 1, 'Awareness & Exploration', 'If guidance was available, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q25_A', 'BCOM_Y1_Q25', 'A', 'Actively use it', 1),
('BCOM_Y1_Q25_B', 'BCOM_Y1_Q25', 'B', 'Probably use it', 2),
('BCOM_Y1_Q25_C', 'BCOM_Y1_Q25', 'C', 'Hesitate', 3),
('BCOM_Y1_Q25_D', 'BCOM_Y1_Q25', 'D', 'Ignore it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 5: CONFIDENCE, RISK & REALITY (10 Questions)
-- =====================================================

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q26', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'When compared to peers, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q26_A', 'BCOM_Y1_Q26', 'A', 'Secure', 1),
('BCOM_Y1_Q26_B', 'BCOM_Y1_Q26', 'B', 'Slightly unsure', 2),
('BCOM_Y1_Q26_C', 'BCOM_Y1_Q26', 'C', 'Inferior', 3),
('BCOM_Y1_Q26_D', 'BCOM_Y1_Q26', 'D', 'Very anxious', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q27', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'Your confidence generally:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q27_A', 'BCOM_Y1_Q27', 'A', 'Stays stable', 1),
('BCOM_Y1_Q27_B', 'BCOM_Y1_Q27', 'B', 'Fluctuates', 2),
('BCOM_Y1_Q27_C', 'BCOM_Y1_Q27', 'C', 'Drops easily', 3),
('BCOM_Y1_Q27_D', 'BCOM_Y1_Q27', 'D', 'Is very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q28', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'You are comfortable taking small risks if they help you grow:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q28_A', 'BCOM_Y1_Q28', 'A', 'Yes', 1),
('BCOM_Y1_Q28_B', 'BCOM_Y1_Q28', 'B', 'Maybe', 2),
('BCOM_Y1_Q28_C', 'BCOM_Y1_Q28', 'C', 'Rarely', 3),
('BCOM_Y1_Q28_D', 'BCOM_Y1_Q28', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q29', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q29_A', 'BCOM_Y1_Q29', 'A', 'Slow & steady growth', 1),
('BCOM_Y1_Q29_B', 'BCOM_Y1_Q29', 'B', 'Balanced growth', 2),
('BCOM_Y1_Q29_C', 'BCOM_Y1_Q29', 'C', 'Fast results', 3),
('BCOM_Y1_Q29_D', 'BCOM_Y1_Q29', 'D', 'Safety above all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q30', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'Family expectations on you are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q30_A', 'BCOM_Y1_Q30', 'A', 'Minimal', 1),
('BCOM_Y1_Q30_B', 'BCOM_Y1_Q30', 'B', 'Moderate', 2),
('BCOM_Y1_Q30_C', 'BCOM_Y1_Q30', 'C', 'High', 3),
('BCOM_Y1_Q30_D', 'BCOM_Y1_Q30', 'D', 'Dominating', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q31', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'Financial stability matters to you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q31_A', 'BCOM_Y1_Q31', 'A', 'Long term', 1),
('BCOM_Y1_Q31_B', 'BCOM_Y1_Q31', 'B', 'Medium term', 2),
('BCOM_Y1_Q31_C', 'BCOM_Y1_Q31', 'C', 'Short term', 3),
('BCOM_Y1_Q31_D', 'BCOM_Y1_Q31', 'D', 'Immediately', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q32', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'Right now, you feel pressure to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q32_A', 'BCOM_Y1_Q32', 'A', 'Figure things out', 1),
('BCOM_Y1_Q32_B', 'BCOM_Y1_Q32', 'B', 'Perform well', 2),
('BCOM_Y1_Q32_C', 'BCOM_Y1_Q32', 'C', 'Not fall behind', 3),
('BCOM_Y1_Q32_D', 'BCOM_Y1_Q32', 'D', 'Just survive', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q33', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'You believe it''s okay to take time to explore:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q33_A', 'BCOM_Y1_Q33', 'A', 'Yes', 1),
('BCOM_Y1_Q33_B', 'BCOM_Y1_Q33', 'B', 'Probably', 2),
('BCOM_Y1_Q33_C', 'BCOM_Y1_Q33', 'C', 'Not sure', 3),
('BCOM_Y1_Q33_D', 'BCOM_Y1_Q33', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q34', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'If your path takes longer than others, you would feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q34_A', 'BCOM_Y1_Q34', 'A', 'Comfortable', 1),
('BCOM_Y1_Q34_B', 'BCOM_Y1_Q34', 'B', 'Slightly uneasy', 2),
('BCOM_Y1_Q34_C', 'BCOM_Y1_Q34', 'C', 'Very uneasy', 3),
('BCOM_Y1_Q34_D', 'BCOM_Y1_Q34', 'D', 'Ashamed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y1_Q35', 'academic', 'COMMERCE', 1, 'Confidence, Risk & Reality', 'Right now, what you need most is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y1_Q35_A', 'BCOM_Y1_Q35', 'A', 'Clarity', 1),
('BCOM_Y1_Q35_B', 'BCOM_Y1_Q35', 'B', 'Confidence', 2),
('BCOM_Y1_Q35_C', 'BCOM_Y1_Q35', 'C', 'Direction', 3),
('BCOM_Y1_Q35_D', 'BCOM_Y1_Q35', 'D', 'Reassurance', 4)
ON CONFLICT (option_id) DO NOTHING;

