('BSC_BIO_Y1_Q31', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological molecules, you understand them through:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q31_A', 'BSC_BIO_Y1_Q31', 'A', 'Understanding their structure-function relationships', 1),
('BSC_BIO_Y1_Q31_B', 'BSC_BIO_Y1_Q31', 'B', 'Seeing molecular models and diagrams', 2),
('BSC_BIO_Y1_Q31_C', 'BSC_BIO_Y1_Q31', 'C', 'Memorizing molecular names and structures', 3),
('BSC_BIO_Y1_Q31_D', 'BSC_BIO_Y1_Q31', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q32', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about cell division, you understand it through:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q32_A', 'BSC_BIO_Y1_Q32', 'A', 'Understanding the purpose and stages', 1),
('BSC_BIO_Y1_Q32_B', 'BSC_BIO_Y1_Q32', 'B', 'Following stage-by-stage diagrams', 2),
('BSC_BIO_Y1_Q32_C', 'BSC_BIO_Y1_Q32', 'C', 'Memorizing stage names', 3),
('BSC_BIO_Y1_Q32_D', 'BSC_BIO_Y1_Q32', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q33', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about biological systems, you understand them through:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q33_A', 'BSC_BIO_Y1_Q33', 'A', 'Understanding how components interact', 1),
('BSC_BIO_Y1_Q33_B', 'BSC_BIO_Y1_Q33', 'B', 'Seeing system diagrams', 2),
('BSC_BIO_Y1_Q33_C', 'BSC_BIO_Y1_Q33', 'C', 'Memorizing system components', 3),
('BSC_BIO_Y1_Q33_D', 'BSC_BIO_Y1_Q33', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q34', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning lab techniques, you understand them through:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q34_A', 'BSC_BIO_Y1_Q34', 'A', 'Understanding the principles behind techniques', 1),
('BSC_BIO_Y1_Q34_B', 'BSC_BIO_Y1_Q34', 'B', 'Following procedures step by step', 2),
('BSC_BIO_Y1_Q34_C', 'BSC_BIO_Y1_Q34', 'C', 'Memorizing technique steps', 3),
('BSC_BIO_Y1_Q34_D', 'BSC_BIO_Y1_Q34', 'D', 'Focusing on exam procedures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q35', 'academic', 'BSC', 1, 'Academic Biotechnology', 'At this stage, your understanding of biotechnology feels:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q35_A', 'BSC_BIO_Y1_Q35', 'A', 'Increasingly systematic and connected', 1),
('BSC_BIO_Y1_Q35_B', 'BSC_BIO_Y1_Q35', 'B', 'Somewhat connected through examples', 2),
('BSC_BIO_Y1_Q35_C', 'BSC_BIO_Y1_Q35', 'C', 'Fragmented and memorization-based', 3),
('BSC_BIO_Y1_Q35_D', 'BSC_BIO_Y1_Q35', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q36', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q36_A', 'BSC_BIO_Y1_Q36', 'A', 'You manage without major disruption', 1),
('BSC_BIO_Y1_Q36_B', 'BSC_BIO_Y1_Q36', 'B', 'You adjust plans slightly', 2),
('BSC_BIO_Y1_Q36_C', 'BSC_BIO_Y1_Q36', 'C', 'You feel stressed', 3),
('BSC_BIO_Y1_Q36_D', 'BSC_BIO_Y1_Q36', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q37', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q37_A', 'BSC_BIO_Y1_Q37', 'A', 'Easily available', 1),
('BSC_BIO_Y1_Q37_B', 'BSC_BIO_Y1_Q37', 'B', 'Usually available', 2),
('BSC_BIO_Y1_Q37_C', 'BSC_BIO_Y1_Q37', 'C', 'Inconsistent', 3),
('BSC_BIO_Y1_Q37_D', 'BSC_BIO_Y1_Q37', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q38', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q38_A', 'BSC_BIO_Y1_Q38', 'A', 'Rarely', 1),
('BSC_BIO_Y1_Q38_B', 'BSC_BIO_Y1_Q38', 'B', 'Occasionally', 2),
('BSC_BIO_Y1_Q38_C', 'BSC_BIO_Y1_Q38', 'C', 'Frequently', 3),
('BSC_BIO_Y1_Q38_D', 'BSC_BIO_Y1_Q38', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q39', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'Opportunities like workshops or research programs feel:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q39_A', 'BSC_BIO_Y1_Q39', 'A', 'Easily accessible', 1),
('BSC_BIO_Y1_Q39_B', 'BSC_BIO_Y1_Q39', 'B', 'Occasionally accessible', 2),
('BSC_BIO_Y1_Q39_C', 'BSC_BIO_Y1_Q39', 'C', 'Hard to access', 3),
('BSC_BIO_Y1_Q39_D', 'BSC_BIO_Y1_Q39', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q40', NULL, 'BSC', 1, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q40_A', 'BSC_BIO_Y1_Q40', 'A', 'Manageable', 1),
('BSC_BIO_Y1_Q40_B', 'BSC_BIO_Y1_Q40', 'B', 'Present but controllable', 2),
('BSC_BIO_Y1_Q40_C', 'BSC_BIO_Y1_Q40', 'C', 'Stressful', 3),
('BSC_BIO_Y1_Q40_D', 'BSC_BIO_Y1_Q40', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q41', NULL, 'BSC', 1, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward: (Select up to 2)', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q41_A', 'BSC_BIO_Y1_Q41', 'A', 'Reading or exploring scientific topics', 1),
('BSC_BIO_Y1_Q41_B', 'BSC_BIO_Y1_Q41', 'B', 'Nature or outdoor activities', 2),
('BSC_BIO_Y1_Q41_C', 'BSC_BIO_Y1_Q41', 'C', 'Entertainment and media', 3),
('BSC_BIO_Y1_Q41_D', 'BSC_BIO_Y1_Q41', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q42', NULL, 'BSC', 1, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q42_A', 'BSC_BIO_Y1_Q42', 'A', 'Learning or scientific exploration', 1),
('BSC_BIO_Y1_Q42_B', 'BSC_BIO_Y1_Q42', 'B', 'Creative or hands-on activities', 2),
('BSC_BIO_Y1_Q42_C', 'BSC_BIO_Y1_Q42', 'C', 'Games or media', 3),
('BSC_BIO_Y1_Q42_D', 'BSC_BIO_Y1_Q42', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q43', NULL, 'BSC', 1, 'Career Awareness', 'Which biotechnology career areas interest you? (Select up to 3)', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q43_A', 'BSC_BIO_Y1_Q43', 'A', 'Research & Development (R&D)', 1),
('BSC_BIO_Y1_Q43_B', 'BSC_BIO_Y1_Q43', 'B', 'Pharmaceutical Industry', 2),
('BSC_BIO_Y1_Q43_C', 'BSC_BIO_Y1_Q43', 'C', 'Agricultural Biotechnology', 3),
('BSC_BIO_Y1_Q43_D', 'BSC_BIO_Y1_Q43', 'D', 'Medical Diagnostics', 4),
('BSC_BIO_Y1_Q43_E', 'BSC_BIO_Y1_Q43', 'E', 'Environmental Biotechnology', 5),
('BSC_BIO_Y1_Q43_F', 'BSC_BIO_Y1_Q43', 'F', 'Teaching & Education', 6),
('BSC_BIO_Y1_Q43_G', 'BSC_BIO_Y1_Q43', 'G', 'Not sure yet', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q44', NULL, 'BSC', 1, 'Career Awareness', 'When thinking about your future, you are more drawn to:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q44_A', 'BSC_BIO_Y1_Q44', 'A', 'Academic research and discovery', 1),
('BSC_BIO_Y1_Q44_B', 'BSC_BIO_Y1_Q44', 'B', 'Industry applications and products', 2),
('BSC_BIO_Y1_Q44_C', 'BSC_BIO_Y1_Q44', 'C', 'Both equally', 3),
('BSC_BIO_Y1_Q44_D', 'BSC_BIO_Y1_Q44', 'D', 'Not sure yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q45', NULL, 'BSC', 1, 'Career Awareness', 'Your thoughts about pursuing higher studies (M.Sc, PhD) are:', 1)
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q45_A', 'BSC_BIO_Y1_Q45', 'A', 'Very interested, planning for it', 1),
('BSC_BIO_Y1_Q45_B', 'BSC_BIO_Y1_Q45', 'B', 'Considering it, but not sure', 2),
('BSC_BIO_Y1_Q45_C', 'BSC_BIO_Y1_Q45', 'C', 'Not interested, prefer to work', 3),
('BSC_BIO_Y1_Q45_D', 'BSC_BIO_Y1_Q45', 'D', 'Not thinking about it yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
