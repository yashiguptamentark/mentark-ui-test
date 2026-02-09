('BSC_BIO_Y1_Q16', NULL, 'BSC', 1, 'Psychological Mapping', 'When comparing yourself with peers, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q16_A', 'BSC_BIO_Y1_Q16', 'A', 'Motivated', 1),
('BSC_BIO_Y1_Q16_B', 'BSC_BIO_Y1_Q16', 'B', 'Neutral', 2),
('BSC_BIO_Y1_Q16_C', 'BSC_BIO_Y1_Q16', 'C', 'Pressured', 3),
('BSC_BIO_Y1_Q16_D', 'BSC_BIO_Y1_Q16', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q17', NULL, 'BSC', 1, 'Psychological Mapping', 'Under exam pressure, your thinking becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q17_A', 'BSC_BIO_Y1_Q17', 'A', 'Sharper', 1),
('BSC_BIO_Y1_Q17_B', 'BSC_BIO_Y1_Q17', 'B', 'Slightly unstable', 2),
('BSC_BIO_Y1_Q17_C', 'BSC_BIO_Y1_Q17', 'C', 'Disorganized', 3),
('BSC_BIO_Y1_Q17_D', 'BSC_BIO_Y1_Q17', 'D', 'Blank', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q18', NULL, 'BSC', 1, 'Psychological Mapping', 'Your confidence across the semester feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q18_A', 'BSC_BIO_Y1_Q18', 'A', 'Stable', 1),
('BSC_BIO_Y1_Q18_B', 'BSC_BIO_Y1_Q18', 'B', 'Gradually improving', 2),
('BSC_BIO_Y1_Q18_C', 'BSC_BIO_Y1_Q18', 'C', 'Fluctuating', 3),
('BSC_BIO_Y1_Q18_D', 'BSC_BIO_Y1_Q18', 'D', 'Fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q19', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning cell structure and function, you understand best when: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q19_A', 'BSC_BIO_Y1_Q19', 'A', 'You relate structure to biological role', 1),
('BSC_BIO_Y1_Q19_B', 'BSC_BIO_Y1_Q19', 'B', 'You study labeled diagrams', 2),
('BSC_BIO_Y1_Q19_C', 'BSC_BIO_Y1_Q19', 'C', 'You memorize terminology', 3),
('BSC_BIO_Y1_Q19_D', 'BSC_BIO_Y1_Q19', 'D', 'You revise repeatedly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q20', 'academic', 'BSC', 1, 'Academic Biotechnology', 'If two biochemical processes seem similar, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q20_A', 'BSC_BIO_Y1_Q20', 'A', 'Compare inputs, outputs, and regulation', 1),
('BSC_BIO_Y1_Q20_B', 'BSC_BIO_Y1_Q20', 'B', 'Remember textbook differences', 2),
('BSC_BIO_Y1_Q20_C', 'BSC_BIO_Y1_Q20', 'C', 'Feel confused', 3),
('BSC_BIO_Y1_Q20_D', 'BSC_BIO_Y1_Q20', 'D', 'Ignore the distinction', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q21', 'academic', 'BSC', 1, 'Academic Biotechnology', 'Lab observations make more sense to you when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q21_A', 'BSC_BIO_Y1_Q21', 'A', 'You understand the underlying theory', 1),
('BSC_BIO_Y1_Q21_B', 'BSC_BIO_Y1_Q21', 'B', 'You follow procedures carefully', 2),
('BSC_BIO_Y1_Q21_C', 'BSC_BIO_Y1_Q21', 'C', 'You memorize expected results', 3),
('BSC_BIO_Y1_Q21_D', 'BSC_BIO_Y1_Q21', 'D', 'You revise before practical exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q22', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about enzymes, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q22_A', 'BSC_BIO_Y1_Q22', 'A', 'Understanding their role in biological processes', 1),
('BSC_BIO_Y1_Q22_B', 'BSC_BIO_Y1_Q22', 'B', 'Seeing examples and diagrams', 2),
('BSC_BIO_Y1_Q22_C', 'BSC_BIO_Y1_Q22', 'C', 'Memorizing enzyme names and functions', 3),
('BSC_BIO_Y1_Q22_D', 'BSC_BIO_Y1_Q22', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q23', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning about metabolism, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q23_A', 'BSC_BIO_Y1_Q23', 'A', 'Understanding energy flow and pathways', 1),
('BSC_BIO_Y1_Q23_B', 'BSC_BIO_Y1_Q23', 'B', 'Following step-by-step processes', 2),
('BSC_BIO_Y1_Q23_C', 'BSC_BIO_Y1_Q23', 'C', 'Memorizing pathway names', 3),
('BSC_BIO_Y1_Q23_D', 'BSC_BIO_Y1_Q23', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q24', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When using microscopy, you understand what you see through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q24_A', 'BSC_BIO_Y1_Q24', 'A', 'Relating observations to biological structures', 1),
('BSC_BIO_Y1_Q24_B', 'BSC_BIO_Y1_Q24', 'B', 'Comparing with reference images', 2),
('BSC_BIO_Y1_Q24_C', 'BSC_BIO_Y1_Q24', 'C', 'Memorizing what structures look like', 3),
('BSC_BIO_Y1_Q24_D', 'BSC_BIO_Y1_Q24', 'D', 'Focusing on exam images', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q25', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When interpreting lab results, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q25_A', 'BSC_BIO_Y1_Q25', 'A', 'Connect results to theoretical expectations', 1),
('BSC_BIO_Y1_Q25_B', 'BSC_BIO_Y1_Q25', 'B', 'Compare with expected outcomes', 2),
('BSC_BIO_Y1_Q25_C', 'BSC_BIO_Y1_Q25', 'C', 'Memorize typical results', 3),
('BSC_BIO_Y1_Q25_D', 'BSC_BIO_Y1_Q25', 'D', 'Focus on exam patterns', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q26', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When developing observation skills in labs, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q26_A', 'BSC_BIO_Y1_Q26', 'A', 'Understand what to look for and why', 1),
('BSC_BIO_Y1_Q26_B', 'BSC_BIO_Y1_Q26', 'B', 'Follow observation checklists', 2),
('BSC_BIO_Y1_Q26_C', 'BSC_BIO_Y1_Q26', 'C', 'Memorize what you should see', 3),
('BSC_BIO_Y1_Q26_D', 'BSC_BIO_Y1_Q26', 'D', 'Focus on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q27', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning basic biochemistry, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q27_A', 'BSC_BIO_Y1_Q27', 'A', 'Understanding molecular interactions', 1),
('BSC_BIO_Y1_Q27_B', 'BSC_BIO_Y1_Q27', 'B', 'Seeing chemical structures and reactions', 2),
('BSC_BIO_Y1_Q27_C', 'BSC_BIO_Y1_Q27', 'C', 'Memorizing formulas and structures', 3),
('BSC_BIO_Y1_Q27_D', 'BSC_BIO_Y1_Q27', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q28', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning introductory microbiology, you understand it through: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q28_A', 'BSC_BIO_Y1_Q28', 'A', 'Understanding microbial roles and interactions', 1),
('BSC_BIO_Y1_Q28_B', 'BSC_BIO_Y1_Q28', 'B', 'Seeing examples and cultures', 2),
('BSC_BIO_Y1_Q28_C', 'BSC_BIO_Y1_Q28', 'C', 'Memorizing microbial names and characteristics', 3),
('BSC_BIO_Y1_Q28_D', 'BSC_BIO_Y1_Q28', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q29', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning biological pathways, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q29_A', 'BSC_BIO_Y1_Q29', 'A', 'Tracing step-by-step with understanding', 1),
('BSC_BIO_Y1_Q29_B', 'BSC_BIO_Y1_Q29', 'B', 'Following pathway diagrams', 2),
('BSC_BIO_Y1_Q29_C', 'BSC_BIO_Y1_Q29', 'C', 'Memorizing pathway steps', 3),
('BSC_BIO_Y1_Q29_D', 'BSC_BIO_Y1_Q29', 'D', 'Focusing on exam pathways', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
('BSC_BIO_Y1_Q30', 'academic', 'BSC', 1, 'Academic Biotechnology', 'When learning lab safety and protocols, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;
INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q30_A', 'BSC_BIO_Y1_Q30', 'A', 'Understand the reasoning behind protocols', 1),
('BSC_BIO_Y1_Q30_B', 'BSC_BIO_Y1_Q30', 'B', 'Follow procedures step by step', 2),
('BSC_BIO_Y1_Q30_C', 'BSC_BIO_Y1_Q30', 'C', 'Memorize safety rules', 3),
('BSC_BIO_Y1_Q30_D', 'BSC_BIO_Y1_Q30', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
