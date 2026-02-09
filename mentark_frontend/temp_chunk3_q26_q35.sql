-- SECTION C â€” FINANCIAL / SOCIAL / CULTURAL (Q36â€“Q40)
-- =====================================================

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
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q40_A', 'BSC_BIO_Y1_Q40', 'A', 'Manageable', 1),
('BSC_BIO_Y1_Q40_B', 'BSC_BIO_Y1_Q40', 'B', 'Present but controllable', 2),
('BSC_BIO_Y1_Q40_C', 'BSC_BIO_Y1_Q40', 'C', 'Stressful', 3),
('BSC_BIO_Y1_Q40_D', 'BSC_BIO_Y1_Q40', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D â€” INTERESTS & CAREER AWARENESS (Q41â€“Q45)
-- =====================================================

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
