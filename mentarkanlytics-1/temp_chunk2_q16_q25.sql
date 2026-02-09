('BSC_BIO_Y1_Q27_D', 'BSC_BIO_Y1_Q27', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Introductory microbiology (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q28', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning introductory microbiology, you understand it through: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q28_A', 'BSC_BIO_Y1_Q28', 'A', 'Understanding microbial roles and interactions', 1),
('BSC_BIO_Y1_Q28_B', 'BSC_BIO_Y1_Q28', 'B', 'Seeing examples and cultures', 2),
('BSC_BIO_Y1_Q28_C', 'BSC_BIO_Y1_Q28', 'C', 'Memorizing microbial names and characteristics', 3),
('BSC_BIO_Y1_Q28_D', 'BSC_BIO_Y1_Q28', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Biological pathways
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q29', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning biological pathways, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q29_A', 'BSC_BIO_Y1_Q29', 'A', 'Tracing step-by-step with understanding', 1),
('BSC_BIO_Y1_Q29_B', 'BSC_BIO_Y1_Q29', 'B', 'Following pathway diagrams', 2),
('BSC_BIO_Y1_Q29_C', 'BSC_BIO_Y1_Q29', 'C', 'Memorizing pathway steps', 3),
('BSC_BIO_Y1_Q29_D', 'BSC_BIO_Y1_Q29', 'D', 'Focusing on exam pathways', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Lab safety and protocols
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q30', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning lab safety and protocols, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q30_A', 'BSC_BIO_Y1_Q30', 'A', 'Understand the reasoning behind protocols', 1),
('BSC_BIO_Y1_Q30_B', 'BSC_BIO_Y1_Q30', 'B', 'Follow procedures step by step', 2),
('BSC_BIO_Y1_Q30_C', 'BSC_BIO_Y1_Q30', 'C', 'Memorize safety rules', 3),
('BSC_BIO_Y1_Q30_D', 'BSC_BIO_Y1_Q30', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: Biological molecules
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q31', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological molecules, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q31_A', 'BSC_BIO_Y1_Q31', 'A', 'Understanding their structure-function relationships', 1),
('BSC_BIO_Y1_Q31_B', 'BSC_BIO_Y1_Q31', 'B', 'Seeing molecular models and diagrams', 2),
('BSC_BIO_Y1_Q31_C', 'BSC_BIO_Y1_Q31', 'C', 'Memorizing molecular names and structures', 3),
('BSC_BIO_Y1_Q31_D', 'BSC_BIO_Y1_Q31', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Cell division
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q32', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about cell division, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q32_A', 'BSC_BIO_Y1_Q32', 'A', 'Understanding the purpose and stages', 1),
('BSC_BIO_Y1_Q32_B', 'BSC_BIO_Y1_Q32', 'B', 'Following stage-by-stage diagrams', 2),
('BSC_BIO_Y1_Q32_C', 'BSC_BIO_Y1_Q32', 'C', 'Memorizing stage names', 3),
('BSC_BIO_Y1_Q32_D', 'BSC_BIO_Y1_Q32', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Biological systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q33', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological systems, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q33_A', 'BSC_BIO_Y1_Q33', 'A', 'Understanding how components interact', 1),
('BSC_BIO_Y1_Q33_B', 'BSC_BIO_Y1_Q33', 'B', 'Seeing system diagrams', 2),
('BSC_BIO_Y1_Q33_C', 'BSC_BIO_Y1_Q33', 'C', 'Memorizing system components', 3),
('BSC_BIO_Y1_Q33_D', 'BSC_BIO_Y1_Q33', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Lab techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q34', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning lab techniques, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q34_A', 'BSC_BIO_Y1_Q34', 'A', 'Understanding the principles behind techniques', 1),
('BSC_BIO_Y1_Q34_B', 'BSC_BIO_Y1_Q34', 'B', 'Following procedures step by step', 2),
('BSC_BIO_Y1_Q34_C', 'BSC_BIO_Y1_Q34', 'C', 'Memorizing technique steps', 3),
('BSC_BIO_Y1_Q34_D', 'BSC_BIO_Y1_Q34', 'D', 'Focusing on exam procedures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Overall Year 1 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q35', 'academic', 'BSC', 1, 'Academic Biotechnology', 'At this stage, your understanding of biotechnology feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q35_A', 'BSC_BIO_Y1_Q35', 'A', 'Increasingly systematic and connected', 1),
('BSC_BIO_Y1_Q35_B', 'BSC_BIO_Y1_Q35', 'B', 'Somewhat connected through examples', 2),
('BSC_BIO_Y1_Q35_C', 'BSC_BIO_Y1_Q35', 'C', 'Fragmented and memorization-based', 3),
('BSC_BIO_Y1_Q35_D', 'BSC_BIO_Y1_Q35', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C â€” FINANCIAL / SOCIAL / CULTURAL (Q36â€“Q40)
