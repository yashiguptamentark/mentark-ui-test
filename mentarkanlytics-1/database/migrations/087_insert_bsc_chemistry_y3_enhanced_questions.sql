-- =====================================================
-- MIGRATION 087: Insert B.Sc Chemistry Year 3 Enhanced Questions (45 Questions)
-- B.Sc Chemistry Year 3 - Decision & Commitment Focus
-- =====================================================
-- 
-- This migration inserts:
-- - 45 B.Sc Chemistry Year 3 questions (BSC_CHEM_Y3_Q1 to BSC_CHEM_Y3_Q45)
-- - 6-8 multi-select questions with proper question_type field
-- - Year 3-specific focus: Specialization, Competitive Exams, Financial Reality, Career Commitment
--
-- IMPORTANT:
-- - All questions have question_type field (single_select or multi_select)
-- - Multi-select questions: Q1, Q20, Q29, Q40, Q45, Q48 (6 total)
-- - Year = 3 for all questions
-- - Branch = 'BSC_CHEM' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc CHEMISTRY YEAR 3 QUESTIONS
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CHEM_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CHEM_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CHEM_Y3_Q%' AND year = 3;

-- =====================================================
-- SECTION 1: SPECIALIZATION DISCOVERY & CLARITY (Q1-Q6)
-- =====================================================

