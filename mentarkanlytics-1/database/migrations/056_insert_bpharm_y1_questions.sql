-- =====================================================
-- MIGRATION 056: Insert B.Pharm Year 1 Questions and Options
-- Academic Question Layer - B.Pharm Year 1 (Orientation & Reality Check)
-- =====================================================
-- 
-- This migration inserts:
-- - 30 B.Pharm Year 1 academic questions
-- - Options for each question (varies by question type)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: Ensure academic-specific columns exist
-- =====================================================
DO $$
BEGIN
  -- Add domain column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'domain') THEN
    ALTER TABLE questions ADD COLUMN domain VARCHAR(50);
  END IF;
  
  -- Add branch column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'branch') THEN
    ALTER TABLE questions ADD COLUMN branch VARCHAR(50);
  END IF;
  
  -- Add year column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'year') THEN
    ALTER TABLE questions ADD COLUMN year INTEGER;
  END IF;
  
  -- Add exam column if missing (for compatibility)
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'exam') THEN
    ALTER TABLE questions ADD COLUMN exam VARCHAR(50);
  END IF;
END $$;

-- =====================================================
-- SECTION 1: SETTLING INTO COLLEGE LIFE (Q1-Q3)
-- =====================================================

-- Q1: How did your first few months of college feel? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q1', 'academic', 'PHARMACY', 1, 'College Adjustment', 'How did your first few months of college feel?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q1_EXCITING', 'BPHARM_Y1_Q1', 'A', 'Exciting and new', 1),
('BPHARM_Y1_Q1_CONFUSING', 'BPHARM_Y1_Q1', 'B', 'Confusing but manageable', 2),
('BPHARM_Y1_Q1_OVERWHELMING', 'BPHARM_Y1_Q1', 'C', 'Overwhelming at times', 3),
('BPHARM_Y1_Q1_ROUTINE', 'BPHARM_Y1_Q1', 'D', 'Mostly routine now', 4),
('BPHARM_Y1_Q1_FITTING', 'BPHARM_Y1_Q1', 'E', 'Still trying to fit in', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: In college, you usually feel most comfortable when you are:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q2', 'academic', 'PHARMACY', 1, 'College Adjustment', 'In college, you usually feel most comfortable when you are:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q2_CLEAR_INSTRUCTIONS', 'BPHARM_Y1_Q2', 'A', 'Given clear instructions', 1),
('BPHARM_Y1_Q2_EXPLORE', 'BPHARM_Y1_Q2', 'B', 'Allowed to explore freely', 2),
('BPHARM_Y1_Q2_FRIENDS', 'BPHARM_Y1_Q2', 'C', 'Working with friends', 3),
('BPHARM_Y1_Q2_ALONE', 'BPHARM_Y1_Q2', 'D', 'Working alone', 4),
('BPHARM_Y1_Q2_OBSERVING', 'BPHARM_Y1_Q2', 'E', 'Just observing quietly', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Compared to school, college feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q3', 'academic', 'PHARMACY', 1, 'College Adjustment', 'Compared to school, college feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q3_INTERESTING', 'BPHARM_Y1_Q3', 'A', 'More interesting', 1),
('BPHARM_Y1_Q3_DEMANDING', 'BPHARM_Y1_Q3', 'B', 'More demanding', 2),
('BPHARM_Y1_Q3_RELAXED', 'BPHARM_Y1_Q3', 'C', 'More relaxed', 3),
('BPHARM_Y1_Q3_LESS_GUIDED', 'BPHARM_Y1_Q3', 'D', 'Less guided', 4),
('BPHARM_Y1_Q3_ADJUSTING', 'BPHARM_Y1_Q3', 'E', 'Still adjusting', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: SUBJECT INTEREST & CURIOSITY (Q4-Q6)
-- =====================================================

-- Q4: Which subjects feel most interesting so far? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q4', 'academic', 'PHARMACY', 1, 'Subject Interest', 'Which subjects feel most interesting so far?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q4_ANATOMY', 'BPHARM_Y1_Q4', 'A', 'Human Anatomy & Physiology', 1),
('BPHARM_Y1_Q4_ANALYSIS', 'BPHARM_Y1_Q4', 'B', 'Pharmaceutical Analysis', 2),
('BPHARM_Y1_Q4_PHARMACEUTICS', 'BPHARM_Y1_Q4', 'C', 'Pharmaceutics', 3),
('BPHARM_Y1_Q4_CHEMISTRY', 'BPHARM_Y1_Q4', 'D', 'Pharmaceutical Chemistry', 4),
('BPHARM_Y1_Q4_PHARMACOGNOSY', 'BPHARM_Y1_Q4', 'E', 'Pharmacognosy', 5),
('BPHARM_Y1_Q4_NONE', 'BPHARM_Y1_Q4', 'F', 'None strongly yet', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: When a new topic is taught, you enjoy it more if it involves:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q5', 'academic', 'PHARMACY', 1, 'Subject Interest', 'When a new topic is taught, you enjoy it more if it involves:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q5_REAL_LIFE', 'BPHARM_Y1_Q5', 'A', 'Real-life examples', 1),
('BPHARM_Y1_Q5_VISUAL', 'BPHARM_Y1_Q5', 'B', 'Visual diagrams', 2),
('BPHARM_Y1_Q5_LAB', 'BPHARM_Y1_Q5', 'C', 'Lab demonstration', 3),
('BPHARM_Y1_Q5_WHY', 'BPHARM_Y1_Q5', 'D', 'Explanation of "why"', 4),
('BPHARM_Y1_Q5_NOTES', 'BPHARM_Y1_Q5', 'E', 'Short notes & summaries', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Right now, studying feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q6', 'academic', 'PHARMACY', 1, 'Subject Interest', 'Right now, studying feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q6_CURIOUS', 'BPHARM_Y1_Q6', 'A', 'Curious and engaging', 1),
('BPHARM_Y1_Q6_NEUTRAL', 'BPHARM_Y1_Q6', 'B', 'Neutral, just part of routine', 2),
('BPHARM_Y1_Q6_HEAVY', 'BPHARM_Y1_Q6', 'C', 'Heavy but manageable', 3),
('BPHARM_Y1_Q6_DRAINING', 'BPHARM_Y1_Q6', 'D', 'Draining sometimes', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: LABS & PRACTICAL EXPOSURE (Q7-Q9)
-- =====================================================

-- Q7: How do you feel during lab sessions?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q7', 'academic', 'PHARMACY', 1, 'Lab & Practical', 'How do you feel during lab sessions?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q7_INTERESTED', 'BPHARM_Y1_Q7', 'A', 'Interested and alert', 1),
('BPHARM_Y1_Q7_NERVOUS', 'BPHARM_Y1_Q7', 'B', 'Slightly nervous but okay', 2),
('BPHARM_Y1_Q7_CONFUSED', 'BPHARM_Y1_Q7', 'C', 'Confused but learning', 3),
('BPHARM_Y1_Q7_COMPLETING', 'BPHARM_Y1_Q7', 'D', 'Just completing requirements', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: During practicals, you enjoy: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q8', 'academic', 'PHARMACY', 1, 'Lab & Practical', 'During practicals, you enjoy:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q8_FORMULATION', 'BPHARM_Y1_Q8', 'A', 'Preparing formulations', 1),
('BPHARM_Y1_Q8_MEASURING', 'BPHARM_Y1_Q8', 'B', 'Measuring & analysing results', 2),
('BPHARM_Y1_Q8_PROCEDURES', 'BPHARM_Y1_Q8', 'C', 'Following procedures carefully', 3),
('BPHARM_Y1_Q8_UNDERSTANDING', 'BPHARM_Y1_Q8', 'D', 'Understanding what''s happening', 4),
('BPHARM_Y1_Q8_FINISHING', 'BPHARM_Y1_Q8', 'E', 'Finishing quickly and leaving', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: When something goes wrong in a practical, you usually:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q9', 'academic', 'PHARMACY', 1, 'Lab & Practical', 'When something goes wrong in a practical, you usually:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q9_CALM', 'BPHARM_Y1_Q9', 'A', 'Try to fix it calmly', 1),
('BPHARM_Y1_Q9_CLASSMATES', 'BPHARM_Y1_Q9', 'B', 'Ask classmates', 2),
('BPHARM_Y1_Q9_FACULTY', 'BPHARM_Y1_Q9', 'C', 'Ask faculty immediately', 3),
('BPHARM_Y1_Q9_STRESSED', 'BPHARM_Y1_Q9', 'D', 'Feel stressed', 4),
('BPHARM_Y1_Q9_MOVE_ON', 'BPHARM_Y1_Q9', 'E', 'Move on quickly', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: THINKING & UNDERSTANDING STYLE (Q10-Q12)
-- =====================================================

-- Q10: You understand concepts best when you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q10', 'academic', 'PHARMACY', 1, 'Thinking Style', 'You understand concepts best when you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q10_READ', 'BPHARM_Y1_Q10', 'A', 'Read and reread', 1),
('BPHARM_Y1_Q10_EXAMPLES', 'BPHARM_Y1_Q10', 'B', 'See examples', 2),
('BPHARM_Y1_Q10_PRACTICALLY', 'BPHARM_Y1_Q10', 'C', 'Do it practically', 3),
('BPHARM_Y1_Q10_EXPLAIN', 'BPHARM_Y1_Q10', 'D', 'Explain it to someone else', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Long theory chapters feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q11', 'academic', 'PHARMACY', 1, 'Thinking Style', 'Long theory chapters feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q11_INTERESTING', 'BPHARM_Y1_Q11', 'A', 'Interesting', 1),
('BPHARM_Y1_Q11_OKAY', 'BPHARM_Y1_Q11', 'B', 'Okay but tiring', 2),
('BPHARM_Y1_Q11_HARD', 'BPHARM_Y1_Q11', 'C', 'Hard to focus on', 3),
('BPHARM_Y1_Q11_OVERWHELMING', 'BPHARM_Y1_Q11', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: You enjoy subjects more when they are:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q12', 'academic', 'PHARMACY', 1, 'Thinking Style', 'You enjoy subjects more when they are:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q12_REAL_WORLD', 'BPHARM_Y1_Q12', 'A', 'Connected to real-world use', 1),
('BPHARM_Y1_Q12_DEEP', 'BPHARM_Y1_Q12', 'B', 'Conceptually deep', 2),
('BPHARM_Y1_Q12_STRUCTURED', 'BPHARM_Y1_Q12', 'C', 'Clearly structured', 3),
('BPHARM_Y1_Q12_LIGHT', 'BPHARM_Y1_Q12', 'D', 'Light and straightforward', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: INTERESTS, HOBBIES & PASSIONS (Q13-Q15)
-- =====================================================

-- Q13: Outside academics, what do you naturally spend time on? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q13', 'academic', 'PHARMACY', 1, 'Interests & Hobbies', 'Outside academics, what do you naturally spend time on?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q13_SPORTS', 'BPHARM_Y1_Q13', 'A', 'Sports / physical activity', 1),
('BPHARM_Y1_Q13_SOCIAL', 'BPHARM_Y1_Q13', 'B', 'Social media / content creation', 2),
('BPHARM_Y1_Q13_READING', 'BPHARM_Y1_Q13', 'C', 'Reading / learning new things', 3),
('BPHARM_Y1_Q13_CREATIVE', 'BPHARM_Y1_Q13', 'D', 'Music / art / creative work', 4),
('BPHARM_Y1_Q13_HELPING', 'BPHARM_Y1_Q13', 'E', 'Helping others', 5),
('BPHARM_Y1_Q13_GAMING', 'BPHARM_Y1_Q13', 'F', 'Gaming / entertainment', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: Which activities make you lose track of time? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q14', 'academic', 'PHARMACY', 1, 'Interests & Hobbies', 'Which activities make you lose track of time?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q14_TALKING', 'BPHARM_Y1_Q14', 'A', 'Talking / explaining things', 1),
('BPHARM_Y1_Q14_CREATING', 'BPHARM_Y1_Q14', 'B', 'Creating something', 2),
('BPHARM_Y1_Q14_SOLVING', 'BPHARM_Y1_Q14', 'C', 'Solving problems', 3),
('BPHARM_Y1_Q14_ORGANIZING', 'BPHARM_Y1_Q14', 'D', 'Organizing things', 4),
('BPHARM_Y1_Q14_ACTIVE', 'BPHARM_Y1_Q14', 'E', 'Being active physically', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: You feel most confident when:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q15', 'academic', 'PHARMACY', 1, 'Interests & Hobbies', 'You feel most confident when:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q15_APPRECIATION', 'BPHARM_Y1_Q15', 'A', 'People appreciate your ideas', 1),
('BPHARM_Y1_Q15_COMPLETION', 'BPHARM_Y1_Q15', 'B', 'You complete tasks properly', 2),
('BPHARM_Y1_Q15_HELPING', 'BPHARM_Y1_Q15', 'C', 'You help someone understand', 3),
('BPHARM_Y1_Q15_PHYSICAL', 'BPHARM_Y1_Q15', 'D', 'You perform physically', 4),
('BPHARM_Y1_Q15_BACKGROUND', 'BPHARM_Y1_Q15', 'E', 'You stay behind the scenes', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: EXTRA-CURRICULAR & COLLEGE PARTICIPATION (Q16-Q18)
-- =====================================================

-- Q16: Are you involved in any college activities? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q16', 'academic', 'PHARMACY', 1, 'College Participation', 'Are you involved in any college activities?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q16_SPORTS', 'BPHARM_Y1_Q16', 'A', 'Sports teams', 1),
('BPHARM_Y1_Q16_CULTURAL', 'BPHARM_Y1_Q16', 'B', 'Cultural events', 2),
('BPHARM_Y1_Q16_NSS', 'BPHARM_Y1_Q16', 'C', 'NSS / social work', 3),
('BPHARM_Y1_Q16_COMMITTEES', 'BPHARM_Y1_Q16', 'D', 'Student committees', 4),
('BPHARM_Y1_Q16_NONE', 'BPHARM_Y1_Q16', 'E', 'No participation yet', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: If yes, you participate because: (Multi-select, conditional on Q16)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q17', 'academic', 'PHARMACY', 1, 'College Participation', 'If yes, you participate because:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q17_ENJOY', 'BPHARM_Y1_Q17', 'A', 'I enjoy it', 1),
('BPHARM_Y1_Q17_CONFIDENCE', 'BPHARM_Y1_Q17', 'B', 'It builds confidence', 2),
('BPHARM_Y1_Q17_FRIENDS', 'BPHARM_Y1_Q17', 'C', 'Friends are involved', 3),
('BPHARM_Y1_Q17_FUTURE', 'BPHARM_Y1_Q17', 'D', 'It looks good for future', 4),
('BPHARM_Y1_Q17_EXPLORING', 'BPHARM_Y1_Q17', 'E', 'Just exploring', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: If not involved yet, the reason is: (Single-select, conditional on Q16)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q18', 'academic', 'PHARMACY', 1, 'College Participation', 'If not involved yet, the reason is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q18_TIME', 'BPHARM_Y1_Q18', 'A', 'Time management issues', 1),
('BPHARM_Y1_Q18_CONFIDENCE', 'BPHARM_Y1_Q18', 'B', 'Not confident', 2),
('BPHARM_Y1_Q18_UNCERTAIN', 'BPHARM_Y1_Q18', 'C', 'Don''t know what to join', 3),
('BPHARM_Y1_Q18_INTEREST', 'BPHARM_Y1_Q18', 'D', 'Not interested', 4),
('BPHARM_Y1_Q18_LATER', 'BPHARM_Y1_Q18', 'E', 'Planning later', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 7: SOCIAL & PEOPLE ORIENTATION (Q19-Q21)
-- =====================================================

-- Q19: Group work usually feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q19', 'academic', 'PHARMACY', 1, 'Social Orientation', 'Group work usually feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q19_ENERGIZING', 'BPHARM_Y1_Q19', 'A', 'Energizing', 1),
('BPHARM_Y1_Q19_FINE', 'BPHARM_Y1_Q19', 'B', 'Fine if roles are clear', 2),
('BPHARM_Y1_Q19_STRESSFUL', 'BPHARM_Y1_Q19', 'C', 'Slightly stressful', 3),
('BPHARM_Y1_Q19_DRAINING', 'BPHARM_Y1_Q19', 'D', 'Draining', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: You prefer working with:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q20', 'academic', 'PHARMACY', 1, 'Social Orientation', 'You prefer working with:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q20_PEOPLE', 'BPHARM_Y1_Q20', 'A', 'People', 1),
('BPHARM_Y1_Q20_SYSTEMS', 'BPHARM_Y1_Q20', 'B', 'Systems & processes', 2),
('BPHARM_Y1_Q20_DATA', 'BPHARM_Y1_Q20', 'C', 'Data & numbers', 3),
('BPHARM_Y1_Q20_IDEAS', 'BPHARM_Y1_Q20', 'D', 'Ideas & concepts', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21: When explaining something to others:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q21', 'academic', 'PHARMACY', 1, 'Social Orientation', 'When explaining something to others:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q21_ENJOY', 'BPHARM_Y1_Q21', 'A', 'I enjoy it', 1),
('BPHARM_Y1_Q21_CAN_DO', 'BPHARM_Y1_Q21', 'B', 'I can do it if needed', 2),
('BPHARM_Y1_Q21_AVOID', 'BPHARM_Y1_Q21', 'C', 'I avoid it', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 8: PSYCHOLOGICAL STATE (Q22-Q24)
-- =====================================================

-- Q22: Right now, you feel about your future:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q22', 'academic', 'PHARMACY', 1, 'Psychological State', 'Right now, you feel about your future:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q22_CURIOUS', 'BPHARM_Y1_Q22', 'A', 'Curious', 1),
('BPHARM_Y1_Q22_ANXIOUS', 'BPHARM_Y1_Q22', 'B', 'Slightly anxious', 2),
('BPHARM_Y1_Q22_HOPEFUL', 'BPHARM_Y1_Q22', 'C', 'Unsure but hopeful', 3),
('BPHARM_Y1_Q22_NOT_THINKING', 'BPHARM_Y1_Q22', 'D', 'Not thinking much yet', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: When you feel confused, you usually:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q23', 'academic', 'PHARMACY', 1, 'Psychological State', 'When you feel confused, you usually:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q23_FRIENDS', 'BPHARM_Y1_Q23', 'A', 'Talk to friends', 1),
('BPHARM_Y1_Q23_ALONE', 'BPHARM_Y1_Q23', 'B', 'Think alone', 2),
('BPHARM_Y1_Q23_FAMILY', 'BPHARM_Y1_Q23', 'C', 'Ask family', 3),
('BPHARM_Y1_Q23_AVOID', 'BPHARM_Y1_Q23', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Comparison with others makes you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q24', 'academic', 'PHARMACY', 1, 'Psychological State', 'Comparison with others makes you feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q24_MOTIVATED', 'BPHARM_Y1_Q24', 'A', 'Motivated', 1),
('BPHARM_Y1_Q24_NEUTRAL', 'BPHARM_Y1_Q24', 'B', 'Neutral', 2),
('BPHARM_Y1_Q24_ANXIOUS', 'BPHARM_Y1_Q24', 'C', 'Anxious', 3),
('BPHARM_Y1_Q24_DISCOURAGED', 'BPHARM_Y1_Q24', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 9: FINANCIAL AWARENESS (LIGHT) (Q25-Q26)
-- =====================================================

-- Q25: When you think about money right now:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q25', 'academic', 'PHARMACY', 1, 'Financial Awareness', 'When you think about money right now:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q25_NOT_CONCERN', 'BPHARM_Y1_Q25', 'A', 'It''s not a concern yet', 1),
('BPHARM_Y1_Q25_AWARE', 'BPHARM_Y1_Q25', 'B', 'I''m aware but not stressed', 2),
('BPHARM_Y1_Q25_WORRY', 'BPHARM_Y1_Q25', 'C', 'I worry sometimes', 3),
('BPHARM_Y1_Q25_FAMILY', 'BPHARM_Y1_Q25', 'D', 'Family reminds me often', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: For now, your main focus is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q26', 'academic', 'PHARMACY', 1, 'Financial Awareness', 'For now, your main focus is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q26_LEARNING', 'BPHARM_Y1_Q26', 'A', 'Learning properly', 1),
('BPHARM_Y1_Q26_ADJUSTING', 'BPHARM_Y1_Q26', 'B', 'Adjusting to college', 2),
('BPHARM_Y1_Q26_CONFIDENCE', 'BPHARM_Y1_Q26', 'C', 'Building confidence', 3),
('BPHARM_Y1_Q26_EXPLORING', 'BPHARM_Y1_Q26', 'D', 'Exploring interests', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 10: DEGREE RELATIONSHIP & IDENTITY (Q27-Q29)
-- =====================================================

-- Q27: Being in B.Pharm currently feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q27', 'academic', 'PHARMACY', 1, 'Degree Relationship', 'Being in B.Pharm currently feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q27_INTERESTING', 'BPHARM_Y1_Q27', 'A', 'Interesting', 1),
('BPHARM_Y1_Q27_NEUTRAL', 'BPHARM_Y1_Q27', 'B', 'Neutral', 2),
('BPHARM_Y1_Q27_CONFUSING', 'BPHARM_Y1_Q27', 'C', 'Confusing', 3),
('BPHARM_Y1_Q27_DIFFERENT', 'BPHARM_Y1_Q27', 'D', 'Different from expectations', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: When someone asks "What are you studying?", you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q28', 'academic', 'PHARMACY', 1, 'Degree Relationship', 'When someone asks "What are you studying?", you feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q28_PROUD', 'BPHARM_Y1_Q28', 'A', 'Proud', 1),
('BPHARM_Y1_Q28_COMFORTABLE', 'BPHARM_Y1_Q28', 'B', 'Comfortable', 2),
('BPHARM_Y1_Q28_UNSURE', 'BPHARM_Y1_Q28', 'C', 'Unsure how to explain', 3),
('BPHARM_Y1_Q28_DEFENSIVE', 'BPHARM_Y1_Q28', 'D', 'Slightly defensive', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Right now, you believe:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q29', 'academic', 'PHARMACY', 1, 'Degree Relationship', 'Right now, you believe:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q29_LATER', 'BPHARM_Y1_Q29', 'A', '"Things will make sense later"', 1),
('BPHARM_Y1_Q29_TIME', 'BPHARM_Y1_Q29', 'B', '"I need time to understand myself"', 2),
('BPHARM_Y1_Q29_SHOULD_KNOW', 'BPHARM_Y1_Q29', 'C', '"I should already know more"', 3),
('BPHARM_Y1_Q29_OKAY_SLOW', 'BPHARM_Y1_Q29', 'D', '"I''m okay figuring slowly"', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 11: CLOSING REFLECTION (Q30)
-- =====================================================

-- Q30: Which statement feels closest?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q30', 'academic', 'PHARMACY', 1, 'Closing Reflection', 'Which statement feels closest?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y1_Q30_DISCOVERING', 'BPHARM_Y1_Q30', 'A', 'I''m still discovering myself', 1),
('BPHARM_Y1_Q30_DIRECTION', 'BPHARM_Y1_Q30', 'B', 'I''m slowly finding direction', 2),
('BPHARM_Y1_Q30_EXPOSURE', 'BPHARM_Y1_Q30', 'C', 'I need exposure before deciding', 3),
('BPHARM_Y1_Q30_OKAY', 'BPHARM_Y1_Q30', 'D', 'I''m okay not knowing yet', 4)
ON CONFLICT (option_id) DO NOTHING;

