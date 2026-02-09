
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


-- Q36: Unexpected academic expenses
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q36', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q36_A', 'BSC_BIO_Y1_Q36', 'A', 'You manage without major disruption', 1),
('BSC_BIO_Y1_Q36_B', 'BSC_BIO_Y1_Q36', 'B', 'You adjust plans slightly', 2),
('BSC_BIO_Y1_Q36_C', 'BSC_BIO_Y1_Q36', 'C', 'You feel stressed', 3),
('BSC_BIO_Y1_Q36_D', 'BSC_BIO_Y1_Q36', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q37', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q37_A', 'BSC_BIO_Y1_Q37', 'A', 'Easily available', 1),
('BSC_BIO_Y1_Q37_B', 'BSC_BIO_Y1_Q37', 'B', 'Usually available', 2),
('BSC_BIO_Y1_Q37_C', 'BSC_BIO_Y1_Q37', 'C', 'Inconsistent', 3),
('BSC_BIO_Y1_Q37_D', 'BSC_BIO_Y1_Q37', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q38', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q38_A', 'BSC_BIO_Y1_Q38', 'A', 'Rarely', 1),
('BSC_BIO_Y1_Q38_B', 'BSC_BIO_Y1_Q38', 'B', 'Occasionally', 2),
('BSC_BIO_Y1_Q38_C', 'BSC_BIO_Y1_Q38', 'C', 'Frequently', 3),
('BSC_BIO_Y1_Q38_D', 'BSC_BIO_Y1_Q38', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q39', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'Opportunities like workshops or research programs feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q39_A', 'BSC_BIO_Y1_Q39', 'A', 'Easily accessible', 1),
('BSC_BIO_Y1_Q39_B', 'BSC_BIO_Y1_Q39', 'B', 'Occasionally accessible', 2),
('BSC_BIO_Y1_Q39_C', 'BSC_BIO_Y1_Q39', 'C', 'Hard to access', 3),
('BSC_BIO_Y1_Q39_D', 'BSC_BIO_Y1_Q39', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q40', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
