-- =====================================================
-- MIGRATION 058: Insert B.Pharm Year 3 Questions and Options
-- Academic Question Layer - B.Pharm Year 3 (Direction & Differentiation)
-- =====================================================
-- 
-- This migration inserts:
-- - 50 B.Pharm Year 3 academic questions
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
-- SECTION 1: SUBJECT ENERGY & AFFINITY (Q1-Q5)
-- =====================================================

-- Q1: Which subjects give you the MOST mental energy? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q1', 'academic', 'PHARMACY', 3, 'Subject Energy', 'Which subjects give you the MOST mental energy?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q1_PHARMACOLOGY', 'BPHARM_Y3_Q1', 'A', 'Pharmacology', 1),
('BPHARM_Y3_Q1_PHARMACEUTICS', 'BPHARM_Y3_Q1', 'B', 'Pharmaceutics', 2),
('BPHARM_Y3_Q1_CHEMISTRY', 'BPHARM_Y3_Q1', 'C', 'Pharmaceutical Chemistry', 3),
('BPHARM_Y3_Q1_PHARMACOGNOSY', 'BPHARM_Y3_Q1', 'D', 'Pharmacognosy', 4),
('BPHARM_Y3_Q1_BIOCHEMISTRY', 'BPHARM_Y3_Q1', 'E', 'Biochemistry / Pathophysiology', 5),
('BPHARM_Y3_Q1_NONE', 'BPHARM_Y3_Q1', 'F', 'None strongly', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: In Pharmacology, which topics did you enjoy? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q2', 'academic', 'PHARMACY', 3, 'Subject Energy', 'In Pharmacology, which topics did you enjoy?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q2_ANS_CNS', 'BPHARM_Y3_Q2', 'A', 'ANS / CNS drugs', 1),
('BPHARM_Y3_Q2_CARDIO', 'BPHARM_Y3_Q2', 'B', 'Cardiovascular / Endocrine', 2),
('BPHARM_Y3_Q2_ANTIBIOTICS', 'BPHARM_Y3_Q2', 'C', 'Antibiotics / Chemotherapy', 3),
('BPHARM_Y3_Q2_MOA', 'BPHARM_Y3_Q2', 'D', 'MOA & drug interactions', 4),
('BPHARM_Y3_Q2_ADRS', 'BPHARM_Y3_Q2', 'E', 'ADRs & contraindications', 5),
('BPHARM_Y3_Q2_NONE', 'BPHARM_Y3_Q2', 'F', 'None', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: In Pharmaceutics, which chapters interested you? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q3', 'academic', 'PHARMACY', 3, 'Subject Energy', 'In Pharmaceutics, which chapters interested you?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q3_TABLETS', 'BPHARM_Y3_Q3', 'A', 'Tablets & capsules', 1),
('BPHARM_Y3_Q3_DELIVERY', 'BPHARM_Y3_Q3', 'B', 'Controlled drug delivery', 2),
('BPHARM_Y3_Q3_INDUSTRIAL', 'BPHARM_Y3_Q3', 'C', 'Industrial pharmacy', 3),
('BPHARM_Y3_Q3_STABILITY', 'BPHARM_Y3_Q3', 'D', 'Stability & packaging', 4),
('BPHARM_Y3_Q3_BIOAVAILABILITY', 'BPHARM_Y3_Q3', 'E', 'Bioavailability / bioequivalence', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: In Pharmaceutical Chemistry, you liked: (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q4', 'academic', 'PHARMACY', 3, 'Subject Energy', 'In Pharmaceutical Chemistry, you liked:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q4_SYNTHESIS', 'BPHARM_Y3_Q4', 'A', 'Drug synthesis', 1),
('BPHARM_Y3_Q4_SAR', 'BPHARM_Y3_Q4', 'B', 'SAR studies', 2),
('BPHARM_Y3_Q4_MEDICINAL', 'BPHARM_Y3_Q4', 'C', 'Medicinal chemistry', 3),
('BPHARM_Y3_Q4_ANALYSIS', 'BPHARM_Y3_Q4', 'D', 'Pharmaceutical analysis', 4),
('BPHARM_Y3_Q4_NONE', 'BPHARM_Y3_Q4', 'E', 'None', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: In Pharmacognosy, what appealed to you? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q5', 'academic', 'PHARMACY', 3, 'Subject Energy', 'In Pharmacognosy, what appealed to you?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q5_NATURAL', 'BPHARM_Y3_Q5', 'A', 'Natural drug sources', 1),
('BPHARM_Y3_Q5_PHYTO', 'BPHARM_Y3_Q5', 'B', 'Phytochemistry', 2),
('BPHARM_Y3_Q5_HERBAL', 'BPHARM_Y3_Q5', 'C', 'Herbal formulations', 3),
('BPHARM_Y3_Q5_EXTRACTION', 'BPHARM_Y3_Q5', 'D', 'Extraction & evaluation', 4),
('BPHARM_Y3_Q5_NONE', 'BPHARM_Y3_Q5', 'E', 'Didn''t enjoy', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 2: LAB, PRACTICAL & EXECUTION STYLE (Q6-Q10)
-- =====================================================

-- Q6: Overall, how do you feel about lab work?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q6', 'academic', 'PHARMACY', 3, 'Lab & Practical', 'Overall, how do you feel about lab work?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q6_ENJOY', 'BPHARM_Y3_Q6', 'A', 'I enjoy it', 1),
('BPHARM_Y3_Q6_OKAY', 'BPHARM_Y3_Q6', 'B', 'I''m okay', 2),
('BPHARM_Y3_Q6_TOLERATE', 'BPHARM_Y3_Q6', 'C', 'I tolerate it', 3),
('BPHARM_Y3_Q6_AVOID', 'BPHARM_Y3_Q6', 'D', 'I avoid it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: During practicals, you prefer:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q7', 'academic', 'PHARMACY', 3, 'Lab & Practical', 'During practicals, you prefer:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q7_SOP', 'BPHARM_Y3_Q7', 'A', 'Following SOPs exactly', 1),
('BPHARM_Y3_Q7_UNDERSTAND', 'BPHARM_Y3_Q7', 'B', 'Understanding each step', 2),
('BPHARM_Y3_Q7_FAST', 'BPHARM_Y3_Q7', 'C', 'Finishing fast', 3),
('BPHARM_Y3_Q7_COMPLETE', 'BPHARM_Y3_Q7', 'D', 'Just completing it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Which practicals felt most satisfying? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q8', 'academic', 'PHARMACY', 3, 'Lab & Practical', 'Which practicals felt most satisfying?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q8_FORMULATION', 'BPHARM_Y3_Q8', 'A', 'Formulation preparation', 1),
('BPHARM_Y3_Q8_ASSAYS', 'BPHARM_Y3_Q8', 'B', 'Assays & analysis', 2),
('BPHARM_Y3_Q8_ANIMAL', 'BPHARM_Y3_Q8', 'C', 'Animal / simulation studies', 3),
('BPHARM_Y3_Q8_EXTRACTION', 'BPHARM_Y3_Q8', 'D', 'Plant extraction', 4),
('BPHARM_Y3_Q8_NONE', 'BPHARM_Y3_Q8', 'E', 'None', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: When an experiment fails, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q9', 'academic', 'PHARMACY', 3, 'Lab & Practical', 'When an experiment fails, you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q9_TROUBLESHOOT', 'BPHARM_Y3_Q9', 'A', 'Troubleshoot calmly', 1),
('BPHARM_Y3_Q9_HELP', 'BPHARM_Y3_Q9', 'B', 'Ask for help', 2),
('BPHARM_Y3_Q9_PANIC', 'BPHARM_Y3_Q9', 'C', 'Panic a bit', 3),
('BPHARM_Y3_Q9_LOSE', 'BPHARM_Y3_Q9', 'D', 'Lose interest', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: You prefer lab work that is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q10', 'academic', 'PHARMACY', 3, 'Lab & Practical', 'You prefer lab work that is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q10_REPETITIVE', 'BPHARM_Y3_Q10', 'A', 'Repetitive & precise', 1),
('BPHARM_Y3_Q10_EXPLORATORY', 'BPHARM_Y3_Q10', 'B', 'Exploratory', 2),
('BPHARM_Y3_Q10_OUTCOME', 'BPHARM_Y3_Q10', 'C', 'Outcome-focused', 3),
('BPHARM_Y3_Q10_MINIMAL', 'BPHARM_Y3_Q10', 'D', 'Minimal', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 3: THINKING, COMPREHENSION & CRITICAL SKILLS (Q11-Q15)
-- =====================================================

-- Q11: When studying a new drug, you focus on:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q11', 'academic', 'PHARMACY', 3, 'Thinking & Comprehension', 'When studying a new drug, you focus on:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q11_MECHANISM', 'BPHARM_Y3_Q11', 'A', 'Mechanism', 1),
('BPHARM_Y3_Q11_DOSAGE', 'BPHARM_Y3_Q11', 'B', 'Dosage & use', 2),
('BPHARM_Y3_Q11_STRUCTURE', 'BPHARM_Y3_Q11', 'C', 'Chemical structure', 3),
('BPHARM_Y3_Q11_SIDE_EFFECTS', 'BPHARM_Y3_Q11', 'D', 'Side effects', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: You understand best by:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q12', 'academic', 'PHARMACY', 3, 'Thinking & Comprehension', 'You understand best by:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q12_TEXTBOOKS', 'BPHARM_Y3_Q12', 'A', 'Reading textbooks', 1),
('BPHARM_Y3_Q12_VISUAL', 'BPHARM_Y3_Q12', 'B', 'Visual diagrams', 2),
('BPHARM_Y3_Q12_PRACTICAL', 'BPHARM_Y3_Q12', 'C', 'Practical examples', 3),
('BPHARM_Y3_Q12_TEACHING', 'BPHARM_Y3_Q12', 'D', 'Teaching others', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Long theoretical content feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q13', 'academic', 'PHARMACY', 3, 'Thinking & Comprehension', 'Long theoretical content feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q13_INTERESTING', 'BPHARM_Y3_Q13', 'A', 'Interesting', 1),
('BPHARM_Y3_Q13_MANAGEABLE', 'BPHARM_Y3_Q13', 'B', 'Manageable', 2),
('BPHARM_Y3_Q13_DRAINING', 'BPHARM_Y3_Q13', 'C', 'Draining', 3),
('BPHARM_Y3_Q13_AVOIDABLE', 'BPHARM_Y3_Q13', 'D', 'Avoidable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: You enjoy connecting:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q14', 'academic', 'PHARMACY', 3, 'Thinking & Comprehension', 'You enjoy connecting:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q14_CHEM_BIO', 'BPHARM_Y3_Q14', 'A', 'Chemistry ↔ biology', 1),
('BPHARM_Y3_Q14_LAB_INDUSTRY', 'BPHARM_Y3_Q14', 'B', 'Lab ↔ industry', 2),
('BPHARM_Y3_Q14_RESEARCH_PATIENT', 'BPHARM_Y3_Q14', 'C', 'Research ↔ patient care', 3),
('BPHARM_Y3_Q14_DONT', 'BPHARM_Y3_Q14', 'D', 'I don''t connect subjects', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Exams test you best when they are:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q15', 'academic', 'PHARMACY', 3, 'Thinking & Comprehension', 'Exams test you best when they are:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q15_CONCEPTUAL', 'BPHARM_Y3_Q15', 'A', 'Conceptual', 1),
('BPHARM_Y3_Q15_APPLICATION', 'BPHARM_Y3_Q15', 'B', 'Application-based', 2),
('BPHARM_Y3_Q15_MEMORY', 'BPHARM_Y3_Q15', 'C', 'Memory-based', 3),
('BPHARM_Y3_Q15_MIXED', 'BPHARM_Y3_Q15', 'D', 'Mixed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 4: CAREER IMAGINATION & FIELD VISUALIZATION (Q16-Q20)
-- =====================================================

-- Q16: Which work environment can you imagine daily? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q16', 'academic', 'PHARMACY', 3, 'Career Imagination', 'Which work environment can you imagine daily?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q16_COMPANY', 'BPHARM_Y3_Q16', 'A', 'Pharma company', 1),
('BPHARM_Y3_Q16_HOSPITAL', 'BPHARM_Y3_Q16', 'B', 'Hospital / CRO', 2),
('BPHARM_Y3_Q16_LAB', 'BPHARM_Y3_Q16', 'C', 'Research lab', 3),
('BPHARM_Y3_Q16_OFFICE', 'BPHARM_Y3_Q16', 'D', 'Office / documentation', 4),
('BPHARM_Y3_Q16_CLASSROOM', 'BPHARM_Y3_Q16', 'E', 'Classroom', 5),
('BPHARM_Y3_Q16_BUSINESS', 'BPHARM_Y3_Q16', 'F', 'Business setting', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: In pharma industry, what attracts you most?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q17', 'academic', 'PHARMACY', 3, 'Career Imagination', 'In pharma industry, what attracts you most?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q17_MANUFACTURING', 'BPHARM_Y3_Q17', 'A', 'Manufacturing', 1),
('BPHARM_Y3_Q17_QA_QC', 'BPHARM_Y3_Q17', 'B', 'QA/QC', 2),
('BPHARM_Y3_Q17_RD', 'BPHARM_Y3_Q17', 'C', 'R&D', 3),
('BPHARM_Y3_Q17_REGULATORY', 'BPHARM_Y3_Q17', 'D', 'Regulatory affairs', 4),
('BPHARM_Y3_Q17_SALES', 'BPHARM_Y3_Q17', 'E', 'Sales / marketing', 5),
('BPHARM_Y3_Q17_NOTHING', 'BPHARM_Y3_Q17', 'F', 'Nothing', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Can you imagine explaining medicines to doctors?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q18', 'academic', 'PHARMACY', 3, 'Career Imagination', 'Can you imagine explaining medicines to doctors?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q18_YES', 'BPHARM_Y3_Q18', 'A', 'Yes', 1),
('BPHARM_Y3_Q18_MAYBE', 'BPHARM_Y3_Q18', 'B', 'Maybe', 2),
('BPHARM_Y3_Q18_NO', 'BPHARM_Y3_Q18', 'C', 'No', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Teaching juniors feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q19', 'academic', 'PHARMACY', 3, 'Career Imagination', 'Teaching juniors feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q19_NATURAL', 'BPHARM_Y3_Q19', 'A', 'Natural', 1),
('BPHARM_Y3_Q19_POSSIBLE', 'BPHARM_Y3_Q19', 'B', 'Possible later', 2),
('BPHARM_Y3_Q19_STRESSFUL', 'BPHARM_Y3_Q19', 'C', 'Stressful', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Research work feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q20', 'academic', 'PHARMACY', 3, 'Career Imagination', 'Research work feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q20_EXCITING', 'BPHARM_Y3_Q20', 'A', 'Exciting', 1),
('BPHARM_Y3_Q20_INTERESTING', 'BPHARM_Y3_Q20', 'B', 'Interesting but hard', 2),
('BPHARM_Y3_Q20_BORING', 'BPHARM_Y3_Q20', 'C', 'Boring', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 5: FINANCIAL REALITY & LIFE CONSTRAINTS (Q21-Q26)
-- =====================================================

-- Q21: Your priority after graduation is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q21', 'academic', 'PHARMACY', 3, 'Financial Reality', 'Your priority after graduation is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q21_IMMEDIATE', 'BPHARM_Y3_Q21', 'A', 'Immediate income', 1),
('BPHARM_Y3_Q21_BALANCED', 'BPHARM_Y3_Q21', 'B', 'Balanced growth', 2),
('BPHARM_Y3_Q21_LONG_TERM', 'BPHARM_Y3_Q21', 'C', 'Long-term payoff', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Family can support higher studies?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q22', 'academic', 'PHARMACY', 3, 'Financial Reality', 'Family can support higher studies?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q22_YES', 'BPHARM_Y3_Q22', 'A', 'Yes comfortably', 1),
('BPHARM_Y3_Q22_PLANNING', 'BPHARM_Y3_Q22', 'B', 'With planning', 2),
('BPHARM_Y3_Q22_NO', 'BPHARM_Y3_Q22', 'C', 'No', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Are you open to relocation?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q23', 'academic', 'PHARMACY', 3, 'Financial Reality', 'Are you open to relocation?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q23_ANYWHERE', 'BPHARM_Y3_Q23', 'A', 'Anywhere in India', 1),
('BPHARM_Y3_Q23_METROS', 'BPHARM_Y3_Q23', 'B', 'Metros only', 2),
('BPHARM_Y3_Q23_SAME_STATE', 'BPHARM_Y3_Q23', 'C', 'Same state', 3),
('BPHARM_Y3_Q23_NEAR_HOME', 'BPHARM_Y3_Q23', 'D', 'Near home', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Financial risk tolerance:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q24', 'academic', 'PHARMACY', 3, 'Financial Reality', 'Financial risk tolerance:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q24_HIGH', 'BPHARM_Y3_Q24', 'A', 'High', 1),
('BPHARM_Y3_Q24_MEDIUM', 'BPHARM_Y3_Q24', 'B', 'Medium', 2),
('BPHARM_Y3_Q24_LOW', 'BPHARM_Y3_Q24', 'C', 'Low', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Lifestyle preference:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q25', 'academic', 'PHARMACY', 3, 'Financial Reality', 'Lifestyle preference:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q25_PREDICTABLE', 'BPHARM_Y3_Q25', 'A', 'Predictable', 1),
('BPHARM_Y3_Q25_FLEXIBLE', 'BPHARM_Y3_Q25', 'B', 'Flexible', 2),
('BPHARM_Y3_Q25_HIGH_PRESSURE', 'BPHARM_Y3_Q25', 'C', 'High-pressure okay', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: When you think about career growth, what matters more right now?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q26', 'academic', 'PHARMACY', 3, 'Financial Reality', 'When you think about career growth, what matters more right now?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q26_QUICKLY', 'BPHARM_Y3_Q26', 'A', 'Seeing progress quickly', 1),
('BPHARM_Y3_Q26_STEADY', 'BPHARM_Y3_Q26', 'B', 'Steady growth, even if slow', 2),
('BPHARM_Y3_Q26_DONT_KNOW', 'BPHARM_Y3_Q26', 'C', 'I don''t know yet', 3)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 6: PSYCHOLOGY, PRESSURE & SELF-MANAGEMENT (Q27-Q32)
-- =====================================================

-- Q27: Competition makes you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q27', 'academic', 'PHARMACY', 3, 'Psychology & Pressure', 'Competition makes you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q27_SHARPER', 'BPHARM_Y3_Q27', 'A', 'Sharper', 1),
('BPHARM_Y3_Q27_NEUTRAL', 'BPHARM_Y3_Q27', 'B', 'Neutral', 2),
('BPHARM_Y3_Q27_ANXIOUS', 'BPHARM_Y3_Q27', 'C', 'Anxious', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: When plans fail, you:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q28', 'academic', 'PHARMACY', 3, 'Psychology & Pressure', 'When plans fail, you:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q28_ADAPT', 'BPHARM_Y3_Q28', 'A', 'Adapt quickly', 1),
('BPHARM_Y3_Q28_TIME', 'BPHARM_Y3_Q28', 'B', 'Take time', 2),
('BPHARM_Y3_Q28_STUCK', 'BPHARM_Y3_Q28', 'C', 'Feel stuck', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Daily routine is:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q29', 'academic', 'PHARMACY', 3, 'Psychology & Pressure', 'Daily routine is:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q29_STRUCTURED', 'BPHARM_Y3_Q29', 'A', 'Structured', 1),
('BPHARM_Y3_Q29_SEMI', 'BPHARM_Y3_Q29', 'B', 'Semi-structured', 2),
('BPHARM_Y3_Q29_CHAOTIC', 'BPHARM_Y3_Q29', 'C', 'Chaotic', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Studying under pressure:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q30', 'academic', 'PHARMACY', 3, 'Psychology & Pressure', 'Studying under pressure:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q30_MOTIVATES', 'BPHARM_Y3_Q30', 'A', 'Motivates me', 1),
('BPHARM_Y3_Q30_NEUTRAL', 'BPHARM_Y3_Q30', 'B', 'Neutral', 2),
('BPHARM_Y3_Q30_DRAINS', 'BPHARM_Y3_Q30', 'C', 'Drains me', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: Which statement feels closer to your mindset?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q31', 'academic', 'PHARMACY', 3, 'Psychology & Pressure', 'Which statement feels closer to your mindset?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q31_BUILDING', 'BPHARM_Y3_Q31', 'A', 'I''m okay building quietly for a few years.', 1),
('BPHARM_Y3_Q31_ANXIOUS', 'BPHARM_Y3_Q31', 'B', 'I feel anxious if results don''t come fast.', 2),
('BPHARM_Y3_Q31_HAVENT', 'BPHARM_Y3_Q31', 'C', 'I haven''t thought about this clearly.', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Biggest current worries? (Select up to 2) (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q32', 'academic', 'PHARMACY', 3, 'Psychology & Pressure', 'Biggest current worries? (Select up to 2)', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q32_FINANCIAL', 'BPHARM_Y3_Q32', 'A', 'Financial independence', 1),
('BPHARM_Y3_Q32_WRONG_PATH', 'BPHARM_Y3_Q32', 'B', 'Choosing wrong path', 2),
('BPHARM_Y3_Q32_FAMILY', 'BPHARM_Y3_Q32', 'C', 'Family expectations', 3),
('BPHARM_Y3_Q32_LOSING_TIME', 'BPHARM_Y3_Q32', 'D', 'Losing time', 4),
('BPHARM_Y3_Q32_COMPARISON', 'BPHARM_Y3_Q32', 'E', 'Social comparison', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 7: FUTURE DIRECTION & COMMITMENT (Q33-Q38)
-- =====================================================

-- Q33: Are you considering higher studies?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q33', 'academic', 'PHARMACY', 3, 'Future Direction', 'Are you considering higher studies?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q33_MPHARM', 'BPHARM_Y3_Q33', 'A', 'M.Pharm', 1),
('BPHARM_Y3_Q33_MBA', 'BPHARM_Y3_Q33', 'B', 'MBA', 2),
('BPHARM_Y3_Q33_CLINICAL', 'BPHARM_Y3_Q33', 'C', 'Clinical research', 3),
('BPHARM_Y3_Q33_GOVT', 'BPHARM_Y3_Q33', 'D', 'Govt exams', 4),
('BPHARM_Y3_Q33_UNSURE', 'BPHARM_Y3_Q33', 'E', 'Unsure', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: GPAT preparation feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q34', 'academic', 'PHARMACY', 3, 'Future Direction', 'GPAT preparation feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q34_REALISTIC', 'BPHARM_Y3_Q34', 'A', 'Realistic', 1),
('BPHARM_Y3_Q34_POSSIBLE', 'BPHARM_Y3_Q34', 'B', 'Possible', 2),
('BPHARM_Y3_Q34_UNLIKELY', 'BPHARM_Y3_Q34', 'C', 'Unlikely', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: If pharma exams disappeared, you would:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q35', 'academic', 'PHARMACY', 3, 'Future Direction', 'If pharma exams disappeared, you would:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q35_STAY', 'BPHARM_Y3_Q35', 'A', 'Stay in pharma', 1),
('BPHARM_Y3_Q35_SHIFT', 'BPHARM_Y3_Q35', 'B', 'Shift allied fields', 2),
('BPHARM_Y3_Q35_BUSINESS', 'BPHARM_Y3_Q35', 'C', 'Move to business', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Skills you WANT to build? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q36', 'academic', 'PHARMACY', 3, 'Future Direction', 'Skills you WANT to build?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q36_REGULATORY', 'BPHARM_Y3_Q36', 'A', 'Regulatory writing', 1),
('BPHARM_Y3_Q36_DATA', 'BPHARM_Y3_Q36', 'B', 'Data analysis', 2),
('BPHARM_Y3_Q36_COMMUNICATION', 'BPHARM_Y3_Q36', 'C', 'Communication', 3),
('BPHARM_Y3_Q36_RESEARCH', 'BPHARM_Y3_Q36', 'D', 'Research writing', 4),
('BPHARM_Y3_Q36_LEADERSHIP', 'BPHARM_Y3_Q36', 'E', 'Leadership', 5)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: You prefer learning via:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q37', 'academic', 'PHARMACY', 3, 'Future Direction', 'You prefer learning via:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q37_STRUCTURED', 'BPHARM_Y3_Q37', 'A', 'Structured programs', 1),
('BPHARM_Y3_Q37_SELF', 'BPHARM_Y3_Q37', 'B', 'Self-learning', 2),
('BPHARM_Y3_Q37_MENTORSHIP', 'BPHARM_Y3_Q37', 'C', 'Mentorship', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Outside your syllabus, what have you already tried or felt curious about? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q38', 'academic', 'PHARMACY', 3, 'Future Direction', 'Outside your syllabus, what have you already tried or felt curious about?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q38_WRITING', 'BPHARM_Y3_Q38', 'A', 'Writing (reports, summaries, explanations)', 1),
('BPHARM_Y3_Q38_DATA', 'BPHARM_Y3_Q38', 'B', 'Data / Excel / basic analysis', 2),
('BPHARM_Y3_Q38_COMMUNICATION', 'BPHARM_Y3_Q38', 'C', 'Communication / presentations', 3),
('BPHARM_Y3_Q38_REGULATORY', 'BPHARM_Y3_Q38', 'D', 'Regulatory / documentation reading', 4),
('BPHARM_Y3_Q38_NONE', 'BPHARM_Y3_Q38', 'E', 'None yet', 5)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 8: FINAL DEGREE ALIGNMENT CHECK (Q39-Q44)
-- =====================================================

-- Q39: Your B.Pharm degree feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q39', 'academic', 'PHARMACY', 3, 'Degree Alignment', 'Your B.Pharm degree feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q39_STRONG', 'BPHARM_Y3_Q39', 'A', 'Strong foundation', 1),
('BPHARM_Y3_Q39_USEFUL', 'BPHARM_Y3_Q39', 'B', 'Useful but incomplete', 2),
('BPHARM_Y3_Q39_NOT_RIGHT', 'BPHARM_Y3_Q39', 'C', 'Not right', 3),
('BPHARM_Y3_Q39_UNSURE', 'BPHARM_Y3_Q39', 'D', 'Unsure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: You feel proud saying "I'm a pharmacy graduate":
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q40', 'academic', 'PHARMACY', 3, 'Degree Alignment', 'You feel proud saying "I''m a pharmacy graduate":', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q40_YES', 'BPHARM_Y3_Q40', 'A', 'Yes', 1),
('BPHARM_Y3_Q40_SOMETIMES', 'BPHARM_Y3_Q40', 'B', 'Sometimes', 2),
('BPHARM_Y3_Q40_NO', 'BPHARM_Y3_Q40', 'C', 'No', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q41: You see yourself in pharma after 5 years:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q41', 'academic', 'PHARMACY', 3, 'Degree Alignment', 'You see yourself in pharma after 5 years:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q41_CLEARLY', 'BPHARM_Y3_Q41', 'A', 'Clearly', 1),
('BPHARM_Y3_Q41_MAYBE', 'BPHARM_Y3_Q41', 'B', 'Maybe', 2),
('BPHARM_Y3_Q41_UNLIKELY', 'BPHARM_Y3_Q41', 'C', 'Unlikely', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q42: Time pressure right now feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q42', 'academic', 'PHARMACY', 3, 'Degree Alignment', 'Time pressure right now feels:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q42_MANAGEABLE', 'BPHARM_Y3_Q42', 'A', 'Manageable', 1),
('BPHARM_Y3_Q42_HEAVY', 'BPHARM_Y3_Q42', 'B', 'Heavy', 2),
('BPHARM_Y3_Q42_OVERWHELMING', 'BPHARM_Y3_Q42', 'C', 'Overwhelming', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q43: Your motivation mostly comes from:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q43', 'academic', 'PHARMACY', 3, 'Degree Alignment', 'Your motivation mostly comes from:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q43_INTEREST', 'BPHARM_Y3_Q43', 'A', 'Interest', 1),
('BPHARM_Y3_Q43_STABILITY', 'BPHARM_Y3_Q43', 'B', 'Stability', 2),
('BPHARM_Y3_Q43_PRESSURE', 'BPHARM_Y3_Q43', 'C', 'External pressure', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q44: Which skills feel useful even outside pharmacy? (Multi-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q44', 'academic', 'PHARMACY', 3, 'Degree Alignment', 'Which skills feel useful even outside pharmacy?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q44_WRITING', 'BPHARM_Y3_Q44', 'A', 'Clear writing', 1),
('BPHARM_Y3_Q44_DATA', 'BPHARM_Y3_Q44', 'B', 'Data interpretation', 2),
('BPHARM_Y3_Q44_COMMUNICATION', 'BPHARM_Y3_Q44', 'C', 'Explaining complex ideas', 3),
('BPHARM_Y3_Q44_COMPLIANCE', 'BPHARM_Y3_Q44', 'D', 'Following structured rules', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION 9: REALITY CHECK & DECISION READINESS (Q45-Q50)
-- =====================================================

-- Q45: If you had to choose TODAY, you'd lean towards:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q45', 'academic', 'PHARMACY', 3, 'Decision Readiness', 'If you had to choose TODAY, you''d lean towards:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q45_INDUSTRY', 'BPHARM_Y3_Q45', 'A', 'Industry', 1),
('BPHARM_Y3_Q45_CLINICAL', 'BPHARM_Y3_Q45', 'B', 'Clinical / CRO', 2),
('BPHARM_Y3_Q45_RESEARCH', 'BPHARM_Y3_Q45', 'C', 'Research', 3),
('BPHARM_Y3_Q45_TEACHING', 'BPHARM_Y3_Q45', 'D', 'Teaching', 4),
('BPHARM_Y3_Q45_BUSINESS', 'BPHARM_Y3_Q45', 'E', 'Business', 5),
('BPHARM_Y3_Q45_EXPLORING', 'BPHARM_Y3_Q45', 'F', 'Still exploring', 6)
ON CONFLICT (option_id) DO NOTHING;

-- Q46: How confident are you about next steps?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q46', 'academic', 'PHARMACY', 3, 'Decision Readiness', 'How confident are you about next steps?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q46_VERY', 'BPHARM_Y3_Q46', 'A', 'Very confident', 1),
('BPHARM_Y3_Q46_SOMEWHAT', 'BPHARM_Y3_Q46', 'B', 'Somewhat', 2),
('BPHARM_Y3_Q46_NOT', 'BPHARM_Y3_Q46', 'C', 'Not confident', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q47: Decision-making style:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q47', 'academic', 'PHARMACY', 3, 'Decision Readiness', 'Decision-making style:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q47_DATA', 'BPHARM_Y3_Q47', 'A', 'Data-driven', 1),
('BPHARM_Y3_Q47_ADVICE', 'BPHARM_Y3_Q47', 'B', 'Advice-driven', 2),
('BPHARM_Y3_Q47_INSTINCT', 'BPHARM_Y3_Q47', 'C', 'Instinct-driven', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q48: You prefer paths that are:
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q48', 'academic', 'PHARMACY', 3, 'Decision Readiness', 'You prefer paths that are:', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q48_STABLE', 'BPHARM_Y3_Q48', 'A', 'Stable', 1),
('BPHARM_Y3_Q48_GROWTH', 'BPHARM_Y3_Q48', 'B', 'Growth-oriented', 2),
('BPHARM_Y3_Q48_FLEXIBLE', 'BPHARM_Y3_Q48', 'C', 'Flexible', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q49: How do you feel about learning skills alongside work or studies?
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q49', 'academic', 'PHARMACY', 3, 'Decision Readiness', 'How do you feel about learning skills alongside work or studies?', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q49_COMFORTABLE', 'BPHARM_Y3_Q49', 'A', 'Comfortable, I can manage both', 1),
('BPHARM_Y3_Q49_MAYBE', 'BPHARM_Y3_Q49', 'B', 'Maybe, with guidance', 2),
('BPHARM_Y3_Q49_OVERWHELMED', 'BPHARM_Y3_Q49', 'C', 'Overwhelmed already', 3)
ON CONFLICT (option_id) DO NOTHING;

-- Q50: Final instinct: "This degree can still lead me to a good life."
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y3_Q50', 'academic', 'PHARMACY', 3, 'Decision Readiness', 'Final instinct: "This degree can still lead me to a good life."', 'ACADEMIC', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BPHARM_Y3_Q50_STRONGLY', 'BPHARM_Y3_Q50', 'A', 'Strongly agree', 1),
('BPHARM_Y3_Q50_AGREE', 'BPHARM_Y3_Q50', 'B', 'Agree', 2),
('BPHARM_Y3_Q50_UNSURE', 'BPHARM_Y3_Q50', 'C', 'Unsure', 3),
('BPHARM_Y3_Q50_DISAGREE', 'BPHARM_Y3_Q50', 'D', 'Disagree', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- END OF MIGRATION
-- =====================================================
-- Summary:
-- - 50 questions inserted (BPHARM_Y3_Q1 to BPHARM_Y3_Q50)
-- - All questions have domain = 'academic', branch = 'PHARMACY', year = 3, exam = 'ACADEMIC'
-- - Options inserted for all questions
-- - Ready for option-to-signal mapping
-- =====================================================

