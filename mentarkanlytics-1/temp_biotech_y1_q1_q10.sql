DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y1_Q%' AND branch = 'BSC' AND year = 1;

-- =====================================================
-- SECTION A â€” PSYCHOLOGICAL MAPPING (Q1â€“Q18)
-- =====================================================

-- Q1: Biological topic with unfamiliar terms (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q1', NULL, 'BSC', 1, 'Psychological Mapping', 'You are introduced to a biological topic involving many unfamiliar terms and pathways. What do you do first? (Select up to 2)', 1)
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

-- Q4: Multiple lab assignments (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q4', NULL, 'BSC', 1, 'Psychological Mapping', 'When facing multiple lab assignments simultaneously, you typically: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q4_A', 'BSC_BIO_Y1_Q4', 'A', 'Prioritize and plan systematically', 1),
('BSC_BIO_Y1_Q4_B', 'BSC_BIO_Y1_Q4', 'B', 'Work on whatever feels urgent', 2),
('BSC_BIO_Y1_Q4_C', 'BSC_BIO_Y1_Q4', 'C', 'Feel overwhelmed and paralyzed', 3),
('BSC_BIO_Y1_Q4_D', 'BSC_BIO_Y1_Q4', 'D', 'Avoid thinking about them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Biological concepts feel abstract
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q5', NULL, 'BSC', 1, 'Psychological Mapping', 'When biological concepts feel abstract and disconnected, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q5_A', 'BSC_BIO_Y1_Q5', 'A', 'Seek connections and examples', 1),
('BSC_BIO_Y1_Q5_B', 'BSC_BIO_Y1_Q5', 'B', 'Continue reading hoping it clicks', 2),
('BSC_BIO_Y1_Q5_C', 'BSC_BIO_Y1_Q5', 'C', 'Feel mentally fatigued', 3),
('BSC_BIO_Y1_Q5_D', 'BSC_BIO_Y1_Q5', 'D', 'Skip to easier material', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Lab results differ from expected
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q6', NULL, 'BSC', 1, 'Psychological Mapping', 'When lab results differ from expected but seem logical, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q6_A', 'BSC_BIO_Y1_Q6', 'A', 'Investigate and understand why', 1),
('BSC_BIO_Y1_Q6_B', 'BSC_BIO_Y1_Q6', 'B', 'Note it and move on', 2),
('BSC_BIO_Y1_Q6_C', 'BSC_BIO_Y1_Q6', 'C', 'Feel confused', 3),
('BSC_BIO_Y1_Q6_D', 'BSC_BIO_Y1_Q6', 'D', 'Assume it is wrong', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q18: Continue with remaining psychological questions (Q7-Q18)
-- Q7: When biological systems seem complex
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q7', NULL, 'BSC', 1, 'Psychological Mapping', 'When biological systems seem complex, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q7_A', 'BSC_BIO_Y1_Q7', 'A', 'Break down into components', 1),
('BSC_BIO_Y1_Q7_B', 'BSC_BIO_Y1_Q7', 'B', 'Look for patterns', 2),
('BSC_BIO_Y1_Q7_C', 'BSC_BIO_Y1_Q7', 'C', 'Feel overwhelmed', 3),
('BSC_BIO_Y1_Q7_D', 'BSC_BIO_Y1_Q7', 'D', 'Memorize key points', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: When learning new lab techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q8', NULL, 'BSC', 1, 'Psychological Mapping', 'When learning new lab techniques, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q8_A', 'BSC_BIO_Y1_Q8', 'A', 'Understand the principles first', 1),
('BSC_BIO_Y1_Q8_B', 'BSC_BIO_Y1_Q8', 'B', 'Practice hands-on', 2),
('BSC_BIO_Y1_Q8_C', 'BSC_BIO_Y1_Q8', 'C', 'Follow instructions step-by-step', 3),
('BSC_BIO_Y1_Q8_D', 'BSC_BIO_Y1_Q8', 'D', 'Memorize the procedure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: When biological terminology is overwhelming
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q9', NULL, 'BSC', 1, 'Psychological Mapping', 'When biological terminology is overwhelming, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q9_A', 'BSC_BIO_Y1_Q9', 'A', 'Build vocabulary gradually with context', 1),
('BSC_BIO_Y1_Q9_B', 'BSC_BIO_Y1_Q9', 'B', 'Create flashcards', 2),
('BSC_BIO_Y1_Q9_C', 'BSC_BIO_Y1_Q9', 'C', 'Feel discouraged', 3),
('BSC_BIO_Y1_Q9_D', 'BSC_BIO_Y1_Q9', 'D', 'Skip terminology and focus on concepts', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: When experiments fail
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q10', NULL, 'BSC', 1, 'Psychological Mapping', 'When experiments fail or give unexpected results, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q10_A', 'BSC_BIO_Y1_Q10', 'A', 'Analyze what went wrong', 1),
('BSC_BIO_Y1_Q10_B', 'BSC_BIO_Y1_Q10', 'B', 'Try again with adjustments', 2),
('BSC_BIO_Y1_Q10_C', 'BSC_BIO_Y1_Q10', 'C', 'Feel frustrated', 3),
('BSC_BIO_Y1_Q10_D', 'BSC_BIO_Y1_Q10', 'D', 'Give up and move on', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: When studying biological processes
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q11', NULL, 'BSC', 1, 'Psychological Mapping', 'When studying biological processes, you prefer:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q11_A', 'BSC_BIO_Y1_Q11', 'A', 'Understanding mechanisms and interactions', 1),
('BSC_BIO_Y1_Q11_B', 'BSC_BIO_Y1_Q11', 'B', 'Visualizing through diagrams', 2),
('BSC_BIO_Y1_Q11_C', 'BSC_BIO_Y1_Q11', 'C', 'Memorizing key steps', 3),
('BSC_BIO_Y1_Q11_D', 'BSC_BIO_Y1_Q11', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: When lab work is repetitive
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q12', NULL, 'BSC', 1, 'Psychological Mapping', 'When lab work is repetitive, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q12_A', 'BSC_BIO_Y1_Q12', 'A', 'Find patterns and improve efficiency', 1),
('BSC_BIO_Y1_Q12_B', 'BSC_BIO_Y1_Q12', 'B', 'Stay focused and complete tasks', 2),
('BSC_BIO_Y1_Q12_C', 'BSC_BIO_Y1_Q12', 'C', 'Feel bored and lose focus', 3),
('BSC_BIO_Y1_Q12_D', 'BSC_BIO_Y1_Q12', 'D', 'Rush through to finish', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: When biological concepts conflict
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q13', NULL, 'BSC', 1, 'Psychological Mapping', 'When biological concepts seem to conflict, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q13_A', 'BSC_BIO_Y1_Q13', 'A', 'Seek to understand the context', 1),
('BSC_BIO_Y1_Q13_B', 'BSC_BIO_Y1_Q13', 'B', 'Ask for clarification', 2),
('BSC_BIO_Y1_Q13_C', 'BSC_BIO_Y1_Q13', 'C', 'Feel confused', 3),
('BSC_BIO_Y1_Q13_D', 'BSC_BIO_Y1_Q13', 'D', 'Accept both as valid', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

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

-- Q15: When commitments increase
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q15', NULL, 'BSC', 1, 'Psychological Mapping', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q15_A', 'BSC_BIO_Y1_Q15', 'A', 'Energized', 1),
('BSC_BIO_Y1_Q15_B', 'BSC_BIO_Y1_Q15', 'B', 'Alert', 2),
