ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q40_A', 'BSC_BIO_Y1_Q40', 'A', 'Manageable', 1),
('BSC_BIO_Y1_Q40_B', 'BSC_BIO_Y1_Q40', 'B', 'Present but controllable', 2),
('BSC_BIO_Y1_Q40_C', 'BSC_BIO_Y1_Q40', 'C', 'Stressful', 3),
('BSC_BIO_Y1_Q40_D', 'BSC_BIO_Y1_Q40', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;


-- Q41: Free time activities (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q41', NULL, 'BSC', 1, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward: (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q41_A', 'BSC_BIO_Y1_Q41', 'A', 'Reading or exploring scientific topics', 1),
('BSC_BIO_Y1_Q41_B', 'BSC_BIO_Y1_Q41', 'B', 'Nature or outdoor activities', 2),
('BSC_BIO_Y1_Q41_C', 'BSC_BIO_Y1_Q41', 'C', 'Entertainment and media', 3),
('BSC_BIO_Y1_Q41_D', 'BSC_BIO_Y1_Q41', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Activity that makes you lose track of time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q42', NULL, 'BSC', 1, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q42_A', 'BSC_BIO_Y1_Q42', 'A', 'Learning or scientific exploration', 1),
('BSC_BIO_Y1_Q42_B', 'BSC_BIO_Y1_Q42', 'B', 'Creative or hands-on activities', 2),
('BSC_BIO_Y1_Q42_C', 'BSC_BIO_Y1_Q42', 'C', 'Games or media', 3),
('BSC_BIO_Y1_Q42_D', 'BSC_BIO_Y1_Q42', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Career interests in biotechnology (Multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q43', NULL, 'BSC', 1, 'Career Awareness', 'Which biotechnology career areas interest you? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q43_A', 'BSC_BIO_Y1_Q43', 'A', 'Research & Development (R&D)', 1),
('BSC_BIO_Y1_Q43_B', 'BSC_BIO_Y1_Q43', 'B', 'Pharmaceutical Industry', 2),
('BSC_BIO_Y1_Q43_C', 'BSC_BIO_Y1_Q43', 'C', 'Agricultural Biotechnology', 3),
('BSC_BIO_Y1_Q43_D', 'BSC_BIO_Y1_Q43', 'D', 'Medical Diagnostics', 4),
('BSC_BIO_Y1_Q43_E', 'BSC_BIO_Y1_Q43', 'E', 'Environmental Biotechnology', 5),
('BSC_BIO_Y1_Q43_F', 'BSC_BIO_Y1_Q43', 'F', 'Teaching & Education', 6),
('BSC_BIO_Y1_Q43_G', 'BSC_BIO_Y1_Q43', 'G', 'Not sure yet', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Research vs industry preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q44', NULL, 'BSC', 1, 'Career Awareness', 'When thinking about your future, you are more drawn to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q44_A', 'BSC_BIO_Y1_Q44', 'A', 'Academic research and discovery', 1),
('BSC_BIO_Y1_Q44_B', 'BSC_BIO_Y1_Q44', 'B', 'Industry applications and products', 2),
('BSC_BIO_Y1_Q44_C', 'BSC_BIO_Y1_Q44', 'C', 'Both equally', 3),
('BSC_BIO_Y1_Q44_D', 'BSC_BIO_Y1_Q44', 'D', 'Not sure yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Long-term academic plans
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q45', NULL, 'BSC', 1, 'Career Awareness', 'Your thoughts about pursuing higher studies (M.Sc, PhD) are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q45_A', 'BSC_BIO_Y1_Q45', 'A', 'Very interested, planning for it', 1),
('BSC_BIO_Y1_Q45_B', 'BSC_BIO_Y1_Q45', 'B', 'Considering it, but not sure', 2),
('BSC_BIO_Y1_Q45_C', 'BSC_BIO_Y1_Q45', 'C', 'Not interested, prefer to work', 3),
('BSC_BIO_Y1_Q45_D', 'BSC_BIO_Y1_Q45', 'D', 'Not thinking about it yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;




