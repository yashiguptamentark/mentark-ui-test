-- =====================================================
-- MIGRATION 051: Insert B.Pharm Year 4 Questions and Options
-- Academic Question Layer - B.Pharm Year 4 (Transition & Credibility)
-- =====================================================
-- 
-- This migration inserts:
-- - 50 B.Pharm Year 4 academic questions
-- - Options for each question (varies by question type)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- - Multi-select questions noted in comments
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
-- SECTION A: CURRENT CAPACITY & BANDWIDTH (Q1-Q4)
-- =====================================================

-- Q1: Right now, your mental energy for new commitments feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q1', 'academic', 'PHARMACY', 4, 'Capacity & Bandwidth', 'Right now, your mental energy for new commitments feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q1_STABLE', 'BPHARM_Y4_Q1', 'A', 'Stable and ready', 1),
('BPHARM_Y4_Q1_LIMITED', 'BPHARM_Y4_Q1', 'B', 'Limited but manageable', 2),
('BPHARM_Y4_Q1_STRETCHED', 'BPHARM_Y4_Q1', 'C', 'Very stretched', 3),
('BPHARM_Y4_Q1_EXHAUSTED', 'BPHARM_Y4_Q1', 'D', 'Almost exhausted', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: In the next 12 months, you realistically can handle: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q2', 'academic', 'PHARMACY', 4, 'Capacity & Bandwidth', 'In the next 12 months, you realistically can handle:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q2_JOB', 'BPHARM_Y4_Q2', 'A', 'Full-time job', 1),
('BPHARM_Y4_Q2_EXAM', 'BPHARM_Y4_Q2', 'B', 'Competitive exam prep', 2),
('BPHARM_Y4_Q2_PG', 'BPHARM_Y4_Q2', 'C', 'Higher studies', 3),
('BPHARM_Y4_Q2_SKILLS', 'BPHARM_Y4_Q2', 'D', 'Skill learning alongside work', 4),
('BPHARM_Y4_Q2_RECOVERY', 'BPHARM_Y4_Q2', 'E', 'Nothing heavy, need recovery', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Compared to last year, your ability to take on new commitments is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q3', 'academic', 'PHARMACY', 4, 'Capacity & Bandwidth', 'Compared to last year, your ability to take on new commitments is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q3_BETTER', 'BPHARM_Y4_Q3', 'A', 'Better', 1),
('BPHARM_Y4_Q3_SAME', 'BPHARM_Y4_Q3', 'B', 'Same', 2),
('BPHARM_Y4_Q3_LOWER', 'BPHARM_Y4_Q3', 'C', 'Lower', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: When you think about the next 12-18 months, you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q4', 'academic', 'PHARMACY', 4, 'Capacity & Bandwidth', 'When you think about the next 12-18 months, you feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q4_PUSH', 'BPHARM_Y4_Q4', 'A', 'Ready to push forward', 1),
('BPHARM_Y4_Q4_PLANNING', 'BPHARM_Y4_Q4', 'B', 'Need careful planning', 2),
('BPHARM_Y4_Q4_LIMIT', 'BPHARM_Y4_Q4', 'C', 'Already at limit', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION B: FINANCIAL REALITY & CONSTRAINTS (Q5-Q9)
-- =====================================================

-- Q5: How soon do you need to earn independently?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q5', 'academic', 'PHARMACY', 4, 'Financial Reality', 'How soon do you need to earn independently?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q5_IMMEDIATELY', 'BPHARM_Y4_Q5', 'A', 'Immediately', 1),
('BPHARM_Y4_Q5_ONE_YEAR', 'BPHARM_Y4_Q5', 'B', 'Within 1 year', 2),
('BPHARM_Y4_Q5_TWO_THREE', 'BPHARM_Y4_Q5', 'C', '2-3 years is okay', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Family support for further study is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q6', 'academic', 'PHARMACY', 4, 'Financial Reality', 'Family support for further study is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q6_FULL', 'BPHARM_Y4_Q6', 'A', 'Fully available', 1),
('BPHARM_Y4_Q6_LIMITED', 'BPHARM_Y4_Q6', 'B', 'Limited / conditional', 2),
('BPHARM_Y4_Q6_NONE', 'BPHARM_Y4_Q6', 'C', 'Not available', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Debt or education loan makes you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q7', 'academic', 'PHARMACY', 4, 'Financial Reality', 'Debt or education loan makes you feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q7_COMFORTABLE', 'BPHARM_Y4_Q7', 'A', 'Comfortable if ROI is clear', 1),
('BPHARM_Y4_Q7_UNCOMFORTABLE', 'BPHARM_Y4_Q7', 'B', 'Very uncomfortable', 2),
('BPHARM_Y4_Q7_ACCEPTABLE', 'BPHARM_Y4_Q7', 'C', 'Acceptable only if unavoidable', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Your preferred living location next year:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q8', 'academic', 'PHARMACY', 4, 'Financial Reality', 'Your preferred living location next year:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q8_ANYWHERE', 'BPHARM_Y4_Q8', 'A', 'Anywhere in India', 1),
('BPHARM_Y4_Q8_CITIES', 'BPHARM_Y4_Q8', 'B', 'Major cities only', 2),
('BPHARM_Y4_Q8_STATE', 'BPHARM_Y4_Q8', 'C', 'Same state', 3),
('BPHARM_Y4_Q8_HOME', 'BPHARM_Y4_Q8', 'D', 'Near home only', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Your current financial position can be described as:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q9', 'academic', 'PHARMACY', 4, 'Financial Reality', 'Your current financial position can be described as:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q9_DEPENDENT', 'BPHARM_Y4_Q9', 'A', 'Family fully dependent on me soon', 1),
('BPHARM_Y4_Q9_SUPPORT', 'BPHARM_Y4_Q9', 'B', 'I need to support myself', 2),
('BPHARM_Y4_Q9_AVAILABLE', 'BPHARM_Y4_Q9', 'C', 'Family support available', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION C: EXECUTION HISTORY (Q10-Q13)
-- =====================================================

-- Q10: Over the last 2 years, you usually completed:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q10', 'academic', 'PHARMACY', 4, 'Execution History', 'Over the last 2 years, you usually completed:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q10_MOST', 'BPHARM_Y4_Q10', 'A', 'Most plans you started', 1),
('BPHARM_Y4_Q10_HALF', 'BPHARM_Y4_Q10', 'B', 'About half', 2),
('BPHARM_Y4_Q10_FEW', 'BPHARM_Y4_Q10', 'C', 'Very few', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Your exam preparation history is best described as:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q11', 'academic', 'PHARMACY', 4, 'Execution History', 'Your exam preparation history is best described as:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q11_CONSISTENT', 'BPHARM_Y4_Q11', 'A', 'Consistent & planned', 1),
('BPHARM_Y4_Q11_IRREGULAR', 'BPHARM_Y4_Q11', 'B', 'Irregular but sincere', 2),
('BPHARM_Y4_Q11_REACTIVE', 'BPHARM_Y4_Q11', 'C', 'Mostly reactive', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: When motivation drops, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q12', 'academic', 'PHARMACY', 4, 'Execution History', 'When motivation drops, you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q12_CONTINUE', 'BPHARM_Y4_Q12', 'A', 'Continue through discipline', 1),
('BPHARM_Y4_Q12_RESUME', 'BPHARM_Y4_Q12', 'B', 'Slow down but resume', 2),
('BPHARM_Y4_Q12_STOP', 'BPHARM_Y4_Q12', 'C', 'Stop completely', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Your project/completion pattern shows:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q13', 'academic', 'PHARMACY', 4, 'Execution History', 'Your project/completion pattern shows:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q13_HIGH', 'BPHARM_Y4_Q13', 'A', 'High follow-through', 1),
('BPHARM_Y4_Q13_MIXED', 'BPHARM_Y4_Q13', 'B', 'Mixed results', 2),
('BPHARM_Y4_Q13_DROPOFFS', 'BPHARM_Y4_Q13', 'C', 'Frequent drop-offs', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION D: WORK ENVIRONMENT TOLERANCE (Q14-Q18)
-- =====================================================

-- Q14: You are comfortable working with: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q14', 'academic', 'PHARMACY', 4, 'Work Environment', 'You are comfortable working with:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q14_SOPS', 'BPHARM_Y4_Q14', 'A', 'SOPs & checklists', 1),
('BPHARM_Y4_Q14_DOCS', 'BPHARM_Y4_Q14', 'B', 'Documentation', 2),
('BPHARM_Y4_Q14_REPETITIVE', 'BPHARM_Y4_Q14', 'C', 'Repetitive processes', 3),
('BPHARM_Y4_Q14_AMBIGUOUS', 'BPHARM_Y4_Q14', 'D', 'Ambiguous tasks', 4),
('BPHARM_Y4_Q14_PEOPLE', 'BPHARM_Y4_Q14', 'E', 'People interaction', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Factory / plant environment feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q15', 'academic', 'PHARMACY', 4, 'Work Environment', 'Factory / plant environment feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q15_COMFORTABLE', 'BPHARM_Y4_Q15', 'A', 'Comfortable', 1),
('BPHARM_Y4_Q15_ACCEPTABLE', 'BPHARM_Y4_Q15', 'B', 'Acceptable', 2),
('BPHARM_Y4_Q15_UNCOMFORTABLE', 'BPHARM_Y4_Q15', 'C', 'Uncomfortable', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: Clinical/hospital environment feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q16', 'academic', 'PHARMACY', 4, 'Work Environment', 'Clinical/hospital environment feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q16_ENGAGING', 'BPHARM_Y4_Q16', 'A', 'Engaging', 1),
('BPHARM_Y4_Q16_ACCEPTABLE', 'BPHARM_Y4_Q16', 'B', 'Acceptable', 2),
('BPHARM_Y4_Q16_STRESSFUL', 'BPHARM_Y4_Q16', 'C', 'Stressful', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: Desk-based roles feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q17', 'academic', 'PHARMACY', 4, 'Work Environment', 'Desk-based roles feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q17_COMFORTABLE', 'BPHARM_Y4_Q17', 'A', 'Comfortable', 1),
('BPHARM_Y4_Q17_ACCEPTABLE', 'BPHARM_Y4_Q17', 'B', 'Acceptable', 2),
('BPHARM_Y4_Q17_DRAINING', 'BPHARM_Y4_Q17', 'C', 'Draining', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: You work best:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q18', 'academic', 'PHARMACY', 4, 'Work Environment', 'You work best:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q18_TEAM', 'BPHARM_Y4_Q18', 'A', 'In a structured team', 1),
('BPHARM_Y4_Q18_GUIDED', 'BPHARM_Y4_Q18', 'B', 'Independently with guidance', 2),
('BPHARM_Y4_Q18_INDEPENDENT', 'BPHARM_Y4_Q18', 'C', 'Completely independently', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION E: SUBJECT & DOMAIN ALIGNMENT (Q19-Q23)
-- =====================================================

-- Q19: Subjects you felt strongest in: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q19', 'academic', 'PHARMACY', 4, 'Subject Alignment', 'Subjects you felt strongest in:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q19_PHARMACOLOGY', 'BPHARM_Y4_Q19', 'A', 'Pharmacology', 1),
('BPHARM_Y4_Q19_PHARMACEUTICS', 'BPHARM_Y4_Q19', 'B', 'Pharmaceutics', 2),
('BPHARM_Y4_Q19_CHEMISTRY', 'BPHARM_Y4_Q19', 'C', 'Pharmaceutical Chemistry', 3),
('BPHARM_Y4_Q19_PHARMACOGNOSY', 'BPHARM_Y4_Q19', 'D', 'Pharmacognosy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Topics you enjoyed the most: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q20', 'academic', 'PHARMACY', 4, 'Subject Alignment', 'Topics you enjoyed the most:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q20_MECHANISMS', 'BPHARM_Y4_Q20', 'A', 'Drug mechanisms', 1),
('BPHARM_Y4_Q20_FORMULATION', 'BPHARM_Y4_Q20', 'B', 'Formulation & production', 2),
('BPHARM_Y4_Q20_QA', 'BPHARM_Y4_Q20', 'C', 'Quality & analysis', 3),
('BPHARM_Y4_Q20_REGULATORY', 'BPHARM_Y4_Q20', 'D', 'Regulatory guidelines', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q21: Lab work overall felt:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q21', 'academic', 'PHARMACY', 4, 'Subject Alignment', 'Lab work overall felt:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q21_ENJOYABLE', 'BPHARM_Y4_Q21', 'A', 'Enjoyable', 1),
('BPHARM_Y4_Q21_NEUTRAL', 'BPHARM_Y4_Q21', 'B', 'Neutral', 2),
('BPHARM_Y4_Q21_AVOIDABLE', 'BPHARM_Y4_Q21', 'C', 'Avoidable', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: In Pharmacology, which areas felt most natural? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q22', 'academic', 'PHARMACY', 4, 'Subject Alignment', 'In Pharmacology, which areas felt most natural?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q22_CNS', 'BPHARM_Y4_Q22', 'A', 'CNS / Psychopharmacology', 1),
('BPHARM_Y4_Q22_CARDIO', 'BPHARM_Y4_Q22', 'B', 'Cardiovascular / Endocrine', 2),
('BPHARM_Y4_Q22_CHEMO', 'BPHARM_Y4_Q22', 'C', 'Chemotherapy / antibiotics', 3),
('BPHARM_Y4_Q22_INTERACTIONS', 'BPHARM_Y4_Q22', 'D', 'Clinical drug interactions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: In Pharmaceutics (advanced), you were most comfortable with: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q23', 'academic', 'PHARMACY', 4, 'Subject Alignment', 'In Pharmaceutics (advanced), you were most comfortable with:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q23_INDUSTRIAL', 'BPHARM_Y4_Q23', 'A', 'Industrial pharmacy', 1),
('BPHARM_Y4_Q23_DELIVERY', 'BPHARM_Y4_Q23', 'B', 'Advanced drug delivery', 2),
('BPHARM_Y4_Q23_SCALEUP', 'BPHARM_Y4_Q23', 'C', 'Scale-up & validation', 3),
('BPHARM_Y4_Q23_STABILITY', 'BPHARM_Y4_Q23', 'D', 'Stability studies', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION F: CAREER IMAGINATION (Q24-Q27)
-- =====================================================

-- Q24: You can imagine yourself in: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q24', 'academic', 'PHARMACY', 4, 'Career Imagination', 'You can imagine yourself in:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q24_MANUFACTURING', 'BPHARM_Y4_Q24', 'A', 'Pharma manufacturing', 1),
('BPHARM_Y4_Q24_QA', 'BPHARM_Y4_Q24', 'B', 'QA / QC', 2),
('BPHARM_Y4_Q24_CLINICAL', 'BPHARM_Y4_Q24', 'C', 'Clinical research / CRO', 3),
('BPHARM_Y4_Q24_REGULATORY', 'BPHARM_Y4_Q24', 'D', 'Regulatory affairs', 4),
('BPHARM_Y4_Q24_TEACHING', 'BPHARM_Y4_Q24', 'E', 'Teaching / academia', 5),
('BPHARM_Y4_Q24_BUSINESS', 'BPHARM_Y4_Q24', 'F', 'Business / sales', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Explaining technical information to non-experts feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q25', 'academic', 'PHARMACY', 4, 'Career Imagination', 'Explaining technical information to non-experts feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q25_NATURAL', 'BPHARM_Y4_Q25', 'A', 'Natural', 1),
('BPHARM_Y4_Q25_POSSIBLE', 'BPHARM_Y4_Q25', 'B', 'Possible', 2),
('BPHARM_Y4_Q25_STRESSFUL', 'BPHARM_Y4_Q25', 'C', 'Stressful', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: Research-oriented work feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q26', 'academic', 'PHARMACY', 4, 'Career Imagination', 'Research-oriented work feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q26_EXCITING', 'BPHARM_Y4_Q26', 'A', 'Exciting', 1),
('BPHARM_Y4_Q26_SLOW', 'BPHARM_Y4_Q26', 'B', 'Interesting but slow', 2),
('BPHARM_Y4_Q26_NOT', 'BPHARM_Y4_Q26', 'C', 'Not for me', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: You can explain complex pharmacy concepts to non-experts:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q27', 'academic', 'PHARMACY', 4, 'Career Imagination', 'You can explain complex pharmacy concepts to non-experts:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q27_EASILY', 'BPHARM_Y4_Q27', 'A', 'Easily', 1),
('BPHARM_Y4_Q27_EFFORT', 'BPHARM_Y4_Q27', 'B', 'With effort', 2),
('BPHARM_Y4_Q27_NOT', 'BPHARM_Y4_Q27', 'C', 'Not comfortably', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION G: PSYCHOLOGICAL LOAD & PRESSURE (Q28-Q32)
-- =====================================================

-- Q28: Your biggest pressure source right now: (Select up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q28', 'academic', 'PHARMACY', 4, 'Psychology & Pressure', 'Your biggest pressure source right now:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q28_FINANCIAL', 'BPHARM_Y4_Q28', 'A', 'Financial independence', 1),
('BPHARM_Y4_Q28_FAMILY', 'BPHARM_Y4_Q28', 'B', 'Family expectations', 2),
('BPHARM_Y4_Q28_TIME', 'BPHARM_Y4_Q28', 'C', 'Losing time', 3),
('BPHARM_Y4_Q28_DECISION', 'BPHARM_Y4_Q28', 'D', 'Choosing wrong path', 4),
('BPHARM_Y4_Q28_COMPARISON', 'BPHARM_Y4_Q28', 'E', 'Social comparison', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: When under pressure, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q29', 'academic', 'PHARMACY', 4, 'Psychology & Pressure', 'When under pressure, you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q29_BETTER', 'BPHARM_Y4_Q29', 'A', 'Perform better', 1),
('BPHARM_Y4_Q29_SAME', 'BPHARM_Y4_Q29', 'B', 'Perform same', 2),
('BPHARM_Y4_Q29_WORSE', 'BPHARM_Y4_Q29', 'C', 'Perform worse', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Decision-making style:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q30', 'academic', 'PHARMACY', 4, 'Psychology & Pressure', 'Decision-making style:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q30_DATA', 'BPHARM_Y4_Q30', 'A', 'Data & logic', 1),
('BPHARM_Y4_Q30_ADVICE', 'BPHARM_Y4_Q30', 'B', 'Advice-driven', 2),
('BPHARM_Y4_Q30_INSTINCT', 'BPHARM_Y4_Q30', 'C', 'Instinct-driven', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: You trust this decision style because:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q31', 'academic', 'PHARMACY', 4, 'Psychology & Pressure', 'You trust this decision style because:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q31_WORKS', 'BPHARM_Y4_Q31', 'A', 'It usually works for you', 1),
('BPHARM_Y4_Q31_VALIDATE', 'BPHARM_Y4_Q31', 'B', 'Others validate it', 2),
('BPHARM_Y4_Q31_FAMILIAR', 'BPHARM_Y4_Q31', 'C', 'It''s familiar', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: When you make a career decision, you prefer:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q32', 'academic', 'PHARMACY', 4, 'Psychology & Pressure', 'When you make a career decision, you prefer:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q32_OWN', 'BPHARM_Y4_Q32', 'A', 'To own it fully, even if risky', 1),
('BPHARM_Y4_Q32_VALIDATE', 'BPHARM_Y4_Q32', 'B', 'To validate with others first', 2),
('BPHARM_Y4_Q32_WAIT', 'BPHARM_Y4_Q32', 'C', 'To wait until certainty appears', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION H: STRUCTURE vs FLEXIBILITY (Q33-Q36)
-- =====================================================

-- Q33: You work best when:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q33', 'academic', 'PHARMACY', 4, 'Structure & Flexibility', 'You work best when:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q33_CLEAR', 'BPHARM_Y4_Q33', 'A', 'Rules are clear', 1),
('BPHARM_Y4_Q33_FLEXIBLE', 'BPHARM_Y4_Q33', 'B', 'Some flexibility exists', 2),
('BPHARM_Y4_Q33_OWN', 'BPHARM_Y4_Q33', 'C', 'You set your own system', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: Ambiguity makes you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q34', 'academic', 'PHARMACY', 4, 'Structure & Flexibility', 'Ambiguity makes you feel:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q34_ENERGIZED', 'BPHARM_Y4_Q34', 'A', 'Energized', 1),
('BPHARM_Y4_Q34_NEUTRAL', 'BPHARM_Y4_Q34', 'B', 'Neutral', 2),
('BPHARM_Y4_Q34_ANXIOUS', 'BPHARM_Y4_Q34', 'C', 'Anxious', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: Right now, what matters more?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q35', 'academic', 'PHARMACY', 4, 'Structure & Flexibility', 'Right now, what matters more?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q35_STABILITY', 'BPHARM_Y4_Q35', 'A', 'Stability', 1),
('BPHARM_Y4_Q35_GROWTH', 'BPHARM_Y4_Q35', 'B', 'Growth', 2),
('BPHARM_Y4_Q35_FLEXIBILITY', 'BPHARM_Y4_Q35', 'C', 'Flexibility', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: What feels worse to you?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q36', 'academic', 'PHARMACY', 4, 'Structure & Flexibility', 'What feels worse to you?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q36_TIME', 'BPHARM_Y4_Q36', 'A', 'Making a wrong choice and wasting time', 1),
('BPHARM_Y4_Q36_OPPORTUNITY', 'BPHARM_Y4_Q36', 'B', 'Missing an opportunity by being too cautious', 2),
('BPHARM_Y4_Q36_STUCK', 'BPHARM_Y4_Q36', 'C', 'Being stuck in the wrong place', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION I: DEGREE IDENTITY & CLOSURE (Q37-Q40)
-- =====================================================

-- Q37: Your B.Pharm degree feels like:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q37', 'academic', 'PHARMACY', 4, 'Degree Identity', 'Your B.Pharm degree feels like:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q37_FOUNDATION', 'BPHARM_Y4_Q37', 'A', 'A solid foundation', 1),
('BPHARM_Y4_Q37_INCOMPLETE', 'BPHARM_Y4_Q37', 'B', 'Useful but incomplete', 2),
('BPHARM_Y4_Q37_MISMATCH', 'BPHARM_Y4_Q37', 'C', 'A mismatch', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Saying "I'm a pharmacy graduate" feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q38', 'academic', 'PHARMACY', 4, 'Degree Identity', 'Saying "I''m a pharmacy graduate" feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q38_PROUD', 'BPHARM_Y4_Q38', 'A', 'Proud', 1),
('BPHARM_Y4_Q38_NEUTRAL', 'BPHARM_Y4_Q38', 'B', 'Neutral', 2),
('BPHARM_Y4_Q38_UNCOMFORTABLE', 'BPHARM_Y4_Q38', 'C', 'Uncomfortable', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: In 5 years, you see yourself:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q39', 'academic', 'PHARMACY', 4, 'Degree Identity', 'In 5 years, you see yourself:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q39_PHARMA', 'BPHARM_Y4_Q39', 'A', 'In pharma ecosystem', 1),
('BPHARM_Y4_Q39_ADJACENT', 'BPHARM_Y4_Q39', 'B', 'Adjacent field', 2),
('BPHARM_Y4_Q39_OUTSIDE', 'BPHARM_Y4_Q39', 'C', 'Outside pharma', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: You feel ready to:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q40', 'academic', 'PHARMACY', 4, 'Degree Identity', 'You feel ready to:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q40_FORWARD', 'BPHARM_Y4_Q40', 'A', 'Move forward using B.Pharm as foundation', 1),
('BPHARM_Y4_Q40_CREDENTIALS', 'BPHARM_Y4_Q40', 'B', 'Add more credentials first', 2),
('BPHARM_Y4_Q40_PIVOT', 'BPHARM_Y4_Q40', 'C', 'Completely pivot away', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION J: FUTURE COMMITMENT & OPTIONALITY (Q41-Q44)
-- =====================================================

-- Q41: You are currently considering: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q41', 'academic', 'PHARMACY', 4, 'Future Commitment', 'You are currently considering:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q41_JOB', 'BPHARM_Y4_Q41', 'A', 'Job', 1),
('BPHARM_Y4_Q41_MPHARM', 'BPHARM_Y4_Q41', 'B', 'M.Pharm', 2),
('BPHARM_Y4_Q41_MBA', 'BPHARM_Y4_Q41', 'C', 'MBA', 3),
('BPHARM_Y4_Q41_GOVT', 'BPHARM_Y4_Q41', 'D', 'Govt exams', 4),
('BPHARM_Y4_Q41_SKILLS', 'BPHARM_Y4_Q41', 'E', 'Skill-first path', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q42: Competitive exam prep now feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q42', 'academic', 'PHARMACY', 4, 'Future Commitment', 'Competitive exam prep now feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q42_REALISTIC', 'BPHARM_Y4_Q42', 'A', 'Realistic', 1),
('BPHARM_Y4_Q42_RISKY', 'BPHARM_Y4_Q42', 'B', 'Possible but risky', 2),
('BPHARM_Y4_Q42_NOT', 'BPHARM_Y4_Q42', 'C', 'Not realistic', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q43: If first plan fails, you prefer:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q43', 'academic', 'PHARMACY', 4, 'Future Commitment', 'If first plan fails, you prefer:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q43_BACKUP', 'BPHARM_Y4_Q43', 'A', 'Clear backup', 1),
('BPHARM_Y4_Q43_ADAPT', 'BPHARM_Y4_Q43', 'B', 'Adapt later', 2),
('BPHARM_Y4_Q43_COMMIT', 'BPHARM_Y4_Q43', 'C', 'Commit fully', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q44: You feel ready to commit to a path for 2-3 years when:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q44', 'academic', 'PHARMACY', 4, 'Future Commitment', 'You feel ready to commit to a path for 2-3 years when:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q44_SOLID', 'BPHARM_Y4_Q44', 'A', 'The logic feels solid', 1),
('BPHARM_Y4_Q44_CONFIRM', 'BPHARM_Y4_Q44', 'B', 'Others confirm it''s right', 2),
('BPHARM_Y4_Q44_EXHAUSTED', 'BPHARM_Y4_Q44', 'C', 'All options are exhausted', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION K: SKILL CONVERTIBILITY & LEARNING (Q45-Q47)
-- =====================================================

-- Q45: When learning a new skill, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q45', 'academic', 'PHARMACY', 4, 'Skill & Learning', 'When learning a new skill, you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q45_QUICKLY', 'BPHARM_Y4_Q45', 'A', 'Adapt quickly and apply it', 1),
('BPHARM_Y4_Q45_GUIDANCE', 'BPHARM_Y4_Q45', 'B', 'Need structured guidance', 2),
('BPHARM_Y4_Q45_STRUGGLE', 'BPHARM_Y4_Q45', 'C', 'Struggle to transfer knowledge', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q46: Your knowledge becomes more effective when paired with:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q46', 'academic', 'PHARMACY', 4, 'Skill & Learning', 'Your knowledge becomes more effective when paired with:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q46_COMMUNICATION', 'BPHARM_Y4_Q46', 'A', 'Communication skills', 1),
('BPHARM_Y4_Q46_DOCUMENTATION', 'BPHARM_Y4_Q46', 'B', 'Documentation skills', 2),
('BPHARM_Y4_Q46_TECHNICAL', 'BPHARM_Y4_Q46', 'C', 'Technical tools', 3),
('BPHARM_Y4_Q46_ALL', 'BPHARM_Y4_Q46', 'D', 'All of the above', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q47: You would rather:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q47', 'academic', 'PHARMACY', 4, 'Skill & Learning', 'You would rather:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q47_SAFE', 'BPHARM_Y4_Q47', 'A', 'Take a safe path and miss growth', 1),
('BPHARM_Y4_Q47_RISK', 'BPHARM_Y4_Q47', 'B', 'Take calculated risks for growth', 2),
('BPHARM_Y4_Q47_AVOID', 'BPHARM_Y4_Q47', 'C', 'Avoid decisions until forced', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION L: HOBBIES, PASSIONS & NON-ACADEMIC (Q48-Q50)
-- =====================================================

-- Q48: Outside academics, what activities energize you? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q48', 'academic', 'PHARMACY', 4, 'Hobbies & Interests', 'Outside academics, what activities energize you?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q48_WRITING', 'BPHARM_Y4_Q48', 'A', 'Writing / blogging', 1),
('BPHARM_Y4_Q48_TEACHING', 'BPHARM_Y4_Q48', 'B', 'Teaching / mentoring', 2),
('BPHARM_Y4_Q48_READING', 'BPHARM_Y4_Q48', 'C', 'Reading / research', 3),
('BPHARM_Y4_Q48_SPEAKING', 'BPHARM_Y4_Q48', 'D', 'Public speaking / debating', 4),
('BPHARM_Y4_Q48_ORGANIZING', 'BPHARM_Y4_Q48', 'E', 'Organizing events / teams', 5),
('BPHARM_Y4_Q48_CONTENT', 'BPHARM_Y4_Q48', 'F', 'Content creation', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q49: Which type of work gives you a sense of meaning? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q49', 'academic', 'PHARMACY', 4, 'Hobbies & Interests', 'Which type of work gives you a sense of meaning?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q49_HELPING', 'BPHARM_Y4_Q49', 'A', 'Helping patients / people', 1),
('BPHARM_Y4_Q49_CREATING', 'BPHARM_Y4_Q49', 'B', 'Creating something tangible', 2),
('BPHARM_Y4_Q49_UNDERSTANDING', 'BPHARM_Y4_Q49', 'C', 'Understanding complex systems', 3),
('BPHARM_Y4_Q49_TEACHING', 'BPHARM_Y4_Q49', 'D', 'Teaching / explaining', 4),
('BPHARM_Y4_Q49_STABILITY', 'BPHARM_Y4_Q49', 'E', 'Achieving stability', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q50: Final self-assessment: "I am willing to commit to a path for 2-3 years if it gives me clarity."
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y4_Q50', 'academic', 'PHARMACY', 4, 'Final Assessment', 'Final self-assessment: "I am willing to commit to a path for 2-3 years if it gives me clarity."', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y4_Q50_STRONGLY', 'BPHARM_Y4_Q50', 'A', 'Strongly agree', 1),
('BPHARM_Y4_Q50_AGREE', 'BPHARM_Y4_Q50', 'B', 'Agree', 2),
('BPHARM_Y4_Q50_NOT', 'BPHARM_Y4_Q50', 'C', 'Not sure', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- END OF MIGRATION
-- =====================================================
-- Summary:
-- - All 50 questions inserted (BPHARM_Y4_Q1 to BPHARM_Y4_Q50)
-- - All options inserted for each question
-- - Multi-select questions: Q2, Q14, Q19, Q20, Q22, Q23, Q24, Q28, Q41, Q48, Q49
-- - Single-select questions: All others
-- - Year = 4, Branch = 'PHARMACY', Domain = 'academic'
-- - Ready for signal mapping in next migration
-- =====================================================

