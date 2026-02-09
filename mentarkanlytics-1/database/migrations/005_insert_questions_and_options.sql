-- =====================================================
-- MIGRATION 005: Insert Questions and Options
-- STEP 3A & 3B: Populate questions and question_options tables
-- =====================================================
-- 
-- This migration inserts:
-- - 30 questions into questions table
-- - 120 options (4 per question) into question_options table
--
-- IMPORTANT: Text is preserved exactly as provided
-- =====================================================

-- =====================================================
-- SECTION 1: COGNITIVE PROCESSING STYLE
-- =====================================================

-- Q1
INSERT INTO questions (question_id, category, text, version) VALUES
('Q1', 'COGNITIVE PROCESSING STYLE', 'You are introduced to a new topic that feels complex and unfamiliar. Before anyone tells you how it works, what do you naturally try first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q1_A', 'Q1', 'A', 'Break it into smaller steps to understand each part', 1),
('Q1_B', 'Q1', 'B', 'Try to grasp the overall idea before details', 2),
('Q1_C', 'Q1', 'C', 'Experiment with it directly and adjust along the way', 3),
('Q1_D', 'Q1', 'D', 'Wait until someone explains a clear structure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, category, text, version) VALUES
('Q2', 'COGNITIVE PROCESSING STYLE', 'While studying, you realize the material is abstract and theoretical. What starts bothering you the most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q2_A', 'Q2', 'A', 'Not knowing the exact steps to follow', 1),
('Q2_B', 'Q2', 'B', 'Too many disconnected concepts', 2),
('Q2_C', 'Q2', 'C', 'The slow pace of understanding', 3),
('Q2_D', 'Q2', 'D', 'Not seeing how this will be used later', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, category, text, version) VALUES
('Q3', 'COGNITIVE PROCESSING STYLE', 'You''re given a vague problem statement. Which thought comes first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q3_A', 'Q3', 'A', '"Let me organize this clearly."', 1),
('Q3_B', 'Q3', 'B', '"Let me connect this to what I already know."', 2),
('Q3_C', 'Q3', 'C', '"I''ll try something and see what happens."', 3),
('Q3_D', 'Q3', 'D', '"I need more clarity before starting."', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: PROBLEM-SOLVING BEHAVIOR
-- =====================================================

-- Q4
INSERT INTO questions (question_id, category, text, version) VALUES
('Q4', 'PROBLEM-SOLVING BEHAVIOR', 'You attempt a problem and your first solution doesn''t work. What happens next?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q4_A', 'Q4', 'A', 'You calmly re-analyze and adjust', 1),
('Q4_B', 'Q4', 'B', 'You quickly try a different approach', 2),
('Q4_C', 'Q4', 'C', 'You slow down and feel unsure', 3),
('Q4_D', 'Q4', 'D', 'You step away and postpone it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, category, text, version) VALUES
('Q5', 'PROBLEM-SOLVING BEHAVIOR', 'You''re working on a task where there''s no immediate feedback. How do you proceed?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q5_A', 'Q5', 'A', 'Continue methodically', 1),
('Q5_B', 'Q5', 'B', 'Try multiple approaches to test progress', 2),
('Q5_C', 'Q5', 'C', 'Feel uneasy and keep checking', 3),
('Q5_D', 'Q5', 'D', 'Pause until validation appears', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, category, text, version) VALUES
('Q6', 'PROBLEM-SOLVING BEHAVIOR', 'You are unsure whether your solution is correct, but time is limited. What do you do?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q6_A', 'Q6', 'A', 'Commit and refine', 1),
('Q6_B', 'Q6', 'B', 'Test variations quickly', 2),
('Q6_C', 'Q6', 'C', 'Hesitate and second-guess', 3),
('Q6_D', 'Q6', 'D', 'Avoid committing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: LEARNING BEHAVIOR & ADAPTABILITY
-- =====================================================

-- Q7
INSERT INTO questions (question_id, category, text, version) VALUES
('Q7', 'LEARNING BEHAVIOR & ADAPTABILITY', 'You''re learning a difficult concept and don''t understand it immediately. What''s your instinctive response?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q7_A', 'Q7', 'A', 'Revisit fundamentals patiently', 1),
('Q7_B', 'Q7', 'B', 'Look for a clearer explanation elsewhere', 2),
('Q7_C', 'Q7', 'C', 'Apply it practically to understand', 3),
('Q7_D', 'Q7', 'D', 'Feel mentally exhausted', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, category, text, version) VALUES
('Q8', 'LEARNING BEHAVIOR & ADAPTABILITY', 'Midway through learning something new, you realize it''s harder than expected. What happens?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q8_A', 'Q8', 'A', 'You change your learning approach', 1),
('Q8_B', 'Q8', 'B', 'You push harder with the same method', 2),
('Q8_C', 'Q8', 'C', 'You feel demotivated', 3),
('Q8_D', 'Q8', 'D', 'You temporarily disengage', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, category, text, version) VALUES
('Q9', 'LEARNING BEHAVIOR & ADAPTABILITY', 'You discover you misunderstood a topic you thought you knew well. How do you react?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q9_A', 'Q9', 'A', 'Correct it without emotional impact', 1),
('Q9_B', 'Q9', 'B', 'Slight frustration but continue', 2),
('Q9_C', 'Q9', 'C', 'Strong irritation', 3),
('Q9_D', 'Q9', 'D', 'Avoid revisiting it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: ATTENTION, FOCUS & MENTAL ENERGY
-- =====================================================

-- Q10
INSERT INTO questions (question_id, category, text, version) VALUES
('Q10', 'ATTENTION, FOCUS & MENTAL ENERGY', 'After working intensely for a few hours, you notice your mental state shifting. What usually happens?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q10_A', 'Q10', 'A', 'You enter deeper focus', 1),
('Q10_B', 'Q10', 'B', 'You slow down but remain functional', 2),
('Q10_C', 'Q10', 'C', 'Your attention drifts', 3),
('Q10_D', 'Q10', 'D', 'You feel mentally depleted', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, category, text, version) VALUES
('Q11', 'ATTENTION, FOCUS & MENTAL ENERGY', 'During long work sessions, what breaks your flow most often?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q11_A', 'Q11', 'A', 'Mental tiredness', 1),
('Q11_B', 'Q11', 'B', 'External interruptions', 2),
('Q11_C', 'Q11', 'C', 'Loss of interest', 3),
('Q11_D', 'Q11', 'D', 'Overthinking progress', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, category, text, version) VALUES
('Q12', 'ATTENTION, FOCUS & MENTAL ENERGY', 'Across a typical day, your energy pattern looks like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q12_A', 'Q12', 'A', 'Stable throughout', 1),
('Q12_B', 'Q12', 'B', 'Strong peaks and dips', 2),
('Q12_C', 'Q12', 'C', 'Short productive bursts', 3),
('Q12_D', 'Q12', 'D', 'Unpredictable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: STRESS RESPONSE & PRESSURE HANDLING
-- =====================================================

-- Q13
INSERT INTO questions (question_id, category, text, version) VALUES
('Q13', 'STRESS RESPONSE & PRESSURE HANDLING', 'You''re under tight time pressure and being evaluated. What changes first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q13_A', 'Q13', 'A', 'You become more focused', 1),
('Q13_B', 'Q13', 'B', 'You maintain normal functioning', 2),
('Q13_C', 'Q13', 'C', 'You rush and make mistakes', 3),
('Q13_D', 'Q13', 'D', 'Your mind blanks', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, category, text, version) VALUES
('Q14', 'STRESS RESPONSE & PRESSURE HANDLING', 'During interviews or exams, how does your thinking feel internally?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q14_A', 'Q14', 'A', 'Structured and clear', 1),
('Q14_B', 'Q14', 'B', 'Slightly shaky', 2),
('Q14_C', 'Q14', 'C', 'Disorganized', 3),
('Q14_D', 'Q14', 'D', 'Overly self-aware', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, category, text, version) VALUES
('Q15', 'STRESS RESPONSE & PRESSURE HANDLING', 'Once a high-pressure situation ends, how long before you feel mentally normal again?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q15_A', 'Q15', 'A', 'Almost immediately', 1),
('Q15_B', 'Q15', 'B', 'By the end of the day', 2),
('Q15_C', 'Q15', 'C', 'After a few days', 3),
('Q15_D', 'Q15', 'D', 'It lingers for a long time', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: MOTIVATION DRIVERS
-- =====================================================

-- Q16
INSERT INTO questions (question_id, category, text, version) VALUES
('Q16', 'MOTIVATION DRIVERS', 'You are working on something difficult with no immediate reward. What keeps you going?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q16_A', 'Q16', 'A', 'Curiosity', 1),
('Q16_B', 'Q16', 'B', 'Seeing progress', 2),
('Q16_C', 'Q16', 'C', 'Recognition from others', 3),
('Q16_D', 'Q16', 'D', 'Fear of falling behind', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, category, text, version) VALUES
('Q17', 'MOTIVATION DRIVERS', 'If nobody were tracking or judging your performance, you would still work hard if:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q17_A', 'Q17', 'A', 'The work interests you', 1),
('Q17_B', 'Q17', 'B', 'You feel you''re mastering something', 2),
('Q17_C', 'Q17', 'C', 'It secures your future', 3),
('Q17_D', 'Q17', 'D', 'Expectations still exist', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, category, text, version) VALUES
('Q18', 'MOTIVATION DRIVERS', 'During long effort cycles, what sustains you most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q18_A', 'Q18', 'A', 'Learning something new', 1),
('Q18_B', 'Q18', 'B', 'Hitting milestones', 2),
('Q18_C', 'Q18', 'C', 'External appreciation', 3),
('Q18_D', 'Q18', 'D', 'Avoiding negative outcomes', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 7: RISK TOLERANCE & UNCERTAINTY HANDLING
-- =====================================================

-- Q19
INSERT INTO questions (question_id, category, text, version) VALUES
('Q19', 'RISK TOLERANCE & UNCERTAINTY HANDLING', 'You''re offered an opportunity with unclear outcomes but high potential. Your internal reaction is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q19_A', 'Q19', 'A', 'Excitement', 1),
('Q19_B', 'Q19', 'B', 'Cautious interest', 2),
('Q19_C', 'Q19', 'C', 'Anxiety', 3),
('Q19_D', 'Q19', 'D', 'Avoidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, category, text, version) VALUES
('Q20', 'RISK TOLERANCE & UNCERTAINTY HANDLING', 'When choosing between options, you feel safest when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q20_A', 'Q20', 'A', 'Keeping flexibility', 1),
('Q20_B', 'Q20', 'B', 'Having partial clarity', 2),
('Q20_C', 'Q20', 'C', 'Having guarantees', 3),
('Q20_D', 'Q20', 'D', 'Delaying the decision', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, category, text, version) VALUES
('Q21', 'RISK TOLERANCE & UNCERTAINTY HANDLING', 'A path promises growth but lacks stability. What happens internally?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q21_A', 'Q21', 'A', 'Curiosity outweighs fear', 1),
('Q21_B', 'Q21', 'B', 'Mixed feelings', 2),
('Q21_C', 'Q21', 'C', 'Discomfort dominates', 3),
('Q21_D', 'Q21', 'D', 'You reject it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 8: EMOTIONAL REGULATION & RECOVERY
-- =====================================================

-- Q22
INSERT INTO questions (question_id, category, text, version) VALUES
('Q22', 'EMOTIONAL REGULATION & RECOVERY', 'You fail at something important. What is your immediate internal response?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q22_A', 'Q22', 'A', 'Reflection', 1),
('Q22_B', 'Q22', 'B', 'Disappointment', 2),
('Q22_C', 'Q22', 'C', 'Self-criticism', 3),
('Q22_D', 'Q22', 'D', 'Emotional withdrawal', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, category, text, version) VALUES
('Q23', 'EMOTIONAL REGULATION & RECOVERY', 'How long does a setback usually affect your mood?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q23_A', 'Q23', 'A', 'Briefly', 1),
('Q23_B', 'Q23', 'B', 'Moderately', 2),
('Q23_C', 'Q23', 'C', 'For several days', 3),
('Q23_D', 'Q23', 'D', 'For a long time', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, category, text, version) VALUES
('Q24', 'EMOTIONAL REGULATION & RECOVERY', 'After things go wrong repeatedly, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q24_A', 'Q24', 'A', 'Adjust strategy', 1),
('Q24_B', 'Q24', 'B', 'Pause and think', 2),
('Q24_C', 'Q24', 'C', 'Feel stuck', 3),
('Q24_D', 'Q24', 'D', 'Avoid similar situations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 9: SELF-PERCEPTION & CONFIDENCE CALIBRATION
-- =====================================================

-- Q25
INSERT INTO questions (question_id, category, text, version) VALUES
('Q25', 'SELF-PERCEPTION & CONFIDENCE CALIBRATION', 'When evaluating your abilities, your internal voice usually says:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q25_A', 'Q25', 'A', '"I''m roughly where I should be."', 1),
('Q25_B', 'Q25', 'B', '"I might be underestimating myself."', 2),
('Q25_C', 'Q25', 'C', '"I''m probably behind."', 3),
('Q25_D', 'Q25', 'D', '"I fluctuate between extremes."', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, category, text, version) VALUES
('Q26', 'SELF-PERCEPTION & CONFIDENCE CALIBRATION', 'When peers achieve something significant, you mostly feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q26_A', 'Q26', 'A', 'Motivated', 1),
('Q26_B', 'Q26', 'B', 'Neutral', 2),
('Q26_C', 'Q26', 'C', 'Pressured', 3),
('Q26_D', 'Q26', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, category, text, version) VALUES
('Q27', 'SELF-PERCEPTION & CONFIDENCE CALIBRATION', 'When making an important decision, whose judgment weighs most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q27_A', 'Q27', 'A', 'My own', 1),
('Q27_B', 'Q27', 'B', 'Mine, with some validation', 2),
('Q27_C', 'Q27', 'C', 'Others'' opinions', 3),
('Q27_D', 'Q27', 'D', 'Circumstances decide for me', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 10: COMMUNICATION & EXPRESSION PREFERENCE
-- =====================================================

-- Q28
INSERT INTO questions (question_id, category, text, version) VALUES
('Q28', 'COMMUNICATION & EXPRESSION PREFERENCE', 'You''re trying to understand a confusing idea. What helps most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q28_A', 'Q28', 'A', 'Thinking silently', 1),
('Q28_B', 'Q28', 'B', 'Writing it out', 2),
('Q28_C', 'Q28', 'C', 'Talking it through', 3),
('Q28_D', 'Q28', 'D', 'Seeing examples', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, category, text, version) VALUES
('Q29', 'COMMUNICATION & EXPRESSION PREFERENCE', 'You are asked to explain your reasoning aloud. Internally, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q29_A', 'Q29', 'A', 'Comfortable', 1),
('Q29_B', 'Q29', 'B', 'Slightly tense', 2),
('Q29_C', 'Q29', 'C', 'Drained', 3),
('Q29_D', 'Q29', 'D', 'Stressed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, category, text, version) VALUES
('Q30', 'COMMUNICATION & EXPRESSION PREFERENCE', 'In group discussions, you naturally tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('Q30_A', 'Q30', 'A', 'Lead explanations', 1),
('Q30_B', 'Q30', 'B', 'Speak selectively', 2),
('Q30_C', 'Q30', 'C', 'Mostly listen', 3),
('Q30_D', 'Q30', 'D', 'Avoid speaking', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT COUNT(*) FROM questions; -- Should be 30
-- SELECT COUNT(*) FROM question_options; -- Should be 120
-- SELECT question_id, COUNT(*) as option_count FROM question_options GROUP BY question_id ORDER BY question_id; -- Should show 4 options per question
-- SELECT category, COUNT(*) FROM questions GROUP BY category ORDER BY category; -- Should show 10 categories with 3 questions each
-- =====================================================

