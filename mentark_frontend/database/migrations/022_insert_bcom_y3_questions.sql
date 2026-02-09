-- =====================================================
-- MIGRATION 022: Insert B.Com Year-3 Questions and Options
-- Academic Question Layer - B.Com Year 3 (Transition & Positioning)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 B.Com Year-3 academic questions (8+7+7+8+10 across 5 modules)
-- - 160 options (4 per question)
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
END $$;

-- =====================================================
-- MODULE 1: TRANSITION READINESS (8 Questions)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q1', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'How ready do you feel to leave college life?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q1_A', 'BCOM_Y3_Q1', 'A', 'Fully ready', 1),
('BCOM_Y3_Q1_B', 'BCOM_Y3_Q1', 'B', 'Mostly ready', 2),
('BCOM_Y3_Q1_C', 'BCOM_Y3_Q1', 'C', 'Unsure', 3),
('BCOM_Y3_Q1_D', 'BCOM_Y3_Q1', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q2', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'When you think about post-college life, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q2_A', 'BCOM_Y3_Q2', 'A', 'Prepared', 1),
('BCOM_Y3_Q2_B', 'BCOM_Y3_Q2', 'B', 'Cautious but okay', 2),
('BCOM_Y3_Q2_C', 'BCOM_Y3_Q2', 'C', 'Anxious', 3),
('BCOM_Y3_Q2_D', 'BCOM_Y3_Q2', 'D', 'Overwhelmed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q3', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'You currently have a concrete next step planned:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q3_A', 'BCOM_Y3_Q3', 'A', 'Yes, clearly', 1),
('BCOM_Y3_Q3_B', 'BCOM_Y3_Q3', 'B', 'Somewhat', 2),
('BCOM_Y3_Q3_C', 'BCOM_Y3_Q3', 'C', 'Not really', 3),
('BCOM_Y3_Q3_D', 'BCOM_Y3_Q3', 'D', 'No plan', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q4', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'If college ended tomorrow, you would:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q4_A', 'BCOM_Y3_Q4', 'A', 'Start working immediately', 1),
('BCOM_Y3_Q4_B', 'BCOM_Y3_Q4', 'B', 'Prepare for higher studies', 2),
('BCOM_Y3_Q4_C', 'BCOM_Y3_Q4', 'C', 'Panic', 3),
('BCOM_Y3_Q4_D', 'BCOM_Y3_Q4', 'D', 'Delay decision', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q5', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'Your sense of urgency comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q5_A', 'BCOM_Y3_Q5', 'A', 'Clear goals', 1),
('BCOM_Y3_Q5_B', 'BCOM_Y3_Q5', 'B', 'Time passing', 2),
('BCOM_Y3_Q5_C', 'BCOM_Y3_Q5', 'C', 'Peer pressure', 3),
('BCOM_Y3_Q5_D', 'BCOM_Y3_Q5', 'D', 'Fear of failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q6', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'You trust your current preparation level:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q6_A', 'BCOM_Y3_Q6', 'A', 'Strongly', 1),
('BCOM_Y3_Q6_B', 'BCOM_Y3_Q6', 'B', 'Mostly', 2),
('BCOM_Y3_Q6_C', 'BCOM_Y3_Q6', 'C', 'Slightly', 3),
('BCOM_Y3_Q6_D', 'BCOM_Y3_Q6', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q7', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'When thinking about "what''s next", you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q7_A', 'BCOM_Y3_Q7', 'A', 'Feel motivated', 1),
('BCOM_Y3_Q7_B', 'BCOM_Y3_Q7', 'B', 'Feel cautious', 2),
('BCOM_Y3_Q7_C', 'BCOM_Y3_Q7', 'C', 'Feel anxious', 3),
('BCOM_Y3_Q7_D', 'BCOM_Y3_Q7', 'D', 'Avoid the thought', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q8', 'academic', 'COMMERCE', 3, 'Transition Readiness', 'Your biggest fear right now is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q8_A', 'BCOM_Y3_Q8', 'A', 'Choosing wrong', 1),
('BCOM_Y3_Q8_B', 'BCOM_Y3_Q8', 'B', 'Wasting time', 2),
('BCOM_Y3_Q8_C', 'BCOM_Y3_Q8', 'C', 'Falling behind', 3),
('BCOM_Y3_Q8_D', 'BCOM_Y3_Q8', 'D', 'Being average', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 2: EXECUTION & REALITY (7 Questions)
-- =====================================================

-- Q9
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q9', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'Your effort outside the syllabus is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q9_A', 'BCOM_Y3_Q9', 'A', 'Consistent', 1),
('BCOM_Y3_Q9_B', 'BCOM_Y3_Q9', 'B', 'On-and-off', 2),
('BCOM_Y3_Q9_C', 'BCOM_Y3_Q9', 'C', 'Reactive', 3),
('BCOM_Y3_Q9_D', 'BCOM_Y3_Q9', 'D', 'Rare', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q10', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'You usually finish what you start:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q10_A', 'BCOM_Y3_Q10', 'A', 'Almost always', 1),
('BCOM_Y3_Q10_B', 'BCOM_Y3_Q10', 'B', 'Often', 2),
('BCOM_Y3_Q10_C', 'BCOM_Y3_Q10', 'C', 'Sometimes', 3),
('BCOM_Y3_Q10_D', 'BCOM_Y3_Q10', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q11', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'Under pressure, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q11_A', 'BCOM_Y3_Q11', 'A', 'Stay structured', 1),
('BCOM_Y3_Q11_B', 'BCOM_Y3_Q11', 'B', 'Push briefly', 2),
('BCOM_Y3_Q11_C', 'BCOM_Y3_Q11', 'C', 'Lose focus', 3),
('BCOM_Y3_Q11_D', 'BCOM_Y3_Q11', 'D', 'Shut down', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q12', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'Your learning stamina is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q12_A', 'BCOM_Y3_Q12', 'A', 'High', 1),
('BCOM_Y3_Q12_B', 'BCOM_Y3_Q12', 'B', 'Moderate', 2),
('BCOM_Y3_Q12_C', 'BCOM_Y3_Q12', 'C', 'Low', 3),
('BCOM_Y3_Q12_D', 'BCOM_Y3_Q12', 'D', 'Exhausted', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q13', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'After a bad week, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q13_A', 'BCOM_Y3_Q13', 'A', 'Reset quickly', 1),
('BCOM_Y3_Q13_B', 'BCOM_Y3_Q13', 'B', 'Recover slowly', 2),
('BCOM_Y3_Q13_C', 'BCOM_Y3_Q13', 'C', 'Spiral', 3),
('BCOM_Y3_Q13_D', 'BCOM_Y3_Q13', 'D', 'Avoid work', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q14', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'Your biggest execution gap is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q14_A', 'BCOM_Y3_Q14', 'A', 'Time management', 1),
('BCOM_Y3_Q14_B', 'BCOM_Y3_Q14', 'B', 'Overthinking', 2),
('BCOM_Y3_Q14_C', 'BCOM_Y3_Q14', 'C', 'Consistency', 3),
('BCOM_Y3_Q14_D', 'BCOM_Y3_Q14', 'D', 'Avoidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q15', 'academic', 'COMMERCE', 3, 'Execution & Reality', 'You trust yourself to follow through long-term:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q15_A', 'BCOM_Y3_Q15', 'A', 'Yes', 1),
('BCOM_Y3_Q15_B', 'BCOM_Y3_Q15', 'B', 'Mostly', 2),
('BCOM_Y3_Q15_C', 'BCOM_Y3_Q15', 'C', 'Slightly', 3),
('BCOM_Y3_Q15_D', 'BCOM_Y3_Q15', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 3: THINKING & ROLE FIT (7 Questions)
-- =====================================================

-- Q16
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q16', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'You enjoy commerce most when it involves:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q16_A', 'BCOM_Y3_Q16', 'A', 'Strategy & decisions', 1),
('BCOM_Y3_Q16_B', 'BCOM_Y3_Q16', 'B', 'Numbers & analysis', 2),
('BCOM_Y3_Q16_C', 'BCOM_Y3_Q16', 'C', 'Execution & operations', 3),
('BCOM_Y3_Q16_D', 'BCOM_Y3_Q16', 'D', 'None', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q17', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'You feel more suited for:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q17_A', 'BCOM_Y3_Q17', 'A', 'Analytical roles', 1),
('BCOM_Y3_Q17_B', 'BCOM_Y3_Q17', 'B', 'Operational roles', 2),
('BCOM_Y3_Q17_C', 'BCOM_Y3_Q17', 'C', 'People roles', 3),
('BCOM_Y3_Q17_D', 'BCOM_Y3_Q17', 'D', 'Unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q18', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'Numbers make you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q18_A', 'BCOM_Y3_Q18', 'A', 'Comfortable', 1),
('BCOM_Y3_Q18_B', 'BCOM_Y3_Q18', 'B', 'Neutral', 2),
('BCOM_Y3_Q18_C', 'BCOM_Y3_Q18', 'C', 'Anxious', 3),
('BCOM_Y3_Q18_D', 'BCOM_Y3_Q18', 'D', 'Lost', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q19', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'Ambiguity makes you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q19_A', 'BCOM_Y3_Q19', 'A', 'Curious', 1),
('BCOM_Y3_Q19_B', 'BCOM_Y3_Q19', 'B', 'Careful', 2),
('BCOM_Y3_Q19_C', 'BCOM_Y3_Q19', 'C', 'Anxious', 3),
('BCOM_Y3_Q19_D', 'BCOM_Y3_Q19', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q20', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'You prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q20_A', 'BCOM_Y3_Q20', 'A', 'Stability', 1),
('BCOM_Y3_Q20_B', 'BCOM_Y3_Q20', 'B', 'Balanced growth', 2),
('BCOM_Y3_Q20_C', 'BCOM_Y3_Q20', 'C', 'High upside', 3),
('BCOM_Y3_Q20_D', 'BCOM_Y3_Q20', 'D', 'Safety above all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q21', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'You trust your judgement:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q21_A', 'BCOM_Y3_Q21', 'A', 'Strongly', 1),
('BCOM_Y3_Q21_B', 'BCOM_Y3_Q21', 'B', 'Mostly', 2),
('BCOM_Y3_Q21_C', 'BCOM_Y3_Q21', 'C', 'Rarely', 3),
('BCOM_Y3_Q21_D', 'BCOM_Y3_Q21', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q22', 'academic', 'COMMERCE', 3, 'Thinking & Role Fit', 'Your degree currently feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q22_A', 'BCOM_Y3_Q22', 'A', 'Aligned', 1),
('BCOM_Y3_Q22_B', 'BCOM_Y3_Q22', 'B', 'Adjustable', 2),
('BCOM_Y3_Q22_C', 'BCOM_Y3_Q22', 'C', 'Misaligned', 3),
('BCOM_Y3_Q22_D', 'BCOM_Y3_Q22', 'D', 'Accidental', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 4: OPTIONS & POSITIONING (8 Questions)
-- =====================================================

-- Q23
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q23', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'You know what people like you usually do next:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q23_A', 'BCOM_Y3_Q23', 'A', 'Clearly', 1),
('BCOM_Y3_Q23_B', 'BCOM_Y3_Q23', 'B', 'Somewhat', 2),
('BCOM_Y3_Q23_C', 'BCOM_Y3_Q23', 'C', 'Vaguely', 3),
('BCOM_Y3_Q23_D', 'BCOM_Y3_Q23', 'D', 'Not at all', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q24', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'You actively research paths by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q24_A', 'BCOM_Y3_Q24', 'A', 'Deep research', 1),
('BCOM_Y3_Q24_B', 'BCOM_Y3_Q24', 'B', 'Conversations', 2),
('BCOM_Y3_Q24_C', 'BCOM_Y3_Q24', 'C', 'Passive scrolling', 3),
('BCOM_Y3_Q24_D', 'BCOM_Y3_Q24', 'D', 'Not exploring', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q25', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'MBA currently feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q25_A', 'BCOM_Y3_Q25', 'A', 'Strategic accelerator', 1),
('BCOM_Y3_Q25_B', 'BCOM_Y3_Q25', 'B', 'One option', 2),
('BCOM_Y3_Q25_C', 'BCOM_Y3_Q25', 'C', 'Safety net', 3),
('BCOM_Y3_Q25_D', 'BCOM_Y3_Q25', 'D', 'Escape', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q26', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'Specialisation feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q26_A', 'BCOM_Y3_Q26', 'A', 'Necessary now', 1),
('BCOM_Y3_Q26_B', 'BCOM_Y3_Q26', 'B', 'Useful later', 2),
('BCOM_Y3_Q26_C', 'BCOM_Y3_Q26', 'C', 'Confusing', 3),
('BCOM_Y3_Q26_D', 'BCOM_Y3_Q26', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q27', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'You believe success comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q27_A', 'BCOM_Y3_Q27', 'A', 'Skill compounding', 1),
('BCOM_Y3_Q27_B', 'BCOM_Y3_Q27', 'B', 'Networks', 2),
('BCOM_Y3_Q27_C', 'BCOM_Y3_Q27', 'C', 'Luck', 3),
('BCOM_Y3_Q27_D', 'BCOM_Y3_Q27', 'D', 'Credentials only', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q28', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'You compare cities/opportunities:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q28_A', 'BCOM_Y3_Q28', 'A', 'Actively', 1),
('BCOM_Y3_Q28_B', 'BCOM_Y3_Q28', 'B', 'Occasionally', 2),
('BCOM_Y3_Q28_C', 'BCOM_Y3_Q28', 'C', 'Rarely', 3),
('BCOM_Y3_Q28_D', 'BCOM_Y3_Q28', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q29', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'You believe clarity comes from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q29_A', 'BCOM_Y3_Q29', 'A', 'Action', 1),
('BCOM_Y3_Q29_B', 'BCOM_Y3_Q29', 'B', 'Time', 2),
('BCOM_Y3_Q29_C', 'BCOM_Y3_Q29', 'C', 'Guidance', 3),
('BCOM_Y3_Q29_D', 'BCOM_Y3_Q29', 'D', 'Waiting', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q30', 'academic', 'COMMERCE', 3, 'Options & Positioning', 'You feel behind peers:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q30_A', 'BCOM_Y3_Q30', 'A', 'Rarely', 1),
('BCOM_Y3_Q30_B', 'BCOM_Y3_Q30', 'B', 'Sometimes', 2),
('BCOM_Y3_Q30_C', 'BCOM_Y3_Q30', 'C', 'Often', 3),
('BCOM_Y3_Q30_D', 'BCOM_Y3_Q30', 'D', 'Constantly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MODULE 5: CONSTRAINTS & REALITY (10 Questions)
-- =====================================================

-- Q31
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q31', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'Family pressure is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q31_A', 'BCOM_Y3_Q31', 'A', 'Minimal', 1),
('BCOM_Y3_Q31_B', 'BCOM_Y3_Q31', 'B', 'Moderate', 2),
('BCOM_Y3_Q31_C', 'BCOM_Y3_Q31', 'C', 'High', 3),
('BCOM_Y3_Q31_D', 'BCOM_Y3_Q31', 'D', 'Dominating', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q32', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'Financial pressure is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q32_A', 'BCOM_Y3_Q32', 'A', 'Low', 1),
('BCOM_Y3_Q32_B', 'BCOM_Y3_Q32', 'B', 'Manageable', 2),
('BCOM_Y3_Q32_C', 'BCOM_Y3_Q32', 'C', 'High', 3),
('BCOM_Y3_Q32_D', 'BCOM_Y3_Q32', 'D', 'Critical', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q33', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'Geographic mobility:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q33_A', 'BCOM_Y3_Q33', 'A', 'Very flexible', 1),
('BCOM_Y3_Q33_B', 'BCOM_Y3_Q33', 'B', 'Somewhat flexible', 2),
('BCOM_Y3_Q33_C', 'BCOM_Y3_Q33', 'C', 'Limited', 3),
('BCOM_Y3_Q33_D', 'BCOM_Y3_Q33', 'D', 'Not possible', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q34', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'You can afford mistakes:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q34_A', 'BCOM_Y3_Q34', 'A', 'Yes', 1),
('BCOM_Y3_Q34_B', 'BCOM_Y3_Q34', 'B', 'Small ones', 2),
('BCOM_Y3_Q34_C', 'BCOM_Y3_Q34', 'C', 'Rarely', 3),
('BCOM_Y3_Q34_D', 'BCOM_Y3_Q34', 'D', 'No', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q35', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'Right now you prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q35_A', 'BCOM_Y3_Q35', 'A', 'Secure growth', 1),
('BCOM_Y3_Q35_B', 'BCOM_Y3_Q35', 'B', 'Balanced risk', 2),
('BCOM_Y3_Q35_C', 'BCOM_Y3_Q35', 'C', 'Aggressive upside', 3),
('BCOM_Y3_Q35_D', 'BCOM_Y3_Q35', 'D', 'Stability only', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q36', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'Support around you feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q36_A', 'BCOM_Y3_Q36', 'A', 'Strong', 1),
('BCOM_Y3_Q36_B', 'BCOM_Y3_Q36', 'B', 'Adequate', 2),
('BCOM_Y3_Q36_C', 'BCOM_Y3_Q36', 'C', 'Weak', 3),
('BCOM_Y3_Q36_D', 'BCOM_Y3_Q36', 'D', 'Absent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q37', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'If progress is slow, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q37_A', 'BCOM_Y3_Q37', 'A', 'Stay patient', 1),
('BCOM_Y3_Q37_B', 'BCOM_Y3_Q37', 'B', 'Adjust', 2),
('BCOM_Y3_Q37_C', 'BCOM_Y3_Q37', 'C', 'Panic', 3),
('BCOM_Y3_Q37_D', 'BCOM_Y3_Q37', 'D', 'Give up', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q38', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'You feel pressure to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q38_A', 'BCOM_Y3_Q38', 'A', 'Act now', 1),
('BCOM_Y3_Q38_B', 'BCOM_Y3_Q38', 'B', 'Decide soon', 2),
('BCOM_Y3_Q38_C', 'BCOM_Y3_Q38', 'C', 'Delay', 3),
('BCOM_Y3_Q38_D', 'BCOM_Y3_Q38', 'D', 'Avoid', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q39', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'You are comfortable taking calculated risks:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q39_A', 'BCOM_Y3_Q39', 'A', 'Yes', 1),
('BCOM_Y3_Q39_B', 'BCOM_Y3_Q39', 'B', 'Sometimes', 2),
('BCOM_Y3_Q39_C', 'BCOM_Y3_Q39', 'C', 'Rarely', 3),
('BCOM_Y3_Q39_D', 'BCOM_Y3_Q39', 'D', 'Never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BCOM_Y3_Q40', 'academic', 'COMMERCE', 3, 'Constraints & Reality', 'What you need most right now:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BCOM_Y3_Q40_A', 'BCOM_Y3_Q40', 'A', 'Direction', 1),
('BCOM_Y3_Q40_B', 'BCOM_Y3_Q40', 'B', 'Confidence', 2),
('BCOM_Y3_Q40_C', 'BCOM_Y3_Q40', 'C', 'Structure', 3),
('BCOM_Y3_Q40_D', 'BCOM_Y3_Q40', 'D', 'Reassurance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - 40 B.Com Year-3 questions inserted
-- - 160 options inserted (4 per question)
-- - All questions tagged with domain='academic', branch='COMMERCE', year=3
-- - Ready for signal mapping in next migration
-- =====================================================



