-- =====================================================
-- BA GENERAL YEAR 2 - COMPLETE MIGRATION
-- =====================================================
-- 
-- This migration includes:
-- 1. Creates ba_y2_analytics table
-- 2. Inserts 40 BA General Year 2 questions
-- 3. Inserts 160 question options (4 per question)
--
-- Run this in Supabase SQL Editor or via MCP
-- =====================================================

-- =====================================================
-- PART 1: CREATE ANALYTICS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS ba_y2_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  responses JSONB NOT NULL,
  analytics JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ba_y2_analytics_user_id ON ba_y2_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_ba_y2_analytics_created_at ON ba_y2_analytics(created_at);

-- Comments
COMMENT ON TABLE ba_y2_analytics IS 'Stores BA General Year 2 analytics results';
COMMENT ON COLUMN ba_y2_analytics.responses IS 'User responses to all 40 questions';
COMMENT ON COLUMN ba_y2_analytics.analytics IS 'Computed analytics output (insight cards, categories, etc.)';

-- =====================================================
-- PART 2: INSERT QUESTIONS AND OPTIONS
-- =====================================================
-- 
-- 40 BA General Year 2 questions across 7 sections
-- 160 options (4 per question)
-- Multi-select questions: Q1, Q7, Q14, Q36
-- =====================================================

-- =====================================================
-- SECTION 1: ACADEMIC ENGAGEMENT & LEARNING STYLE (6 Questions)
-- =====================================================

