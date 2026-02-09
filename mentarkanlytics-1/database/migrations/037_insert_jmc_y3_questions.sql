-- =====================================================
-- MIGRATION 037: Insert JMC Year-3 Questions and Options
-- Academic Question Layer - Journalism & Mass Communication Year 3
-- =====================================================
-- 
-- This migration inserts:
-- - 50 JMC Year-3 academic questions across 12 sections
-- - Includes 9 multi-select questions
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions handled in application code (multiSelectHandler.ts)
-- =====================================================

-- =====================================================
-- SECTION A: MEDIA WORK ORIENTATION (6 Questions)
-- =====================================================

-- Q1: Which type of work energizes you more?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q1', 'academic', 'JMC', 3, 'Media Work Orientation', 'Which type of work energizes you more?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q1_A', 'JMC_Y3_Q1', 'A', 'Going out, talking to people, observing situations', 1),
('JMC_Y3_Q1_B', 'JMC_Y3_Q1', 'B', 'Writing, editing, refining ideas', 2),
('JMC_Y3_Q1_C', 'JMC_Y3_Q1', 'C', 'Researching deeply before expressing', 3),
('JMC_Y3_Q1_D', 'JMC_Y3_Q1', 'D', 'Creating visual/audio content', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: When news breaks suddenly, you usually feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q2', 'academic', 'JMC', 3, 'Media Work Orientation', 'When news breaks suddenly, you usually feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q2_A', 'JMC_Y3_Q2', 'A', 'Excited and alert', 1),
('JMC_Y3_Q2_B', 'JMC_Y3_Q2', 'B', 'Slightly stressed but curious', 2),
('JMC_Y3_Q2_C', 'JMC_Y3_Q2', 'C', 'Overwhelmed', 3),
('JMC_Y3_Q2_D', 'JMC_Y3_Q2', 'D', 'Disconnected', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: You prefer work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q3', 'academic', 'JMC', 3, 'Media Work Orientation', 'You prefer work that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q3_A', 'JMC_Y3_Q3', 'A', 'Fast-paced and reactive', 1),
('JMC_Y3_Q3_B', 'JMC_Y3_Q3', 'B', 'Balanced between speed and depth', 2),
('JMC_Y3_Q3_C', 'JMC_Y3_Q3', 'C', 'Slow but thoughtful', 3),
('JMC_Y3_Q3_D', 'JMC_Y3_Q3', 'D', 'Predictable and planned', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: How do you feel about deadlines that change suddenly?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q4', 'academic', 'JMC', 3, 'Media Work Orientation', 'How do you feel about deadlines that change suddenly?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q4_A', 'JMC_Y3_Q4', 'A', 'I adapt quickly', 1),
('JMC_Y3_Q4_B', 'JMC_Y3_Q4', 'B', 'I manage but dislike it', 2),
('JMC_Y3_Q4_C', 'JMC_Y3_Q4', 'C', 'It affects my output', 3),
('JMC_Y3_Q4_D', 'JMC_Y3_Q4', 'D', 'It shuts me down', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Which role feels more "you"?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q5', 'academic', 'JMC', 3, 'Media Work Orientation', 'Which role feels more "you"?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q5_A', 'JMC_Y3_Q5', 'A', 'Reporter / on-ground observer', 1),
('JMC_Y3_Q5_B', 'JMC_Y3_Q5', 'B', 'Editor / content strategist', 2),
('JMC_Y3_Q5_C', 'JMC_Y3_Q5', 'C', 'Researcher / analyst', 3),
('JMC_Y3_Q5_D', 'JMC_Y3_Q5', 'D', 'Creator (video, audio, design)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Do you enjoy collaborating with many people daily?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q6', 'academic', 'JMC', 3, 'Media Work Orientation', 'Do you enjoy collaborating with many people daily?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q6_A', 'JMC_Y3_Q6', 'A', 'Yes, very much', 1),
('JMC_Y3_Q6_B', 'JMC_Y3_Q6', 'B', 'Sometimes', 2),
('JMC_Y3_Q6_C', 'JMC_Y3_Q6', 'C', 'Rarely', 3),
('JMC_Y3_Q6_D', 'JMC_Y3_Q6', 'D', 'I prefer working alone', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION B: COMMUNICATION MODE & CREATIVE OUTPUT (6 Questions)
-- =====================================================

-- Q7: Your strongest form of expression is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q7', 'academic', 'JMC', 3, 'Communication Mode', 'Your strongest form of expression is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q7_A', 'JMC_Y3_Q7', 'A', 'Writing', 1),
('JMC_Y3_Q7_B', 'JMC_Y3_Q7', 'B', 'Speaking', 2),
('JMC_Y3_Q7_C', 'JMC_Y3_Q7', 'C', 'Visual storytelling', 3),
('JMC_Y3_Q7_D', 'JMC_Y3_Q7', 'D', 'Combination of all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: When asked to create content regularly, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q8', 'academic', 'JMC', 3, 'Creative Output', 'When asked to create content regularly, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q8_A', 'JMC_Y3_Q8', 'A', 'Enjoy the rhythm', 1),
('JMC_Y3_Q8_B', 'JMC_Y3_Q8', 'B', 'Manage with effort', 2),
('JMC_Y3_Q8_C', 'JMC_Y3_Q8', 'C', 'Feel creatively drained', 3),
('JMC_Y3_Q8_D', 'JMC_Y3_Q8', 'D', 'Avoid consistency', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Editing your own work feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q9', 'academic', 'JMC', 3, 'Creative Output', 'Editing your own work feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q9_A', 'JMC_Y3_Q9', 'A', 'Satisfying', 1),
('JMC_Y3_Q9_B', 'JMC_Y3_Q9', 'B', 'Necessary but tiring', 2),
('JMC_Y3_Q9_C', 'JMC_Y3_Q9', 'C', 'Frustrating', 3),
('JMC_Y3_Q9_D', 'JMC_Y3_Q9', 'D', 'Almost impossible', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: If your work gets low engagement, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q10', 'academic', 'JMC', 3, 'Creative Output', 'If your work gets low engagement, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q10_A', 'JMC_Y3_Q10', 'A', 'Keep improving quietly', 1),
('JMC_Y3_Q10_B', 'JMC_Y3_Q10', 'B', 'Feel affected but continue', 2),
('JMC_Y3_Q10_C', 'JMC_Y3_Q10', 'C', 'Doubt your ability', 3),
('JMC_Y3_Q10_D', 'JMC_Y3_Q10', 'D', 'Lose motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Creative ideas for you come:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q11', 'academic', 'JMC', 3, 'Creative Output', 'Creative ideas for you come:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q11_A', 'JMC_Y3_Q11', 'A', 'Naturally and often', 1),
('JMC_Y3_Q11_B', 'JMC_Y3_Q11', 'B', 'With effort', 2),
('JMC_Y3_Q11_C', 'JMC_Y3_Q11', 'C', 'Rarely', 3),
('JMC_Y3_Q11_D', 'JMC_Y3_Q11', 'D', 'Only under pressure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Working without appreciation for long periods feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q12', 'academic', 'JMC', 3, 'Creative Output', 'Working without appreciation for long periods feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q12_A', 'JMC_Y3_Q12', 'A', 'Normal', 1),
('JMC_Y3_Q12_B', 'JMC_Y3_Q12', 'B', 'Difficult but manageable', 2),
('JMC_Y3_Q12_C', 'JMC_Y3_Q12', 'C', 'Very demotivating', 3),
('JMC_Y3_Q12_D', 'JMC_Y3_Q12', 'D', 'Unacceptable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION C: PSYCHOLOGICAL RESILIENCE (6 Questions)
-- =====================================================

-- Q13: When pitches or applications get no response, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q13', 'academic', 'JMC', 3, 'Psychological Resilience', 'When pitches or applications get no response, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q13_A', 'JMC_Y3_Q13', 'A', 'Follow up calmly', 1),
('JMC_Y3_Q13_B', 'JMC_Y3_Q13', 'B', 'Feel discouraged briefly', 2),
('JMC_Y3_Q13_C', 'JMC_Y3_Q13', 'C', 'Take it personally', 3),
('JMC_Y3_Q13_D', 'JMC_Y3_Q13', 'D', 'Stop trying', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: Criticism on your work makes you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q14', 'academic', 'JMC', 3, 'Psychological Resilience', 'Criticism on your work makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q14_A', 'JMC_Y3_Q14', 'A', 'Curious to improve', 1),
('JMC_Y3_Q14_B', 'JMC_Y3_Q14', 'B', 'Slightly defensive', 2),
('JMC_Y3_Q14_C', 'JMC_Y3_Q14', 'C', 'Emotionally affected', 3),
('JMC_Y3_Q14_D', 'JMC_Y3_Q14', 'D', 'Avoid similar work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Public judgment or opinions:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q15', 'academic', 'JMC', 3, 'Psychological Resilience', 'Public judgment or opinions:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q15_A', 'JMC_Y3_Q15', 'A', 'Don''t affect me much', 1),
('JMC_Y3_Q15_B', 'JMC_Y3_Q15', 'B', 'Affect me slightly', 2),
('JMC_Y3_Q15_C', 'JMC_Y3_Q15', 'C', 'Affect my confidence', 3),
('JMC_Y3_Q15_D', 'JMC_Y3_Q15', 'D', 'Make me anxious', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: When progress is slow for months, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q16', 'academic', 'JMC', 3, 'Psychological Resilience', 'When progress is slow for months, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q16_A', 'JMC_Y3_Q16', 'A', 'Stay patient', 1),
('JMC_Y3_Q16_B', 'JMC_Y3_Q16', 'B', 'Push harder', 2),
('JMC_Y3_Q16_C', 'JMC_Y3_Q16', 'C', 'Feel restless', 3),
('JMC_Y3_Q16_D', 'JMC_Y3_Q16', 'D', 'Feel lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: How strongly is your identity tied to "being in media"?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q17', 'academic', 'JMC', 3, 'Psychological Resilience', 'How strongly is your identity tied to "being in media"?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q17_A', 'JMC_Y3_Q17', 'A', 'Very strongly', 1),
('JMC_Y3_Q17_B', 'JMC_Y3_Q17', 'B', 'Moderately', 2),
('JMC_Y3_Q17_C', 'JMC_Y3_Q17', 'C', 'Slightly', 3),
('JMC_Y3_Q17_D', 'JMC_Y3_Q17', 'D', 'Not much', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: If you had to pivot roles within media, you would feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q18', 'academic', 'JMC', 3, 'Psychological Resilience', 'If you had to pivot roles within media, you would feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q18_A', 'JMC_Y3_Q18', 'A', 'Open and curious', 1),
('JMC_Y3_Q18_B', 'JMC_Y3_Q18', 'B', 'Slightly uneasy', 2),
('JMC_Y3_Q18_C', 'JMC_Y3_Q18', 'C', 'Resistant', 3),
('JMC_Y3_Q18_D', 'JMC_Y3_Q18', 'D', 'Defeated', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION D: STRUCTURE, ROUTINE & SELF-DIRECTION (6 Questions)
-- =====================================================

-- Q19: Your daily routine is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q19', 'academic', 'JMC', 3, 'Structure & Self-Direction', 'Your daily routine is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q19_A', 'JMC_Y3_Q19', 'A', 'Structured and consistent', 1),
('JMC_Y3_Q19_B', 'JMC_Y3_Q19', 'B', 'Semi-structured', 2),
('JMC_Y3_Q19_C', 'JMC_Y3_Q19', 'C', 'Irregular', 3),
('JMC_Y3_Q19_D', 'JMC_Y3_Q19', 'D', 'Chaotic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: You work best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q20', 'academic', 'JMC', 3, 'Structure & Self-Direction', 'You work best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q20_A', 'JMC_Y3_Q20', 'A', 'Self-planned', 1),
('JMC_Y3_Q20_B', 'JMC_Y3_Q20', 'B', 'Light guidance exists', 2),
('JMC_Y3_Q20_C', 'JMC_Y3_Q20', 'C', 'Someone supervises', 3),
('JMC_Y3_Q20_D', 'JMC_Y3_Q20', 'D', 'Strict structure is enforced', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21: Long-term goals for you are:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q21', 'academic', 'JMC', 3, 'Structure & Self-Direction', 'Long-term goals for you are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q21_A', 'JMC_Y3_Q21', 'A', 'Clear and motivating', 1),
('JMC_Y3_Q21_B', 'JMC_Y3_Q21', 'B', 'Somewhat clear', 2),
('JMC_Y3_Q21_C', 'JMC_Y3_Q21', 'C', 'Vague', 3),
('JMC_Y3_Q21_D', 'JMC_Y3_Q21', 'D', 'Confusing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: You actively build skills outside college because:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q22', 'academic', 'JMC', 3, 'Structure & Self-Direction', 'You actively build skills outside college because:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q22_A', 'JMC_Y3_Q22', 'A', 'I enjoy learning', 1),
('JMC_Y3_Q22_B', 'JMC_Y3_Q22', 'B', 'I feel it''s necessary', 2),
('JMC_Y3_Q22_C', 'JMC_Y3_Q22', 'C', 'I feel pressured', 3),
('JMC_Y3_Q22_D', 'JMC_Y3_Q22', 'D', 'I rarely do', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: When things don't work out, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q23', 'academic', 'JMC', 3, 'Structure & Self-Direction', 'When things don''t work out, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q23_A', 'JMC_Y3_Q23', 'A', 'Re-plan', 1),
('JMC_Y3_Q23_B', 'JMC_Y3_Q23', 'B', 'Pause and reflect', 2),
('JMC_Y3_Q23_C', 'JMC_Y3_Q23', 'C', 'Get stuck', 3),
('JMC_Y3_Q23_D', 'JMC_Y3_Q23', 'D', 'Give up temporarily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Without deadlines, your productivity:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q24', 'academic', 'JMC', 3, 'Structure & Self-Direction', 'Without deadlines, your productivity:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q24_A', 'JMC_Y3_Q24', 'A', 'Remains high', 1),
('JMC_Y3_Q24_B', 'JMC_Y3_Q24', 'B', 'Drops slightly', 2),
('JMC_Y3_Q24_C', 'JMC_Y3_Q24', 'C', 'Drops a lot', 3),
('JMC_Y3_Q24_D', 'JMC_Y3_Q24', 'D', 'Almost disappears', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION E: VALUES, ETHICS & MEANING (5 Questions)
-- =====================================================

-- Q25: You prefer work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q25', 'academic', 'JMC', 3, 'Values & Ethics', 'You prefer work that is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q25_A', 'JMC_Y3_Q25', 'A', 'Meaningful even if unstable', 1),
('JMC_Y3_Q25_B', 'JMC_Y3_Q25', 'B', 'Balanced between meaning and pay', 2),
('JMC_Y3_Q25_C', 'JMC_Y3_Q25', 'C', 'Stable even if less meaningful', 3),
('JMC_Y3_Q25_D', 'JMC_Y3_Q25', 'D', 'Mostly financially secure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: How do you feel about commercial pressure influencing content?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q26', 'academic', 'JMC', 3, 'Values & Ethics', 'How do you feel about commercial pressure influencing content?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q26_A', 'JMC_Y3_Q26', 'A', 'I accept it', 1),
('JMC_Y3_Q26_B', 'JMC_Y3_Q26', 'B', 'I adjust cautiously', 2),
('JMC_Y3_Q26_C', 'JMC_Y3_Q26', 'C', 'I feel conflicted', 3),
('JMC_Y3_Q26_D', 'JMC_Y3_Q26', 'D', 'I strongly resist', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: You would rather be known for:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q27', 'academic', 'JMC', 3, 'Values & Ethics', 'You would rather be known for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q27_A', 'JMC_Y3_Q27', 'A', 'Integrity', 1),
('JMC_Y3_Q27_B', 'JMC_Y3_Q27', 'B', 'Impact', 2),
('JMC_Y3_Q27_C', 'JMC_Y3_Q27', 'C', 'Creativity', 3),
('JMC_Y3_Q27_D', 'JMC_Y3_Q27', 'D', 'Stability', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: Social issues interest you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q28', 'academic', 'JMC', 3, 'Values & Ethics', 'Social issues interest you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q28_A', 'JMC_Y3_Q28', 'A', 'Deeply', 1),
('JMC_Y3_Q28_B', 'JMC_Y3_Q28', 'B', 'Moderately', 2),
('JMC_Y3_Q28_C', 'JMC_Y3_Q28', 'C', 'Slightly', 3),
('JMC_Y3_Q28_D', 'JMC_Y3_Q28', 'D', 'Not much', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: If a role conflicts with your values, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q29', 'academic', 'JMC', 3, 'Values & Ethics', 'If a role conflicts with your values, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q29_A', 'JMC_Y3_Q29', 'A', 'Decline it', 1),
('JMC_Y3_Q29_B', 'JMC_Y3_Q29', 'B', 'Negotiate', 2),
('JMC_Y3_Q29_C', 'JMC_Y3_Q29', 'C', 'Accept reluctantly', 3),
('JMC_Y3_Q29_D', 'JMC_Y3_Q29', 'D', 'Accept easily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION F: FINANCE, RISK & REALITY (5 Questions)
-- =====================================================

-- Q30: Your family's ability to support you financially right now is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q30', 'academic', 'JMC', 3, 'Finance & Risk', 'Your family''s ability to support you financially right now is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q30_A', 'JMC_Y3_Q30', 'A', 'Comfortable', 1),
('JMC_Y3_Q30_B', 'JMC_Y3_Q30', 'B', 'Moderate', 2),
('JMC_Y3_Q30_C', 'JMC_Y3_Q30', 'C', 'Limited', 3),
('JMC_Y3_Q30_D', 'JMC_Y3_Q30', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: How soon do you need a stable income?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q31', 'academic', 'JMC', 3, 'Finance & Risk', 'How soon do you need a stable income?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q31_A', 'JMC_Y3_Q31', 'A', 'Not urgent', 1),
('JMC_Y3_Q31_B', 'JMC_Y3_Q31', 'B', 'Within 1–2 years', 2),
('JMC_Y3_Q31_C', 'JMC_Y3_Q31', 'C', 'Within a year', 3),
('JMC_Y3_Q31_D', 'JMC_Y3_Q31', 'D', 'Immediately', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: You are comfortable with uncertain income if:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q32', 'academic', 'JMC', 3, 'Finance & Risk', 'You are comfortable with uncertain income if:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q32_A', 'JMC_Y3_Q32', 'A', 'Work feels meaningful', 1),
('JMC_Y3_Q32_B', 'JMC_Y3_Q32', 'B', 'Growth seems likely', 2),
('JMC_Y3_Q32_C', 'JMC_Y3_Q32', 'C', 'Only temporarily', 3),
('JMC_Y3_Q32_D', 'JMC_Y3_Q32', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: Financial instability makes you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q33', 'academic', 'JMC', 3, 'Finance & Risk', 'Financial instability makes you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q33_A', 'JMC_Y3_Q33', 'A', 'Motivated', 1),
('JMC_Y3_Q33_B', 'JMC_Y3_Q33', 'B', 'Cautious', 2),
('JMC_Y3_Q33_C', 'JMC_Y3_Q33', 'C', 'Anxious', 3),
('JMC_Y3_Q33_D', 'JMC_Y3_Q33', 'D', 'Panicked', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: Would you prefer a stable role even if it limits creative freedom?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q34', 'academic', 'JMC', 3, 'Finance & Risk', 'Would you prefer a stable role even if it limits creative freedom?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q34_A', 'JMC_Y3_Q34', 'A', 'Yes', 1),
('JMC_Y3_Q34_B', 'JMC_Y3_Q34', 'B', 'Maybe', 2),
('JMC_Y3_Q34_C', 'JMC_Y3_Q34', 'C', 'Unlikely', 3),
('JMC_Y3_Q34_D', 'JMC_Y3_Q34', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION G: SUBJECT, NICHE & INTEREST ALIGNMENT (4 Questions)
-- =====================================================

-- Q35: Which areas interest you most? (Multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q35', 'academic', 'JMC', 3, 'Niche & Interest', 'Which areas interest you most? (Select up to 3)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q35_POLITICS', 'JMC_Y3_Q35', 'A', 'Politics & policy', 1),
('JMC_Y3_Q35_SOCIETY', 'JMC_Y3_Q35', 'B', 'Society & development', 2),
('JMC_Y3_Q35_CULTURE', 'JMC_Y3_Q35', 'C', 'Culture & arts', 3),
('JMC_Y3_Q35_SPORTS', 'JMC_Y3_Q35', 'D', 'Sports', 4),
('JMC_Y3_Q35_ENTERTAINMENT', 'JMC_Y3_Q35', 'E', 'Entertainment', 5),
('JMC_Y3_Q35_BUSINESS', 'JMC_Y3_Q35', 'F', 'Business & economy', 6),
('JMC_Y3_Q35_TECHNOLOGY', 'JMC_Y3_Q35', 'G', 'Technology', 7),
('JMC_Y3_Q35_ENVIRONMENT', 'JMC_Y3_Q35', 'H', 'Environment', 8)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Which subjects you studied felt most alive?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q36', 'academic', 'JMC', 3, 'Niche & Interest', 'Which subjects you studied felt most alive?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q36_A', 'JMC_Y3_Q36', 'A', 'Theory-heavy subjects', 1),
('JMC_Y3_Q36_B', 'JMC_Y3_Q36', 'B', 'Practical/media labs', 2),
('JMC_Y3_Q36_C', 'JMC_Y3_Q36', 'C', 'Research-based work', 3),
('JMC_Y3_Q36_D', 'JMC_Y3_Q36', 'D', 'Mixed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: Artistic expression matters to you:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q37', 'academic', 'JMC', 3, 'Niche & Interest', 'Artistic expression matters to you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q37_A', 'JMC_Y3_Q37', 'A', 'Very deeply', 1),
('JMC_Y3_Q37_B', 'JMC_Y3_Q37', 'B', 'Moderately', 2),
('JMC_Y3_Q37_C', 'JMC_Y3_Q37', 'C', 'Slightly', 3),
('JMC_Y3_Q37_D', 'JMC_Y3_Q37', 'D', 'Not much', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: You enjoy learning deeply about one topic rather than many:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q38', 'academic', 'JMC', 3, 'Niche & Interest', 'You enjoy learning deeply about one topic rather than many:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q38_A', 'JMC_Y3_Q38', 'A', 'Strongly agree', 1),
('JMC_Y3_Q38_B', 'JMC_Y3_Q38', 'B', 'Somewhat agree', 2),
('JMC_Y3_Q38_C', 'JMC_Y3_Q38', 'C', 'Neutral', 3),
('JMC_Y3_Q38_D', 'JMC_Y3_Q38', 'D', 'Disagree', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION H: PORTFOLIO READINESS (4 Questions) - NEW
-- =====================================================

-- Q41: What published work experience do you have? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q41', 'academic', 'JMC', 3, 'Portfolio Readiness', 'What published work experience do you have? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q41_BLOG', 'JMC_Y3_Q41', 'A', 'Personal blog or website', 1),
('JMC_Y3_Q41_COLLEGE', 'JMC_Y3_Q41', 'B', 'College magazine/newspaper', 2),
('JMC_Y3_Q41_INTERNSHIP', 'JMC_Y3_Q41', 'C', 'Internship publications', 3),
('JMC_Y3_Q41_FREELANCE', 'JMC_Y3_Q41', 'D', 'Freelance writing/content', 4),
('JMC_Y3_Q41_SOCIAL', 'JMC_Y3_Q41', 'E', 'Social media content (substantial)', 5),
('JMC_Y3_Q41_NONE', 'JMC_Y3_Q41', 'F', 'No published work yet', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q42: How actively are you building your portfolio?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q42', 'academic', 'JMC', 3, 'Portfolio Readiness', 'How actively are you building your portfolio?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q42_A', 'JMC_Y3_Q42', 'A', 'Very actively (weekly work)', 1),
('JMC_Y3_Q42_B', 'JMC_Y3_Q42', 'B', 'Regularly (monthly work)', 2),
('JMC_Y3_Q42_C', 'JMC_Y3_Q42', 'C', 'Occasionally (when motivated)', 3),
('JMC_Y3_Q42_D', 'JMC_Y3_Q42', 'D', 'Rarely or not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q43: What do you see as your biggest portfolio gap?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q43', 'academic', 'JMC', 3, 'Portfolio Readiness', 'What do you see as your biggest portfolio gap?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q43_A', 'JMC_Y3_Q43', 'A', 'Published work samples', 1),
('JMC_Y3_Q43_B', 'JMC_Y3_Q43', 'B', 'Diversity of formats', 2),
('JMC_Y3_Q43_C', 'JMC_Y3_Q43', 'C', 'Niche specialization', 3),
('JMC_Y3_Q43_D', 'JMC_Y3_Q43', 'D', 'Professional presentation', 4),
('JMC_Y3_Q43_E', 'JMC_Y3_Q43', 'E', 'Not sure yet', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q44: Which portfolio areas should you prioritize? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q44', 'academic', 'JMC', 3, 'Portfolio Readiness', 'Which portfolio areas should you prioritize? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q44_WRITING', 'JMC_Y3_Q44', 'A', 'Writing samples (articles, blogs)', 1),
('JMC_Y3_Q44_VIDEO', 'JMC_Y3_Q44', 'B', 'Video content (reels, documentaries)', 2),
('JMC_Y3_Q44_AUDIO', 'JMC_Y3_Q44', 'C', 'Audio content (podcasts, radio)', 3),
('JMC_Y3_Q44_DESIGN', 'JMC_Y3_Q44', 'D', 'Visual design (graphics, layouts)', 4),
('JMC_Y3_Q44_PHOTOGRAPHY', 'JMC_Y3_Q44', 'E', 'Photography portfolio', 5),
('JMC_Y3_Q44_RESEARCH', 'JMC_Y3_Q44', 'F', 'Research/report writing', 6),
('JMC_Y3_Q44_SOCIAL', 'JMC_Y3_Q44', 'G', 'Social media strategy examples', 7)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION I: ACCESS REALITY (4 Questions) - NEW
-- =====================================================

-- Q45: What industry connections do you have? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q45', 'academic', 'JMC', 3, 'Access Reality', 'What industry connections do you have? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q45_FAMILY', 'JMC_Y3_Q45', 'A', 'Family/friends in media', 1),
('JMC_Y3_Q45_INTERNSHIP', 'JMC_Y3_Q45', 'B', 'Internship contacts', 2),
('JMC_Y3_Q45_COLLEGE', 'JMC_Y3_Q45', 'C', 'College alumni network', 3),
('JMC_Y3_Q45_EVENTS', 'JMC_Y3_Q45', 'D', 'Industry events/workshops', 4),
('JMC_Y3_Q45_ONLINE', 'JMC_Y3_Q45', 'E', 'Online networking (LinkedIn, etc.)', 5),
('JMC_Y3_Q45_NONE', 'JMC_Y3_Q45', 'F', 'No significant connections', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q46: How much leverage does your college provide for media careers?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q46', 'academic', 'JMC', 3, 'Access Reality', 'How much leverage does your college provide for media careers?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q46_A', 'JMC_Y3_Q46', 'A', 'Strong (good placements, alumni network)', 1),
('JMC_Y3_Q46_B', 'JMC_Y3_Q46', 'B', 'Moderate (some support)', 2),
('JMC_Y3_Q46_C', 'JMC_Y3_Q46', 'C', 'Weak (limited support)', 3),
('JMC_Y3_Q46_D', 'JMC_Y3_Q46', 'D', 'None (no real advantage)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q47: How often do you actively network or reach out to professionals?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q47', 'academic', 'JMC', 3, 'Access Reality', 'How often do you actively network or reach out to professionals?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q47_A', 'JMC_Y3_Q47', 'A', 'Regularly (monthly or more)', 1),
('JMC_Y3_Q47_B', 'JMC_Y3_Q47', 'B', 'Occasionally (few times a year)', 2),
('JMC_Y3_Q47_C', 'JMC_Y3_Q47', 'C', 'Rarely (once or twice)', 3),
('JMC_Y3_Q47_D', 'JMC_Y3_Q47', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q48: Do you have access to mentors or guidance in media?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q48', 'academic', 'JMC', 3, 'Access Reality', 'Do you have access to mentors or guidance in media?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q48_A', 'JMC_Y3_Q48', 'A', 'Yes, multiple mentors', 1),
('JMC_Y3_Q48_B', 'JMC_Y3_Q48', 'B', 'Yes, one mentor', 2),
('JMC_Y3_Q48_C', 'JMC_Y3_Q48', 'C', 'Limited access', 3),
('JMC_Y3_Q48_D', 'JMC_Y3_Q48', 'D', 'No access', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION J: LOCATION LEVERAGE (4 Questions) - NEW
-- =====================================================

-- Q49: What location constraints do you have? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q49', 'academic', 'JMC', 3, 'Location Leverage', 'What location constraints do you have? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q49_FAMILY', 'JMC_Y3_Q49', 'A', 'Family responsibilities', 1),
('JMC_Y3_Q49_FINANCIAL', 'JMC_Y3_Q49', 'B', 'Financial constraints', 2),
('JMC_Y3_Q49_PERSONAL', 'JMC_Y3_Q49', 'C', 'Personal preferences', 3),
('JMC_Y3_Q49_NONE', 'JMC_Y3_Q49', 'D', 'No major constraints', 4),
('JMC_Y3_Q49_FLEXIBLE', 'JMC_Y3_Q49', 'E', 'Highly flexible', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q50: How necessary do you think metro cities are for media careers?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q50', 'academic', 'JMC', 3, 'Location Leverage', 'How necessary do you think metro cities are for media careers?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q50_A', 'JMC_Y3_Q50', 'A', 'Critical (most opportunities there)', 1),
('JMC_Y3_Q50_B', 'JMC_Y3_Q50', 'B', 'Helpful (but not essential)', 2),
('JMC_Y3_Q50_C', 'JMC_Y3_Q50', 'C', 'Optional (can work remotely/regionally)', 3),
('JMC_Y3_Q50_D', 'JMC_Y3_Q50', 'D', 'Not necessary', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q51: Which cities would you consider working in? (Multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q51', 'academic', 'JMC', 3, 'Location Leverage', 'Which cities would you consider working in? (Select up to 3)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q51_MUMBAI', 'JMC_Y3_Q51', 'A', 'Mumbai', 1),
('JMC_Y3_Q51_DELHI', 'JMC_Y3_Q51', 'B', 'Delhi/NCR', 2),
('JMC_Y3_Q51_BANGALORE', 'JMC_Y3_Q51', 'C', 'Bangalore', 3),
('JMC_Y3_Q51_HYDERABAD', 'JMC_Y3_Q51', 'D', 'Hyderabad', 4),
('JMC_Y3_Q51_CHENNAI', 'JMC_Y3_Q51', 'E', 'Chennai', 5),
('JMC_Y3_Q51_KOLKATA', 'JMC_Y3_Q51', 'F', 'Kolkata', 6),
('JMC_Y3_Q51_PUNE', 'JMC_Y3_Q51', 'G', 'Pune', 7),
('JMC_Y3_Q51_AHMEDABAD', 'JMC_Y3_Q51', 'H', 'Ahmedabad', 8),
('JMC_Y3_Q51_REGIONAL', 'JMC_Y3_Q51', 'I', 'Regional cities', 9),
('JMC_Y3_Q51_REMOTE', 'JMC_Y3_Q51', 'J', 'Remote work preferred', 10)
ON CONFLICT (option_id) DO NOTHING;

-- Q52: How much would location constraints limit your opportunities?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q52', 'academic', 'JMC', 3, 'Location Leverage', 'How much would location constraints limit your opportunities?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q52_A', 'JMC_Y3_Q52', 'A', 'Significantly (major limitation)', 1),
('JMC_Y3_Q52_B', 'JMC_Y3_Q52', 'B', 'Moderately (some limitation)', 2),
('JMC_Y3_Q52_C', 'JMC_Y3_Q52', 'C', 'Minimally (not a big issue)', 3),
('JMC_Y3_Q52_D', 'JMC_Y3_Q52', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION K: TECHNOLOGY READINESS (3 Questions) - NEW
-- =====================================================

-- Q53: Which digital tools are you familiar with? (Multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q53', 'academic', 'JMC', 3, 'Technology Readiness', 'Which digital tools are you familiar with? (Select up to 3)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q53_VIDEO_EDITING', 'JMC_Y3_Q53', 'A', 'Video editing (Premiere, Final Cut, etc.)', 1),
('JMC_Y3_Q53_AUDIO_EDITING', 'JMC_Y3_Q53', 'B', 'Audio editing (Audacity, etc.)', 2),
('JMC_Y3_Q53_GRAPHIC_DESIGN', 'JMC_Y3_Q53', 'C', 'Graphic design (Photoshop, Canva, etc.)', 3),
('JMC_Y3_Q53_CMS', 'JMC_Y3_Q53', 'D', 'Content management (WordPress, etc.)', 4),
('JMC_Y3_Q53_SOCIAL_MEDIA', 'JMC_Y3_Q53', 'E', 'Social media tools (analytics, scheduling)', 5),
('JMC_Y3_Q53_SEO', 'JMC_Y3_Q53', 'F', 'SEO/content optimization tools', 6),
('JMC_Y3_Q53_BASIC', 'JMC_Y3_Q53', 'G', 'Basic office tools only', 7),
('JMC_Y3_Q53_NONE', 'JMC_Y3_Q53', 'H', 'Not familiar with digital tools', 8)
ON CONFLICT (option_id) DO NOTHING;

-- Q54: How comfortable are you learning new technology?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q54', 'academic', 'JMC', 3, 'Technology Readiness', 'How comfortable are you learning new technology?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q54_A', 'JMC_Y3_Q54', 'A', 'Very comfortable (enjoy learning)', 1),
('JMC_Y3_Q54_B', 'JMC_Y3_Q54', 'B', 'Comfortable (can learn when needed)', 2),
('JMC_Y3_Q54_C', 'JMC_Y3_Q54', 'C', 'Somewhat uncomfortable (prefer guidance)', 3),
('JMC_Y3_Q54_D', 'JMC_Y3_Q54', 'D', 'Very uncomfortable (avoid if possible)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q55: Which technology areas should you focus on? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q55', 'academic', 'JMC', 3, 'Technology Readiness', 'Which technology areas should you focus on? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q55_VIDEO', 'JMC_Y3_Q55', 'A', 'Video production/editing', 1),
('JMC_Y3_Q55_AUDIO', 'JMC_Y3_Q55', 'B', 'Audio production/podcasting', 2),
('JMC_Y3_Q55_DIGITAL_MARKETING', 'JMC_Y3_Q55', 'C', 'Digital marketing tools', 3),
('JMC_Y3_Q55_DATA_ANALYTICS', 'JMC_Y3_Q55', 'D', 'Data analytics for media', 4),
('JMC_Y3_Q55_WEB_DEVELOPMENT', 'JMC_Y3_Q55', 'E', 'Basic web development', 5),
('JMC_Y3_Q55_AI_TOOLS', 'JMC_Y3_Q55', 'F', 'AI tools for content creation', 6),
('JMC_Y3_Q55_SOCIAL_MEDIA', 'JMC_Y3_Q55', 'G', 'Advanced social media management', 7)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION L: OPTIONAL CALIBRATION (2 Questions)
-- =====================================================

-- Q39: Which of these worries you most right now? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q39', 'academic', 'JMC', 3, 'Optional Calibration', 'Which of these worries you most right now? (Select up to 2)', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q39_FINANCIAL', 'JMC_Y3_Q39', 'A', 'Financial independence', 1),
('JMC_Y3_Q39_FAMILY', 'JMC_Y3_Q39', 'B', 'Family expectations', 2),
('JMC_Y3_Q39_TIME', 'JMC_Y3_Q39', 'C', 'Losing time', 3),
('JMC_Y3_Q39_DIRECTION', 'JMC_Y3_Q39', 'D', 'Choosing wrong direction', 4),
('JMC_Y3_Q39_COMPARISON', 'JMC_Y3_Q39', 'E', 'Social comparison', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Right now, you're looking for:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('JMC_Y3_Q40', 'academic', 'JMC', 3, 'Optional Calibration', 'Right now, you''re looking for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y3_Q40_A', 'JMC_Y3_Q40', 'A', 'Stability', 1),
('JMC_Y3_Q40_B', 'JMC_Y3_Q40', 'B', 'Direction', 2),
('JMC_Y3_Q40_C', 'JMC_Y3_Q40', 'C', 'Confidence', 3),
('JMC_Y3_Q40_D', 'JMC_Y3_Q40', 'D', 'Permission to pivot', 4)
ON CONFLICT (option_id) DO NOTHING;