-- Q1: Multi-select (up to 3) - Which advanced chemistry areas excite you?
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q1', 'academic', 'BSC_CHEM', 3, 'Specialization Discovery', 'Which advanced chemistry areas make you lose track of time? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q1_A', 'BSC_CHEM_Y3_Q1', 'A', 'Organic Synthesis & Mechanisms', 1),
('BSC_CHEM_Y3_Q1_B', 'BSC_CHEM_Y3_Q1', 'B', 'Inorganic Materials & Coordination Chemistry', 2),
('BSC_CHEM_Y3_Q1_C', 'BSC_CHEM_Y3_Q1', 'C', 'Physical Chemistry & Thermodynamics', 3),
('BSC_CHEM_Y3_Q1_D', 'BSC_CHEM_Y3_Q1', 'D', 'Analytical Chemistry & Instrumentation', 4),
('BSC_CHEM_Y3_Q1_E', 'BSC_CHEM_Y3_Q1', 'E', 'Industrial Chemistry & Process Design', 5),
('BSC_CHEM_Y3_Q1_F', 'BSC_CHEM_Y3_Q1', 'F', 'Computational Chemistry & Modeling', 6),
('BSC_CHEM_Y3_Q1_G', 'BSC_CHEM_Y3_Q1', 'G', 'Green Chemistry & Sustainability', 7),
('BSC_CHEM_Y3_Q1_H', 'BSC_CHEM_Y3_Q1', 'H', 'None really excite me', 8)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: When you think about your favorite chemistry area
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q2', 'academic', 'BSC_CHEM', 3, 'Specialization Discovery', 'When you think about your favorite chemistry area, what comes to mind?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q2_A', 'BSC_CHEM_Y3_Q2', 'A', 'I want to research this deeply - become an expert', 1),
('BSC_CHEM_Y3_Q2_B', 'BSC_CHEM_Y3_Q2', 'B', 'I want to apply this in industry - solve real problems', 2),
('BSC_CHEM_Y3_Q2_C', 'BSC_CHEM_Y3_Q2', 'C', 'I want to teach this - explain it to others', 3),
('BSC_CHEM_Y3_Q2_D', 'BSC_CHEM_Y3_Q2', 'D', 'I''m curious but not sure if I want to commit', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: How clear are you about specialization
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q3', 'academic', 'BSC_CHEM', 3, 'Specialization Discovery', 'How clear are you about which chemistry specialization you want?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q3_A', 'BSC_CHEM_Y3_Q3', 'A', 'Very clear - I know exactly what I want', 1),
('BSC_CHEM_Y3_Q3_B', 'BSC_CHEM_Y3_Q3', 'B', 'Somewhat clear - I''m narrowing it down', 2),
('BSC_CHEM_Y3_Q3_C', 'BSC_CHEM_Y3_Q3', 'C', 'Not clear - still exploring different areas', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: In lab work, what do you enjoy most
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q4', 'academic', 'BSC_CHEM', 3, 'Specialization Discovery', 'In lab work, what do you enjoy most?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q4_A', 'BSC_CHEM_Y3_Q4', 'A', 'Designing new experiments - being creative', 1),
('BSC_CHEM_Y3_Q4_B', 'BSC_CHEM_Y3_Q4', 'B', 'Following established protocols - doing it right', 2),
('BSC_CHEM_Y3_Q4_C', 'BSC_CHEM_Y3_Q4', 'C', 'Analyzing data from experiments - finding patterns', 3),
('BSC_CHEM_Y3_Q4_D', 'BSC_CHEM_Y3_Q4', 'D', 'I don''t really enjoy lab work', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: When studying chemistry, you prefer
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q5', 'academic', 'BSC_CHEM', 3, 'Specialization Discovery', 'When studying chemistry, you prefer:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q5_A', 'BSC_CHEM_Y3_Q5', 'A', 'Deep theoretical derivations - working through the math', 1),
('BSC_CHEM_Y3_Q5_B', 'BSC_CHEM_Y3_Q5', 'B', 'Computational simulations - modeling reactions', 2),
('BSC_CHEM_Y3_Q5_C', 'BSC_CHEM_Y3_Q5', 'C', 'Experimental design - planning how to test something', 3),
('BSC_CHEM_Y3_Q5_D', 'BSC_CHEM_Y3_Q5', 'D', 'Applied problem-solving - real-world applications', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: How do you feel about being a chemistry student
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q6', 'academic', 'BSC_CHEM', 3, 'Specialization Discovery', 'How do you feel about being a chemistry student?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q6_A', 'BSC_CHEM_Y3_Q6', 'A', 'Proud - this is who I am', 1),
('BSC_CHEM_Y3_Q6_B', 'BSC_CHEM_Y3_Q6', 'B', 'Okay - it''s what I study', 2),
('BSC_CHEM_Y3_Q6_C', 'BSC_CHEM_Y3_Q6', 'C', 'Uncertain - not sure if this is right for me', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- =====================================================

-- Q7: GATE Chemistry prep status
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q7', 'academic', 'BSC_CHEM', 3, 'Competitive Exam Readiness', 'When did you start preparing for GATE Chemistry?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q7_A', 'BSC_CHEM_Y3_Q7', 'A', 'Started 6+ months ago - well prepared', 1),
('BSC_CHEM_Y3_Q7_B', 'BSC_CHEM_Y3_Q7', 'B', 'Started 3-6 months ago - making progress', 2),
('BSC_CHEM_Y3_Q7_C', 'BSC_CHEM_Y3_Q7', 'C', 'Just started (1-3 months) - catching up', 3),
('BSC_CHEM_Y3_Q7_D', 'BSC_CHEM_Y3_Q7', 'D', 'Not started yet - planning to', 4),
('BSC_CHEM_Y3_Q7_E', 'BSC_CHEM_Y3_Q7', 'E', 'Not planning to take GATE', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: CSIR-NET prep status
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q8', 'academic', 'BSC_CHEM', 3, 'Competitive Exam Readiness', 'When did you start preparing for CSIR-NET?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q8_A', 'BSC_CHEM_Y3_Q8', 'A', 'Started 6+ months ago - well prepared', 1),
('BSC_CHEM_Y3_Q8_B', 'BSC_CHEM_Y3_Q8', 'B', 'Started 3-6 months ago - making progress', 2),
('BSC_CHEM_Y3_Q8_C', 'BSC_CHEM_Y3_Q8', 'C', 'Just started - catching up', 3),
('BSC_CHEM_Y3_Q8_D', 'BSC_CHEM_Y3_Q8', 'D', 'Not started yet - planning to', 4),
('BSC_CHEM_Y3_Q8_E', 'BSC_CHEM_Y3_Q8', 'E', 'Not planning to take CSIR-NET', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: GATE confidence level
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q9', 'academic', 'BSC_CHEM', 3, 'Competitive Exam Readiness', 'What''s your GATE Chemistry confidence level?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q9_A', 'BSC_CHEM_Y3_Q9', 'A', 'Top 100 - IIT guaranteed', 1),
('BSC_CHEM_Y3_Q9_B', 'BSC_CHEM_Y3_Q9', 'B', 'Top 500 - Good IITs possible', 2),
('BSC_CHEM_Y3_Q9_C', 'BSC_CHEM_Y3_Q9', 'C', 'Top 1000 - Decent institutes', 3),
('BSC_CHEM_Y3_Q9_D', 'BSC_CHEM_Y3_Q9', 'D', 'Top 2000+ - Backup options', 4),
('BSC_CHEM_Y3_Q9_E', 'BSC_CHEM_Y3_Q9', 'E', 'Not sure / Not attempting', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: CSIR-NET confidence level
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q10', 'academic', 'BSC_CHEM', 3, 'Competitive Exam Readiness', 'What''s your CSIR-NET confidence level?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q10_A', 'BSC_CHEM_Y3_Q10', 'A', 'Top 500 - Top institutes', 1),
('BSC_CHEM_Y3_Q10_B', 'BSC_CHEM_Y3_Q10', 'B', 'Top 2000 - Good institutes', 2),
('BSC_CHEM_Y3_Q10_C', 'BSC_CHEM_Y3_Q10', 'C', 'Top 5000 - Decent options', 3),
('BSC_CHEM_Y3_Q10_D', 'BSC_CHEM_Y3_Q10', 'D', 'Top 10000+ - Backup', 4),
('BSC_CHEM_Y3_Q10_E', 'BSC_CHEM_Y3_Q10', 'E', 'Not sure / Not attempting', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: Exam prep pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q11', 'academic', 'BSC_CHEM', 3, 'Competitive Exam Readiness', 'How manageable is exam preparation for you?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q11_A', 'BSC_CHEM_Y3_Q11', 'A', 'Manageable - I can handle it', 1),
('BSC_CHEM_Y3_Q11_B', 'BSC_CHEM_Y3_Q11', 'B', 'Challenging but doable', 2),
('BSC_CHEM_Y3_Q11_C', 'BSC_CHEM_Y3_Q11', 'C', 'Overwhelming - too much pressure', 3),
('BSC_CHEM_Y3_Q11_D', 'BSC_CHEM_Y3_Q11', 'D', 'Not a priority for me', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Retry willingness
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q12', 'academic', 'BSC_CHEM', 3, 'Competitive Exam Readiness', 'If you don''t get desired rank, you would:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q12_A', 'BSC_CHEM_Y3_Q12', 'A', 'Try again next year - I''m determined', 1),
('BSC_CHEM_Y3_Q12_B', 'BSC_CHEM_Y3_Q12', 'B', 'Apply to lower-tier institutes - something is better', 2),
('BSC_CHEM_Y3_Q12_C', 'BSC_CHEM_Y3_Q12', 'C', 'Switch to job search - time to earn', 3),
('BSC_CHEM_Y3_Q12_D', 'BSC_CHEM_Y3_Q12', 'D', 'Consider other paths - explore options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- =====================================================

-- Q13: Family support for PG
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q13', NULL, 'BSC_CHEM', 3, 'Financial Reality', 'Can your family support postgraduate studies?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q13_A', 'BSC_CHEM_Y3_Q13', 'A', 'Yes, comfortably - can support ₹50k-1L per year', 1),
('BSC_CHEM_Y3_Q13_B', 'BSC_CHEM_Y3_Q13', 'B', 'Yes, with planning - can support ₹30-50k per year', 2),
('BSC_CHEM_Y3_Q13_C', 'BSC_CHEM_Y3_Q13', 'C', 'Limited support - only ₹10-30k per year', 3),
('BSC_CHEM_Y3_Q13_D', 'BSC_CHEM_Y3_Q13', 'D', 'Cannot support - I need to earn soon', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Education loans
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q14', NULL, 'BSC_CHEM', 3, 'Financial Reality', 'Do you have education loans?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q14_A', 'BSC_CHEM_Y3_Q14', 'A', 'No loans - family paid', 1),
('BSC_CHEM_Y3_Q14_B', 'BSC_CHEM_Y3_Q14', 'B', 'Small loan (₹2-5 lakhs)', 2),
('BSC_CHEM_Y3_Q14_C', 'BSC_CHEM_Y3_Q14', 'C', 'Medium loan (₹5-10 lakhs)', 3),
('BSC_CHEM_Y3_Q14_D', 'BSC_CHEM_Y3_Q14', 'D', 'High loan (₹10+ lakhs)', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Income urgency
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q15', NULL, 'BSC_CHEM', 3, 'Financial Reality', 'How urgent is your need for income?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q15_A', 'BSC_CHEM_Y3_Q15', 'A', 'Very urgent - need income within 6 months', 1),
('BSC_CHEM_Y3_Q15_B', 'BSC_CHEM_Y3_Q15', 'B', 'Urgent - need income within 1-2 years', 2),
('BSC_CHEM_Y3_Q15_C', 'BSC_CHEM_Y3_Q15', 'C', 'Can wait 2-3 years - okay with M.Sc/M.Tech', 3),
('BSC_CHEM_Y3_Q15_D', 'BSC_CHEM_Y3_Q15', 'D', 'Can wait 5+ years - PhD is fine', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Family attitude
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q16', NULL, 'BSC_CHEM', 3, 'Financial Reality', 'What''s your family''s attitude towards your career?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q16_A', 'BSC_CHEM_Y3_Q16', 'A', 'Do what makes you happy - no pressure', 1),
('BSC_CHEM_Y3_Q16_B', 'BSC_CHEM_Y3_Q16', 'B', 'We support you but need clarity on your plan', 2),
('BSC_CHEM_Y3_Q16_C', 'BSC_CHEM_Y3_Q16', 'C', 'You need to start earning soon', 3),
('BSC_CHEM_Y3_Q16_D', 'BSC_CHEM_Y3_Q16', 'D', 'We invested in your education - show results', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Comparison anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q17', NULL, 'BSC_CHEM', 3, 'Financial Reality', 'When you see engineering friends earning ₹50k/month, you feel:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q17_A', 'BSC_CHEM_Y3_Q17', 'A', 'Happy for them - my path is different', 1),
('BSC_CHEM_Y3_Q17_B', 'BSC_CHEM_Y3_Q17', 'B', 'Slightly anxious but okay with my choice', 2),
('BSC_CHEM_Y3_Q17_C', 'BSC_CHEM_Y3_Q17', 'C', 'Very anxious - questioning my choice', 3),
('BSC_CHEM_Y3_Q17_D', 'BSC_CHEM_Y3_Q17', 'D', 'Regretful - should have done B.Tech', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Financial risk tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q18', NULL, 'BSC_CHEM', 3, 'Financial Reality', 'Your financial risk tolerance is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q18_A', 'BSC_CHEM_Y3_Q18', 'A', 'High risk - can wait for long-term gain', 1),
('BSC_CHEM_Y3_Q18_B', 'BSC_CHEM_Y3_Q18', 'B', 'Medium risk - balanced approach', 2),
('BSC_CHEM_Y3_Q18_C', 'BSC_CHEM_Y3_Q18', 'C', 'Low risk - need stability and income', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =====================================================

-- Q19: Continue in chemistry
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q19', 'academic', 'BSC_CHEM', 3, 'Career Commitment', 'Do you want to continue in chemistry?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q19_A', 'BSC_CHEM_Y3_Q19', 'A', 'Definitely yes - this is my path', 1),
('BSC_CHEM_Y3_Q19_B', 'BSC_CHEM_Y3_Q19', 'B', 'Probably yes - likely to continue', 2),
('BSC_CHEM_Y3_Q19_C', 'BSC_CHEM_Y3_Q19', 'C', 'Maybe - depends on opportunities', 3),
('BSC_CHEM_Y3_Q19_D', 'BSC_CHEM_Y3_Q19', 'D', 'Probably not - considering other paths', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Multi-select (up to 3) - Pivot options
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q20', 'academic', 'BSC_CHEM', 3, 'Career Commitment', 'If you had to pivot away from chemistry, which paths would you consider? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q20_A', 'BSC_CHEM_Y3_Q20', 'A', 'Data Science / Machine Learning', 1),
('BSC_CHEM_Y3_Q20_B', 'BSC_CHEM_Y3_Q20', 'B', 'Software Engineering / Tech', 2),
('BSC_CHEM_Y3_Q20_C', 'BSC_CHEM_Y3_Q20', 'C', 'Pharma Industry (non-research)', 3),
('BSC_CHEM_Y3_Q20_D', 'BSC_CHEM_Y3_Q20', 'D', 'Teaching (schools/coaching)', 4),
('BSC_CHEM_Y3_Q20_E', 'BSC_CHEM_Y3_Q20', 'E', 'MBA / Business', 5),
('BSC_CHEM_Y3_Q20_F', 'BSC_CHEM_Y3_Q20', 'F', 'Not considering any pivot', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Degree alignment
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q21', 'academic', 'BSC_CHEM', 3, 'Career Commitment', 'Your B.Sc Chemistry degree feels:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q21_A', 'BSC_CHEM_Y3_Q21', 'A', 'Perfect fit - exactly what I wanted', 1),
('BSC_CHEM_Y3_Q21_B', 'BSC_CHEM_Y3_Q21', 'B', 'Good but incomplete - need more', 2),
('BSC_CHEM_Y3_Q21_C', 'BSC_CHEM_Y3_Q21', 'C', 'Not what I expected', 3),
('BSC_CHEM_Y3_Q21_D', 'BSC_CHEM_Y3_Q21', 'D', 'Wasted time - should have done B.Tech', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Chemistry identity pride
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q22', 'academic', 'BSC_CHEM', 3, 'Career Commitment', 'How proud are you of being a chemistry student?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q22_A', 'BSC_CHEM_Y3_Q22', 'A', 'Very proud - this is who I am', 1),
('BSC_CHEM_Y3_Q22_B', 'BSC_CHEM_Y3_Q22', 'B', 'Moderately proud - it''s okay', 2),
('BSC_CHEM_Y3_Q22_C', 'BSC_CHEM_Y3_Q22', 'C', 'Not really proud - just a degree', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Career vision
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q23', 'academic', 'BSC_CHEM', 3, 'Career Commitment', 'Your career vision is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q23_A', 'BSC_CHEM_Y3_Q23', 'A', 'Research - PhD and academic career', 1),
('BSC_CHEM_Y3_Q23_B', 'BSC_CHEM_Y3_Q23', 'B', 'Industry R&D - M.Tech and industry research', 2),
('BSC_CHEM_Y3_Q23_C', 'BSC_CHEM_Y3_Q23', 'C', 'Pharma - pharmaceutical industry', 3),
('BSC_CHEM_Y3_Q23_D', 'BSC_CHEM_Y3_Q23', 'D', 'Teaching - become a teacher', 4),
('BSC_CHEM_Y3_Q23_E', 'BSC_CHEM_Y3_Q23', 'E', 'Unclear - still figuring it out', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Commitment level
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q24', 'academic', 'BSC_CHEM', 3, 'Career Commitment', 'Your commitment level to chemistry is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q24_A', 'BSC_CHEM_Y3_Q24', 'A', 'Very high - can''t imagine doing anything else', 1),
('BSC_CHEM_Y3_Q24_B', 'BSC_CHEM_Y3_Q24', 'B', 'High - likely to continue', 2),
('BSC_CHEM_Y3_Q24_C', 'BSC_CHEM_Y3_Q24', 'C', 'Medium - depends on opportunities', 3),
('BSC_CHEM_Y3_Q24_D', 'BSC_CHEM_Y3_Q24', 'D', 'Low - exploring alternatives', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =====================================================

-- Q25: Portfolio strength
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q25', 'academic', 'BSC_CHEM', 3, 'Application Readiness', 'How strong is your application portfolio?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q25_A', 'BSC_CHEM_Y3_Q25', 'A', 'Strong - multiple projects and experience', 1),
('BSC_CHEM_Y3_Q25_B', 'BSC_CHEM_Y3_Q25', 'B', 'Moderate - some projects and experience', 2),
('BSC_CHEM_Y3_Q25_C', 'BSC_CHEM_Y3_Q25', 'C', 'Weak - need to build portfolio', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Coding proficiency
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q26', 'academic', 'BSC_CHEM', 3, 'Application Readiness', 'What''s your coding proficiency?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q26_A', 'BSC_CHEM_Y3_Q26', 'A', 'High - can code independently', 1),
('BSC_CHEM_Y3_Q26_B', 'BSC_CHEM_Y3_Q26', 'B', 'Medium - can code with help', 2),
('BSC_CHEM_Y3_Q26_C', 'BSC_CHEM_Y3_Q26', 'C', 'Low - basic coding skills', 3),
('BSC_CHEM_Y3_Q26_D', 'BSC_CHEM_Y3_Q26', 'D', 'None - haven''t learned coding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Internship experience
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q27', 'academic', 'BSC_CHEM', 3, 'Application Readiness', 'Do you have internship experience?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q27_A', 'BSC_CHEM_Y3_Q27', 'A', 'Yes - completed internships', 1),
('BSC_CHEM_Y3_Q27_B', 'BSC_CHEM_Y3_Q27', 'B', 'Attempted but didn''t get', 2),
('BSC_CHEM_Y3_Q27_C', 'BSC_CHEM_Y3_Q27', 'C', 'Planned but not started', 3),
('BSC_CHEM_Y3_Q27_D', 'BSC_CHEM_Y3_Q27', 'D', 'Not considering internships', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Research experience
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q28', 'academic', 'BSC_CHEM', 3, 'Application Readiness', 'Do you have research experience?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q28_A', 'BSC_CHEM_Y3_Q28', 'A', 'Yes - worked on research projects', 1),
('BSC_CHEM_Y3_Q28_B', 'BSC_CHEM_Y3_Q28', 'B', 'Some exposure - assisted in research', 2),
('BSC_CHEM_Y3_Q28_C', 'BSC_CHEM_Y3_Q28', 'C', 'No research experience', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Multi-select (up to 3) - Skills built
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q29', 'academic', 'BSC_CHEM', 3, 'Application Readiness', 'What skills have you built outside your syllabus? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q29_A', 'BSC_CHEM_Y3_Q29', 'A', 'Coding (Python, R, etc.)', 1),
('BSC_CHEM_Y3_Q29_B', 'BSC_CHEM_Y3_Q29', 'B', 'Data Analysis', 2),
('BSC_CHEM_Y3_Q29_C', 'BSC_CHEM_Y3_Q29', 'C', 'Scientific Writing', 3),
('BSC_CHEM_Y3_Q29_D', 'BSC_CHEM_Y3_Q29', 'D', 'Lab Techniques (advanced)', 4),
('BSC_CHEM_Y3_Q29_E', 'BSC_CHEM_Y3_Q29', 'E', 'Teaching/Tutoring', 5),
('BSC_CHEM_Y3_Q29_F', 'BSC_CHEM_Y3_Q29', 'F', 'None', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Application readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q30', 'academic', 'BSC_CHEM', 3, 'Application Readiness', 'How ready are you to apply for M.Sc/M.Tech/Jobs?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q30_A', 'BSC_CHEM_Y3_Q30', 'A', 'Ready - strong portfolio and skills', 1),
('BSC_CHEM_Y3_Q30_B', 'BSC_CHEM_Y3_Q30', 'B', 'Building - working on portfolio', 2),
('BSC_CHEM_Y3_Q30_C', 'BSC_CHEM_Y3_Q30', 'C', 'Not ready - need to build skills', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =====================================================

-- Q31: Research interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q31', 'academic', 'BSC_CHEM', 3, 'Research vs Industry', 'Your interest in research is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q31_A', 'BSC_CHEM_Y3_Q31', 'A', 'Very high - love research', 1),
('BSC_CHEM_Y3_Q31_B', 'BSC_CHEM_Y3_Q31', 'B', 'High - enjoy research', 2),
('BSC_CHEM_Y3_Q31_C', 'BSC_CHEM_Y3_Q31', 'C', 'Medium - okay with research', 3),
('BSC_CHEM_Y3_Q31_D', 'BSC_CHEM_Y3_Q31', 'D', 'Low - prefer other work', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Industry interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q32', 'academic', 'BSC_CHEM', 3, 'Research vs Industry', 'Your interest in industry is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q32_A', 'BSC_CHEM_Y3_Q32', 'A', 'Very high - want industry career', 1),
('BSC_CHEM_Y3_Q32_B', 'BSC_CHEM_Y3_Q32', 'B', 'High - interested in industry', 2),
('BSC_CHEM_Y3_Q32_C', 'BSC_CHEM_Y3_Q32', 'C', 'Medium - open to industry', 3),
('BSC_CHEM_Y3_Q32_D', 'BSC_CHEM_Y3_Q32', 'D', 'Low - prefer research/academic', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: PhD interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q33', 'academic', 'BSC_CHEM', 3, 'Research vs Industry', 'Your interest in PhD is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q33_A', 'BSC_CHEM_Y3_Q33', 'A', 'Very high - definitely want PhD', 1),
('BSC_CHEM_Y3_Q33_B', 'BSC_CHEM_Y3_Q33', 'B', 'Conditional - if I get good institute', 2),
('BSC_CHEM_Y3_Q33_C', 'BSC_CHEM_Y3_Q33', 'C', 'Uncertain - not sure', 3),
('BSC_CHEM_Y3_Q33_D', 'BSC_CHEM_Y3_Q33', 'D', 'Low - don''t want PhD', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Industry job interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q34', 'academic', 'BSC_CHEM', 3, 'Research vs Industry', 'Your interest in industry jobs is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q34_A', 'BSC_CHEM_Y3_Q34', 'A', 'High - want to work in industry', 1),
('BSC_CHEM_Y3_Q34_B', 'BSC_CHEM_Y3_Q34', 'B', 'Medium - open to industry jobs', 2),
('BSC_CHEM_Y3_Q34_C', 'BSC_CHEM_Y3_Q34', 'C', 'Low - prefer research/academic', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Preferred work environment
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q35', 'academic', 'BSC_CHEM', 3, 'Research vs Industry', 'Your preferred work environment is:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q35_A', 'BSC_CHEM_Y3_Q35', 'A', 'Academic - university/research institute', 1),
('BSC_CHEM_Y3_Q35_B', 'BSC_CHEM_Y3_Q35', 'B', 'Industry R&D - company research lab', 2),
('BSC_CHEM_Y3_Q35_C', 'BSC_CHEM_Y3_Q35', 'C', 'Pharma - pharmaceutical company', 3),
('BSC_CHEM_Y3_Q35_D', 'BSC_CHEM_Y3_Q35', 'D', 'Teaching - school/college', 4),
('BSC_CHEM_Y3_Q35_E', 'BSC_CHEM_Y3_Q35', 'E', 'Unclear - still exploring', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Research vs Industry alignment
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q36', 'academic', 'BSC_CHEM', 3, 'Research vs Industry', 'Research vs Industry - which aligns more with you?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q36_A', 'BSC_CHEM_Y3_Q36', 'A', 'Strongly research-oriented', 1),
('BSC_CHEM_Y3_Q36_B', 'BSC_CHEM_Y3_Q36', 'B', 'Leaning towards research', 2),
('BSC_CHEM_Y3_Q36_C', 'BSC_CHEM_Y3_Q36', 'C', 'Leaning towards industry', 3),
('BSC_CHEM_Y3_Q36_D', 'BSC_CHEM_Y3_Q36', 'D', 'Strongly industry-oriented', 4),
('BSC_CHEM_Y3_Q36_E', 'BSC_CHEM_Y3_Q36', 'E', 'Unclear - need to explore both', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =====================================================

-- Q37: Location flexibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q37', NULL, 'BSC_CHEM', 3, 'Geographic Mobility', 'How flexible are you about location?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q37_A', 'BSC_CHEM_Y3_Q37', 'A', 'Very flexible - can move anywhere', 1),
('BSC_CHEM_Y3_Q37_B', 'BSC_CHEM_Y3_Q37', 'B', 'Flexible - open to major cities', 2),
('BSC_CHEM_Y3_Q37_C', 'BSC_CHEM_Y3_Q37', 'C', 'Somewhat flexible - prefer certain regions', 3),
('BSC_CHEM_Y3_Q37_D', 'BSC_CHEM_Y3_Q37', 'D', 'Not flexible - need to stay in current city', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Metro necessity
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q38', NULL, 'BSC_CHEM', 3, 'Geographic Mobility', 'Do you need to be in a metro city?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q38_A', 'BSC_CHEM_Y3_Q38', 'A', 'Yes, must be in metro', 1),
('BSC_CHEM_Y3_Q38_B', 'BSC_CHEM_Y3_Q38', 'B', 'Prefer metro but flexible', 2),
('BSC_CHEM_Y3_Q38_C', 'BSC_CHEM_Y3_Q38', 'C', 'Not necessary - okay with smaller cities', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Location constraints
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q39', NULL, 'BSC_CHEM', 3, 'Geographic Mobility', 'What are your location constraints?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q39_A', 'BSC_CHEM_Y3_Q39', 'A', 'None - can move anywhere', 1),
('BSC_CHEM_Y3_Q39_B', 'BSC_CHEM_Y3_Q39', 'B', 'Low - some preferences', 2),
('BSC_CHEM_Y3_Q39_C', 'BSC_CHEM_Y3_Q39', 'C', 'High - must stay in specific city/region', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Multi-select (up to 3) - City preferences
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q40', NULL, 'BSC_CHEM', 3, 'Geographic Mobility', 'Which cities would you prefer for your career? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q40_A', 'BSC_CHEM_Y3_Q40', 'A', 'Mumbai', 1),
('BSC_CHEM_Y3_Q40_B', 'BSC_CHEM_Y3_Q40', 'B', 'Delhi', 2),
('BSC_CHEM_Y3_Q40_C', 'BSC_CHEM_Y3_Q40', 'C', 'Bangalore', 3),
('BSC_CHEM_Y3_Q40_D', 'BSC_CHEM_Y3_Q40', 'D', 'Hyderabad', 4),
('BSC_CHEM_Y3_Q40_E', 'BSC_CHEM_Y3_Q40', 'E', 'Pune', 5),
('BSC_CHEM_Y3_Q40_F', 'BSC_CHEM_Y3_Q40', 'F', 'Chennai', 6),
('BSC_CHEM_Y3_Q40_G', 'BSC_CHEM_Y3_Q40', 'G', 'Kolkata', 7),
('BSC_CHEM_Y3_Q40_H', 'BSC_CHEM_Y3_Q40', 'H', 'Flexible - any city', 8)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 8: DECISION ANXIETY & PRESSURE (Q41-Q45)
-- =====================================================

-- Q41: Decision clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q41', NULL, 'BSC_CHEM', 3, 'Decision Anxiety', 'How clear are you about your next steps?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q41_A', 'BSC_CHEM_Y3_Q41', 'A', 'Very clear - know exactly what to do', 1),
('BSC_CHEM_Y3_Q41_B', 'BSC_CHEM_Y3_Q41', 'B', 'Somewhat clear - have a plan', 2),
('BSC_CHEM_Y3_Q41_C', 'BSC_CHEM_Y3_Q41', 'C', 'Not clear - need more guidance', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Time pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q42', NULL, 'BSC_CHEM', 3, 'Decision Anxiety', 'What''s your time pressure level?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q42_A', 'BSC_CHEM_Y3_Q42', 'A', 'Low - have time to decide', 1),
('BSC_CHEM_Y3_Q42_B', 'BSC_CHEM_Y3_Q42', 'B', 'Medium - need to decide soon', 2),
('BSC_CHEM_Y3_Q42_C', 'BSC_CHEM_Y3_Q42', 'C', 'High - urgent decision needed', 3),
('BSC_CHEM_Y3_Q42_D', 'BSC_CHEM_Y3_Q42', 'D', 'Very high - must decide immediately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Decision paralysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q43', NULL, 'BSC_CHEM', 3, 'Decision Anxiety', 'Do you experience decision paralysis?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q43_A', 'BSC_CHEM_Y3_Q43', 'A', 'Low - can make decisions easily', 1),
('BSC_CHEM_Y3_Q43_B', 'BSC_CHEM_Y3_Q43', 'B', 'Medium - sometimes struggle', 2),
('BSC_CHEM_Y3_Q43_C', 'BSC_CHEM_Y3_Q43', 'C', 'High - often paralyzed by choices', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Support system
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q44', NULL, 'BSC_CHEM', 3, 'Decision Anxiety', 'How strong is your support system?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q44_A', 'BSC_CHEM_Y3_Q44', 'A', 'Strong - family/friends support me', 1),
('BSC_CHEM_Y3_Q44_B', 'BSC_CHEM_Y3_Q44', 'B', 'Medium - some support available', 2),
('BSC_CHEM_Y3_Q44_C', 'BSC_CHEM_Y3_Q44', 'C', 'Weak - limited support', 3)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Multi-select (up to 2) - Biggest worries
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y3_Q45', NULL, 'BSC_CHEM', 3, 'Decision Anxiety', 'What are your biggest worries right now? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y3_Q45_A', 'BSC_CHEM_Y3_Q45', 'A', 'Exam failure', 1),
('BSC_CHEM_Y3_Q45_B', 'BSC_CHEM_Y3_Q45', 'B', 'Financial constraints', 2),
('BSC_CHEM_Y3_Q45_C', 'BSC_CHEM_Y3_Q45', 'C', 'Wrong career choice', 3),
('BSC_CHEM_Y3_Q45_D', 'BSC_CHEM_Y3_Q45', 'D', 'Wasting time', 4),
('BSC_CHEM_Y3_Q45_E', 'BSC_CHEM_Y3_Q45', 'E', 'Family pressure', 5),
('BSC_CHEM_Y3_Q45_F', 'BSC_CHEM_Y3_Q45', 'F', 'Comparison with peers', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;




