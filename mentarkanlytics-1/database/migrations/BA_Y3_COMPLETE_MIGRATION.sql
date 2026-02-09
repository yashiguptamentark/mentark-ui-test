-- =====================================================
-- BA GENERAL YEAR 3 - COMPLETE MIGRATION
-- =====================================================
-- 
-- This migration includes:
-- 1. Creates ba_y3_analytics table
-- 2. Inserts 45 BA General Year 3 questions
-- 3. Inserts 180 question options (4 per question)
--
-- Run this in Supabase SQL Editor:
-- 1. Go to: https://app.supabase.com/project/_/sql
-- 2. Paste this entire file
-- 3. Click "Run" or press Ctrl+Enter
-- =====================================================

-- =====================================================
-- PART 1: CREATE ANALYTICS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS ba_y3_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  responses JSONB NOT NULL,
  analytics JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ba_y3_analytics_user_id ON ba_y3_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_ba_y3_analytics_created_at ON ba_y3_analytics(created_at);

-- Comments
COMMENT ON TABLE ba_y3_analytics IS 'Stores BA General Year 3 analytics results';
COMMENT ON COLUMN ba_y3_analytics.responses IS 'User responses to all 45 questions';
COMMENT ON COLUMN ba_y3_analytics.analytics IS 'Computed analytics output (insight cards, categories, etc.)';

-- =====================================================
-- PART 2: INSERT QUESTIONS AND OPTIONS
-- =====================================================
-- 
-- 45 BA General Year 3 questions across 8 sections
-- 180 options (4 per question)
-- Multi-select questions: Q3, Q26, Q31, Q43
-- =====================================================

