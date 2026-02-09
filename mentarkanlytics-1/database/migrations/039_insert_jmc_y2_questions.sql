-- =====================================================
-- MIGRATION 039: Insert JMC Year-2 Questions and Options
-- Academic Question Layer - Journalism & Mass Communication Year 2
-- =====================================================
-- 
-- This migration inserts:
-- - 43 JMC Year-2 academic questions across 10 sections
-- - Includes 4 multi-select questions (Q32, Q37, Q39, Q41)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions handled in application code (multiSelectHandler.ts)
-- - Year 2 framing: Exploratory, permission-giving, building-focused
-- =====================================================

-- =====================================================
-- SECTION A: MEDIA WORK ORIENTATION DISCOVERY (6 Questions)
-- =====================================================

-- Q1: Which type of work feels more interesting to you right now?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q1', 'academic', 'JMC', 2, 'Media Work Orientation Discovery', 'Which type of work feels more interesting to you right now?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q1_A', 'JMC_Y2_Q1', 'A', 'Going out, talking to people, observing situations', 1),
('JMC_Y2_Q1_B', 'JMC_Y2_Q1', 'B', 'Writing, editing, refining ideas', 2),
('JMC_Y2_Q1_C', 'JMC_Y2_Q1', 'C', 'Researching deeply before expressing', 3),
('JMC_Y2_Q1_D', 'JMC_Y2_Q1', 'D', 'Creating visual/audio content', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: When news breaks suddenly, you usually feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q2', 'academic', 'JMC', 2, 'Media Work Orientation Discovery', 'When news breaks suddenly, you usually feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q2_A', 'JMC_Y2_Q2', 'A', 'Excited and curious', 1),
('JMC_Y2_Q2_B', 'JMC_Y2_Q2', 'B', 'Slightly stressed but interested', 2),
('JMC_Y2_Q2_C', 'JMC_Y2_Q2', 'C', 'Overwhelmed', 3),
('JMC_Y2_Q2_D', 'JMC_Y2_Q2', 'D', 'Disconnected', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: You prefer work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q3', 'academic', 'JMC', 2, 'Media Work Orientation Discovery', 'You prefer work that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q3_A', 'JMC_Y2_Q3', 'A', 'Fast-paced and reactive', 1),
('JMC_Y2_Q3_B', 'JMC_Y2_Q3', 'B', 'Balanced between speed and depth', 2),
('JMC_Y2_Q3_C', 'JMC_Y2_Q3', 'C', 'Slow but thoughtful', 3),
('JMC_Y2_Q3_D', 'JMC_Y2_Q3', 'D', 'Predictable and planned', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: How do you feel about deadlines that change suddenly?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q4', 'academic', 'JMC', 2, 'Media Work Orientation Discovery', 'How do you feel about deadlines that change suddenly?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q4_A', 'JMC_Y2_Q4', 'A', 'I adapt quickly', 1),
('JMC_Y2_Q4_B', 'JMC_Y2_Q4', 'B', 'I manage but it''s challenging', 2),
('JMC_Y2_Q4_C', 'JMC_Y2_Q4', 'C', 'It affects my output', 3),
('JMC_Y2_Q4_D', 'JMC_Y2_Q4', 'D', 'It''s difficult to handle', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Which role are you curious to explore more?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q5', 'academic', 'JMC', 2, 'Media Work Orientation Discovery', 'Which role are you curious to explore more?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q5_A', 'JMC_Y2_Q5', 'A', 'Reporter / on-ground observer', 1),
('JMC_Y2_Q5_B', 'JMC_Y2_Q5', 'B', 'Editor / content strategist', 2),
('JMC_Y2_Q5_C', 'JMC_Y2_Q5', 'C', 'Researcher / analyst', 3),
('JMC_Y2_Q5_D', 'JMC_Y2_Q5', 'D', 'Creator (video, audio, design)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Do you enjoy collaborating with many people daily?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q6', 'academic', 'JMC', 2, 'Media Work Orientation Discovery', 'Do you enjoy collaborating with many people daily?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q6_A', 'JMC_Y2_Q6', 'A', 'Yes, very much', 1),
('JMC_Y2_Q6_B', 'JMC_Y2_Q6', 'B', 'Sometimes', 2),
('JMC_Y2_Q6_C', 'JMC_Y2_Q6', 'C', 'Rarely', 3),
('JMC_Y2_Q6_D', 'JMC_Y2_Q6', 'D', 'I prefer working alone', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION B: COMMUNICATION MODE EXPLORATION (6 Questions)
-- =====================================================

-- Q7: Which form of expression are you exploring more?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q7', 'academic', 'JMC', 2, 'Communication Mode Exploration', 'Which form of expression are you exploring more?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q7_A', 'JMC_Y2_Q7', 'A', 'Writing', 1),
('JMC_Y2_Q7_B', 'JMC_Y2_Q7', 'B', 'Speaking', 2),
('JMC_Y2_Q7_C', 'JMC_Y2_Q7', 'C', 'Visual storytelling', 3),
('JMC_Y2_Q7_D', 'JMC_Y2_Q7', 'D', 'Combination of all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: When asked to create content regularly, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q8', 'academic', 'JMC', 2, 'Communication Mode Exploration', 'When asked to create content regularly, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q8_A', 'JMC_Y2_Q8', 'A', 'Enjoy the rhythm', 1),
('JMC_Y2_Q8_B', 'JMC_Y2_Q8', 'B', 'Manage with effort', 2),
('JMC_Y2_Q8_C', 'JMC_Y2_Q8', 'C', 'Feel creatively drained', 3),
('JMC_Y2_Q8_D', 'JMC_Y2_Q8', 'D', 'Find it difficult to maintain', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Editing your own work feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q9', 'academic', 'JMC', 2, 'Communication Mode Exploration', 'Editing your own work feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q9_A', 'JMC_Y2_Q9', 'A', 'Satisfying', 1),
('JMC_Y2_Q9_B', 'JMC_Y2_Q9', 'B', 'Necessary but tiring', 2),
('JMC_Y2_Q9_C', 'JMC_Y2_Q9', 'C', 'Frustrating', 3),
('JMC_Y2_Q9_D', 'JMC_Y2_Q9', 'D', 'Challenging', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: If your work gets low engagement, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q10', 'academic', 'JMC', 2, 'Communication Mode Exploration', 'If your work gets low engagement, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q10_A', 'JMC_Y2_Q10', 'A', 'Keep improving quietly', 1),
('JMC_Y2_Q10_B', 'JMC_Y2_Q10', 'B', 'Feel affected but continue', 2),
('JMC_Y2_Q10_C', 'JMC_Y2_Q10', 'C', 'Doubt your ability', 3),
('JMC_Y2_Q10_D', 'JMC_Y2_Q10', 'D', 'Lose motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Creative ideas for you come:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q11', 'academic', 'JMC', 2, 'Communication Mode Exploration', 'Creative ideas for you come:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q11_A', 'JMC_Y2_Q11', 'A', 'Naturally and often', 1),
('JMC_Y2_Q11_B', 'JMC_Y2_Q11', 'B', 'With effort', 2),
('JMC_Y2_Q11_C', 'JMC_Y2_Q11', 'C', 'Rarely', 3),
('JMC_Y2_Q11_D', 'JMC_Y2_Q11', 'D', 'Only under pressure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Working without appreciation for long periods feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q12', 'academic', 'JMC', 2, 'Communication Mode Exploration', 'Working without appreciation for long periods feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q12_A', 'JMC_Y2_Q12', 'A', 'Normal', 1),
('JMC_Y2_Q12_B', 'JMC_Y2_Q12', 'B', 'Difficult but manageable', 2),
('JMC_Y2_Q12_C', 'JMC_Y2_Q12', 'C', 'Very demotivating', 3),
('JMC_Y2_Q12_D', 'JMC_Y2_Q12', 'D', 'Unacceptable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION C: CREATIVE OUTPUT PATTERNS (5 Questions)
-- =====================================================

-- Q13: Your creative energy flows best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q13', 'academic', 'JMC', 2, 'Creative Output Patterns', 'Your creative energy flows best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q13_A', 'JMC_Y2_Q13', 'A', 'You have structure and deadlines', 1),
('JMC_Y2_Q13_B', 'JMC_Y2_Q13', 'B', 'You have flexibility and freedom', 2),
('JMC_Y2_Q13_C', 'JMC_Y2_Q13', 'C', 'You''re working on something you care about', 3),
('JMC_Y2_Q13_D', 'JMC_Y2_Q13', 'D', 'You''re collaborating with others', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: How consistent is your creative output?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q14', 'academic', 'JMC', 2, 'Creative Output Patterns', 'How consistent is your creative output?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q14_A', 'JMC_Y2_Q14', 'A', 'Very consistent (regular output)', 1),
('JMC_Y2_Q14_B', 'JMC_Y2_Q14', 'B', 'Somewhat consistent (with effort)', 2),
('JMC_Y2_Q14_C', 'JMC_Y2_Q14', 'C', 'Inconsistent (depends on mood)', 3),
('JMC_Y2_Q14_D', 'JMC_Y2_Q14', 'D', 'Rarely consistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: When you feel creatively drained, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q15', 'academic', 'JMC', 2, 'Creative Output Patterns', 'When you feel creatively drained, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q15_A', 'JMC_Y2_Q15', 'A', 'Take a break and recharge', 1),
('JMC_Y2_Q15_B', 'JMC_Y2_Q15', 'B', 'Push through anyway', 2),
('JMC_Y2_Q15_C', 'JMC_Y2_Q15', 'C', 'Feel stuck for a while', 3),
('JMC_Y2_Q15_D', 'JMC_Y2_Q15', 'D', 'Avoid creative work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: You create content mostly because:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q16', 'academic', 'JMC', 2, 'Creative Output Patterns', 'You create content mostly because:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q16_A', 'JMC_Y2_Q16', 'A', 'You enjoy the process', 1),
('JMC_Y2_Q16_B', 'JMC_Y2_Q16', 'B', 'You want to build skills', 2),
('JMC_Y2_Q16_C', 'JMC_Y2_Q16', 'C', 'You need external validation', 3),
('JMC_Y2_Q16_D', 'JMC_Y2_Q16', 'D', 'You''re required to', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: How do you feel about creating without external feedback?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q17', 'academic', 'JMC', 2, 'Creative Output Patterns', 'How do you feel about creating without external feedback?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q17_A', 'JMC_Y2_Q17', 'A', 'Comfortable', 1),
('JMC_Y2_Q17_B', 'JMC_Y2_Q17', 'B', 'Somewhat comfortable', 2),
('JMC_Y2_Q17_C', 'JMC_Y2_Q17', 'C', 'Uncomfortable', 3),
('JMC_Y2_Q17_D', 'JMC_Y2_Q17', 'D', 'Very uncomfortable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION D: RESILIENCE BUILDING (5 Questions)
-- =====================================================

-- Q18: When you receive feedback on your work, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q18', 'academic', 'JMC', 2, 'Resilience Building', 'When you receive feedback on your work, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q18_A', 'JMC_Y2_Q18', 'A', 'Use it to improve', 1),
('JMC_Y2_Q18_B', 'JMC_Y2_Q18', 'B', 'Feel slightly defensive but listen', 2),
('JMC_Y2_Q18_C', 'JMC_Y2_Q18', 'C', 'Feel emotionally affected', 3),
('JMC_Y2_Q18_D', 'JMC_Y2_Q18', 'D', 'Avoid similar work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: When your work gets rejected or ignored, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q19', 'academic', 'JMC', 2, 'Resilience Building', 'When your work gets rejected or ignored, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q19_A', 'JMC_Y2_Q19', 'A', 'Try again with improvements', 1),
('JMC_Y2_Q19_B', 'JMC_Y2_Q19', 'B', 'Feel discouraged but continue', 2),
('JMC_Y2_Q19_C', 'JMC_Y2_Q19', 'C', 'Take it personally', 3),
('JMC_Y2_Q19_D', 'JMC_Y2_Q19', 'D', 'Stop trying', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Public judgment or opinions on your work:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q20', 'academic', 'JMC', 2, 'Resilience Building', 'Public judgment or opinions on your work:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q20_A', 'JMC_Y2_Q20', 'A', 'Don''t affect you much', 1),
('JMC_Y2_Q20_B', 'JMC_Y2_Q20', 'B', 'Affect you slightly', 2),
('JMC_Y2_Q20_C', 'JMC_Y2_Q20', 'C', 'Affect your confidence', 3),
('JMC_Y2_Q20_D', 'JMC_Y2_Q20', 'D', 'Make you anxious', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21: When progress is slow, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q21', 'academic', 'JMC', 2, 'Resilience Building', 'When progress is slow, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q21_A', 'JMC_Y2_Q21', 'A', 'Stay patient and keep working', 1),
('JMC_Y2_Q21_B', 'JMC_Y2_Q21', 'B', 'Push harder', 2),
('JMC_Y2_Q21_C', 'JMC_Y2_Q21', 'C', 'Feel restless', 3),
('JMC_Y2_Q21_D', 'JMC_Y2_Q21', 'D', 'Feel lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: How are you learning to handle criticism?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q22', 'academic', 'JMC', 2, 'Resilience Building', 'How are you learning to handle criticism?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q22_A', 'JMC_Y2_Q22', 'A', 'You''re getting better at it', 1),
('JMC_Y2_Q22_B', 'JMC_Y2_Q22', 'B', 'It''s still challenging', 2),
('JMC_Y2_Q22_C', 'JMC_Y2_Q22', 'C', 'It affects you deeply', 3),
('JMC_Y2_Q22_D', 'JMC_Y2_Q22', 'D', 'You avoid it when possible', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION E: STRUCTURE & SELF-DIRECTION (5 Questions)
-- =====================================================

-- Q23: Your daily routine is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q23', 'academic', 'JMC', 2, 'Structure & Self-Direction', 'Your daily routine is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q23_A', 'JMC_Y2_Q23', 'A', 'Structured and consistent', 1),
('JMC_Y2_Q23_B', 'JMC_Y2_Q23', 'B', 'Semi-structured', 2),
('JMC_Y2_Q23_C', 'JMC_Y2_Q23', 'C', 'Irregular', 3),
('JMC_Y2_Q23_D', 'JMC_Y2_Q23', 'D', 'Chaotic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: You work best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q24', 'academic', 'JMC', 2, 'Structure & Self-Direction', 'You work best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q24_A', 'JMC_Y2_Q24', 'A', 'Self-planned', 1),
('JMC_Y2_Q24_B', 'JMC_Y2_Q24', 'B', 'Light guidance exists', 2),
('JMC_Y2_Q24_C', 'JMC_Y2_Q24', 'C', 'Someone supervises', 3),
('JMC_Y2_Q24_D', 'JMC_Y2_Q24', 'D', 'Strict structure is enforced', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Long-term goals for you are:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q25', 'academic', 'JMC', 2, 'Structure & Self-Direction', 'Long-term goals for you are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q25_A', 'JMC_Y2_Q25', 'A', 'Clear and motivating', 1),
('JMC_Y2_Q25_B', 'JMC_Y2_Q25', 'B', 'Somewhat clear', 2),
('JMC_Y2_Q25_C', 'JMC_Y2_Q25', 'C', 'Vague', 3),
('JMC_Y2_Q25_D', 'JMC_Y2_Q25', 'D', 'Confusing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: You actively build skills outside college because:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q26', 'academic', 'JMC', 2, 'Structure & Self-Direction', 'You actively build skills outside college because:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q26_A', 'JMC_Y2_Q26', 'A', 'You enjoy learning', 1),
('JMC_Y2_Q26_B', 'JMC_Y2_Q26', 'B', 'You feel it''s necessary', 2),
('JMC_Y2_Q26_C', 'JMC_Y2_Q26', 'C', 'You feel pressured', 3),
('JMC_Y2_Q26_D', 'JMC_Y2_Q26', 'D', 'You rarely do', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: Without deadlines, your productivity:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q27', 'academic', 'JMC', 2, 'Structure & Self-Direction', 'Without deadlines, your productivity:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q27_A', 'JMC_Y2_Q27', 'A', 'Remains high', 1),
('JMC_Y2_Q27_B', 'JMC_Y2_Q27', 'B', 'Drops slightly', 2),
('JMC_Y2_Q27_C', 'JMC_Y2_Q27', 'C', 'Drops a lot', 3),
('JMC_Y2_Q27_D', 'JMC_Y2_Q27', 'D', 'Almost disappears', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION F: VALUES & INTEREST ALIGNMENT (5 Questions)
-- =====================================================

-- Q28: You prefer work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q28', 'academic', 'JMC', 2, 'Values & Interest Alignment', 'You prefer work that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q28_A', 'JMC_Y2_Q28', 'A', 'Meaningful even if unstable', 1),
('JMC_Y2_Q28_B', 'JMC_Y2_Q28', 'B', 'Balanced between meaning and pay', 2),
('JMC_Y2_Q28_C', 'JMC_Y2_Q28', 'C', 'Stable even if less meaningful', 3),
('JMC_Y2_Q28_D', 'JMC_Y2_Q28', 'D', 'Mostly financially secure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: How do you feel about commercial pressure influencing content?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q29', 'academic', 'JMC', 2, 'Values & Interest Alignment', 'How do you feel about commercial pressure influencing content?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q29_A', 'JMC_Y2_Q29', 'A', 'You accept it', 1),
('JMC_Y2_Q29_B', 'JMC_Y2_Q29', 'B', 'You adjust cautiously', 2),
('JMC_Y2_Q29_C', 'JMC_Y2_Q29', 'C', 'You feel conflicted', 3),
('JMC_Y2_Q29_D', 'JMC_Y2_Q29', 'D', 'You strongly resist', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: You would rather be known for:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q30', 'academic', 'JMC', 2, 'Values & Interest Alignment', 'You would rather be known for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q30_A', 'JMC_Y2_Q30', 'A', 'Integrity', 1),
('JMC_Y2_Q30_B', 'JMC_Y2_Q30', 'B', 'Impact', 2),
('JMC_Y2_Q30_C', 'JMC_Y2_Q30', 'C', 'Creativity', 3),
('JMC_Y2_Q30_D', 'JMC_Y2_Q30', 'D', 'Stability', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: Social issues interest you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q31', 'academic', 'JMC', 2, 'Values & Interest Alignment', 'Social issues interest you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q31_A', 'JMC_Y2_Q31', 'A', 'Deeply', 1),
('JMC_Y2_Q31_B', 'JMC_Y2_Q31', 'B', 'Moderately', 2),
('JMC_Y2_Q31_C', 'JMC_Y2_Q31', 'C', 'Slightly', 3),
('JMC_Y2_Q31_D', 'JMC_Y2_Q31', 'D', 'Not much', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Which areas interest you most? (Multi-select, max 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q32', 'academic', 'JMC', 2, 'Values & Interest Alignment', 'Which areas interest you most? (Select up to 3)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q32_A', 'JMC_Y2_Q32', 'A', 'Politics & policy', 1),
('JMC_Y2_Q32_B', 'JMC_Y2_Q32', 'B', 'Society & development', 2),
('JMC_Y2_Q32_C', 'JMC_Y2_Q32', 'C', 'Culture & arts', 3),
('JMC_Y2_Q32_D', 'JMC_Y2_Q32', 'D', 'Sports', 4),
('JMC_Y2_Q32_E', 'JMC_Y2_Q32', 'E', 'Entertainment', 5),
('JMC_Y2_Q32_F', 'JMC_Y2_Q32', 'F', 'Business & economy', 6),
('JMC_Y2_Q32_G', 'JMC_Y2_Q32', 'G', 'Technology', 7),
('JMC_Y2_Q32_H', 'JMC_Y2_Q32', 'H', 'Environment', 8)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION G: SKILL BUILDING READINESS (4 Questions)
-- =====================================================

-- Q33: How eager are you to learn new media skills?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q33', 'academic', 'JMC', 2, 'Skill Building Readiness', 'How eager are you to learn new media skills?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q33_A', 'JMC_Y2_Q33', 'A', 'Very eager (actively learning)', 1),
('JMC_Y2_Q33_B', 'JMC_Y2_Q33', 'B', 'Eager (when time permits)', 2),
('JMC_Y2_Q33_C', 'JMC_Y2_Q33', 'C', 'Somewhat interested', 3),
('JMC_Y2_Q33_D', 'JMC_Y2_Q33', 'D', 'Not very interested', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: You build skills mostly through:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q34', 'academic', 'JMC', 2, 'Skill Building Readiness', 'You build skills mostly through:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q34_A', 'JMC_Y2_Q34', 'A', 'Self-learning (online courses, practice)', 1),
('JMC_Y2_Q34_B', 'JMC_Y2_Q34', 'B', 'College courses and assignments', 2),
('JMC_Y2_Q34_C', 'JMC_Y2_Q34', 'C', 'Internships and projects', 3),
('JMC_Y2_Q34_D', 'JMC_Y2_Q34', 'D', 'You don''t actively build skills', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: What do you see as your biggest skill gap?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q35', 'academic', 'JMC', 2, 'Skill Building Readiness', 'What do you see as your biggest skill gap?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q35_A', 'JMC_Y2_Q35', 'A', 'Technical skills (video, audio, design)', 1),
('JMC_Y2_Q35_B', 'JMC_Y2_Q35', 'B', 'Writing and communication', 2),
('JMC_Y2_Q35_C', 'JMC_Y2_Q35', 'C', 'Industry knowledge', 3),
('JMC_Y2_Q35_D', 'JMC_Y2_Q35', 'D', 'Portfolio building', 4),
('JMC_Y2_Q35_E', 'JMC_Y2_Q35', 'E', 'Not sure yet', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: How confident are you in your current media skills?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q36', 'academic', 'JMC', 2, 'Skill Building Readiness', 'How confident are you in your current media skills?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q36_A', 'JMC_Y2_Q36', 'A', 'Very confident', 1),
('JMC_Y2_Q36_B', 'JMC_Y2_Q36', 'B', 'Somewhat confident', 2),
('JMC_Y2_Q36_C', 'JMC_Y2_Q36', 'C', 'Not very confident', 3),
('JMC_Y2_Q36_D', 'JMC_Y2_Q36', 'D', 'Not confident at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION H: PORTFOLIO DEVELOPMENT READINESS (4 Questions)
-- =====================================================

-- Q37: What portfolio work do you currently have? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q37', 'academic', 'JMC', 2, 'Portfolio Development Readiness', 'What portfolio work do you currently have? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q37_A', 'JMC_Y2_Q37', 'A', 'Personal blog or website', 1),
('JMC_Y2_Q37_B', 'JMC_Y2_Q37', 'B', 'College magazine/newspaper work', 2),
('JMC_Y2_Q37_C', 'JMC_Y2_Q37', 'C', 'Internship projects', 3),
('JMC_Y2_Q37_D', 'JMC_Y2_Q37', 'D', 'Freelance writing/content', 4),
('JMC_Y2_Q37_E', 'JMC_Y2_Q37', 'E', 'Social media content (substantial)', 5),
('JMC_Y2_Q37_F', 'JMC_Y2_Q37', 'F', 'No portfolio work yet', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: How actively are you building your portfolio?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q38', 'academic', 'JMC', 2, 'Portfolio Development Readiness', 'How actively are you building your portfolio?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q38_A', 'JMC_Y2_Q38', 'A', 'Very actively (weekly work)', 1),
('JMC_Y2_Q38_B', 'JMC_Y2_Q38', 'B', 'Regularly (monthly work)', 2),
('JMC_Y2_Q38_C', 'JMC_Y2_Q38', 'C', 'Occasionally (when motivated)', 3),
('JMC_Y2_Q38_D', 'JMC_Y2_Q38', 'D', 'Rarely or not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: Which portfolio areas should you prioritize? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q39', 'academic', 'JMC', 2, 'Portfolio Development Readiness', 'Which portfolio areas should you prioritize? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q39_A', 'JMC_Y2_Q39', 'A', 'Writing samples (articles, blogs)', 1),
('JMC_Y2_Q39_B', 'JMC_Y2_Q39', 'B', 'Video content (reels, documentaries)', 2),
('JMC_Y2_Q39_C', 'JMC_Y2_Q39', 'C', 'Audio content (podcasts, radio)', 3),
('JMC_Y2_Q39_D', 'JMC_Y2_Q39', 'D', 'Visual design (graphics, layouts)', 4),
('JMC_Y2_Q39_E', 'JMC_Y2_Q39', 'E', 'Photography portfolio', 5),
('JMC_Y2_Q39_F', 'JMC_Y2_Q39', 'F', 'Research/report writing', 6),
('JMC_Y2_Q39_G', 'JMC_Y2_Q39', 'G', 'Social media strategy examples', 7)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: How confident are you about building a portfolio?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q40', 'academic', 'JMC', 2, 'Portfolio Development Readiness', 'How confident are you about building a portfolio?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q40_A', 'JMC_Y2_Q40', 'A', 'Very confident (know what to do)', 1),
('JMC_Y2_Q40_B', 'JMC_Y2_Q40', 'B', 'Somewhat confident (have ideas)', 2),
('JMC_Y2_Q40_C', 'JMC_Y2_Q40', 'C', 'Not very confident (unsure where to start)', 3),
('JMC_Y2_Q40_D', 'JMC_Y2_Q40', 'D', 'Not confident at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION I: INDUSTRY EXPOSURE & LEARNING (3 Questions)
-- =====================================================

-- Q41: What industry experience do you have? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q41', 'academic', 'JMC', 2, 'Industry Exposure & Learning', 'What industry experience do you have? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q41_A', 'JMC_Y2_Q41', 'A', 'Internships', 1),
('JMC_Y2_Q41_B', 'JMC_Y2_Q41', 'B', 'Industry workshops/events', 2),
('JMC_Y2_Q41_C', 'JMC_Y2_Q41', 'C', 'Guest lectures/talks', 3),
('JMC_Y2_Q41_D', 'JMC_Y2_Q41', 'D', 'Online courses/certifications', 4),
('JMC_Y2_Q41_E', 'JMC_Y2_Q41', 'E', 'Networking events', 5),
('JMC_Y2_Q41_F', 'JMC_Y2_Q41', 'F', 'No industry experience yet', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q42: How do you learn about the media industry?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q42', 'academic', 'JMC', 2, 'Industry Exposure & Learning', 'How do you learn about the media industry?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q42_A', 'JMC_Y2_Q42', 'A', 'Through internships and projects', 1),
('JMC_Y2_Q42_B', 'JMC_Y2_Q42', 'B', 'Through college courses and faculty', 2),
('JMC_Y2_Q42_C', 'JMC_Y2_Q42', 'C', 'Through online research and media', 3),
('JMC_Y2_Q42_D', 'JMC_Y2_Q42', 'D', 'Through networking and conversations', 4),
('JMC_Y2_Q42_E', 'JMC_Y2_Q42', 'E', 'Not actively learning about it', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q43: How well do you understand how the media industry works?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q43', 'academic', 'JMC', 2, 'Industry Exposure & Learning', 'How well do you understand how the media industry works?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q43_A', 'JMC_Y2_Q43', 'A', 'Very well (clear understanding)', 1),
('JMC_Y2_Q43_B', 'JMC_Y2_Q43', 'B', 'Somewhat well (basic understanding)', 2),
('JMC_Y2_Q43_C', 'JMC_Y2_Q43', 'C', 'Not very well (confused)', 3),
('JMC_Y2_Q43_D', 'JMC_Y2_Q43', 'D', 'Not at all (very unclear)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION J: PATH EXPLORATION READINESS (2 Questions)
-- =====================================================

-- Q44: How open are you to exploring different media paths?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q44', 'academic', 'JMC', 2, 'Path Exploration Readiness', 'How open are you to exploring different media paths?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q44_A', 'JMC_Y2_Q44', 'A', 'Very open (want to explore everything)', 1),
('JMC_Y2_Q44_B', 'JMC_Y2_Q44', 'B', 'Somewhat open (interested in a few paths)', 2),
('JMC_Y2_Q44_C', 'JMC_Y2_Q44', 'C', 'Not very open (prefer to focus on one)', 3),
('JMC_Y2_Q44_D', 'JMC_Y2_Q44', 'D', 'Not open (already decided)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q45: Right now, you're looking for:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y2_Q45', 'academic', 'JMC', 2, 'Path Exploration Readiness', 'Right now, you''re looking for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y2_Q45_A', 'JMC_Y2_Q45', 'A', 'Exploration and options', 1),
('JMC_Y2_Q45_B', 'JMC_Y2_Q45', 'B', 'Direction and clarity', 2),
('JMC_Y2_Q45_C', 'JMC_Y2_Q45', 'C', 'Confidence and validation', 3),
('JMC_Y2_Q45_D', 'JMC_Y2_Q45', 'D', 'Permission to pivot', 4)
ON CONFLICT (option_id) DO NOTHING;