-- Q1 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q1', 'analytics', 'BA_GENERAL', 2, 'Academic Engagement & Learning Style', 'Which subjects feel most natural to you? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q1_A', 'BA_Y2_Q1', 'A', 'History / Polity / Society', 1),
('BA_Y2_Q1_B', 'BA_Y2_Q1', 'B', 'Literature / Language', 2),
('BA_Y2_Q1_C', 'BA_Y2_Q1', 'C', 'Philosophy / Theory', 3),
('BA_Y2_Q1_D', 'BA_Y2_Q1', 'D', 'Economics / Data', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q2', 'analytics', 'BA_GENERAL', 2, 'Academic Engagement & Learning Style', 'When studying, what keeps you engaged longer?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q2_A', 'BA_Y2_Q2', 'A', 'Reading & interpreting ideas', 1),
('BA_Y2_Q2_B', 'BA_Y2_Q2', 'B', 'Applying ideas to real situations', 2),
('BA_Y2_Q2_C', 'BA_Y2_Q2', 'C', 'Debating perspectives', 3),
('BA_Y2_Q2_D', 'BA_Y2_Q2', 'D', 'Memorizing facts', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q3', 'analytics', 'BA_GENERAL', 2, 'Academic Engagement & Learning Style', 'Your comfort with theoretical vs practical learning is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q3_A', 'BA_Y2_Q3', 'A', 'More theoretical', 1),
('BA_Y2_Q3_B', 'BA_Y2_Q3', 'B', 'More practical', 2),
('BA_Y2_Q3_C', 'BA_Y2_Q3', 'C', 'Balanced', 3),
('BA_Y2_Q3_D', 'BA_Y2_Q3', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q4', 'analytics', 'BA_GENERAL', 2, 'Academic Engagement & Learning Style', 'Academic performance pressure feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q4_A', 'BA_Y2_Q4', 'A', 'Comfortable', 1),
('BA_Y2_Q4_B', 'BA_Y2_Q4', 'B', 'Manageable', 2),
('BA_Y2_Q4_C', 'BA_Y2_Q4', 'C', 'Stressful', 3),
('BA_Y2_Q4_D', 'BA_Y2_Q4', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q5', 'analytics', 'BA_GENERAL', 2, 'Academic Engagement & Learning Style', 'Your relationship with exams/assignments is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q5_A', 'BA_Y2_Q5', 'A', 'Comfortable with both', 1),
('BA_Y2_Q5_B', 'BA_Y2_Q5', 'B', 'Better with exams', 2),
('BA_Y2_Q5_C', 'BA_Y2_Q5', 'C', 'Better with assignments', 3),
('BA_Y2_Q5_D', 'BA_Y2_Q5', 'D', 'Stressful with both', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q6', 'analytics', 'BA_GENERAL', 2, 'Academic Engagement & Learning Style', 'Long-form reading feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q6_A', 'BA_Y2_Q6', 'A', 'Natural and engaging', 1),
('BA_Y2_Q6_B', 'BA_Y2_Q6', 'B', 'Manageable with effort', 2),
('BA_Y2_Q6_C', 'BA_Y2_Q6', 'C', 'Draining', 3),
('BA_Y2_Q6_D', 'BA_Y2_Q6', 'D', 'Very difficult', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: EXPLORATION & CURIOSITY (6 Questions)
-- =====================================================

-- Q7 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q7', 'analytics', 'BA_GENERAL', 2, 'Exploration & Curiosity', 'You naturally explore topics: (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q7_A', 'BA_Y2_Q7', 'A', 'Society & governance', 1),
('BA_Y2_Q7_B', 'BA_Y2_Q7', 'B', 'Writing & ideas', 2),
('BA_Y2_Q7_C', 'BA_Y2_Q7', 'C', 'Teaching & mentoring', 3),
('BA_Y2_Q7_D', 'BA_Y2_Q7', 'D', 'Management & leadership', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q8', 'analytics', 'BA_GENERAL', 2, 'Exploration & Curiosity', 'When you discover something new, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q8_A', 'BA_Y2_Q8', 'A', 'Dive deep immediately', 1),
('BA_Y2_Q8_B', 'BA_Y2_Q8', 'B', 'Explore broadly first', 2),
('BA_Y2_Q8_C', 'BA_Y2_Q8', 'C', 'Note it for later', 3),
('BA_Y2_Q8_D', 'BA_Y2_Q8', 'D', 'Move on quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q9', 'analytics', 'BA_GENERAL', 2, 'Exploration & Curiosity', 'Your comfort with trying new things is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q9_A', 'BA_Y2_Q9', 'A', 'Very high', 1),
('BA_Y2_Q9_B', 'BA_Y2_Q9', 'B', 'Moderate', 2),
('BA_Y2_Q9_C', 'BA_Y2_Q9', 'C', 'Low', 3),
('BA_Y2_Q9_D', 'BA_Y2_Q9', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q10', 'analytics', 'BA_GENERAL', 2, 'Exploration & Curiosity', 'You prefer depth or breadth in learning:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q10_A', 'BA_Y2_Q10', 'A', 'Depth - understand one thing well', 1),
('BA_Y2_Q10_B', 'BA_Y2_Q10', 'B', 'Breadth - explore many things', 2),
('BA_Y2_Q10_C', 'BA_Y2_Q10', 'C', 'Balanced', 3),
('BA_Y2_Q10_D', 'BA_Y2_Q10', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q11', 'analytics', 'BA_GENERAL', 2, 'Exploration & Curiosity', 'Uncertainty in learning feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q11_A', 'BA_Y2_Q11', 'A', 'Exciting', 1),
('BA_Y2_Q11_B', 'BA_Y2_Q11', 'B', 'Acceptable', 2),
('BA_Y2_Q11_C', 'BA_Y2_Q11', 'C', 'Uncomfortable', 3),
('BA_Y2_Q11_D', 'BA_Y2_Q11', 'D', 'Stressful', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q12', 'analytics', 'BA_GENERAL', 2, 'Exploration & Curiosity', 'Your approach to extracurricular activities is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q12_A', 'BA_Y2_Q12', 'A', 'Very active - try many things', 1),
('BA_Y2_Q12_B', 'BA_Y2_Q12', 'B', 'Moderate - a few activities', 2),
('BA_Y2_Q12_C', 'BA_Y2_Q12', 'C', 'Limited - focus on studies', 3),
('BA_Y2_Q12_D', 'BA_Y2_Q12', 'D', 'Minimal - avoid activities', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: INITIATIVE & SELF-DIRECTION (6 Questions)
-- =====================================================

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q13', 'analytics', 'BA_GENERAL', 2, 'Initiative & Self-Direction', 'Without external deadlines, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q13_A', 'BA_Y2_Q13', 'A', 'Take initiative', 1),
('BA_Y2_Q13_B', 'BA_Y2_Q13', 'B', 'Act when needed', 2),
('BA_Y2_Q13_C', 'BA_Y2_Q13', 'C', 'Delay action', 3),
('BA_Y2_Q13_D', 'BA_Y2_Q13', 'D', 'Avoid action', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q14', 'analytics', 'BA_GENERAL', 2, 'Initiative & Self-Direction', 'You have actively done: (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q14_A', 'BA_Y2_Q14', 'A', 'Writing / blogging', 1),
('BA_Y2_Q14_B', 'BA_Y2_Q14', 'B', 'Research beyond syllabus', 2),
('BA_Y2_Q14_C', 'BA_Y2_Q14', 'C', 'Volunteering / internships', 3),
('BA_Y2_Q14_D', 'BA_Y2_Q14', 'D', 'Skill learning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q15', 'analytics', 'BA_GENERAL', 2, 'Initiative & Self-Direction', 'When you want to learn something new, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q15_A', 'BA_Y2_Q15', 'A', 'Start independently', 1),
('BA_Y2_Q15_B', 'BA_Y2_Q15', 'B', 'Look for guidance', 2),
('BA_Y2_Q15_C', 'BA_Y2_Q15', 'C', 'Wait for requirement', 3),
('BA_Y2_Q15_D', 'BA_Y2_Q15', 'D', 'Avoid learning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q16', 'analytics', 'BA_GENERAL', 2, 'Initiative & Self-Direction', 'Your approach to skill-building is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q16_A', 'BA_Y2_Q16', 'A', 'Active - regularly learn new skills', 1),
('BA_Y2_Q16_B', 'BA_Y2_Q16', 'B', 'Occasional - when needed', 2),
('BA_Y2_Q16_C', 'BA_Y2_Q16', 'C', 'Rare - only when required', 3),
('BA_Y2_Q16_D', 'BA_Y2_Q16', 'D', 'Avoid skill learning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q17', 'analytics', 'BA_GENERAL', 2, 'Initiative & Self-Direction', 'Long-term projects feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q17_A', 'BA_Y2_Q17', 'A', 'Motivating', 1),
('BA_Y2_Q17_B', 'BA_Y2_Q17', 'B', 'Manageable', 2),
('BA_Y2_Q17_C', 'BA_Y2_Q17', 'C', 'Overwhelming', 3),
('BA_Y2_Q17_D', 'BA_Y2_Q17', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q18', 'analytics', 'BA_GENERAL', 2, 'Initiative & Self-Direction', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q18_A', 'BA_Y2_Q18', 'A', 'External guidance', 1),
('BA_Y2_Q18_B', 'BA_Y2_Q18', 'B', 'Self-direction', 2),
('BA_Y2_Q18_C', 'BA_Y2_Q18', 'C', 'A mix', 3),
('BA_Y2_Q18_D', 'BA_Y2_Q18', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: SOCIAL & REAL-WORLD ORIENTATION (6 Questions)
-- =====================================================

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q19', 'analytics', 'BA_GENERAL', 2, 'Social & Real-World Orientation', 'You feel energized by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q19_A', 'BA_Y2_Q19', 'A', 'Working with people', 1),
('BA_Y2_Q19_B', 'BA_Y2_Q19', 'B', 'Working independently', 2),
('BA_Y2_Q19_C', 'BA_Y2_Q19', 'C', 'A mix', 3),
('BA_Y2_Q19_D', 'BA_Y2_Q19', 'D', 'Minimal interaction', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q20', 'analytics', 'BA_GENERAL', 2, 'Social & Real-World Orientation', 'Group work feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q20_A', 'BA_Y2_Q20', 'A', 'Comfortable and engaging', 1),
('BA_Y2_Q20_B', 'BA_Y2_Q20', 'B', 'Acceptable', 2),
('BA_Y2_Q20_C', 'BA_Y2_Q20', 'C', 'Stressful', 3),
('BA_Y2_Q20_D', 'BA_Y2_Q20', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q21', 'analytics', 'BA_GENERAL', 2, 'Social & Real-World Orientation', 'Field exposure (ground work, visits, interaction) feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q21_A', 'BA_Y2_Q21', 'A', 'Engaging', 1),
('BA_Y2_Q21_B', 'BA_Y2_Q21', 'B', 'Acceptable', 2),
('BA_Y2_Q21_C', 'BA_Y2_Q21', 'C', 'Draining', 3),
('BA_Y2_Q21_D', 'BA_Y2_Q21', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q22', 'analytics', 'BA_GENERAL', 2, 'Social & Real-World Orientation', 'You care most about work that:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q22_A', 'BA_Y2_Q22', 'A', 'Helps society', 1),
('BA_Y2_Q22_B', 'BA_Y2_Q22', 'B', 'Builds expertise', 2),
('BA_Y2_Q22_C', 'BA_Y2_Q22', 'C', 'Provides stability', 3),
('BA_Y2_Q22_D', 'BA_Y2_Q22', 'D', 'Offers recognition', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q23', 'analytics', 'BA_GENERAL', 2, 'Social & Real-World Orientation', 'Authority and hierarchy feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q23_A', 'BA_Y2_Q23', 'A', 'Comfortable', 1),
('BA_Y2_Q23_B', 'BA_Y2_Q23', 'B', 'Acceptable', 2),
('BA_Y2_Q23_C', 'BA_Y2_Q23', 'C', 'Restrictive', 3),
('BA_Y2_Q23_D', 'BA_Y2_Q23', 'D', 'Unacceptable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q24', 'analytics', 'BA_GENERAL', 2, 'Social & Real-World Orientation', 'Recognition and validation matter:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q24_A', 'BA_Y2_Q24', 'A', 'Very little', 1),
('BA_Y2_Q24_B', 'BA_Y2_Q24', 'B', 'Somewhat', 2),
('BA_Y2_Q24_C', 'BA_Y2_Q24', 'C', 'A lot', 3),
('BA_Y2_Q24_D', 'BA_Y2_Q24', 'D', 'Extremely', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: STRUCTURE & DISCIPLINE (5 Questions)
-- =====================================================

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q25', 'analytics', 'BA_GENERAL', 2, 'Structure & Discipline', 'Your study routine is best described as:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q25_A', 'BA_Y2_Q25', 'A', 'Consistent and planned', 1),
('BA_Y2_Q25_B', 'BA_Y2_Q25', 'B', 'Semi-structured', 2),
('BA_Y2_Q25_C', 'BA_Y2_Q25', 'C', 'Irregular', 3),
('BA_Y2_Q25_D', 'BA_Y2_Q25', 'D', 'Very inconsistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q26', 'analytics', 'BA_GENERAL', 2, 'Structure & Discipline', 'You perform best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q26_A', 'BA_Y2_Q26', 'A', 'Deadlines are fixed', 1),
('BA_Y2_Q26_B', 'BA_Y2_Q26', 'B', 'You set your own goals', 2),
('BA_Y2_Q26_C', 'BA_Y2_Q26', 'C', 'Someone monitors progress', 3),
('BA_Y2_Q26_D', 'BA_Y2_Q26', 'D', 'There is flexibility', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q27', 'analytics', 'BA_GENERAL', 2, 'Structure & Discipline', 'When plans fail, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q27_A', 'BA_Y2_Q27', 'A', 'Re-plan calmly', 1),
('BA_Y2_Q27_B', 'BA_Y2_Q27', 'B', 'Adjust slightly', 2),
('BA_Y2_Q27_C', 'BA_Y2_Q27', 'C', 'Get stuck', 3),
('BA_Y2_Q27_D', 'BA_Y2_Q27', 'D', 'Avoid planning again', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q28', 'analytics', 'BA_GENERAL', 2, 'Structure & Discipline', 'Following long-term goals feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q28_A', 'BA_Y2_Q28', 'A', 'Natural', 1),
('BA_Y2_Q28_B', 'BA_Y2_Q28', 'B', 'Possible with reminders', 2),
('BA_Y2_Q28_C', 'BA_Y2_Q28', 'C', 'Difficult', 3),
('BA_Y2_Q28_D', 'BA_Y2_Q28', 'D', 'Very hard', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q29', 'analytics', 'BA_GENERAL', 2, 'Structure & Discipline', 'External accountability helps you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q29_A', 'BA_Y2_Q29', 'A', 'A lot', 1),
('BA_Y2_Q29_B', 'BA_Y2_Q29', 'B', 'Somewhat', 2),
('BA_Y2_Q29_C', 'BA_Y2_Q29', 'C', 'Little', 3),
('BA_Y2_Q29_D', 'BA_Y2_Q29', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: FUTURE ORIENTATION & CLARITY (6 Questions)
-- =====================================================

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q30', 'analytics', 'BA_GENERAL', 2, 'Future Orientation & Clarity', 'Thinking about life after graduation makes you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q30_A', 'BA_Y2_Q30', 'A', 'Curious', 1),
('BA_Y2_Q30_B', 'BA_Y2_Q30', 'B', 'Neutral', 2),
('BA_Y2_Q30_C', 'BA_Y2_Q30', 'C', 'Anxious', 3),
('BA_Y2_Q30_D', 'BA_Y2_Q30', 'D', 'Overwhelmed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q31', 'analytics', 'BA_GENERAL', 2, 'Future Orientation & Clarity', 'You prefer a future that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q31_A', 'BA_Y2_Q31', 'A', 'Predictable', 1),
('BA_Y2_Q31_B', 'BA_Y2_Q31', 'B', 'Flexible', 2),
('BA_Y2_Q31_C', 'BA_Y2_Q31', 'C', 'Open-ended', 3),
('BA_Y2_Q31_D', 'BA_Y2_Q31', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q32', 'analytics', 'BA_GENERAL', 2, 'Future Orientation & Clarity', 'Your current clarity about post-graduation is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q32_A', 'BA_Y2_Q32', 'A', 'Clear', 1),
('BA_Y2_Q32_B', 'BA_Y2_Q32', 'B', 'Somewhat clear', 2),
('BA_Y2_Q32_C', 'BA_Y2_Q32', 'C', 'Unclear', 3),
('BA_Y2_Q32_D', 'BA_Y2_Q32', 'D', 'Very unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q33', 'analytics', 'BA_GENERAL', 2, 'Future Orientation & Clarity', 'You would rather:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q33_A', 'BA_Y2_Q33', 'A', 'Secure stability early', 1),
('BA_Y2_Q33_B', 'BA_Y2_Q33', 'B', 'Take time to explore', 2),
('BA_Y2_Q33_C', 'BA_Y2_Q33', 'C', 'Keep options open', 3),
('BA_Y2_Q33_D', 'BA_Y2_Q33', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q34', 'analytics', 'BA_GENERAL', 2, 'Future Orientation & Clarity', 'Risk-taking for you is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q34_A', 'BA_Y2_Q34', 'A', 'Strategic', 1),
('BA_Y2_Q34_B', 'BA_Y2_Q34', 'B', 'Moderate', 2),
('BA_Y2_Q34_C', 'BA_Y2_Q34', 'C', 'Stressful', 3),
('BA_Y2_Q34_D', 'BA_Y2_Q34', 'D', 'Avoided', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q35', 'analytics', 'BA_GENERAL', 2, 'Future Orientation & Clarity', 'At this stage, your biggest concern is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q35_A', 'BA_Y2_Q35', 'A', 'Identity & self-understanding', 1),
('BA_Y2_Q35_B', 'BA_Y2_Q35', 'B', 'Financial stability', 2),
('BA_Y2_Q35_C', 'BA_Y2_Q35', 'C', 'Direction clarity', 3),
('BA_Y2_Q35_D', 'BA_Y2_Q35', 'D', 'Not falling behind peers', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 7: INTEREST & PASSION SIGNALS (5 Questions)
-- =====================================================

-- Q36 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q36', 'analytics', 'BA_GENERAL', 2, 'Interest & Passion Signals', 'Topics you naturally explore: (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q36_A', 'BA_Y2_Q36', 'A', 'Society & governance', 1),
('BA_Y2_Q36_B', 'BA_Y2_Q36', 'B', 'Writing & ideas', 2),
('BA_Y2_Q36_C', 'BA_Y2_Q36', 'C', 'Teaching & mentoring', 3),
('BA_Y2_Q36_D', 'BA_Y2_Q36', 'D', 'Management & leadership', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q37', 'analytics', 'BA_GENERAL', 2, 'Interest & Passion Signals', 'Creative engagement for you is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q37_A', 'BA_Y2_Q37', 'A', 'Regular', 1),
('BA_Y2_Q37_B', 'BA_Y2_Q37', 'B', 'Occasional', 2),
('BA_Y2_Q37_C', 'BA_Y2_Q37', 'C', 'Rare', 3),
('BA_Y2_Q37_D', 'BA_Y2_Q37', 'D', 'Absent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q38', 'analytics', 'BA_GENERAL', 2, 'Interest & Passion Signals', 'When learning something new, you enjoy:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q38_A', 'BA_Y2_Q38', 'A', 'Understanding deeply', 1),
('BA_Y2_Q38_B', 'BA_Y2_Q38', 'B', 'Applying practically', 2),
('BA_Y2_Q38_C', 'BA_Y2_Q38', 'C', 'Sharing insights', 3),
('BA_Y2_Q38_D', 'BA_Y2_Q38', 'D', 'Just finishing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q39', 'analytics', 'BA_GENERAL', 2, 'Interest & Passion Signals', 'You feel most ''yourself'' when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q39_A', 'BA_Y2_Q39', 'A', 'Thinking quietly', 1),
('BA_Y2_Q39_B', 'BA_Y2_Q39', 'B', 'Communicating', 2),
('BA_Y2_Q39_C', 'BA_Y2_Q39', 'C', 'Organizing', 3),
('BA_Y2_Q39_D', 'BA_Y2_Q39', 'D', 'Executing tasks', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_Y2_Q40', 'analytics', 'BA_GENERAL', 2, 'Interest & Passion Signals', 'Passion for you means:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y2_Q40_A', 'BA_Y2_Q40', 'A', 'Meaningful work', 1),
('BA_Y2_Q40_B', 'BA_Y2_Q40', 'B', 'Stability', 2),
('BA_Y2_Q40_C', 'BA_Y2_Q40', 'C', 'Growth', 3),
('BA_Y2_Q40_D', 'BA_Y2_Q40', 'D', 'Enjoyment', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION
-- =====================================================

-- Verify questions inserted
SELECT COUNT(*) as total_questions FROM questions WHERE question_id LIKE 'BA_Y2_%';
-- Should return 40

-- Verify options inserted
SELECT COUNT(*) as total_options FROM question_options WHERE option_id LIKE 'BA_Y2_%';
-- Should return 160


