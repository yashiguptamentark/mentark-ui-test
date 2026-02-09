-- =====================================================
-- MIGRATION 044: Insert JMC Year-1 Questions and Options
-- Academic Question Layer - Journalism & Mass Communication Year 1
-- =====================================================
-- 
-- This migration inserts:
-- - 33 JMC Year-1 academic questions across 8 sections
-- - Includes 1 multi-select question (Q30)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions handled in application code (multiSelectHandler.ts)
-- - Year 1 framing: Orientation, permission-giving, discovery-focused (not decision-focused)
-- =====================================================

-- =====================================================
-- SECTION A: MEDIA FIELD ORIENTATION DISCOVERY (5 Questions)
-- =====================================================

-- Q1: Which type of media work are you curious about right now?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q1', 'academic', 'JMC', 1, 'Media Field Orientation Discovery', 'Which type of media work are you curious about right now?', 'ACADEMIC', 'Media Studies', 'Which type of media work are you curious about right now?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q1_A', 'JMC_Y1_Q1', 'A', 'Going out, talking to people, observing situations', 1),
('JMC_Y1_Q1_B', 'JMC_Y1_Q1', 'B', 'Writing, editing, refining ideas', 2),
('JMC_Y1_Q1_C', 'JMC_Y1_Q1', 'C', 'Researching deeply before expressing', 3),
('JMC_Y1_Q1_D', 'JMC_Y1_Q1', 'D', 'Creating visual/audio content', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: When you think about media work, you mostly feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q2', 'academic', 'JMC', 1, 'Media Field Orientation Discovery', 'When you think about media work, you mostly feel:', 'ACADEMIC', 'Media Studies', 'When you think about media work, you mostly feel:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q2_A', 'JMC_Y1_Q2', 'A', 'Excited and curious', 1),
('JMC_Y1_Q2_B', 'JMC_Y1_Q2', 'B', 'Interested but uncertain', 2),
('JMC_Y1_Q2_C', 'JMC_Y1_Q2', 'C', 'Slightly overwhelmed', 3),
('JMC_Y1_Q2_D', 'JMC_Y1_Q2', 'D', 'Not sure yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: You're curious to explore work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q3', 'academic', 'JMC', 1, 'Media Field Orientation Discovery', 'You''re curious to explore work that is:', 'ACADEMIC', 'Media Studies', 'You''re curious to explore work that is:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q3_A', 'JMC_Y1_Q3', 'A', 'Fast-paced and reactive', 1),
('JMC_Y1_Q3_B', 'JMC_Y1_Q3', 'B', 'Balanced between speed and depth', 2),
('JMC_Y1_Q3_C', 'JMC_Y1_Q3', 'C', 'Slow but thoughtful', 3),
('JMC_Y1_Q3_D', 'JMC_Y1_Q3', 'D', 'Predictable and planned', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: Which role are you curious to learn more about?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q4', 'academic', 'JMC', 1, 'Media Field Orientation Discovery', 'Which role are you curious to learn more about?', 'ACADEMIC', 'Media Studies', 'Which role are you curious to learn more about?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q4_A', 'JMC_Y1_Q4', 'A', 'Reporter / on-ground observer', 1),
('JMC_Y1_Q4_B', 'JMC_Y1_Q4', 'B', 'Editor / content strategist', 2),
('JMC_Y1_Q4_C', 'JMC_Y1_Q4', 'C', 'Researcher / analyst', 3),
('JMC_Y1_Q4_D', 'JMC_Y1_Q4', 'D', 'Creator (video, audio, design)', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Do you enjoy working with many people?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q5', 'academic', 'JMC', 1, 'Media Field Orientation Discovery', 'Do you enjoy working with many people?', 'ACADEMIC', 'Media Studies', 'Do you enjoy working with many people?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q5_A', 'JMC_Y1_Q5', 'A', 'Yes, very much', 1),
('JMC_Y1_Q5_B', 'JMC_Y1_Q5', 'B', 'Sometimes', 2),
('JMC_Y1_Q5_C', 'JMC_Y1_Q5', 'C', 'Rarely', 3),
('JMC_Y1_Q5_D', 'JMC_Y1_Q5', 'D', 'I prefer working alone', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION B: COMMUNICATION DISCOVERY (5 Questions)
-- =====================================================

-- Q6: Which form of expression are you discovering you enjoy?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q6', 'academic', 'JMC', 1, 'Communication Discovery', 'Which form of expression are you discovering you enjoy?', 'ACADEMIC', 'Media Studies', 'Which form of expression are you discovering you enjoy?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q6_A', 'JMC_Y1_Q6', 'A', 'Writing', 1),
('JMC_Y1_Q6_B', 'JMC_Y1_Q6', 'B', 'Speaking', 2),
('JMC_Y1_Q6_C', 'JMC_Y1_Q6', 'C', 'Visual storytelling', 3),
('JMC_Y1_Q6_D', 'JMC_Y1_Q6', 'D', 'Combination of all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: When you express ideas, you usually feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q7', 'academic', 'JMC', 1, 'Communication Discovery', 'When you express ideas, you usually feel:', 'ACADEMIC', 'Media Studies', 'When you express ideas, you usually feel:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q7_A', 'JMC_Y1_Q7', 'A', 'Comfortable and clear', 1),
('JMC_Y1_Q7_B', 'JMC_Y1_Q7', 'B', 'Somewhat comfortable', 2),
('JMC_Y1_Q7_C', 'JMC_Y1_Q7', 'C', 'A bit uncertain', 3),
('JMC_Y1_Q7_D', 'JMC_Y1_Q7', 'D', 'Not very comfortable yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Editing or refining your work feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q8', 'academic', 'JMC', 1, 'Communication Discovery', 'Editing or refining your work feels:', 'ACADEMIC', 'Media Studies', 'Editing or refining your work feels:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q8_A', 'JMC_Y1_Q8', 'A', 'Satisfying', 1),
('JMC_Y1_Q8_B', 'JMC_Y1_Q8', 'B', 'Necessary but okay', 2),
('JMC_Y1_Q8_C', 'JMC_Y1_Q8', 'C', 'A bit tiring', 3),
('JMC_Y1_Q8_D', 'JMC_Y1_Q8', 'D', 'Challenging', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: When you share your work, you usually feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q9', 'academic', 'JMC', 1, 'Communication Discovery', 'When you share your work, you usually feel:', 'ACADEMIC', 'Media Studies', 'When you share your work, you usually feel:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q9_A', 'JMC_Y1_Q9', 'A', 'Comfortable', 1),
('JMC_Y1_Q9_B', 'JMC_Y1_Q9', 'B', 'Somewhat comfortable', 2),
('JMC_Y1_Q9_C', 'JMC_Y1_Q9', 'C', 'A bit nervous', 3),
('JMC_Y1_Q9_D', 'JMC_Y1_Q9', 'D', 'Uncomfortable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: Creative ideas for you come:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q10', 'academic', 'JMC', 1, 'Communication Discovery', 'Creative ideas for you come:', 'ACADEMIC', 'Media Studies', 'Creative ideas for you come:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q10_A', 'JMC_Y1_Q10', 'A', 'Naturally and often', 1),
('JMC_Y1_Q10_B', 'JMC_Y1_Q10', 'B', 'With some effort', 2),
('JMC_Y1_Q10_C', 'JMC_Y1_Q10', 'C', 'Rarely', 3),
('JMC_Y1_Q10_D', 'JMC_Y1_Q10', 'D', 'Only when pushed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION C: CREATIVE EXPLORATION (5 Questions)
-- =====================================================

-- Q11: Your creative energy flows best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q11', 'academic', 'JMC', 1, 'Creative Exploration', 'Your creative energy flows best when:', 'ACADEMIC', 'Media Studies', 'Your creative energy flows best when:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q11_A', 'JMC_Y1_Q11', 'A', 'You have structure and deadlines', 1),
('JMC_Y1_Q11_B', 'JMC_Y1_Q11', 'B', 'You have flexibility and freedom', 2),
('JMC_Y1_Q11_C', 'JMC_Y1_Q11', 'C', 'You''re working on something you care about', 3),
('JMC_Y1_Q11_D', 'JMC_Y1_Q11', 'D', 'You''re collaborating with others', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: How consistent is your creative output?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q12', 'academic', 'JMC', 1, 'Creative Exploration', 'How consistent is your creative output?', 'ACADEMIC', 'Media Studies', 'How consistent is your creative output?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q12_A', 'JMC_Y1_Q12', 'A', 'Very consistent', 1),
('JMC_Y1_Q12_B', 'JMC_Y1_Q12', 'B', 'Somewhat consistent', 2),
('JMC_Y1_Q12_C', 'JMC_Y1_Q12', 'C', 'Inconsistent', 3),
('JMC_Y1_Q12_D', 'JMC_Y1_Q12', 'D', 'Rarely consistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: When you feel creatively drained, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q13', 'academic', 'JMC', 1, 'Creative Exploration', 'When you feel creatively drained, you:', 'ACADEMIC', 'Media Studies', 'When you feel creatively drained, you:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q13_A', 'JMC_Y1_Q13', 'A', 'Take a break and recharge', 1),
('JMC_Y1_Q13_B', 'JMC_Y1_Q13', 'B', 'Push through anyway', 2),
('JMC_Y1_Q13_C', 'JMC_Y1_Q13', 'C', 'Feel stuck for a while', 3),
('JMC_Y1_Q13_D', 'JMC_Y1_Q13', 'D', 'Avoid creative work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: You create content mostly because:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q14', 'academic', 'JMC', 1, 'Creative Exploration', 'You create content mostly because:', 'ACADEMIC', 'Media Studies', 'You create content mostly because:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q14_A', 'JMC_Y1_Q14', 'A', 'You enjoy the process', 1),
('JMC_Y1_Q14_B', 'JMC_Y1_Q14', 'B', 'You want to build skills', 2),
('JMC_Y1_Q14_C', 'JMC_Y1_Q14', 'C', 'You need external validation', 3),
('JMC_Y1_Q14_D', 'JMC_Y1_Q14', 'D', 'You''re required to', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: How do you feel about creating without external feedback?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q15', 'academic', 'JMC', 1, 'Creative Exploration', 'How do you feel about creating without external feedback?', 'ACADEMIC', 'Media Studies', 'How do you feel about creating without external feedback?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q15_A', 'JMC_Y1_Q15', 'A', 'Comfortable', 1),
('JMC_Y1_Q15_B', 'JMC_Y1_Q15', 'B', 'Somewhat comfortable', 2),
('JMC_Y1_Q15_C', 'JMC_Y1_Q15', 'C', 'Uncomfortable', 3),
('JMC_Y1_Q15_D', 'JMC_Y1_Q15', 'D', 'Very uncomfortable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION D: RESILIENCE AWARENESS (5 Questions)
-- =====================================================

-- Q16: When you receive feedback on your work, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q16', 'academic', 'JMC', 1, 'Resilience Awareness', 'When you receive feedback on your work, you:', 'ACADEMIC', 'Media Studies', 'When you receive feedback on your work, you:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q16_A', 'JMC_Y1_Q16', 'A', 'Use it to improve', 1),
('JMC_Y1_Q16_B', 'JMC_Y1_Q16', 'B', 'Feel slightly defensive but listen', 2),
('JMC_Y1_Q16_C', 'JMC_Y1_Q16', 'C', 'Feel emotionally affected', 3),
('JMC_Y1_Q16_D', 'JMC_Y1_Q16', 'D', 'Avoid similar work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: When your work gets rejected or ignored, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q17', 'academic', 'JMC', 1, 'Resilience Awareness', 'When your work gets rejected or ignored, you:', 'ACADEMIC', 'Media Studies', 'When your work gets rejected or ignored, you:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q17_A', 'JMC_Y1_Q17', 'A', 'Try again with improvements', 1),
('JMC_Y1_Q17_B', 'JMC_Y1_Q17', 'B', 'Feel discouraged but continue', 2),
('JMC_Y1_Q17_C', 'JMC_Y1_Q17', 'C', 'Take it personally', 3),
('JMC_Y1_Q17_D', 'JMC_Y1_Q17', 'D', 'Stop trying', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Public judgment or opinions on your work:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q18', 'academic', 'JMC', 1, 'Resilience Awareness', 'Public judgment or opinions on your work:', 'ACADEMIC', 'Media Studies', 'Public judgment or opinions on your work:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q18_A', 'JMC_Y1_Q18', 'A', 'Don''t affect you much', 1),
('JMC_Y1_Q18_B', 'JMC_Y1_Q18', 'B', 'Affect you slightly', 2),
('JMC_Y1_Q18_C', 'JMC_Y1_Q18', 'C', 'Affect your confidence', 3),
('JMC_Y1_Q18_D', 'JMC_Y1_Q18', 'D', 'Make you anxious', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: When progress is slow, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q19', 'academic', 'JMC', 1, 'Resilience Awareness', 'When progress is slow, you:', 'ACADEMIC', 'Media Studies', 'When progress is slow, you:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q19_A', 'JMC_Y1_Q19', 'A', 'Stay patient and keep working', 1),
('JMC_Y1_Q19_B', 'JMC_Y1_Q19', 'B', 'Push harder', 2),
('JMC_Y1_Q19_C', 'JMC_Y1_Q19', 'C', 'Feel restless', 3),
('JMC_Y1_Q19_D', 'JMC_Y1_Q19', 'D', 'Feel lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: How are you learning to handle criticism?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q20', 'academic', 'JMC', 1, 'Resilience Awareness', 'How are you learning to handle criticism?', 'ACADEMIC', 'Media Studies', 'How are you learning to handle criticism?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q20_A', 'JMC_Y1_Q20', 'A', 'You''re getting better at it', 1),
('JMC_Y1_Q20_B', 'JMC_Y1_Q20', 'B', 'It''s still challenging', 2),
('JMC_Y1_Q20_C', 'JMC_Y1_Q20', 'C', 'It affects you deeply', 3),
('JMC_Y1_Q20_D', 'JMC_Y1_Q20', 'D', 'You avoid it when possible', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION E: STRUCTURE & SELF-DIRECTION (5 Questions)
-- =====================================================

-- Q21: Your daily routine is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q21', 'academic', 'JMC', 1, 'Structure & Self-Direction', 'Your daily routine is:', 'ACADEMIC', 'Media Studies', 'Your daily routine is:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q21_A', 'JMC_Y1_Q21', 'A', 'Structured and consistent', 1),
('JMC_Y1_Q21_B', 'JMC_Y1_Q21', 'B', 'Semi-structured', 2),
('JMC_Y1_Q21_C', 'JMC_Y1_Q21', 'C', 'Irregular', 3),
('JMC_Y1_Q21_D', 'JMC_Y1_Q21', 'D', 'Chaotic', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: You work best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q22', 'academic', 'JMC', 1, 'Structure & Self-Direction', 'You work best when:', 'ACADEMIC', 'Media Studies', 'You work best when:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q22_A', 'JMC_Y1_Q22', 'A', 'Self-planned', 1),
('JMC_Y1_Q22_B', 'JMC_Y1_Q22', 'B', 'Light guidance exists', 2),
('JMC_Y1_Q22_C', 'JMC_Y1_Q22', 'C', 'Someone supervises', 3),
('JMC_Y1_Q22_D', 'JMC_Y1_Q22', 'D', 'Strict structure is enforced', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Long-term goals for you are:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q23', 'academic', 'JMC', 1, 'Structure & Self-Direction', 'Long-term goals for you are:', 'ACADEMIC', 'Media Studies', 'Long-term goals for you are:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q23_A', 'JMC_Y1_Q23', 'A', 'Clear and motivating', 1),
('JMC_Y1_Q23_B', 'JMC_Y1_Q23', 'B', 'Somewhat clear', 2),
('JMC_Y1_Q23_C', 'JMC_Y1_Q23', 'C', 'Vague', 3),
('JMC_Y1_Q23_D', 'JMC_Y1_Q23', 'D', 'Confusing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: You actively build skills outside college because:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q24', 'academic', 'JMC', 1, 'Structure & Self-Direction', 'You actively build skills outside college because:', 'ACADEMIC', 'Media Studies', 'You actively build skills outside college because:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q24_A', 'JMC_Y1_Q24', 'A', 'You enjoy learning', 1),
('JMC_Y1_Q24_B', 'JMC_Y1_Q24', 'B', 'You feel it''s necessary', 2),
('JMC_Y1_Q24_C', 'JMC_Y1_Q24', 'C', 'You feel pressured', 3),
('JMC_Y1_Q24_D', 'JMC_Y1_Q24', 'D', 'You rarely do', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Without deadlines, your productivity:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q25', 'academic', 'JMC', 1, 'Structure & Self-Direction', 'Without deadlines, your productivity:', 'ACADEMIC', 'Media Studies', 'Without deadlines, your productivity:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q25_A', 'JMC_Y1_Q25', 'A', 'Remains high', 1),
('JMC_Y1_Q25_B', 'JMC_Y1_Q25', 'B', 'Drops slightly', 2),
('JMC_Y1_Q25_C', 'JMC_Y1_Q25', 'C', 'Drops a lot', 3),
('JMC_Y1_Q25_D', 'JMC_Y1_Q25', 'D', 'Almost disappears', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION F: VALUES & INTEREST ALIGNMENT (5 Questions)
-- =====================================================

-- Q26: You prefer work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q26', 'academic', 'JMC', 1, 'Values & Interest Alignment', 'You prefer work that is:', 'ACADEMIC', 'Media Studies', 'You prefer work that is:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q26_A', 'JMC_Y1_Q26', 'A', 'Meaningful even if unstable', 1),
('JMC_Y1_Q26_B', 'JMC_Y1_Q26', 'B', 'Balanced between meaning and pay', 2),
('JMC_Y1_Q26_C', 'JMC_Y1_Q26', 'C', 'Stable even if less meaningful', 3),
('JMC_Y1_Q26_D', 'JMC_Y1_Q26', 'D', 'Mostly financially secure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: How do you feel about commercial pressure influencing content?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q27', 'academic', 'JMC', 1, 'Values & Interest Alignment', 'How do you feel about commercial pressure influencing content?', 'ACADEMIC', 'Media Studies', 'How do you feel about commercial pressure influencing content?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q27_A', 'JMC_Y1_Q27', 'A', 'You accept it', 1),
('JMC_Y1_Q27_B', 'JMC_Y1_Q27', 'B', 'You adjust cautiously', 2),
('JMC_Y1_Q27_C', 'JMC_Y1_Q27', 'C', 'You feel conflicted', 3),
('JMC_Y1_Q27_D', 'JMC_Y1_Q27', 'D', 'You strongly resist', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: You would rather be known for:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q28', 'academic', 'JMC', 1, 'Values & Interest Alignment', 'You would rather be known for:', 'ACADEMIC', 'Media Studies', 'You would rather be known for:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q28_A', 'JMC_Y1_Q28', 'A', 'Integrity', 1),
('JMC_Y1_Q28_B', 'JMC_Y1_Q28', 'B', 'Impact', 2),
('JMC_Y1_Q28_C', 'JMC_Y1_Q28', 'C', 'Creativity', 3),
('JMC_Y1_Q28_D', 'JMC_Y1_Q28', 'D', 'Stability', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Social issues interest you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q29', 'academic', 'JMC', 1, 'Values & Interest Alignment', 'Social issues interest you:', 'ACADEMIC', 'Media Studies', 'Social issues interest you:', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q29_A', 'JMC_Y1_Q29', 'A', 'Deeply', 1),
('JMC_Y1_Q29_B', 'JMC_Y1_Q29', 'B', 'Moderately', 2),
('JMC_Y1_Q29_C', 'JMC_Y1_Q29', 'C', 'Slightly', 3),
('JMC_Y1_Q29_D', 'JMC_Y1_Q29', 'D', 'Not much', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Which areas interest you most? (Multi-select, max 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q30', 'academic', 'JMC', 1, 'Values & Interest Alignment', 'Which areas interest you most? (Select up to 3)', 'ACADEMIC', 'Media Studies', 'Which areas interest you most? (Select up to 3)', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q30_A', 'JMC_Y1_Q30', 'A', 'Politics & policy', 1),
('JMC_Y1_Q30_B', 'JMC_Y1_Q30', 'B', 'Entertainment', 2),
('JMC_Y1_Q30_C', 'JMC_Y1_Q30', 'C', 'Sports', 3),
('JMC_Y1_Q30_D', 'JMC_Y1_Q30', 'D', 'Business & economy', 4),
('JMC_Y1_Q30_E', 'JMC_Y1_Q30', 'E', 'Technology', 5),
('JMC_Y1_Q30_F', 'JMC_Y1_Q30', 'F', 'Lifestyle', 6),
('JMC_Y1_Q30_G', 'JMC_Y1_Q30', 'G', 'Social issues', 7),
('JMC_Y1_Q30_H', 'JMC_Y1_Q30', 'H', 'Culture & arts', 8)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION G: INTEREST CLARITY & EXPLORATION (3 Questions)
-- =====================================================

-- Q31: How clear are you about your media interests right now?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q31', 'academic', 'JMC', 1, 'Interest Clarity & Exploration', 'How clear are you about your media interests right now?', 'ACADEMIC', 'Media Studies', 'How clear are you about your media interests right now?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q31_A', 'JMC_Y1_Q31', 'A', 'Very clear', 1),
('JMC_Y1_Q31_B', 'JMC_Y1_Q31', 'B', 'Somewhat clear', 2),
('JMC_Y1_Q31_C', 'JMC_Y1_Q31', 'C', 'Not very clear', 3),
('JMC_Y1_Q31_D', 'JMC_Y1_Q31', 'D', 'Not clear at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: How eager are you to learn new media skills?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q32', 'academic', 'JMC', 1, 'Interest Clarity & Exploration', 'How eager are you to learn new media skills?', 'ACADEMIC', 'Media Studies', 'How eager are you to learn new media skills?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q32_A', 'JMC_Y1_Q32', 'A', 'Very eager (actively learning)', 1),
('JMC_Y1_Q32_B', 'JMC_Y1_Q32', 'B', 'Eager (when time permits)', 2),
('JMC_Y1_Q32_C', 'JMC_Y1_Q32', 'C', 'Somewhat interested', 3),
('JMC_Y1_Q32_D', 'JMC_Y1_Q32', 'D', 'Not very interested', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: What support do you need most right now?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('JMC_Y1_Q33', 'academic', 'JMC', 1, 'Interest Clarity & Exploration', 'What support do you need most right now?', 'ACADEMIC', 'Media Studies', 'What support do you need most right now?', '[]'::jsonb, 'A', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('JMC_Y1_Q33_A', 'JMC_Y1_Q33', 'A', 'Mentorship', 1),
('JMC_Y1_Q33_B', 'JMC_Y1_Q33', 'B', 'Skill workshops', 2),
('JMC_Y1_Q33_C', 'JMC_Y1_Q33', 'C', 'Industry exposure', 3),
('JMC_Y1_Q33_D', 'JMC_Y1_Q33', 'D', 'Peer community', 4)
ON CONFLICT (option_id) DO NOTHING;