-- =====================================================
-- SECTION 1: THINKING & EXPRESSION (6 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q1', 'analytics', 'BA_GENERAL', 3, 'Thinking & Expression', 'When you understand something deeply, you usually express it best through:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q1_A', 'BA_Y3_Q1', 'A', 'Writing (essays, notes, explanations)', 1),
('BA_Y3_Q1_B', 'BA_Y3_Q1', 'B', 'Speaking / discussion', 2),
('BA_Y3_Q1_C', 'BA_Y3_Q1', 'C', 'Teaching someone else', 3),
('BA_Y3_Q1_D', 'BA_Y3_Q1', 'D', 'Internal thinking, not expression', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q2', 'analytics', 'BA_GENERAL', 3, 'Thinking & Expression', 'While studying, what keeps you engaged longer?', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q2_A', 'BA_Y3_Q2', 'A', 'Reading & interpreting ideas', 1),
('BA_Y3_Q2_B', 'BA_Y3_Q2', 'B', 'Applying ideas to real situations', 2),
('BA_Y3_Q2_C', 'BA_Y3_Q2', 'C', 'Debating perspectives', 3),
('BA_Y3_Q2_D', 'BA_Y3_Q2', 'D', 'Memorizing facts', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q3', 'analytics', 'BA_GENERAL', 3, 'Thinking & Expression', 'Which subjects consistently held your attention? (Select up to 2)', 1, true)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q3_A', 'BA_Y3_Q3', 'A', 'History / Polity / Society', 1),
('BA_Y3_Q3_B', 'BA_Y3_Q3', 'B', 'Literature / Language', 2),
('BA_Y3_Q3_C', 'BA_Y3_Q3', 'C', 'Philosophy / Theory', 3),
('BA_Y3_Q3_D', 'BA_Y3_Q3', 'D', 'Economics / Data', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q4', 'analytics', 'BA_GENERAL', 3, 'Thinking & Expression', 'You feel intellectually satisfied when:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q4_A', 'BA_Y3_Q4', 'A', 'You discover new perspectives', 1),
('BA_Y3_Q4_B', 'BA_Y3_Q4', 'B', 'You explain something clearly', 2),
('BA_Y3_Q4_C', 'BA_Y3_Q4', 'C', 'You solve a defined problem', 3),
('BA_Y3_Q4_D', 'BA_Y3_Q4', 'D', 'You complete tasks efficiently', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q5', 'analytics', 'BA_GENERAL', 3, 'Thinking & Expression', 'Your comfort with abstract ideas is:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q5_A', 'BA_Y3_Q5', 'A', 'Very high', 1),
('BA_Y3_Q5_B', 'BA_Y3_Q5', 'B', 'Moderate', 2),
('BA_Y3_Q5_C', 'BA_Y3_Q5', 'C', 'Low', 3),
('BA_Y3_Q5_D', 'BA_Y3_Q5', 'D', 'I avoid abstract topics', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q6', 'analytics', 'BA_GENERAL', 3, 'Thinking & Expression', 'Long-form reading feels:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q6_A', 'BA_Y3_Q6', 'A', 'Natural and engaging', 1),
('BA_Y3_Q6_B', 'BA_Y3_Q6', 'B', 'Manageable with effort', 2),
('BA_Y3_Q6_C', 'BA_Y3_Q6', 'C', 'Draining', 3),
('BA_Y3_Q6_D', 'BA_Y3_Q6', 'D', 'Very difficult', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: STRUCTURE & DISCIPLINE (6 Questions)
-- =====================================================

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q7', 'analytics', 'BA_GENERAL', 3, 'Structure & Discipline', 'Your study/work routine is best described as:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q7_A', 'BA_Y3_Q7', 'A', 'Consistent and planned', 1),
('BA_Y3_Q7_B', 'BA_Y3_Q7', 'B', 'Semi-structured', 2),
('BA_Y3_Q7_C', 'BA_Y3_Q7', 'C', 'Irregular', 3),
('BA_Y3_Q7_D', 'BA_Y3_Q7', 'D', 'Very inconsistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q8', 'analytics', 'BA_GENERAL', 3, 'Structure & Discipline', 'You perform best when:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q8_A', 'BA_Y3_Q8', 'A', 'Deadlines are fixed', 1),
('BA_Y3_Q8_B', 'BA_Y3_Q8', 'B', 'You set your own goals', 2),
('BA_Y3_Q8_C', 'BA_Y3_Q8', 'C', 'Someone monitors progress', 3),
('BA_Y3_Q8_D', 'BA_Y3_Q8', 'D', 'There is flexibility', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q9', 'analytics', 'BA_GENERAL', 3, 'Structure & Discipline', 'Preparing for exams feels:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q9_A', 'BA_Y3_Q9', 'A', 'Mentally comfortable', 1),
('BA_Y3_Q9_B', 'BA_Y3_Q9', 'B', 'Stressful but doable', 2),
('BA_Y3_Q9_C', 'BA_Y3_Q9', 'C', 'Highly stressful', 3),
('BA_Y3_Q9_D', 'BA_Y3_Q9', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q10', 'analytics', 'BA_GENERAL', 3, 'Structure & Discipline', 'When plans fail, you usually:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q10_A', 'BA_Y3_Q10', 'A', 'Re-plan calmly', 1),
('BA_Y3_Q10_B', 'BA_Y3_Q10', 'B', 'Adjust slightly', 2),
('BA_Y3_Q10_C', 'BA_Y3_Q10', 'C', 'Get stuck', 3),
('BA_Y3_Q10_D', 'BA_Y3_Q10', 'D', 'Avoid planning again', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q11', 'analytics', 'BA_GENERAL', 3, 'Structure & Discipline', 'Following a long-term goal feels:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q11_A', 'BA_Y3_Q11', 'A', 'Natural', 1),
('BA_Y3_Q11_B', 'BA_Y3_Q11', 'B', 'Possible with reminders', 2),
('BA_Y3_Q11_C', 'BA_Y3_Q11', 'C', 'Difficult', 3),
('BA_Y3_Q11_D', 'BA_Y3_Q11', 'D', 'Very hard', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q12', 'analytics', 'BA_GENERAL', 3, 'Structure & Discipline', 'External accountability helps you:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q12_A', 'BA_Y3_Q12', 'A', 'A lot', 1),
('BA_Y3_Q12_B', 'BA_Y3_Q12', 'B', 'Somewhat', 2),
('BA_Y3_Q12_C', 'BA_Y3_Q12', 'C', 'Little', 3),
('BA_Y3_Q12_D', 'BA_Y3_Q12', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: UNCERTAINTY & RISK (6 Questions)
-- =====================================================

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q13', 'analytics', 'BA_GENERAL', 3, 'Uncertainty & Risk', 'Thinking about life after graduation makes you feel:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q13_A', 'BA_Y3_Q13', 'A', 'Curious', 1),
('BA_Y3_Q13_B', 'BA_Y3_Q13', 'B', 'Neutral', 2),
('BA_Y3_Q13_C', 'BA_Y3_Q13', 'C', 'Anxious', 3),
('BA_Y3_Q13_D', 'BA_Y3_Q13', 'D', 'Overwhelmed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q14', 'analytics', 'BA_GENERAL', 3, 'Uncertainty & Risk', 'You prefer a future that is:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q14_A', 'BA_Y3_Q14', 'A', 'Predictable', 1),
('BA_Y3_Q14_B', 'BA_Y3_Q14', 'B', 'Balanced', 2),
('BA_Y3_Q14_C', 'BA_Y3_Q14', 'C', 'Flexible', 3),
('BA_Y3_Q14_D', 'BA_Y3_Q14', 'D', 'Open-ended', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q15', 'analytics', 'BA_GENERAL', 3, 'Uncertainty & Risk', 'If a path has unclear outcomes but growth potential, you feel:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q15_A', 'BA_Y3_Q15', 'A', 'Interested', 1),
('BA_Y3_Q15_B', 'BA_Y3_Q15', 'B', 'Cautious', 2),
('BA_Y3_Q15_C', 'BA_Y3_Q15', 'C', 'Uncomfortable', 3),
('BA_Y3_Q15_D', 'BA_Y3_Q15', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q16', 'analytics', 'BA_GENERAL', 3, 'Uncertainty & Risk', 'Parental expectations feel:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q16_A', 'BA_Y3_Q16', 'A', 'Supportive', 1),
('BA_Y3_Q16_B', 'BA_Y3_Q16', 'B', 'Neutral', 2),
('BA_Y3_Q16_C', 'BA_Y3_Q16', 'C', 'Pressuring', 3),
('BA_Y3_Q16_D', 'BA_Y3_Q16', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q17', 'analytics', 'BA_GENERAL', 3, 'Uncertainty & Risk', 'Financial uncertainty makes you:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q17_A', 'BA_Y3_Q17', 'A', 'Calm and planning-oriented', 1),
('BA_Y3_Q17_B', 'BA_Y3_Q17', 'B', 'Slightly anxious', 2),
('BA_Y3_Q17_C', 'BA_Y3_Q17', 'C', 'Very anxious', 3),
('BA_Y3_Q17_D', 'BA_Y3_Q17', 'D', 'Panicked', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q18', 'analytics', 'BA_GENERAL', 3, 'Uncertainty & Risk', 'You would rather:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q18_A', 'BA_Y3_Q18', 'A', 'Secure stability early', 1),
('BA_Y3_Q18_B', 'BA_Y3_Q18', 'B', 'Take time to build clarity', 2),
('BA_Y3_Q18_C', 'BA_Y3_Q18', 'C', 'Explore freely', 3),
('BA_Y3_Q18_D', 'BA_Y3_Q18', 'D', 'Avoid deciding now', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: SOCIAL & REAL-WORLD ORIENTATION (6 Questions)
-- =====================================================

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q19', 'analytics', 'BA_GENERAL', 3, 'Social & Real-World Orientation', 'You feel more energized by:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q19_A', 'BA_Y3_Q19', 'A', 'Working with people', 1),
('BA_Y3_Q19_B', 'BA_Y3_Q19', 'B', 'Working independently', 2),
('BA_Y3_Q19_C', 'BA_Y3_Q19', 'C', 'A mix', 3),
('BA_Y3_Q19_D', 'BA_Y3_Q19', 'D', 'Minimal interaction', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q20', 'analytics', 'BA_GENERAL', 3, 'Social & Real-World Orientation', 'Field exposure (ground work, visits, interaction) feels:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q20_A', 'BA_Y3_Q20', 'A', 'Engaging', 1),
('BA_Y3_Q20_B', 'BA_Y3_Q20', 'B', 'Acceptable', 2),
('BA_Y3_Q20_C', 'BA_Y3_Q20', 'C', 'Draining', 3),
('BA_Y3_Q20_D', 'BA_Y3_Q20', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q21', 'analytics', 'BA_GENERAL', 3, 'Social & Real-World Orientation', 'You care most about work that:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q21_A', 'BA_Y3_Q21', 'A', 'Helps society', 1),
('BA_Y3_Q21_B', 'BA_Y3_Q21', 'B', 'Builds expertise', 2),
('BA_Y3_Q21_C', 'BA_Y3_Q21', 'C', 'Provides stability', 3),
('BA_Y3_Q21_D', 'BA_Y3_Q21', 'D', 'Offers recognition', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q22', 'analytics', 'BA_GENERAL', 3, 'Social & Real-World Orientation', 'Group discussions usually make you:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q22_A', 'BA_Y3_Q22', 'A', 'More engaged', 1),
('BA_Y3_Q22_B', 'BA_Y3_Q22', 'B', 'Neutral', 2),
('BA_Y3_Q22_C', 'BA_Y3_Q22', 'C', 'Quiet', 3),
('BA_Y3_Q22_D', 'BA_Y3_Q22', 'D', 'Withdrawn', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q23', 'analytics', 'BA_GENERAL', 3, 'Social & Real-World Orientation', 'You prefer work environments that are:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q23_A', 'BA_Y3_Q23', 'A', 'Mission-driven', 1),
('BA_Y3_Q23_B', 'BA_Y3_Q23', 'B', 'Structured', 2),
('BA_Y3_Q23_C', 'BA_Y3_Q23', 'C', 'Flexible', 3),
('BA_Y3_Q23_D', 'BA_Y3_Q23', 'D', 'Independent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q24', 'analytics', 'BA_GENERAL', 3, 'Social & Real-World Orientation', 'Authority and hierarchy feel:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q24_A', 'BA_Y3_Q24', 'A', 'Comfortable', 1),
('BA_Y3_Q24_B', 'BA_Y3_Q24', 'B', 'Acceptable', 2),
('BA_Y3_Q24_C', 'BA_Y3_Q24', 'C', 'Restrictive', 3),
('BA_Y3_Q24_D', 'BA_Y3_Q24', 'D', 'Unacceptable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: SELF-DIRECTION & INITIATIVE (6 Questions)
-- =====================================================

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q25', 'analytics', 'BA_GENERAL', 3, 'Self-Direction & Initiative', 'Without external pressure, you:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q25_A', 'BA_Y3_Q25', 'A', 'Take initiative', 1),
('BA_Y3_Q25_B', 'BA_Y3_Q25', 'B', 'Act when needed', 2),
('BA_Y3_Q25_C', 'BA_Y3_Q25', 'C', 'Delay action', 3),
('BA_Y3_Q25_D', 'BA_Y3_Q25', 'D', 'Avoid action', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q26', 'analytics', 'BA_GENERAL', 3, 'Self-Direction & Initiative', 'You have actively done any of the following: (Select up to 2)', 1, true)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q26_A', 'BA_Y3_Q26', 'A', 'Writing / blogging', 1),
('BA_Y3_Q26_B', 'BA_Y3_Q26', 'B', 'Research beyond syllabus', 2),
('BA_Y3_Q26_C', 'BA_Y3_Q26', 'C', 'Volunteering / internships', 3),
('BA_Y3_Q26_D', 'BA_Y3_Q26', 'D', 'Skill learning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q27', 'analytics', 'BA_GENERAL', 3, 'Self-Direction & Initiative', 'You usually learn skills:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q27_A', 'BA_Y3_Q27', 'A', 'Independently', 1),
('BA_Y3_Q27_B', 'BA_Y3_Q27', 'B', 'With guidance', 2),
('BA_Y3_Q27_C', 'BA_Y3_Q27', 'C', 'Only when required', 3),
('BA_Y3_Q27_D', 'BA_Y3_Q27', 'D', 'Avoid skill learning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q28', 'analytics', 'BA_GENERAL', 3, 'Self-Direction & Initiative', 'You complete tasks when:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q28_A', 'BA_Y3_Q28', 'A', 'Purpose is clear', 1),
('BA_Y3_Q28_B', 'BA_Y3_Q28', 'B', 'Deadline exists', 2),
('BA_Y3_Q28_C', 'BA_Y3_Q28', 'C', 'Someone checks', 3),
('BA_Y3_Q28_D', 'BA_Y3_Q28', 'D', 'Rarely complete', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q29', 'analytics', 'BA_GENERAL', 3, 'Self-Direction & Initiative', 'Long-term self-improvement feels:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q29_A', 'BA_Y3_Q29', 'A', 'Motivating', 1),
('BA_Y3_Q29_B', 'BA_Y3_Q29', 'B', 'Necessary', 2),
('BA_Y3_Q29_C', 'BA_Y3_Q29', 'C', 'Burdensome', 3),
('BA_Y3_Q29_D', 'BA_Y3_Q29', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q30', 'analytics', 'BA_GENERAL', 3, 'Self-Direction & Initiative', 'You prefer paths where:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q30_A', 'BA_Y3_Q30', 'A', 'Progress is visible', 1),
('BA_Y3_Q30_B', 'BA_Y3_Q30', 'B', 'Growth is gradual', 2),
('BA_Y3_Q30_C', 'BA_Y3_Q30', 'C', 'Results are quick', 3),
('BA_Y3_Q30_D', 'BA_Y3_Q30', 'D', 'Pressure is low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: INTEREST & PASSION (6 Questions)
-- =====================================================

-- Q31 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q31', 'analytics', 'BA_GENERAL', 3, 'Interest & Passion', 'Topics you naturally explore: (Select up to 2)', 1, true)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q31_A', 'BA_Y3_Q31', 'A', 'Society & governance', 1),
('BA_Y3_Q31_B', 'BA_Y3_Q31', 'B', 'Writing & ideas', 2),
('BA_Y3_Q31_C', 'BA_Y3_Q31', 'C', 'Teaching & mentoring', 3),
('BA_Y3_Q31_D', 'BA_Y3_Q31', 'D', 'Management & leadership', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q32', 'analytics', 'BA_GENERAL', 3, 'Interest & Passion', 'Creative engagement for you is:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q32_A', 'BA_Y3_Q32', 'A', 'Regular', 1),
('BA_Y3_Q32_B', 'BA_Y3_Q32', 'B', 'Occasional', 2),
('BA_Y3_Q32_C', 'BA_Y3_Q32', 'C', 'Rare', 3),
('BA_Y3_Q32_D', 'BA_Y3_Q32', 'D', 'Absent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q33', 'analytics', 'BA_GENERAL', 3, 'Interest & Passion', 'When learning something new, you enjoy:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q33_A', 'BA_Y3_Q33', 'A', 'Understanding deeply', 1),
('BA_Y3_Q33_B', 'BA_Y3_Q33', 'B', 'Applying practically', 2),
('BA_Y3_Q33_C', 'BA_Y3_Q33', 'C', 'Sharing insights', 3),
('BA_Y3_Q33_D', 'BA_Y3_Q33', 'D', 'Just finishing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q34', 'analytics', 'BA_GENERAL', 3, 'Interest & Passion', 'You feel most ''yourself'' when:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q34_A', 'BA_Y3_Q34', 'A', 'Thinking quietly', 1),
('BA_Y3_Q34_B', 'BA_Y3_Q34', 'B', 'Communicating', 2),
('BA_Y3_Q34_C', 'BA_Y3_Q34', 'C', 'Organizing', 3),
('BA_Y3_Q34_D', 'BA_Y3_Q34', 'D', 'Executing tasks', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q35', 'analytics', 'BA_GENERAL', 3, 'Interest & Passion', 'Recognition matters to you:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q35_A', 'BA_Y3_Q35', 'A', 'Very little', 1),
('BA_Y3_Q35_B', 'BA_Y3_Q35', 'B', 'Somewhat', 2),
('BA_Y3_Q35_C', 'BA_Y3_Q35', 'C', 'A lot', 3),
('BA_Y3_Q35_D', 'BA_Y3_Q35', 'D', 'Extremely', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q36', 'analytics', 'BA_GENERAL', 3, 'Interest & Passion', 'Passion for you means:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q36_A', 'BA_Y3_Q36', 'A', 'Meaningful work', 1),
('BA_Y3_Q36_B', 'BA_Y3_Q36', 'B', 'Stability', 2),
('BA_Y3_Q36_C', 'BA_Y3_Q36', 'C', 'Growth', 3),
('BA_Y3_Q36_D', 'BA_Y3_Q36', 'D', 'Enjoyment', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 7: STABILITY vs EXPLORATION (6 Questions)
-- =====================================================

-- Q37
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q37', 'analytics', 'BA_GENERAL', 3, 'Stability vs Exploration', 'If given a safe but slow path, you would:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q37_A', 'BA_Y3_Q37', 'A', 'Accept', 1),
('BA_Y3_Q37_B', 'BA_Y3_Q37', 'B', 'Consider', 2),
('BA_Y3_Q37_C', 'BA_Y3_Q37', 'C', 'Hesitate', 3),
('BA_Y3_Q37_D', 'BA_Y3_Q37', 'D', 'Reject', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q38', 'analytics', 'BA_GENERAL', 3, 'Stability vs Exploration', 'You feel time pressure to ''settle'':', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q38_A', 'BA_Y3_Q38', 'A', 'Strongly', 1),
('BA_Y3_Q38_B', 'BA_Y3_Q38', 'B', 'Moderately', 2),
('BA_Y3_Q38_C', 'BA_Y3_Q38', 'C', 'Slightly', 3),
('BA_Y3_Q38_D', 'BA_Y3_Q38', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q39', 'analytics', 'BA_GENERAL', 3, 'Stability vs Exploration', 'You would rather delay success than:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q39_A', 'BA_Y3_Q39', 'A', 'Lose clarity', 1),
('BA_Y3_Q39_B', 'BA_Y3_Q39', 'B', 'Lose stability', 2),
('BA_Y3_Q39_C', 'BA_Y3_Q39', 'C', 'Lose interest', 3),
('BA_Y3_Q39_D', 'BA_Y3_Q39', 'D', 'Lose freedom', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q40', 'analytics', 'BA_GENERAL', 3, 'Stability vs Exploration', 'Risk-taking for you is:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q40_A', 'BA_Y3_Q40', 'A', 'Strategic', 1),
('BA_Y3_Q40_B', 'BA_Y3_Q40', 'B', 'Limited', 2),
('BA_Y3_Q40_C', 'BA_Y3_Q40', 'C', 'Stressful', 3),
('BA_Y3_Q40_D', 'BA_Y3_Q40', 'D', 'Avoided', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q41
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q41', 'analytics', 'BA_GENERAL', 3, 'Stability vs Exploration', 'At this stage, your biggest concern is:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q41_A', 'BA_Y3_Q41', 'A', 'Respect & dignity', 1),
('BA_Y3_Q41_B', 'BA_Y3_Q41', 'B', 'Financial stability', 2),
('BA_Y3_Q41_C', 'BA_Y3_Q41', 'C', 'Direction clarity', 3),
('BA_Y3_Q41_D', 'BA_Y3_Q41', 'D', 'Not falling behind', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q42
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q42', 'analytics', 'BA_GENERAL', 3, 'Stability vs Exploration', 'Right now, you feel most ready for:', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q42_A', 'BA_Y3_Q42', 'A', 'Structured next step', 1),
('BA_Y3_Q42_B', 'BA_Y3_Q42', 'B', 'Skill building', 2),
('BA_Y3_Q42_C', 'BA_Y3_Q42', 'C', 'Exploration', 3),
('BA_Y3_Q42_D', 'BA_Y3_Q42', 'D', 'Time to think', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 8: OUTCOME ORIENTATION (3 Questions)
-- =====================================================

-- Q43 (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q43', 'analytics', 'BA_GENERAL', 3, 'Outcome Orientation', 'Which outcomes matter most to you right now? (Select up to 2)', 1, true)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q43_A', 'BA_Y3_Q43', 'A', 'Financial independence', 1),
('BA_Y3_Q43_B', 'BA_Y3_Q43', 'B', 'Family expectations & stability', 2),
('BA_Y3_Q43_C', 'BA_Y3_Q43', 'C', 'Not wasting time', 3),
('BA_Y3_Q43_D', 'BA_Y3_Q43', 'D', 'Choosing a direction I won''t regret', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q44
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q44', 'analytics', 'BA_GENERAL', 3, 'Outcome Orientation', 'How soon do you want your next step to start making sense in real life?', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q44_A', 'BA_Y3_Q44', 'A', 'Within 1 year', 1),
('BA_Y3_Q44_B', 'BA_Y3_Q44', 'B', '2-3 years is acceptable', 2),
('BA_Y3_Q44_C', 'BA_Y3_Q44', 'C', 'I''m okay with a longer horizon if meaningful', 3),
('BA_Y3_Q44_D', 'BA_Y3_Q44', 'D', 'I''m not sure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q45
INSERT INTO questions (question_id, domain, branch, year, category, text, version, is_multiselect) VALUES
('BA_Y3_Q45', 'analytics', 'BA_GENERAL', 3, 'Outcome Orientation', 'Right now, which feels more important?', 1, false)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_Y3_Q45_A', 'BA_Y3_Q45', 'A', 'Predictability & security', 1),
('BA_Y3_Q45_B', 'BA_Y3_Q45', 'B', 'Growth with some uncertainty', 2),
('BA_Y3_Q45_C', 'BA_Y3_Q45', 'C', 'Keeping options open', 3),
('BA_Y3_Q45_D', 'BA_Y3_Q45', 'D', 'Finding meaning first', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Check table created
SELECT 'ba_y3_analytics table created' AS status, COUNT(*) AS row_count FROM ba_y3_analytics;

-- Check questions inserted
SELECT 'BA Y3 Questions' AS status, COUNT(*) AS count FROM questions WHERE branch = 'BA_GENERAL' AND year = 3;

-- Check options inserted
SELECT 'BA Y3 Options' AS status, COUNT(*) AS count FROM question_options WHERE question_id LIKE 'BA_Y3_%';

-- Check multi-select questions
SELECT 'Multi-select Questions' AS status, question_id, text FROM questions WHERE branch = 'BA_GENERAL' AND year = 3 AND is_multiselect = true;


