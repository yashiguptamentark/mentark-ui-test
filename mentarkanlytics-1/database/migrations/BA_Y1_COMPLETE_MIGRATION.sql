-- =====================================================
-- BA GENERAL YEAR 1 - COMPLETE MIGRATION
-- =====================================================
-- 
-- This migration includes:
-- 1. Creates ba_y1_analytics table
-- 2. Inserts 36 BA General Year 1 questions
-- 3. Inserts 144 question options (4 per question)
--
-- Run this in Supabase SQL Editor or via MCP
-- =====================================================

-- =====================================================
-- PART 1: CREATE ANALYTICS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS ba_y1_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  responses JSONB NOT NULL,
  analytics JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ba_y1_analytics_user_id ON ba_y1_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_ba_y1_analytics_created_at ON ba_y1_analytics(created_at);

-- Comments
COMMENT ON TABLE ba_y1_analytics IS 'Stores BA General Year 1 analytics results';
COMMENT ON COLUMN ba_y1_analytics.responses IS 'User responses to all 36 questions';
COMMENT ON COLUMN ba_y1_analytics.analytics IS 'Computed analytics output (insight cards, categories, etc.)';

-- =====================================================
-- PART 2: INSERT QUESTIONS AND OPTIONS
-- =====================================================
-- 
-- 36 BA General Year 1 questions across 8 sections
-- 144 options (4 per question)
-- Multi-select questions: Q2, Q34, Q35
-- =====================================================

