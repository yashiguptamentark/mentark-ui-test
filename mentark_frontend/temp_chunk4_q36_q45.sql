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

-- =====================================================
-- MIGRATION 081 COMPLETE
-- =====================================================
-- B.Sc. Biotechnology Year 1 - 45 questions (Q1-Q45) inserted
-- Multi-select questions: Q1, Q4, Q19, Q28, Q41, Q43
-- =====================================================



