-- =====================================================
-- MIGRATION 053: Insert B.Pharm Year 2 Questions and Options
-- Academic Question Layer - B.Pharm Year 2 (Capability Testing & Exposure)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 B.Pharm Year 2 academic questions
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
-- SECTION 1: SUBJECT & ACADEMIC INTEREST (Q1-Q8)
-- =====================================================

-- Q1: Which subjects currently interest you the most? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q1', 'academic', 'PHARMACY', 2, 'Subject Interest', 'Which subjects currently interest you the most?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q1_PHARMACOLOGY', 'BPHARM_Y2_Q1', 'A', 'Pharmacology', 1),
('BPHARM_Y2_Q1_PHARMACEUTICS', 'BPHARM_Y2_Q1', 'B', 'Pharmaceutics', 2),
('BPHARM_Y2_Q1_CHEMISTRY', 'BPHARM_Y2_Q1', 'C', 'Pharmaceutical Chemistry', 3),
('BPHARM_Y2_Q1_PHARMACOGNOSY', 'BPHARM_Y2_Q1', 'D', 'Pharmacognosy', 4),
('BPHARM_Y2_Q1_BIOCHEMISTRY', 'BPHARM_Y2_Q1', 'E', 'Biochemistry / Pathophysiology', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: In Pharmacology, what do you enjoy more? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q2', 'academic', 'PHARMACY', 2, 'Subject Interest', 'In Pharmacology, what do you enjoy more?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q2_MOA', 'BPHARM_Y2_Q2', 'A', 'Mechanism of action', 1),
('BPHARM_Y2_Q2_THERAPEUTIC', 'BPHARM_Y2_Q2', 'B', 'Therapeutic applications', 2),
('BPHARM_Y2_Q2_SAFETY', 'BPHARM_Y2_Q2', 'C', 'Side effects & safety', 3),
('BPHARM_Y2_Q2_INTERACTIONS', 'BPHARM_Y2_Q2', 'D', 'Drug interactions', 4),
('BPHARM_Y2_Q2_NONE', 'BPHARM_Y2_Q2', 'E', 'I don''t enjoy pharmacology much', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: In Pharmaceutics, which topics feel engaging? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q3', 'academic', 'PHARMACY', 2, 'Subject Interest', 'In Pharmaceutics, which topics feel engaging?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q3_DOSAGE', 'BPHARM_Y2_Q3', 'A', 'Dosage forms (tablets, capsules)', 1),
('BPHARM_Y2_Q3_DELIVERY', 'BPHARM_Y2_Q3', 'B', 'Drug delivery systems', 2),
('BPHARM_Y2_Q3_INDUSTRIAL', 'BPHARM_Y2_Q3', 'C', 'Industrial pharmacy', 3),
('BPHARM_Y2_Q3_STABILITY', 'BPHARM_Y2_Q3', 'D', 'Stability & packaging', 4),
('BPHARM_Y2_Q3_NONE', 'BPHARM_Y2_Q3', 'E', 'None', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: In Pharmaceutical Chemistry, you prefer:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q4', 'academic', 'PHARMACY', 2, 'Subject Interest', 'In Pharmaceutical Chemistry, you prefer:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q4_SYNTHESIS', 'BPHARM_Y2_Q4', 'A', 'Drug synthesis', 1),
('BPHARM_Y2_Q4_SAR', 'BPHARM_Y2_Q4', 'B', 'SAR & analysis', 2),
('BPHARM_Y2_Q4_QUALITY', 'BPHARM_Y2_Q4', 'C', 'Quality testing', 3),
('BPHARM_Y2_Q4_HEAVY', 'BPHARM_Y2_Q4', 'D', 'Chemistry feels heavy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: In Pharmacognosy, what attracts you? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q5', 'academic', 'PHARMACY', 2, 'Subject Interest', 'In Pharmacognosy, what attracts you?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q5_NATURAL', 'BPHARM_Y2_Q5', 'A', 'Natural drug sources', 1),
('BPHARM_Y2_Q5_EXTRACTION', 'BPHARM_Y2_Q5', 'B', 'Extraction & isolation', 2),
('BPHARM_Y2_Q5_HERBAL', 'BPHARM_Y2_Q5', 'C', 'Herbal formulations', 3),
('BPHARM_Y2_Q5_MICROSCOPY', 'BPHARM_Y2_Q5', 'D', 'Microscopy', 4),
('BPHARM_Y2_Q5_NOT', 'BPHARM_Y2_Q5', 'E', 'Not interested', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Overall, theory-heavy subjects feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q6', 'academic', 'PHARMACY', 2, 'Subject Interest', 'Overall, theory-heavy subjects feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q6_ENJOYABLE', 'BPHARM_Y2_Q6', 'A', 'Enjoyable', 1),
('BPHARM_Y2_Q6_MANAGEABLE', 'BPHARM_Y2_Q6', 'B', 'Manageable', 2),
('BPHARM_Y2_Q6_DRAINING', 'BPHARM_Y2_Q6', 'C', 'Draining', 3),
('BPHARM_Y2_Q6_AVOIDABLE', 'BPHARM_Y2_Q6', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Exams test you best when they are:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q7', 'academic', 'PHARMACY', 2, 'Subject Interest', 'Exams test you best when they are:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q7_CONCEPT', 'BPHARM_Y2_Q7', 'A', 'Concept-based', 1),
('BPHARM_Y2_Q7_APPLICATION', 'BPHARM_Y2_Q7', 'B', 'Application-based', 2),
('BPHARM_Y2_Q7_MEMORY', 'BPHARM_Y2_Q7', 'C', 'Memory-based', 3),
('BPHARM_Y2_Q7_MIXED', 'BPHARM_Y2_Q7', 'D', 'Mixed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Teaching a concept to others feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q8', 'academic', 'PHARMACY', 2, 'Subject Interest', 'Teaching a concept to others feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q8_NATURAL', 'BPHARM_Y2_Q8', 'A', 'Natural', 1),
('BPHARM_Y2_Q8_POSSIBLE', 'BPHARM_Y2_Q8', 'B', 'Possible with effort', 2),
('BPHARM_Y2_Q8_STRESSFUL', 'BPHARM_Y2_Q8', 'C', 'Stressful', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: PRACTICALS, LAB & EXECUTION STYLE (Q9-Q14)
-- =====================================================

-- Q9: How do you feel about lab work?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q9', 'academic', 'PHARMACY', 2, 'Lab & Practical', 'How do you feel about lab work?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q9_ENJOY', 'BPHARM_Y2_Q9', 'A', 'I enjoy it', 1),
('BPHARM_Y2_Q9_OKAY', 'BPHARM_Y2_Q9', 'B', 'I''m okay with it', 2),
('BPHARM_Y2_Q9_TOLERATE', 'BPHARM_Y2_Q9', 'C', 'I tolerate it', 3),
('BPHARM_Y2_Q9_AVOID', 'BPHARM_Y2_Q9', 'D', 'I avoid it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: During practicals, you prefer:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q10', 'academic', 'PHARMACY', 2, 'Lab & Practical', 'During practicals, you prefer:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q10_SOP', 'BPHARM_Y2_Q10', 'A', 'Following SOPs', 1),
('BPHARM_Y2_Q10_UNDERSTAND', 'BPHARM_Y2_Q10', 'B', 'Understanding every step', 2),
('BPHARM_Y2_Q10_FAST', 'BPHARM_Y2_Q10', 'C', 'Finishing fast', 3),
('BPHARM_Y2_Q10_COMPLETE', 'BPHARM_Y2_Q10', 'D', 'Just completing it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: When an experiment fails, you usually:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q11', 'academic', 'PHARMACY', 2, 'Lab & Practical', 'When an experiment fails, you usually:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q11_TROUBLESHOOT', 'BPHARM_Y2_Q11', 'A', 'Troubleshoot calmly', 1),
('BPHARM_Y2_Q11_HELP', 'BPHARM_Y2_Q11', 'B', 'Ask for help', 2),
('BPHARM_Y2_Q11_FRUSTRATED', 'BPHARM_Y2_Q11', 'C', 'Feel frustrated', 3),
('BPHARM_Y2_Q11_LOSE', 'BPHARM_Y2_Q11', 'D', 'Lose interest', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Which practicals felt most satisfying? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q12', 'academic', 'PHARMACY', 2, 'Lab & Practical', 'Which practicals felt most satisfying?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q12_FORMULATION', 'BPHARM_Y2_Q12', 'A', 'Formulation preparation', 1),
('BPHARM_Y2_Q12_ASSAYS', 'BPHARM_Y2_Q12', 'B', 'Assays & analysis', 2),
('BPHARM_Y2_Q12_EXTRACTION', 'BPHARM_Y2_Q12', 'C', 'Extraction work', 3),
('BPHARM_Y2_Q12_SIMULATION', 'BPHARM_Y2_Q12', 'D', 'Simulation / animal studies', 4),
('BPHARM_Y2_Q12_NONE', 'BPHARM_Y2_Q12', 'E', 'None', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Repetitive precision work feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q13', 'academic', 'PHARMACY', 2, 'Lab & Practical', 'Repetitive precision work feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q13_COMFORTABLE', 'BPHARM_Y2_Q13', 'A', 'Comfortable', 1),
('BPHARM_Y2_Q13_OKAY', 'BPHARM_Y2_Q13', 'B', 'Okay', 2),
('BPHARM_Y2_Q13_TIRING', 'BPHARM_Y2_Q13', 'C', 'Mentally tiring', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: You prefer work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q14', 'academic', 'PHARMACY', 2, 'Lab & Practical', 'You prefer work that is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q14_STRUCTURED', 'BPHARM_Y2_Q14', 'A', 'Structured & predictable', 1),
('BPHARM_Y2_Q14_EXPLORATORY', 'BPHARM_Y2_Q14', 'B', 'Exploratory', 2),
('BPHARM_Y2_Q14_FAST', 'BPHARM_Y2_Q14', 'C', 'Fast-paced', 3),
('BPHARM_Y2_Q14_LOW', 'BPHARM_Y2_Q14', 'D', 'Low involvement', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: PSYCHOLOGY & BEHAVIOR (Q15-Q22)
-- =====================================================

-- Q15: Competition generally makes you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q15', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'Competition generally makes you feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q15_MOTIVATED', 'BPHARM_Y2_Q15', 'A', 'Motivated', 1),
('BPHARM_Y2_Q15_NEUTRAL', 'BPHARM_Y2_Q15', 'B', 'Neutral', 2),
('BPHARM_Y2_Q15_ANXIOUS', 'BPHARM_Y2_Q15', 'C', 'Anxious', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: When you think about the future, you mostly feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q16', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'When you think about the future, you mostly feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q16_CURIOUS', 'BPHARM_Y2_Q16', 'A', 'Curious', 1),
('BPHARM_Y2_Q16_CAUTIOUS', 'BPHARM_Y2_Q16', 'B', 'Cautious', 2),
('BPHARM_Y2_Q16_STRESSED', 'BPHARM_Y2_Q16', 'C', 'Stressed', 3),
('BPHARM_Y2_Q16_AVOIDANT', 'BPHARM_Y2_Q16', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: Decision-making for you is usually:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q17', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'Decision-making for you is usually:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q17_LOGICAL', 'BPHARM_Y2_Q17', 'A', 'Logical & data-based', 1),
('BPHARM_Y2_Q17_ADVICE', 'BPHARM_Y2_Q17', 'B', 'Advice-driven', 2),
('BPHARM_Y2_Q17_INSTINCT', 'BPHARM_Y2_Q17', 'C', 'Instinct-based', 3),
('BPHARM_Y2_Q17_DELAYED', 'BPHARM_Y2_Q17', 'D', 'Delayed / avoided', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: If plans don't work out, you usually:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q18', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'If plans don''t work out, you usually:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q18_ADAPT', 'BPHARM_Y2_Q18', 'A', 'Adapt quickly', 1),
('BPHARM_Y2_Q18_TIME', 'BPHARM_Y2_Q18', 'B', 'Need time', 2),
('BPHARM_Y2_Q18_STUCK', 'BPHARM_Y2_Q18', 'C', 'Feel stuck', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Daily routine for you is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q19', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'Daily routine for you is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q19_STRUCTURED', 'BPHARM_Y2_Q19', 'A', 'Structured', 1),
('BPHARM_Y2_Q19_SEMI', 'BPHARM_Y2_Q19', 'B', 'Semi-structured', 2),
('BPHARM_Y2_Q19_CHAOTIC', 'BPHARM_Y2_Q19', 'C', 'Chaotic', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Studying under pressure:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q20', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'Studying under pressure:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q20_HELPS', 'BPHARM_Y2_Q20', 'A', 'Helps me focus', 1),
('BPHARM_Y2_Q20_NEUTRAL', 'BPHARM_Y2_Q20', 'B', 'Doesn''t change much', 2),
('BPHARM_Y2_Q20_DRAINS', 'BPHARM_Y2_Q20', 'C', 'Drains me', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q21: Comparing yourself to peers makes you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q21', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'Comparing yourself to peers makes you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q21_PUSH', 'BPHARM_Y2_Q21', 'A', 'Push harder', 1),
('BPHARM_Y2_Q21_NEUTRAL', 'BPHARM_Y2_Q21', 'B', 'Stay neutral', 2),
('BPHARM_Y2_Q21_BEHIND', 'BPHARM_Y2_Q21', 'C', 'Feel behind', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Motivation mostly comes from:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q22', 'academic', 'PHARMACY', 2, 'Psychology & Behavior', 'Motivation mostly comes from:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q22_INTEREST', 'BPHARM_Y2_Q22', 'A', 'Interest', 1),
('BPHARM_Y2_Q22_STABILITY', 'BPHARM_Y2_Q22', 'B', 'Stability/security', 2),
('BPHARM_Y2_Q22_EXTERNAL', 'BPHARM_Y2_Q22', 'C', 'External pressure', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: INTERESTS, HOBBIES & IDENTITY (Q23-Q28)
-- =====================================================

-- Q23: Outside academics, what do you enjoy? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q23', 'academic', 'PHARMACY', 2, 'Interests & Identity', 'Outside academics, what do you enjoy?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q23_WRITING', 'BPHARM_Y2_Q23', 'A', 'Writing / blogging', 1),
('BPHARM_Y2_Q23_SPEAKING', 'BPHARM_Y2_Q23', 'B', 'Speaking / presenting', 2),
('BPHARM_Y2_Q23_TEACHING', 'BPHARM_Y2_Q23', 'C', 'Teaching juniors', 3),
('BPHARM_Y2_Q23_LEADERSHIP', 'BPHARM_Y2_Q23', 'D', 'Leadership / coordination', 4),
('BPHARM_Y2_Q23_CREATIVE', 'BPHARM_Y2_Q23', 'E', 'Creative activities', 5),
('BPHARM_Y2_Q23_NONE', 'BPHARM_Y2_Q23', 'F', 'None', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: People usually come to you for:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q24', 'academic', 'PHARMACY', 2, 'Interests & Identity', 'People usually come to you for:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q24_EXPLANATIONS', 'BPHARM_Y2_Q24', 'A', 'Explanations', 1),
('BPHARM_Y2_Q24_ADVICE', 'BPHARM_Y2_Q24', 'B', 'Advice', 2),
('BPHARM_Y2_Q24_ORGANIZATION', 'BPHARM_Y2_Q24', 'C', 'Organization', 3),
('BPHARM_Y2_Q24_NOTES', 'BPHARM_Y2_Q24', 'D', 'Notes/material', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: You feel more drawn to:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q25', 'academic', 'PHARMACY', 2, 'Interests & Identity', 'You feel more drawn to:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q25_PEOPLE', 'BPHARM_Y2_Q25', 'A', 'People & communication', 1),
('BPHARM_Y2_Q25_SYSTEMS', 'BPHARM_Y2_Q25', 'B', 'Systems & processes', 2),
('BPHARM_Y2_Q25_CONCEPTS', 'BPHARM_Y2_Q25', 'C', 'Ideas & concepts', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: You imagine yourself working mostly:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q26', 'academic', 'PHARMACY', 2, 'Interests & Identity', 'You imagine yourself working mostly:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q26_INDEPENDENT', 'BPHARM_Y2_Q26', 'A', 'Independently', 1),
('BPHARM_Y2_Q26_TEAMS', 'BPHARM_Y2_Q26', 'B', 'In teams', 2),
('BPHARM_Y2_Q26_PEOPLE', 'BPHARM_Y2_Q26', 'C', 'With clients / patients', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: Being seen as a "pharmacy professional" feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q27', 'academic', 'PHARMACY', 2, 'Interests & Identity', 'Being seen as a "pharmacy professional" feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q27_PROUD', 'BPHARM_Y2_Q27', 'A', 'Proud', 1),
('BPHARM_Y2_Q27_NEUTRAL', 'BPHARM_Y2_Q27', 'B', 'Neutral', 2),
('BPHARM_Y2_Q27_UNCERTAIN', 'BPHARM_Y2_Q27', 'C', 'Uncertain', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: You see this degree as:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q28', 'academic', 'PHARMACY', 2, 'Interests & Identity', 'You see this degree as:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q28_FOUNDATION', 'BPHARM_Y2_Q28', 'A', 'A strong foundation', 1),
('BPHARM_Y2_Q28_INCOMPLETE', 'BPHARM_Y2_Q28', 'B', 'Useful but incomplete', 2),
('BPHARM_Y2_Q28_MOVE', 'BPHARM_Y2_Q28', 'C', 'Something I may move away from', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: FINANCIAL & GEOGRAPHICAL REALITY (Q29-Q34)
-- =====================================================

-- Q29: After graduation, income priority is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q29', 'academic', 'PHARMACY', 2, 'Financial & Geography', 'After graduation, income priority is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q29_IMMEDIATE', 'BPHARM_Y2_Q29', 'A', 'Immediate', 1),
('BPHARM_Y2_Q29_BALANCED', 'BPHARM_Y2_Q29', 'B', 'Balanced', 2),
('BPHARM_Y2_Q29_LATER', 'BPHARM_Y2_Q29', 'C', 'Later', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Family support for higher studies is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q30', 'academic', 'PHARMACY', 2, 'Financial & Geography', 'Family support for higher studies is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q30_STRONG', 'BPHARM_Y2_Q30', 'A', 'Strong', 1),
('BPHARM_Y2_Q30_LIMITED', 'BPHARM_Y2_Q30', 'B', 'Limited', 2),
('BPHARM_Y2_Q30_MINIMAL', 'BPHARM_Y2_Q30', 'C', 'Minimal', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: You are open to relocating:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q31', 'academic', 'PHARMACY', 2, 'Financial & Geography', 'You are open to relocating:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q31_ANYWHERE', 'BPHARM_Y2_Q31', 'A', 'Anywhere in India', 1),
('BPHARM_Y2_Q31_CITIES', 'BPHARM_Y2_Q31', 'B', 'Major cities only', 2),
('BPHARM_Y2_Q31_STATE', 'BPHARM_Y2_Q31', 'C', 'Same state', 3),
('BPHARM_Y2_Q31_HOME', 'BPHARM_Y2_Q31', 'D', 'Near home only', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Financial risk tolerance is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q32', 'academic', 'PHARMACY', 2, 'Financial & Geography', 'Financial risk tolerance is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q32_HIGH', 'BPHARM_Y2_Q32', 'A', 'High', 1),
('BPHARM_Y2_Q32_MEDIUM', 'BPHARM_Y2_Q32', 'B', 'Medium', 2),
('BPHARM_Y2_Q32_LOW', 'BPHARM_Y2_Q32', 'C', 'Low', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: Lifestyle preference:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q33', 'academic', 'PHARMACY', 2, 'Financial & Geography', 'Lifestyle preference:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q33_PREDICTABLE', 'BPHARM_Y2_Q33', 'A', 'Predictable', 1),
('BPHARM_Y2_Q33_FLEXIBLE', 'BPHARM_Y2_Q33', 'B', 'Flexible', 2),
('BPHARM_Y2_Q33_PRESSURE', 'BPHARM_Y2_Q33', 'C', 'High-pressure okay', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: What concerns you most? (Select up to 2) (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q34', 'academic', 'PHARMACY', 2, 'Financial & Geography', 'What concerns you most?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q34_FINANCE', 'BPHARM_Y2_Q34', 'A', 'Financial independence', 1),
('BPHARM_Y2_Q34_DECISION', 'BPHARM_Y2_Q34', 'B', 'Choosing wrong path', 2),
('BPHARM_Y2_Q34_FAMILY', 'BPHARM_Y2_Q34', 'C', 'Family expectations', 3),
('BPHARM_Y2_Q34_TIME', 'BPHARM_Y2_Q34', 'D', 'Losing time', 4),
('BPHARM_Y2_Q34_COMPARISON', 'BPHARM_Y2_Q34', 'E', 'Social comparison', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: CAREER AWARENESS & DIRECTION (Q35-Q40)
-- =====================================================

-- Q35: Pharma areas you're curious about? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q35', 'academic', 'PHARMACY', 2, 'Career Awareness', 'Pharma areas you''re curious about?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q35_MANUFACTURING', 'BPHARM_Y2_Q35', 'A', 'Manufacturing', 1),
('BPHARM_Y2_Q35_QAQC', 'BPHARM_Y2_Q35', 'B', 'QA/QC', 2),
('BPHARM_Y2_Q35_CLINICAL', 'BPHARM_Y2_Q35', 'C', 'Clinical research / CRO', 3),
('BPHARM_Y2_Q35_REGULATORY', 'BPHARM_Y2_Q35', 'D', 'Regulatory affairs', 4),
('BPHARM_Y2_Q35_SALES', 'BPHARM_Y2_Q35', 'E', 'Sales / marketing', 5),
('BPHARM_Y2_Q35_ACADEMIA', 'BPHARM_Y2_Q35', 'F', 'Academia', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Explaining medicines to doctors feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q36', 'academic', 'PHARMACY', 2, 'Career Awareness', 'Explaining medicines to doctors feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q36_COMFORTABLE', 'BPHARM_Y2_Q36', 'A', 'Comfortable', 1),
('BPHARM_Y2_Q36_POSSIBLE', 'BPHARM_Y2_Q36', 'B', 'Possible later', 2),
('BPHARM_Y2_Q36_UNCOMFORTABLE', 'BPHARM_Y2_Q36', 'C', 'Uncomfortable', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: Skills you'd like to build (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q37', 'academic', 'PHARMACY', 2, 'Career Awareness', 'Skills you''d like to build', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q37_REGULATORY', 'BPHARM_Y2_Q37', 'A', 'Regulatory writing', 1),
('BPHARM_Y2_Q37_DATA', 'BPHARM_Y2_Q37', 'B', 'Data / Excel', 2),
('BPHARM_Y2_Q37_COMMUNICATION', 'BPHARM_Y2_Q37', 'C', 'Communication', 3),
('BPHARM_Y2_Q37_RESEARCH', 'BPHARM_Y2_Q37', 'D', 'Research writing', 4),
('BPHARM_Y2_Q37_BUSINESS', 'BPHARM_Y2_Q37', 'E', 'Business basics', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Higher studies you're curious about:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q38', 'academic', 'PHARMACY', 2, 'Career Awareness', 'Higher studies you''re curious about:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q38_MPHARM', 'BPHARM_Y2_Q38', 'A', 'M.Pharm', 1),
('BPHARM_Y2_Q38_MBA', 'BPHARM_Y2_Q38', 'B', 'MBA', 2),
('BPHARM_Y2_Q38_CLINICAL', 'BPHARM_Y2_Q38', 'C', 'Clinical research', 3),
('BPHARM_Y2_Q38_GOVT', 'BPHARM_Y2_Q38', 'D', 'Govt exams', 4),
('BPHARM_Y2_Q38_UNSURE', 'BPHARM_Y2_Q38', 'E', 'Unsure', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: Right now, your future clarity feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q39', 'academic', 'PHARMACY', 2, 'Career Awareness', 'Right now, your future clarity feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q39_CLEAR', 'BPHARM_Y2_Q39', 'A', 'Clear enough', 1),
('BPHARM_Y2_Q39_EXPLORATORY', 'BPHARM_Y2_Q39', 'B', 'Exploratory', 2),
('BPHARM_Y2_Q39_CONFUSED', 'BPHARM_Y2_Q39', 'C', 'Confused', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Final instinct: "This is a good phase to explore deliberately."
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y2_Q40', 'academic', 'PHARMACY', 2, 'Career Awareness', 'Final instinct: "This is a good phase to explore deliberately."', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y2_Q40_STRONGLY', 'BPHARM_Y2_Q40', 'A', 'Strongly agree', 1),
('BPHARM_Y2_Q40_AGREE', 'BPHARM_Y2_Q40', 'B', 'Agree', 2),
('BPHARM_Y2_Q40_UNSURE', 'BPHARM_Y2_Q40', 'C', 'Unsure', 3),
('BPHARM_Y2_Q40_DISAGREE', 'BPHARM_Y2_Q40', 'D', 'Disagree', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 40 B.Pharm Year 2 questions inserted
-- - All questions have domain = 'academic', branch = 'PHARMACY', year = 2, exam = 'ACADEMIC'
-- - Options inserted for all questions
-- - Ready for option-to-signal mapping
-- =====================================================

