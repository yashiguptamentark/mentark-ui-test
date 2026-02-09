-- =====================================================
-- MIGRATION 103: Add B.Sc Biology Year 3 Questions Q41-Q45
-- Adds 5 new questions to reach 45 total questions
-- Includes multi-select questions for better signal mapping
-- =====================================================
-- 
-- This migration adds:
-- - 5 new B.Sc Biology Year 3 questions (BSC_BIO_Y3_Q41 to BSC_BIO_Y3_Q45)
-- - Q41: Multi-select (up to 3) - Career path interests
-- - Q42-Q45: Single-select questions for decision clarity
-- - Year = 3 for all questions
-- - Branch = 'BSC_BIO' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- Q41: Career Path Interests (Multi-select, up to 3)
-- =====================================================
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q41', 'academic', 'BSC_BIO', 3, 'Career Decision', 'Which career paths interest you most? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q41_A', 'BSC_BIO_Y3_Q41', 'A', 'Research Scientist (PhD path)', 1),
('BSC_BIO_Y3_Q41_B', 'BSC_BIO_Y3_Q41', 'B', 'Industry R&D (Pharma/Biotech)', 2),
('BSC_BIO_Y3_Q41_C', 'BSC_BIO_Y3_Q41', 'C', 'Bioinformatics/Data Science', 3),
('BSC_BIO_Y3_Q41_D', 'BSC_BIO_Y3_Q41', 'D', 'Teaching/Academia', 4),
('BSC_BIO_Y3_Q41_E', 'BSC_BIO_Y3_Q41', 'E', 'Clinical Research/Regulatory Affairs', 5),
('BSC_BIO_Y3_Q41_F', 'BSC_BIO_Y3_Q41', 'F', 'Entrepreneurship/Biotech Startup', 6),
('BSC_BIO_Y3_Q41_G', 'BSC_BIO_Y3_Q41', 'G', 'Not sure yet', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- Q42: Competitive Exam Preparation Status
-- =====================================================
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q42', 'academic', 'BSC_BIO', 3, 'Competitive Exams', 'How is your GATE Life Sciences or CSIR-NET preparation going?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q42_A', 'BSC_BIO_Y3_Q42', 'A', 'Started early, consistent preparation', 1),
('BSC_BIO_Y3_Q42_B', 'BSC_BIO_Y3_Q42', 'B', 'Started recently, building momentum', 2),
('BSC_BIO_Y3_Q42_C', 'BSC_BIO_Y3_Q42', 'C', 'Planning to start soon', 3),
('BSC_BIO_Y3_Q42_D', 'BSC_BIO_Y3_Q42', 'D', 'Not considering competitive exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- Q43: Financial Support for Postgraduate Studies
-- =====================================================
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q43', NULL, 'BSC_BIO', 3, 'Financial Reality', 'What is your family''s financial situation regarding postgraduate studies?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q43_A', 'BSC_BIO_Y3_Q43', 'A', 'Family can fully support M.Sc/M.Tech', 1),
('BSC_BIO_Y3_Q43_B', 'BSC_BIO_Y3_Q43', 'B', 'Partial support, need scholarships', 2),
('BSC_BIO_Y3_Q43_C', 'BSC_BIO_Y3_Q43', 'C', 'Need to earn income soon', 3),
('BSC_BIO_Y3_Q43_D', 'BSC_BIO_Y3_Q43', 'D', 'Financial constraints are significant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- Q44: Application Portfolio Strength
-- =====================================================
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q44', 'academic', 'BSC_BIO', 3, 'Application Readiness', 'How would you rate your application portfolio (projects, internships, research experience)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q44_A', 'BSC_BIO_Y3_Q44', 'A', 'Strong portfolio with research/internship experience', 1),
('BSC_BIO_Y3_Q44_B', 'BSC_BIO_Y3_Q44', 'B', 'Moderate portfolio, some projects/internships', 2),
('BSC_BIO_Y3_Q44_C', 'BSC_BIO_Y3_Q44', 'C', 'Limited portfolio, need to build more', 3),
('BSC_BIO_Y3_Q44_D', 'BSC_BIO_Y3_Q44', 'D', 'Very minimal portfolio', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- Q45: Decision Confidence Level
-- =====================================================
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q45', NULL, 'BSC_BIO', 3, 'Decision Clarity', 'How confident are you about your post-graduation path?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q45_A', 'BSC_BIO_Y3_Q45', 'A', 'Very confident, clear about next steps', 1),
('BSC_BIO_Y3_Q45_B', 'BSC_BIO_Y3_Q45', 'B', 'Somewhat confident, but have questions', 2),
('BSC_BIO_Y3_Q45_C', 'BSC_BIO_Y3_Q45', 'C', 'Uncertain, exploring options', 3),
('BSC_BIO_Y3_Q45_D', 'BSC_BIO_Y3_Q45', 'D', 'Very uncertain, need guidance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 103 COMPLETE
-- =====================================================
-- B.Sc Biology Year 3 - Now 45 questions total (Q1-Q45)
-- Q41: Multi-select (up to 3) - Career path interests
-- Q42-Q45: Single-select - Decision clarity questions
-- =====================================================






