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
('BSC_BIO_Y1_Q15_C', 'BSC_BIO_Y1_Q15', 'C', 'Stressed', 3),
('BSC_BIO_Y1_Q15_D', 'BSC_BIO_Y1_Q15', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q16', NULL, 'BSC', 1, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q16_A', 'BSC_BIO_Y1_Q16', 'A', 'Motivated', 1),
('BSC_BIO_Y1_Q16_B', 'BSC_BIO_Y1_Q16', 'B', 'Neutral', 2),
('BSC_BIO_Y1_Q16_C', 'BSC_BIO_Y1_Q16', 'C', 'Pressured', 3),
('BSC_BIO_Y1_Q16_D', 'BSC_BIO_Y1_Q16', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Under exam pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q17', NULL, 'BSC', 1, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q17_A', 'BSC_BIO_Y1_Q17', 'A', 'Sharper', 1),
('BSC_BIO_Y1_Q17_B', 'BSC_BIO_Y1_Q17', 'B', 'Slightly unstable', 2),
('BSC_BIO_Y1_Q17_C', 'BSC_BIO_Y1_Q17', 'C', 'Disorganized', 3),
('BSC_BIO_Y1_Q17_D', 'BSC_BIO_Y1_Q17', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Confidence across semester
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q18', NULL, 'BSC', 1, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q18_A', 'BSC_BIO_Y1_Q18', 'A', 'Stable', 1),
('BSC_BIO_Y1_Q18_B', 'BSC_BIO_Y1_Q18', 'B', 'Gradually improving', 2),
('BSC_BIO_Y1_Q18_C', 'BSC_BIO_Y1_Q18', 'C', 'Fluctuating', 3),
('BSC_BIO_Y1_Q18_D', 'BSC_BIO_Y1_Q18', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B â€” ACADEMIC / SUBJECT-BASED (Q19â€“Q35)
-- =====================================================

-- Q19: Learning cell structure and function (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q19', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning cell structure and function, you understand best when: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q19_A', 'BSC_BIO_Y1_Q19', 'A', 'You relate structure to biological role', 1),
('BSC_BIO_Y1_Q19_B', 'BSC_BIO_Y1_Q19', 'B', 'You study labeled diagrams', 2),
('BSC_BIO_Y1_Q19_C', 'BSC_BIO_Y1_Q19', 'C', 'You memorize terminology', 3),
('BSC_BIO_Y1_Q19_D', 'BSC_BIO_Y1_Q19', 'D', 'You revise repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Two biochemical processes seem similar
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q20', 'academic', 'BSC', 1, 'Academic Biotechnology', 'If two biochemical processes seem similar, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q20_A', 'BSC_BIO_Y1_Q20', 'A', 'Compare inputs, outputs, and regulation', 1),
('BSC_BIO_Y1_Q20_B', 'BSC_BIO_Y1_Q20', 'B', 'Remember textbook differences', 2),
('BSC_BIO_Y1_Q20_C', 'BSC_BIO_Y1_Q20', 'C', 'Feel confused', 3),
('BSC_BIO_Y1_Q20_D', 'BSC_BIO_Y1_Q20', 'D', 'Ignore the distinction', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;