-- =====================================================
-- SECTION 1: INTEREST DISCOVERY & ORIENTATION (5 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q1', 'analytics', 'BA_GENERAL', 1, 'Interest Discovery & Orientation', 'What drew you to BA General?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q1_A', 'BA_Y1_Q1', 'A', 'Active choice - interested in multiple subjects', 1),
('BA_Y1_Q1_B', 'BA_Y1_Q1', 'B', 'Default option - wasn''t sure what else to choose', 2),
('BA_Y1_Q1_C', 'BA_Y1_Q1', 'C', 'Exploration - want to discover my interests', 3),
('BA_Y1_Q1_D', 'BA_Y1_Q1', 'D', 'Unsure - still questioning my choice', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q2', 'analytics', 'BA_GENERAL', 1, 'Interest Discovery & Orientation', 'Which subjects feel most natural to you so far? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q2_A', 'BA_Y1_Q2', 'A', 'History / Polity / Society', 1),
('BA_Y1_Q2_B', 'BA_Y1_Q2', 'B', 'Literature / Language', 2),
('BA_Y1_Q2_C', 'BA_Y1_Q2', 'C', 'Philosophy / Theory', 3),
('BA_Y1_Q2_D', 'BA_Y1_Q2', 'D', 'Economics / Data', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q3', 'analytics', 'BA_GENERAL', 1, 'Interest Discovery & Orientation', 'What do you think BA General prepares you for?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q3_A', 'BA_Y1_Q3', 'A', 'Multiple career paths - I understand the options', 1),
('BA_Y1_Q3_B', 'BA_Y1_Q3', 'B', 'Some paths - I have a general idea', 2),
('BA_Y1_Q3_C', 'BA_Y1_Q3', 'C', 'Unclear - I''m not sure yet', 3),
('BA_Y1_Q3_D', 'BA_Y1_Q3', 'D', 'Nothing specific - I''m worried', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q4', 'analytics', 'BA_GENERAL', 1, 'Interest Discovery & Orientation', 'Your comfort with ''general'' vs ''specialized'' is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q4_A', 'BA_Y1_Q4', 'A', 'Prefer general - like exploring multiple areas', 1),
('BA_Y1_Q4_B', 'BA_Y1_Q4', 'B', 'Prefer specialized - want to focus deeply', 2),
('BA_Y1_Q4_C', 'BA_Y1_Q4', 'C', 'Balanced - both have value', 3),
('BA_Y1_Q4_D', 'BA_Y1_Q4', 'D', 'Unclear - still figuring it out', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q5', 'analytics', 'BA_GENERAL', 1, 'Interest Discovery & Orientation', 'When you think about your future, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q5_A', 'BA_Y1_Q5', 'A', 'Excited about possibilities', 1),
('BA_Y1_Q5_B', 'BA_Y1_Q5', 'B', 'Curious but uncertain', 2),
('BA_Y1_Q5_C', 'BA_Y1_Q5', 'C', 'Anxious about decisions', 3),
('BA_Y1_Q5_D', 'BA_Y1_Q5', 'D', 'Overwhelmed and worried', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: LEARNING STYLE & ACADEMIC ENGAGEMENT (5 Questions)
-- =====================================================

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q6', 'analytics', 'BA_GENERAL', 1, 'Learning Style & Academic Engagement', 'When studying, what keeps you engaged longer?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q6_A', 'BA_Y1_Q6', 'A', 'Reading & interpreting ideas', 1),
('BA_Y1_Q6_B', 'BA_Y1_Q6', 'B', 'Applying ideas to real situations', 2),
('BA_Y1_Q6_C', 'BA_Y1_Q6', 'C', 'Debating perspectives', 3),
('BA_Y1_Q6_D', 'BA_Y1_Q6', 'D', 'Memorizing facts', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q7', 'analytics', 'BA_GENERAL', 1, 'Learning Style & Academic Engagement', 'Your comfort with theoretical vs practical learning is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q7_A', 'BA_Y1_Q7', 'A', 'More theoretical', 1),
('BA_Y1_Q7_B', 'BA_Y1_Q7', 'B', 'More practical', 2),
('BA_Y1_Q7_C', 'BA_Y1_Q7', 'C', 'Balanced', 3),
('BA_Y1_Q7_D', 'BA_Y1_Q7', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q8', 'analytics', 'BA_GENERAL', 1, 'Learning Style & Academic Engagement', 'Long-form reading feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q8_A', 'BA_Y1_Q8', 'A', 'Natural and engaging', 1),
('BA_Y1_Q8_B', 'BA_Y1_Q8', 'B', 'Manageable with effort', 2),
('BA_Y1_Q8_C', 'BA_Y1_Q8', 'C', 'Draining', 3),
('BA_Y1_Q8_D', 'BA_Y1_Q8', 'D', 'Very difficult', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q9', 'analytics', 'BA_GENERAL', 1, 'Learning Style & Academic Engagement', 'You prefer learning through:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q9_A', 'BA_Y1_Q9', 'A', 'Lectures', 1),
('BA_Y1_Q9_B', 'BA_Y1_Q9', 'B', 'Discussions', 2),
('BA_Y1_Q9_C', 'BA_Y1_Q9', 'C', 'Self-study', 3),
('BA_Y1_Q9_D', 'BA_Y1_Q9', 'D', 'Projects', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q10', 'analytics', 'BA_GENERAL', 1, 'Learning Style & Academic Engagement', 'Academic performance pressure feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q10_A', 'BA_Y1_Q10', 'A', 'Comfortable', 1),
('BA_Y1_Q10_B', 'BA_Y1_Q10', 'B', 'Manageable', 2),
('BA_Y1_Q10_C', 'BA_Y1_Q10', 'C', 'Stressful', 3),
('BA_Y1_Q10_D', 'BA_Y1_Q10', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: TRANSITION & ADAPTATION (5 Questions)
-- =====================================================

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q11', 'analytics', 'BA_GENERAL', 1, 'Transition & Adaptation', 'Your transition from school to college feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q11_A', 'BA_Y1_Q11', 'A', 'Smooth', 1),
('BA_Y1_Q11_B', 'BA_Y1_Q11', 'B', 'Manageable', 2),
('BA_Y1_Q11_C', 'BA_Y1_Q11', 'C', 'Challenging', 3),
('BA_Y1_Q11_D', 'BA_Y1_Q11', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q12', 'analytics', 'BA_GENERAL', 1, 'Transition & Adaptation', 'College-level academic work feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q12_A', 'BA_Y1_Q12', 'A', 'Comfortable', 1),
('BA_Y1_Q12_B', 'BA_Y1_Q12', 'B', 'Manageable', 2),
('BA_Y1_Q12_C', 'BA_Y1_Q12', 'C', 'Difficult', 3),
('BA_Y1_Q12_D', 'BA_Y1_Q12', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q13', 'analytics', 'BA_GENERAL', 1, 'Transition & Adaptation', 'Your comfort with independent learning is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q13_A', 'BA_Y1_Q13', 'A', 'Very high', 1),
('BA_Y1_Q13_B', 'BA_Y1_Q13', 'B', 'Moderate', 2),
('BA_Y1_Q13_C', 'BA_Y1_Q13', 'C', 'Low', 3),
('BA_Y1_Q13_D', 'BA_Y1_Q13', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q14', 'analytics', 'BA_GENERAL', 1, 'Transition & Adaptation', 'Social integration in college feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q14_A', 'BA_Y1_Q14', 'A', 'Easy', 1),
('BA_Y1_Q14_B', 'BA_Y1_Q14', 'B', 'Manageable', 2),
('BA_Y1_Q14_C', 'BA_Y1_Q14', 'C', 'Difficult', 3),
('BA_Y1_Q14_D', 'BA_Y1_Q14', 'D', 'Isolating', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q15', 'analytics', 'BA_GENERAL', 1, 'Transition & Adaptation', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q15_A', 'BA_Y1_Q15', 'A', 'Structured guidance', 1),
('BA_Y1_Q15_B', 'BA_Y1_Q15', 'B', 'Flexible exploration', 2),
('BA_Y1_Q15_C', 'BA_Y1_Q15', 'C', 'Mix of both', 3),
('BA_Y1_Q15_D', 'BA_Y1_Q15', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: EXPLORATION & CURIOSITY (5 Questions)
-- =====================================================

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q16', 'analytics', 'BA_GENERAL', 1, 'Exploration & Curiosity', 'Your comfort with exploring multiple subjects is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q16_A', 'BA_Y1_Q16', 'A', 'Very high', 1),
('BA_Y1_Q16_B', 'BA_Y1_Q16', 'B', 'Moderate', 2),
('BA_Y1_Q16_C', 'BA_Y1_Q16', 'C', 'Low', 3),
('BA_Y1_Q16_D', 'BA_Y1_Q16', 'D', 'Prefer focus', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q17', 'analytics', 'BA_GENERAL', 1, 'Exploration & Curiosity', 'When you discover something new, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q17_A', 'BA_Y1_Q17', 'A', 'Dive deep immediately', 1),
('BA_Y1_Q17_B', 'BA_Y1_Q17', 'B', 'Explore broadly first', 2),
('BA_Y1_Q17_C', 'BA_Y1_Q17', 'C', 'Note it for later', 3),
('BA_Y1_Q17_D', 'BA_Y1_Q17', 'D', 'Move on quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q18', 'analytics', 'BA_GENERAL', 1, 'Exploration & Curiosity', 'Your curiosity about different career paths is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q18_A', 'BA_Y1_Q18', 'A', 'Very high', 1),
('BA_Y1_Q18_B', 'BA_Y1_Q18', 'B', 'Moderate', 2),
('BA_Y1_Q18_C', 'BA_Y1_Q18', 'C', 'Low', 3),
('BA_Y1_Q18_D', 'BA_Y1_Q18', 'D', 'Prefer clarity', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q19', 'analytics', 'BA_GENERAL', 1, 'Exploration & Curiosity', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q19_A', 'BA_Y1_Q19', 'A', 'Exploring many options', 1),
('BA_Y1_Q19_B', 'BA_Y1_Q19', 'B', 'Focusing on one', 2),
('BA_Y1_Q19_C', 'BA_Y1_Q19', 'C', 'Mix of both', 3),
('BA_Y1_Q19_D', 'BA_Y1_Q19', 'D', 'Unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q20', 'analytics', 'BA_GENERAL', 1, 'Exploration & Curiosity', 'Uncertainty about the future feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q20_A', 'BA_Y1_Q20', 'A', 'Exciting', 1),
('BA_Y1_Q20_B', 'BA_Y1_Q20', 'B', 'Manageable', 2),
('BA_Y1_Q20_C', 'BA_Y1_Q20', 'C', 'Stressful', 3),
('BA_Y1_Q20_D', 'BA_Y1_Q20', 'D', 'Paralyzing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: INITIATIVE & SELF-DIRECTION (4 Questions)
-- =====================================================

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q21', 'analytics', 'BA_GENERAL', 1, 'Initiative & Self-Direction', 'When you''re interested in something, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q21_A', 'BA_Y1_Q21', 'A', 'Research deeply', 1),
('BA_Y1_Q21_B', 'BA_Y1_Q21', 'B', 'Try it out', 2),
('BA_Y1_Q21_C', 'BA_Y1_Q21', 'C', 'Ask others', 3),
('BA_Y1_Q21_D', 'BA_Y1_Q21', 'D', 'Wait for guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q22', 'analytics', 'BA_GENERAL', 1, 'Initiative & Self-Direction', 'Your comfort with self-directed learning is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q22_A', 'BA_Y1_Q22', 'A', 'Very high', 1),
('BA_Y1_Q22_B', 'BA_Y1_Q22', 'B', 'Moderate', 2),
('BA_Y1_Q22_C', 'BA_Y1_Q22', 'C', 'Low', 3),
('BA_Y1_Q22_D', 'BA_Y1_Q22', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q23', 'analytics', 'BA_GENERAL', 1, 'Initiative & Self-Direction', 'When you face academic challenges, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q23_A', 'BA_Y1_Q23', 'A', 'Figure it out yourself', 1),
('BA_Y1_Q23_B', 'BA_Y1_Q23', 'B', 'Ask for help', 2),
('BA_Y1_Q23_C', 'BA_Y1_Q23', 'C', 'Avoid it', 3),
('BA_Y1_Q23_D', 'BA_Y1_Q23', 'D', 'Get stressed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q24', 'analytics', 'BA_GENERAL', 1, 'Initiative & Self-Direction', 'Your motivation comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q24_A', 'BA_Y1_Q24', 'A', 'Internal interest', 1),
('BA_Y1_Q24_B', 'BA_Y1_Q24', 'B', 'External validation', 2),
('BA_Y1_Q24_C', 'BA_Y1_Q24', 'C', 'Both', 3),
('BA_Y1_Q24_D', 'BA_Y1_Q24', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: SOCIAL & REAL-WORLD ORIENTATION (4 Questions)
-- =====================================================

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q25', 'analytics', 'BA_GENERAL', 1, 'Social & Real-World Orientation', 'Your interest in social issues and current affairs is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q25_A', 'BA_Y1_Q25', 'A', 'Very high', 1),
('BA_Y1_Q25_B', 'BA_Y1_Q25', 'B', 'Moderate', 2),
('BA_Y1_Q25_C', 'BA_Y1_Q25', 'C', 'Low', 3),
('BA_Y1_Q25_D', 'BA_Y1_Q25', 'D', 'Minimal', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q26', 'analytics', 'BA_GENERAL', 1, 'Social & Real-World Orientation', 'You prefer learning that:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q26_A', 'BA_Y1_Q26', 'A', 'Connects to real world', 1),
('BA_Y1_Q26_B', 'BA_Y1_Q26', 'B', 'Stays theoretical', 2),
('BA_Y1_Q26_C', 'BA_Y1_Q26', 'C', 'Both', 3),
('BA_Y1_Q26_D', 'BA_Y1_Q26', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q27', 'analytics', 'BA_GENERAL', 1, 'Social & Real-World Orientation', 'Your comfort with discussing/debating ideas is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q27_A', 'BA_Y1_Q27', 'A', 'Very high', 1),
('BA_Y1_Q27_B', 'BA_Y1_Q27', 'B', 'Moderate', 2),
('BA_Y1_Q27_C', 'BA_Y1_Q27', 'C', 'Low', 3),
('BA_Y1_Q27_D', 'BA_Y1_Q27', 'D', 'Avoid', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q28', 'analytics', 'BA_GENERAL', 1, 'Social & Real-World Orientation', 'When you think about your future career, you value:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q28_A', 'BA_Y1_Q28', 'A', 'Impact on society', 1),
('BA_Y1_Q28_B', 'BA_Y1_Q28', 'B', 'Stability and security', 2),
('BA_Y1_Q28_C', 'BA_Y1_Q28', 'C', 'Growth and learning', 3),
('BA_Y1_Q28_D', 'BA_Y1_Q28', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 7: STRUCTURE & DISCIPLINE (4 Questions)
-- =====================================================

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q29', 'analytics', 'BA_GENERAL', 1, 'Structure & Discipline', 'Your comfort with structured routines is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q29_A', 'BA_Y1_Q29', 'A', 'Very high', 1),
('BA_Y1_Q29_B', 'BA_Y1_Q29', 'B', 'Moderate', 2),
('BA_Y1_Q29_C', 'BA_Y1_Q29', 'C', 'Low', 3),
('BA_Y1_Q29_D', 'BA_Y1_Q29', 'D', 'Prefer flexibility', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q30', 'analytics', 'BA_GENERAL', 1, 'Structure & Discipline', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q30_A', 'BA_Y1_Q30', 'A', 'Consistent daily routine', 1),
('BA_Y1_Q30_B', 'BA_Y1_Q30', 'B', 'Flexible schedule', 2),
('BA_Y1_Q30_C', 'BA_Y1_Q30', 'C', 'Mix of both', 3),
('BA_Y1_Q30_D', 'BA_Y1_Q30', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q31', 'analytics', 'BA_GENERAL', 1, 'Structure & Discipline', 'Your ability to stick to commitments is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q31_A', 'BA_Y1_Q31', 'A', 'Very high', 1),
('BA_Y1_Q31_B', 'BA_Y1_Q31', 'B', 'Moderate', 2),
('BA_Y1_Q31_C', 'BA_Y1_Q31', 'C', 'Low', 3),
('BA_Y1_Q31_D', 'BA_Y1_Q31', 'D', 'Struggle', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q32', 'analytics', 'BA_GENERAL', 1, 'Structure & Discipline', 'When you have deadlines, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q32_A', 'BA_Y1_Q32', 'A', 'Plan ahead', 1),
('BA_Y1_Q32_B', 'BA_Y1_Q32', 'B', 'Work consistently', 2),
('BA_Y1_Q32_C', 'BA_Y1_Q32', 'C', 'Procrastinate', 3),
('BA_Y1_Q32_D', 'BA_Y1_Q32', 'D', 'Get stressed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 8: PASSION, INTERESTS & SKILLS FOCUS (4 Questions)
-- =====================================================

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q33', 'analytics', 'BA_GENERAL', 1, 'Passion, Interests & Skills Focus', 'Do you have a clear passion or strong interest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q33_A', 'BA_Y1_Q33', 'A', 'Yes, very clear', 1),
('BA_Y1_Q33_B', 'BA_Y1_Q33', 'B', 'Somewhat clear', 2),
('BA_Y1_Q33_C', 'BA_Y1_Q33', 'C', 'Unclear', 3),
('BA_Y1_Q33_D', 'BA_Y1_Q33', 'D', 'Not really', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q34', 'analytics', 'BA_GENERAL', 1, 'Passion, Interests & Skills Focus', 'What activities energize you most? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q34_A', 'BA_Y1_Q34', 'A', 'Writing / Creating content', 1),
('BA_Y1_Q34_B', 'BA_Y1_Q34', 'B', 'Reading / Research', 2),
('BA_Y1_Q34_C', 'BA_Y1_Q34', 'C', 'Debating / Discussing', 3),
('BA_Y1_Q34_D', 'BA_Y1_Q34', 'D', 'Organizing / Leading', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q35', 'analytics', 'BA_GENERAL', 1, 'Passion, Interests & Skills Focus', 'What skills do you want to focus on building? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q35_A', 'BA_Y1_Q35', 'A', 'Writing & Communication', 1),
('BA_Y1_Q35_B', 'BA_Y1_Q35', 'B', 'Research & Analysis', 2),
('BA_Y1_Q35_C', 'BA_Y1_Q35', 'C', 'Leadership & Organization', 3),
('BA_Y1_Q35_D', 'BA_Y1_Q35', 'D', 'Practical Application', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y1_Q36', 'analytics', 'BA_GENERAL', 1, 'Passion, Interests & Skills Focus', 'Your approach to building skills is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y1_Q36_A', 'BA_Y1_Q36', 'A', 'Very active - I actively seek opportunities', 1),
('BA_Y1_Q36_B', 'BA_Y1_Q36', 'B', 'Moderate - I take opportunities when they come', 2),
('BA_Y1_Q36_C', 'BA_Y1_Q36', 'C', 'Passive - I wait for guidance', 3),
('BA_Y1_Q36_D', 'BA_Y1_Q36', 'D', 'Avoid - I don''t focus on skills', 4)
ON CONFLICT (option_id) DO NOTHING;


