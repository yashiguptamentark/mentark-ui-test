-- =====================================================
-- MIGRATION 033: Insert BBA Year-3 Questions and Options
-- Academic Question Layer - BBA Year 3 (Positioning & Access Analytics)
-- =====================================================
-- 
-- This migration inserts:
-- - 44 BBA Year-3 academic questions (38 core + 6 new engagement + 2 multi-select)
-- - Includes multi-select questions for subject interests and extracurricular activities
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions (Q39, Q40) are marked appropriately
-- =====================================================

-- =====================================================
-- MODULE 1: TRANSITION & READINESS (7 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q1', 'academic', 'BBA', 3, 'Transition & Readiness', 'When you think about finishing college, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q1_A', 'BBA_Y3_Q1', 'A', 'Ready to move into the real world', 1),
('BBA_Y3_Q1_B', 'BBA_Y3_Q1', 'B', 'Cautious but prepared', 2),
('BBA_Y3_Q1_C', 'BBA_Y3_Q1', 'C', 'Nervous and unsure', 3),
('BBA_Y3_Q1_D', 'BBA_Y3_Q1', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q2', 'academic', 'BBA', 3, 'Transition & Readiness', 'If your college ended in 3 months, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q2_A', 'BBA_Y3_Q2', 'A', 'Start working immediately', 1),
('BBA_Y3_Q2_B', 'BBA_Y3_Q2', 'B', 'Prepare for MBA or higher studies', 2),
('BBA_Y3_Q2_C', 'BBA_Y3_Q2', 'C', 'Look for internships first', 3),
('BBA_Y3_Q2_D', 'BBA_Y3_Q2', 'D', 'Delay decisions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q3', 'academic', 'BBA', 3, 'Transition & Readiness', 'Right now, your career direction feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q3_A', 'BBA_Y3_Q3', 'A', 'Clear', 1),
('BBA_Y3_Q3_B', 'BBA_Y3_Q3', 'B', 'Mostly clear', 2),
('BBA_Y3_Q3_C', 'BBA_Y3_Q3', 'C', 'Confusing', 3),
('BBA_Y3_Q3_D', 'BBA_Y3_Q3', 'D', 'Something I''ll decide later', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q4', 'academic', 'BBA', 3, 'Transition & Readiness', 'You feel pressure to decide because:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q4_A', 'BBA_Y3_Q4', 'A', 'I''m ready', 1),
('BBA_Y3_Q4_B', 'BBA_Y3_Q4', 'B', 'Time is passing', 2),
('BBA_Y3_Q4_C', 'BBA_Y3_Q4', 'C', 'Others are progressing', 3),
('BBA_Y3_Q4_D', 'BBA_Y3_Q4', 'D', 'I feel stuck', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q5', 'academic', 'BBA', 3, 'Transition & Readiness', 'When people ask about your plans, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q5_A', 'BBA_Y3_Q5', 'A', 'Answer confidently', 1),
('BBA_Y3_Q5_B', 'BBA_Y3_Q5', 'B', 'Give a general answer', 2),
('BBA_Y3_Q5_C', 'BBA_Y3_Q5', 'C', 'Feel uncomfortable', 3),
('BBA_Y3_Q5_D', 'BBA_Y3_Q5', 'D', 'Avoid the question', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q6', 'academic', 'BBA', 3, 'Transition & Readiness', 'You believe delaying decisions:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q6_A', 'BBA_Y3_Q6', 'A', 'Helps refine choices', 1),
('BBA_Y3_Q6_B', 'BBA_Y3_Q6', 'B', 'Sometimes helps', 2),
('BBA_Y3_Q6_C', 'BBA_Y3_Q6', 'C', 'Usually harms', 3),
('BBA_Y3_Q6_D', 'BBA_Y3_Q6', 'D', 'Is my default', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q7', 'academic', 'BBA', 3, 'Transition & Readiness', 'Your biggest concern right now is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q7_A', 'BBA_Y3_Q7', 'A', 'Choosing the wrong path', 1),
('BBA_Y3_Q7_B', 'BBA_Y3_Q7', 'B', 'Missing opportunities', 2),
('BBA_Y3_Q7_C', 'BBA_Y3_Q7', 'C', 'Falling behind peers', 3),
('BBA_Y3_Q7_D', 'BBA_Y3_Q7', 'D', 'Not having access', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & FOLLOW-THROUGH (7 Questions)
-- =====================================================

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q8', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'Your effort outside syllabus is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q8_A', 'BBA_Y3_Q8', 'A', 'Consistent', 1),
('BBA_Y3_Q8_B', 'BBA_Y3_Q8', 'B', 'On and off', 2),
('BBA_Y3_Q8_C', 'BBA_Y3_Q8', 'C', 'Only when required', 3),
('BBA_Y3_Q8_D', 'BBA_Y3_Q8', 'D', 'Rare', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q9', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'You usually finish what you start:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q9_A', 'BBA_Y3_Q9', 'A', 'Almost always', 1),
('BBA_Y3_Q9_B', 'BBA_Y3_Q9', 'B', 'Often', 2),
('BBA_Y3_Q9_C', 'BBA_Y3_Q9', 'C', 'Sometimes', 3),
('BBA_Y3_Q9_D', 'BBA_Y3_Q9', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q10', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'Under pressure, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q10_A', 'BBA_Y3_Q10', 'A', 'Stay structured', 1),
('BBA_Y3_Q10_B', 'BBA_Y3_Q10', 'B', 'Push briefly then slow down', 2),
('BBA_Y3_Q10_C', 'BBA_Y3_Q10', 'C', 'Lose focus', 3),
('BBA_Y3_Q10_D', 'BBA_Y3_Q10', 'D', 'Shut down', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q11', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'Your daily routine is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q11_A', 'BBA_Y3_Q11', 'A', 'Structured', 1),
('BBA_Y3_Q11_B', 'BBA_Y3_Q11', 'B', 'Semi-structured', 2),
('BBA_Y3_Q11_C', 'BBA_Y3_Q11', 'C', 'Chaotic', 3),
('BBA_Y3_Q11_D', 'BBA_Y3_Q11', 'D', 'Non-existent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q12', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'After a bad week, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q12_A', 'BBA_Y3_Q12', 'A', 'Reset quickly', 1),
('BBA_Y3_Q12_B', 'BBA_Y3_Q12', 'B', 'Recover slowly', 2),
('BBA_Y3_Q12_C', 'BBA_Y3_Q12', 'C', 'Spiral', 3),
('BBA_Y3_Q12_D', 'BBA_Y3_Q12', 'D', 'Avoid work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q13', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'Your biggest execution issue is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q13_A', 'BBA_Y3_Q13', 'A', 'Time management', 1),
('BBA_Y3_Q13_B', 'BBA_Y3_Q13', 'B', 'Overthinking', 2),
('BBA_Y3_Q13_C', 'BBA_Y3_Q13', 'C', 'Consistency', 3),
('BBA_Y3_Q13_D', 'BBA_Y3_Q13', 'D', 'Motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q14', 'academic', 'BBA', 3, 'Execution & Follow-Through', 'You trust yourself to follow through long-term:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q14_A', 'BBA_Y3_Q14', 'A', 'Yes', 1),
('BBA_Y3_Q14_B', 'BBA_Y3_Q14', 'B', 'Mostly', 2),
('BBA_Y3_Q14_C', 'BBA_Y3_Q14', 'C', 'Slightly', 3),
('BBA_Y3_Q14_D', 'BBA_Y3_Q14', 'D', 'Not really', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 3: THINKING & ROLE FIT (7 Questions)
-- =====================================================

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q15', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'You enjoy BBA subjects most when they involve:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q15_A', 'BBA_Y3_Q15', 'A', 'Strategy & decision-making', 1),
('BBA_Y3_Q15_B', 'BBA_Y3_Q15', 'B', 'Numbers & analysis', 2),
('BBA_Y3_Q15_C', 'BBA_Y3_Q15', 'C', 'People & communication', 3),
('BBA_Y3_Q15_D', 'BBA_Y3_Q15', 'D', 'Execution & coordination', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q16', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'You feel more suited for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q16_A', 'BBA_Y3_Q16', 'A', 'Corporate management roles', 1),
('BBA_Y3_Q16_B', 'BBA_Y3_Q16', 'B', 'Sales / growth roles', 2),
('BBA_Y3_Q16_C', 'BBA_Y3_Q16', 'C', 'Operations roles', 3),
('BBA_Y3_Q16_D', 'BBA_Y3_Q16', 'D', 'Unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q17', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'Ambiguity makes you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q17_A', 'BBA_Y3_Q17', 'A', 'Curious', 1),
('BBA_Y3_Q17_B', 'BBA_Y3_Q17', 'B', 'Careful', 2),
('BBA_Y3_Q17_C', 'BBA_Y3_Q17', 'C', 'Anxious', 3),
('BBA_Y3_Q17_D', 'BBA_Y3_Q17', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q18', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'You prefer work that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q18_A', 'BBA_Y3_Q18', 'A', 'Predictable', 1),
('BBA_Y3_Q18_B', 'BBA_Y3_Q18', 'B', 'Balanced', 2),
('BBA_Y3_Q18_C', 'BBA_Y3_Q18', 'C', 'High-upside', 3),
('BBA_Y3_Q18_D', 'BBA_Y3_Q18', 'D', 'Very stable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q19', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'You are comfortable persuading others:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q19_A', 'BBA_Y3_Q19', 'A', 'Very comfortable', 1),
('BBA_Y3_Q19_B', 'BBA_Y3_Q19', 'B', 'Somewhat', 2),
('BBA_Y3_Q19_C', 'BBA_Y3_Q19', 'C', 'Slightly', 3),
('BBA_Y3_Q19_D', 'BBA_Y3_Q19', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q20', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'You trust your judgement:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q20_A', 'BBA_Y3_Q20', 'A', 'Strongly', 1),
('BBA_Y3_Q20_B', 'BBA_Y3_Q20', 'B', 'Mostly', 2),
('BBA_Y3_Q20_C', 'BBA_Y3_Q20', 'C', 'Rarely', 3),
('BBA_Y3_Q20_D', 'BBA_Y3_Q20', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q21', 'academic', 'BBA', 3, 'Thinking & Role Fit', 'Your degree currently feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q21_A', 'BBA_Y3_Q21', 'A', 'Well aligned', 1),
('BBA_Y3_Q21_B', 'BBA_Y3_Q21', 'B', 'Adjustable', 2),
('BBA_Y3_Q21_C', 'BBA_Y3_Q21', 'C', 'Misaligned', 3),
('BBA_Y3_Q21_D', 'BBA_Y3_Q21', 'D', 'Accidental', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 4: ACCESS & NETWORK BEHAVIOR (6 Questions)
-- =====================================================

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q22', 'academic', 'BBA', 3, 'Access & Network Behavior', 'You actively use college opportunities by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q22_A', 'BBA_Y3_Q22', 'A', 'Participating a lot', 1),
('BBA_Y3_Q22_B', 'BBA_Y3_Q22', 'B', 'Occasionally', 2),
('BBA_Y3_Q22_C', 'BBA_Y3_Q22', 'C', 'Rarely', 3),
('BBA_Y3_Q22_D', 'BBA_Y3_Q22', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q23', 'academic', 'BBA', 3, 'Access & Network Behavior', 'You interact with seniors/alumni:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q23_A', 'BBA_Y3_Q23', 'A', 'Regularly', 1),
('BBA_Y3_Q23_B', 'BBA_Y3_Q23', 'B', 'Occasionally', 2),
('BBA_Y3_Q23_C', 'BBA_Y3_Q23', 'C', 'Rarely', 3),
('BBA_Y3_Q23_D', 'BBA_Y3_Q23', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q24', 'academic', 'BBA', 3, 'Access & Network Behavior', 'Recruiter exposure in your college is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q24_A', 'BBA_Y3_Q24', 'A', 'Strong', 1),
('BBA_Y3_Q24_B', 'BBA_Y3_Q24', 'B', 'Moderate', 2),
('BBA_Y3_Q24_C', 'BBA_Y3_Q24', 'C', 'Weak', 3),
('BBA_Y3_Q24_D', 'BBA_Y3_Q24', 'D', 'Almost none', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q25', 'academic', 'BBA', 3, 'Access & Network Behavior', 'If opportunities don''t come to you, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q25_A', 'BBA_Y3_Q25', 'A', 'Create them', 1),
('BBA_Y3_Q25_B', 'BBA_Y3_Q25', 'B', 'Try sometimes', 2),
('BBA_Y3_Q25_C', 'BBA_Y3_Q25', 'C', 'Wait', 3),
('BBA_Y3_Q25_D', 'BBA_Y3_Q25', 'D', 'Feel helpless', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q26', 'academic', 'BBA', 3, 'Access & Network Behavior', 'Your progress depends mostly on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q26_A', 'BBA_Y3_Q26', 'A', 'My initiative', 1),
('BBA_Y3_Q26_B', 'BBA_Y3_Q26', 'B', 'Both equally', 2),
('BBA_Y3_Q26_C', 'BBA_Y3_Q26', 'C', 'College support', 3),
('BBA_Y3_Q26_D', 'BBA_Y3_Q26', 'D', 'Luck', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q27', 'academic', 'BBA', 3, 'Access & Network Behavior', 'Networking feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q27_A', 'BBA_Y3_Q27', 'A', 'Natural', 1),
('BBA_Y3_Q27_B', 'BBA_Y3_Q27', 'B', 'Manageable', 2),
('BBA_Y3_Q27_C', 'BBA_Y3_Q27', 'C', 'Uncomfortable', 3),
('BBA_Y3_Q27_D', 'BBA_Y3_Q27', 'D', 'Fake', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 5: MBA & FUTURE POSITIONING (6 Questions)
-- =====================================================

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q28', 'academic', 'BBA', 3, 'MBA & Future Positioning', 'MBA currently feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q28_A', 'BBA_Y3_Q28', 'A', 'Strategic accelerator', 1),
('BBA_Y3_Q28_B', 'BBA_Y3_Q28', 'B', 'One of many options', 2),
('BBA_Y3_Q28_C', 'BBA_Y3_Q28', 'C', 'Safety net', 3),
('BBA_Y3_Q28_D', 'BBA_Y3_Q28', 'D', 'Escape', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q29', 'academic', 'BBA', 3, 'MBA & Future Positioning', 'Without MBA, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q29_A', 'BBA_Y3_Q29', 'A', 'Still capable', 1),
('BBA_Y3_Q29_B', 'BBA_Y3_Q29', 'B', 'Unsure', 2),
('BBA_Y3_Q29_C', 'BBA_Y3_Q29', 'C', 'Limited', 3),
('BBA_Y3_Q29_D', 'BBA_Y3_Q29', 'D', 'Stuck', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q30', 'academic', 'BBA', 3, 'MBA & Future Positioning', 'You want MBA mainly for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q30_A', 'BBA_Y3_Q30', 'A', 'Skill & exposure', 1),
('BBA_Y3_Q30_B', 'BBA_Y3_Q30', 'B', 'Brand & access', 2),
('BBA_Y3_Q30_C', 'BBA_Y3_Q30', 'C', 'Delay decisions', 3),
('BBA_Y3_Q30_D', 'BBA_Y3_Q30', 'D', 'Pressure from others', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q31', 'academic', 'BBA', 3, 'MBA & Future Positioning', 'If MBA doesn''t go as planned, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q31_A', 'BBA_Y3_Q31', 'A', 'Adapt', 1),
('BBA_Y3_Q31_B', 'BBA_Y3_Q31', 'B', 'Feel stressed', 2),
('BBA_Y3_Q31_C', 'BBA_Y3_Q31', 'C', 'Panic', 3),
('BBA_Y3_Q31_D', 'BBA_Y3_Q31', 'D', 'Feel lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q32', 'academic', 'BBA', 3, 'MBA & Future Positioning', 'You believe success comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q32_A', 'BBA_Y3_Q32', 'A', 'Skill compounding', 1),
('BBA_Y3_Q32_B', 'BBA_Y3_Q32', 'B', 'Network', 2),
('BBA_Y3_Q32_C', 'BBA_Y3_Q32', 'C', 'Credentials', 3),
('BBA_Y3_Q32_D', 'BBA_Y3_Q32', 'D', 'Luck', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q33', 'academic', 'BBA', 3, 'MBA & Future Positioning', 'You prefer to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q33_A', 'BBA_Y3_Q33', 'A', 'Start working now', 1),
('BBA_Y3_Q33_B', 'BBA_Y3_Q33', 'B', 'Prepare more', 2),
('BBA_Y3_Q33_C', 'BBA_Y3_Q33', 'C', 'Wait & see', 3),
('BBA_Y3_Q33_D', 'BBA_Y3_Q33', 'D', 'Avoid choosing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 6: CONSTRAINTS & MOBILITY (5 Questions)
-- =====================================================

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q34', 'academic', 'BBA', 3, 'Constraints & Mobility', 'Family expectations are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q34_A', 'BBA_Y3_Q34', 'A', 'Supportive', 1),
('BBA_Y3_Q34_B', 'BBA_Y3_Q34', 'B', 'Influential', 2),
('BBA_Y3_Q34_C', 'BBA_Y3_Q34', 'C', 'Pressuring', 3),
('BBA_Y3_Q34_D', 'BBA_Y3_Q34', 'D', 'Dominating', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q35', 'academic', 'BBA', 3, 'Constraints & Mobility', 'Financial flexibility is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q35_A', 'BBA_Y3_Q35', 'A', 'High', 1),
('BBA_Y3_Q35_B', 'BBA_Y3_Q35', 'B', 'Moderate', 2),
('BBA_Y3_Q35_C', 'BBA_Y3_Q35', 'C', 'Low', 3),
('BBA_Y3_Q35_D', 'BBA_Y3_Q35', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q36', 'academic', 'BBA', 3, 'Constraints & Mobility', 'Geographic mobility:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q36_A', 'BBA_Y3_Q36', 'A', 'Fully flexible', 1),
('BBA_Y3_Q36_B', 'BBA_Y3_Q36', 'B', 'Somewhat', 2),
('BBA_Y3_Q36_C', 'BBA_Y3_Q36', 'C', 'Limited', 3),
('BBA_Y3_Q36_D', 'BBA_Y3_Q36', 'D', 'Not possible', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q37', 'academic', 'BBA', 3, 'Constraints & Mobility', 'You can afford mistakes:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q37_A', 'BBA_Y3_Q37', 'A', 'Yes', 1),
('BBA_Y3_Q37_B', 'BBA_Y3_Q37', 'B', 'Small ones', 2),
('BBA_Y3_Q37_C', 'BBA_Y3_Q37', 'C', 'Rarely', 3),
('BBA_Y3_Q37_D', 'BBA_Y3_Q37', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q38', 'academic', 'BBA', 3, 'Constraints & Mobility', 'What you need most right now:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q38_A', 'BBA_Y3_Q38', 'A', 'Direction', 1),
('BBA_Y3_Q38_B', 'BBA_Y3_Q38', 'B', 'Confidence', 2),
('BBA_Y3_Q38_C', 'BBA_Y3_Q38', 'C', 'Structure', 3),
('BBA_Y3_Q38_D', 'BBA_Y3_Q38', 'D', 'Reassurance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 7: ACADEMIC & SOCIAL ENGAGEMENT (6 Questions)
-- =====================================================

-- Q39
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q39', 'academic', 'BBA', 3, 'Academic & Social Engagement', 'Your academic performance in BBA has been:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q39_A', 'BBA_Y3_Q39', 'A', 'Consistently strong', 1),
('BBA_Y3_Q39_B', 'BBA_Y3_Q39', 'B', 'Good with some ups and downs', 2),
('BBA_Y3_Q39_C', 'BBA_Y3_Q39', 'C', 'Average', 3),
('BBA_Y3_Q39_D', 'BBA_Y3_Q39', 'D', 'Struggling', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q40', 'academic', 'BBA', 3, 'Academic & Social Engagement', 'You participate in college clubs/societies:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q40_A', 'BBA_Y3_Q40', 'A', 'Actively (multiple roles)', 1),
('BBA_Y3_Q40_B', 'BBA_Y3_Q40', 'B', 'Moderately (1-2 clubs)', 2),
('BBA_Y3_Q40_C', 'BBA_Y3_Q40', 'C', 'Rarely', 3),
('BBA_Y3_Q40_D', 'BBA_Y3_Q40', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q41
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q41', 'academic', 'BBA', 3, 'Academic & Social Engagement', 'You take leadership roles (class rep, event organizer, etc.):', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q41_A', 'BBA_Y3_Q41', 'A', 'Often', 1),
('BBA_Y3_Q41_B', 'BBA_Y3_Q41', 'B', 'Sometimes', 2),
('BBA_Y3_Q41_C', 'BBA_Y3_Q41', 'C', 'Rarely', 3),
('BBA_Y3_Q41_D', 'BBA_Y3_Q41', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q42
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q42', 'academic', 'BBA', 3, 'Academic & Social Engagement', 'You organize or participate in events:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q42_A', 'BBA_Y3_Q42', 'A', 'Regularly', 1),
('BBA_Y3_Q42_B', 'BBA_Y3_Q42', 'B', 'Occasionally', 2),
('BBA_Y3_Q42_C', 'BBA_Y3_Q42', 'C', 'Rarely', 3),
('BBA_Y3_Q42_D', 'BBA_Y3_Q42', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q43
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q43', 'academic', 'BBA', 3, 'Academic & Social Engagement', 'Your social network in college is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q43_A', 'BBA_Y3_Q43', 'A', 'Wide and diverse', 1),
('BBA_Y3_Q43_B', 'BBA_Y3_Q43', 'B', 'Moderate', 2),
('BBA_Y3_Q43_C', 'BBA_Y3_Q43', 'C', 'Small but close', 3),
('BBA_Y3_Q43_D', 'BBA_Y3_Q43', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q44
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q44', 'academic', 'BBA', 3, 'Academic & Social Engagement', 'You seek help from professors/seniors when needed:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q44_A', 'BBA_Y3_Q44', 'A', 'Regularly', 1),
('BBA_Y3_Q44_B', 'BBA_Y3_Q44', 'B', 'Sometimes', 2),
('BBA_Y3_Q44_C', 'BBA_Y3_Q44', 'C', 'Rarely', 3),
('BBA_Y3_Q44_D', 'BBA_Y3_Q44', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 8: SUBJECT INTERESTS (Multi-select)
-- =====================================================

-- Q45: Subject Interests (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q45', 'academic', 'BBA', 3, 'Subject Interests', 'Which BBA subjects/chapters interest you most? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q45_A', 'BBA_Y3_Q45', 'A', 'Marketing & Brand Management', 1),
('BBA_Y3_Q45_B', 'BBA_Y3_Q45', 'B', 'Finance & Accounting', 2),
('BBA_Y3_Q45_C', 'BBA_Y3_Q45', 'C', 'Human Resource Management', 3),
('BBA_Y3_Q45_D', 'BBA_Y3_Q45', 'D', 'Operations & Supply Chain', 4),
('BBA_Y3_Q45_E', 'BBA_Y3_Q45', 'E', 'Business Strategy & Consulting', 5),
('BBA_Y3_Q45_F', 'BBA_Y3_Q45', 'F', 'Entrepreneurship & Innovation', 6),
('BBA_Y3_Q45_G', 'BBA_Y3_Q45', 'G', 'Data Analytics & Business Intelligence', 7),
('BBA_Y3_Q45_H', 'BBA_Y3_Q45', 'H', 'International Business', 8),
('BBA_Y3_Q45_I', 'BBA_Y3_Q45', 'I', 'Digital Marketing & E-commerce', 9),
('BBA_Y3_Q45_J', 'BBA_Y3_Q45', 'J', 'Organizational Behavior', 10),
('BBA_Y3_Q45_K', 'BBA_Y3_Q45', 'K', 'Consumer Behavior', 11),
('BBA_Y3_Q45_L', 'BBA_Y3_Q45', 'L', 'Financial Markets & Investments', 12),
('BBA_Y3_Q45_M', 'BBA_Y3_Q45', 'M', 'Project Management', 13),
('BBA_Y3_Q45_N', 'BBA_Y3_Q45', 'N', 'Sales & Business Development', 14),
('BBA_Y3_Q45_O', 'BBA_Y3_Q45', 'O', 'None particularly stand out', 15)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 9: EXTRACURRICULAR ACTIVITIES (Multi-select)
-- =====================================================

-- Q46: Extracurricular Activities (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BBA_Y3_Q46', 'academic', 'BBA', 3, 'Extracurricular Activities', 'What extracurricular activities have you been involved in? (Select all that apply)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BBA_Y3_Q46_A', 'BBA_Y3_Q46', 'A', 'Sports (team/individual)', 1),
('BBA_Y3_Q46_B', 'BBA_Y3_Q46', 'B', 'Cultural events (dance, music, drama)', 2),
('BBA_Y3_Q46_C', 'BBA_Y3_Q46', 'C', 'Debating/Public Speaking', 3),
('BBA_Y3_Q46_D', 'BBA_Y3_Q46', 'D', 'Writing/Content Creation', 4),
('BBA_Y3_Q46_E', 'BBA_Y3_Q46', 'E', 'Technical clubs (coding, data science)', 5),
('BBA_Y3_Q46_F', 'BBA_Y3_Q46', 'F', 'Business competitions (case studies, hackathons)', 6),
('BBA_Y3_Q46_G', 'BBA_Y3_Q46', 'G', 'Social service/Volunteering', 7),
('BBA_Y3_Q46_H', 'BBA_Y3_Q46', 'H', 'Student government/Council', 8),
('BBA_Y3_Q46_I', 'BBA_Y3_Q46', 'I', 'Internships/Projects', 9),
('BBA_Y3_Q46_J', 'BBA_Y3_Q46', 'J', 'Freelancing/Part-time work', 10),
('BBA_Y3_Q46_K', 'BBA_Y3_Q46', 'K', 'None significant', 11)
ON CONFLICT (option_id) DO NOTHING;

