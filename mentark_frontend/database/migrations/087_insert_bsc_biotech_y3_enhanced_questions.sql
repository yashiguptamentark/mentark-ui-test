-- =====================================================
-- MIGRATION 087: Insert B.Sc Biotechnology Year 3 Enhanced Questions
-- B.Sc Biotechnology Year 3 - 50 Questions (Q1-Q50)
-- Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
-- =====================================================
-- 
-- This migration replaces the existing generic Y3 questions with Year 3-specific questions.
-- 
-- IMPORTANT:
-- - Q1-Q7: Specialization & Research Direction
-- - Q8-Q13: Competitive Exam Readiness
-- - Q14-Q18: Financial Reality & Constraints
-- - Q19-Q24: Career Commitment & Identity
-- - Q25-Q30: Application Readiness
-- - Q31-Q36: Research vs Industry Clarity
-- - Q37-Q40: Geographic & Mobility
-- - Q41-Q50: Decision Anxiety & Pressure
-- - Year = 3 for all questions
-- - Branch = 'BSC' for all questions
-- - Multi-select questions: Q1, Q8, Q25, Q29, Q36, Q39, Q42
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOTECHNOLOGY YEAR 3 QUESTIONS
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y3_Q%' AND branch = 'BSC' AND year = 3;

-- =====================================================
-- SECTION 1: SPECIALIZATION & RESEARCH DIRECTION (Q1-Q7)
-- =====================================================

-- Q1: Preferred biotechnology specialization areas (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q1', NULL, 'BSC', 3, 'Specialization & Research Direction', 'Which biotechnology specialization areas interest you most? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q1_A', 'BSC_BIO_Y3_Q1', 'A', 'Molecular Biology & Genetics', 1),
('BSC_BIO_Y3_Q1_B', 'BSC_BIO_Y3_Q1', 'B', 'Biochemistry & Enzymology', 2),
('BSC_BIO_Y3_Q1_C', 'BSC_BIO_Y3_Q1', 'C', 'Microbiology & Fermentation', 3),
('BSC_BIO_Y3_Q1_D', 'BSC_BIO_Y3_Q1', 'D', 'Applied Biotechnology (Pharma/Agriculture)', 4),
('BSC_BIO_Y3_Q1_E', 'BSC_BIO_Y3_Q1', 'E', 'Bioinformatics & Computational Biology', 5),
('BSC_BIO_Y3_Q1_F', 'BSC_BIO_Y3_Q1', 'F', 'Environmental Biotechnology', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Research vs industry clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q2', NULL, 'BSC', 3, 'Specialization & Research Direction', 'When you think about your career path, you are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q2_A', 'BSC_BIO_Y3_Q2', 'A', 'Very clear about research path (PhD, academia)', 1),
('BSC_BIO_Y3_Q2_B', 'BSC_BIO_Y3_Q2', 'B', 'Leaning towards research but open to industry', 2),
('BSC_BIO_Y3_Q2_C', 'BSC_BIO_Y3_Q2', 'C', 'Leaning towards industry but open to research', 3),
('BSC_BIO_Y3_Q2_D', 'BSC_BIO_Y3_Q2', 'D', 'Very clear about industry path (jobs, startups)', 4),
('BSC_BIO_Y3_Q2_E', 'BSC_BIO_Y3_Q2', 'E', 'Unclear or exploring both', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: PhD interest level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q3', NULL, 'BSC', 3, 'Specialization & Research Direction', 'How interested are you in pursuing a PhD?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q3_A', 'BSC_BIO_Y3_Q3', 'A', 'Very interested, actively planning', 1),
('BSC_BIO_Y3_Q3_B', 'BSC_BIO_Y3_Q3', 'B', 'Interested, considering it', 2),
('BSC_BIO_Y3_Q3_C', 'BSC_BIO_Y3_Q3', 'C', 'Uncertain, depends on circumstances', 3),
('BSC_BIO_Y3_Q3_D', 'BSC_BIO_Y3_Q3', 'D', 'Not interested, prefer other paths', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Subject fatigue/energy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q4', NULL, 'BSC', 3, 'Specialization & Research Direction', 'How do you feel about biotechnology subjects now compared to Year 1?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q4_A', 'BSC_BIO_Y3_Q4', 'A', 'More energized and interested', 1),
('BSC_BIO_Y3_Q4_B', 'BSC_BIO_Y3_Q4', 'B', 'Similar level of interest', 2),
('BSC_BIO_Y3_Q4_C', 'BSC_BIO_Y3_Q4', 'C', 'Somewhat fatigued but still engaged', 3),
('BSC_BIO_Y3_Q4_D', 'BSC_BIO_Y3_Q4', 'D', 'Feeling tired or disengaged', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Biotechnology identity strength
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q5', NULL, 'BSC', 3, 'Specialization & Research Direction', 'How strongly do you identify as a biotechnology student?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q5_A', 'BSC_BIO_Y3_Q5', 'A', 'Very strongly, it''s a core part of my identity', 1),
('BSC_BIO_Y3_Q5_B', 'BSC_BIO_Y3_Q5', 'B', 'Moderately, I enjoy it', 2),
('BSC_BIO_Y3_Q5_C', 'BSC_BIO_Y3_Q5', 'C', 'Somewhat, it''s just my degree', 3),
('BSC_BIO_Y3_Q5_D', 'BSC_BIO_Y3_Q5', 'D', 'Not strongly, considering other paths', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Research project experience depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q6', NULL, 'BSC', 3, 'Specialization & Research Direction', 'What is your research project experience?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q6_A', 'BSC_BIO_Y3_Q6', 'A', 'Active research project with professor', 1),
('BSC_BIO_Y3_Q6_B', 'BSC_BIO_Y3_Q6', 'B', 'Completed research project(s)', 2),
('BSC_BIO_Y3_Q6_C', 'BSC_BIO_Y3_Q6', 'C', 'Some exposure, no active project', 3),
('BSC_BIO_Y3_Q6_D', 'BSC_BIO_Y3_Q6', 'D', 'No research experience yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Industry application interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q7', NULL, 'BSC', 3, 'Specialization & Research Direction', 'How interested are you in industry applications of biotechnology?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q7_A', 'BSC_BIO_Y3_Q7', 'A', 'Very interested, actively exploring', 1),
('BSC_BIO_Y3_Q7_B', 'BSC_BIO_Y3_Q7', 'B', 'Interested, considering industry roles', 2),
('BSC_BIO_Y3_Q7_C', 'BSC_BIO_Y3_Q7', 'C', 'Moderately interested', 3),
('BSC_BIO_Y3_Q7_D', 'BSC_BIO_Y3_Q7', 'D', 'Not very interested, prefer research', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q8-Q13)
-- =====================================================

-- Q8: GATE Biotechnology preparation status (Multi-select if considering multiple exams)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q8', NULL, 'BSC', 3, 'Competitive Exam Readiness', 'What is your GATE Biotechnology preparation status?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q8_A', 'BSC_BIO_Y3_Q8', 'A', 'Started early, well-prepared', 1),
('BSC_BIO_Y3_Q8_B', 'BSC_BIO_Y3_Q8', 'B', 'Started recently, building momentum', 2),
('BSC_BIO_Y3_Q8_C', 'BSC_BIO_Y3_Q8', 'C', 'Just started, catching up', 3),
('BSC_BIO_Y3_Q8_D', 'BSC_BIO_Y3_Q8', 'D', 'Not started yet, planning to', 4),
('BSC_BIO_Y3_Q8_E', 'BSC_BIO_Y3_Q8', 'E', 'Not considering GATE', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: CSIR-NET Life Sciences preparation status
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q9', NULL, 'BSC', 3, 'Competitive Exam Readiness', 'What is your CSIR-NET Life Sciences preparation status?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q9_A', 'BSC_BIO_Y3_Q9', 'A', 'Started early, well-prepared', 1),
('BSC_BIO_Y3_Q9_B', 'BSC_BIO_Y3_Q9', 'B', 'Started recently, building momentum', 2),
('BSC_BIO_Y3_Q9_C', 'BSC_BIO_Y3_Q9', 'C', 'Just started, catching up', 3),
('BSC_BIO_Y3_Q9_D', 'BSC_BIO_Y3_Q9', 'D', 'Not started yet, planning to', 4),
('BSC_BIO_Y3_Q9_E', 'BSC_BIO_Y3_Q9', 'E', 'Not considering CSIR-NET', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Exam confidence level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q10', NULL, 'BSC', 3, 'Competitive Exam Readiness', 'How confident are you about performing well in competitive exams?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q10_A', 'BSC_BIO_Y3_Q10', 'A', 'Very confident, top-tier performance expected', 1),
('BSC_BIO_Y3_Q10_B', 'BSC_BIO_Y3_Q10', 'B', 'Confident, good performance expected', 2),
('BSC_BIO_Y3_Q10_C', 'BSC_BIO_Y3_Q10', 'C', 'Moderately confident, average performance', 3),
('BSC_BIO_Y3_Q10_D', 'BSC_BIO_Y3_Q10', 'D', 'Not very confident, uncertain', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: Mock test performance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q11', NULL, 'BSC', 3, 'Competitive Exam Readiness', 'How has your performance been in mock tests?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q11_A', 'BSC_BIO_Y3_Q11', 'A', 'Top percentile consistently', 1),
('BSC_BIO_Y3_Q11_B', 'BSC_BIO_Y3_Q11', 'B', 'Above average, improving', 2),
('BSC_BIO_Y3_Q11_C', 'BSC_BIO_Y3_Q11', 'C', 'Average, needs improvement', 3),
('BSC_BIO_Y3_Q11_D', 'BSC_BIO_Y3_Q11', 'D', 'Below average or not taken mocks', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Exam preparation intensity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q12', NULL, 'BSC', 3, 'Competitive Exam Readiness', 'How intense is your exam preparation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q12_A', 'BSC_BIO_Y3_Q12', 'A', 'Very intense, daily dedicated hours', 1),
('BSC_BIO_Y3_Q12_B', 'BSC_BIO_Y3_Q12', 'B', 'Moderate, regular study schedule', 2),
('BSC_BIO_Y3_Q12_C', 'BSC_BIO_Y3_Q12', 'C', 'Light, occasional preparation', 3),
('BSC_BIO_Y3_Q12_D', 'BSC_BIO_Y3_Q12', 'D', 'Not preparing or low priority', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Exam retry willingness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q13', NULL, 'BSC', 3, 'Competitive Exam Readiness', 'If you don''t perform well in exams, would you retry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q13_A', 'BSC_BIO_Y3_Q13', 'A', 'Definitely, will retry next year', 1),
('BSC_BIO_Y3_Q13_B', 'BSC_BIO_Y3_Q13', 'B', 'Probably, if circumstances allow', 2),
('BSC_BIO_Y3_Q13_C', 'BSC_BIO_Y3_Q13', 'C', 'Uncertain, depends on results', 3),
('BSC_BIO_Y3_Q13_D', 'BSC_BIO_Y3_Q13', 'D', 'No, will explore other options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q14-Q18)
-- =====================================================

-- Q14: Postgraduate financial support level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q14', NULL, 'BSC', 3, 'Financial Reality & Constraints', 'What level of financial support do you have for postgraduate studies?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q14_A', 'BSC_BIO_Y3_Q14', 'A', 'High support, no financial concerns', 1),
('BSC_BIO_Y3_Q14_B', 'BSC_BIO_Y3_Q14', 'B', 'Moderate support, manageable', 2),
('BSC_BIO_Y3_Q14_C', 'BSC_BIO_Y3_Q14', 'C', 'Low support, will need loans/stipends', 3),
('BSC_BIO_Y3_Q14_D', 'BSC_BIO_Y3_Q14', 'D', 'No support, significant financial constraints', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Loan burden assessment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q15', NULL, 'BSC', 3, 'Financial Reality & Constraints', 'If you need to take loans for higher studies, how do you feel about it?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q15_A', 'BSC_BIO_Y3_Q15', 'A', 'Comfortable, manageable burden', 1),
('BSC_BIO_Y3_Q15_B', 'BSC_BIO_Y3_Q15', 'B', 'Acceptable, will manage', 2),
('BSC_BIO_Y3_Q15_C', 'BSC_BIO_Y3_Q15', 'C', 'Worried, significant burden', 3),
('BSC_BIO_Y3_Q15_D', 'BSC_BIO_Y3_Q15', 'D', 'Not willing, prefer alternatives', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Income urgency level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q16', NULL, 'BSC', 3, 'Financial Reality & Constraints', 'How urgent is it for you to start earning?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q16_A', 'BSC_BIO_Y3_Q16', 'A', 'Very urgent, need income soon', 1),
('BSC_BIO_Y3_Q16_B', 'BSC_BIO_Y3_Q16', 'B', 'Somewhat urgent, prefer earning', 2),
('BSC_BIO_Y3_Q16_C', 'BSC_BIO_Y3_Q16', 'C', 'Moderate, can wait for better opportunities', 3),
('BSC_BIO_Y3_Q16_D', 'BSC_BIO_Y3_Q16', 'D', 'Not urgent, can pursue higher studies', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Family financial pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q17', NULL, 'BSC', 3, 'Financial Reality & Constraints', 'How much financial pressure do you feel from family?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q17_A', 'BSC_BIO_Y3_Q17', 'A', 'Very high pressure to earn', 1),
('BSC_BIO_Y3_Q17_B', 'BSC_BIO_Y3_Q17', 'B', 'Moderate pressure', 2),
('BSC_BIO_Y3_Q17_C', 'BSC_BIO_Y3_Q17', 'C', 'Low pressure, supportive', 3),
('BSC_BIO_Y3_Q17_D', 'BSC_BIO_Y3_Q17', 'D', 'No pressure, full support', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Financial risk tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q18', NULL, 'BSC', 3, 'Financial Reality & Constraints', 'How willing are you to take financial risks for career growth?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q18_A', 'BSC_BIO_Y3_Q18', 'A', 'Very willing, high risk tolerance', 1),
('BSC_BIO_Y3_Q18_B', 'BSC_BIO_Y3_Q18', 'B', 'Moderately willing', 2),
('BSC_BIO_Y3_Q18_C', 'BSC_BIO_Y3_Q18', 'C', 'Low willingness, prefer stability', 3),
('BSC_BIO_Y3_Q18_D', 'BSC_BIO_Y3_Q18', 'D', 'Not willing, need financial security', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- =====================================================

-- Q19: Biotechnology commitment level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q19', NULL, 'BSC', 3, 'Career Commitment & Identity', 'How committed are you to continuing in biotechnology?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q19_A', 'BSC_BIO_Y3_Q19', 'A', 'Very committed, long-term path', 1),
('BSC_BIO_Y3_Q19_B', 'BSC_BIO_Y3_Q19', 'B', 'Committed, but open to related fields', 2),
('BSC_BIO_Y3_Q19_C', 'BSC_BIO_Y3_Q19', 'C', 'Conditionally committed, depends on opportunities', 3),
('BSC_BIO_Y3_Q19_D', 'BSC_BIO_Y3_Q19', 'D', 'Low commitment, exploring other paths', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Pivot openness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q20', NULL, 'BSC', 3, 'Career Commitment & Identity', 'How open are you to pivoting to other fields?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q20_A', 'BSC_BIO_Y3_Q20', 'A', 'Very open, actively exploring', 1),
('BSC_BIO_Y3_Q20_B', 'BSC_BIO_Y3_Q20', 'B', 'Open to related fields (Data Science, Tech)', 2),
('BSC_BIO_Y3_Q20_C', 'BSC_BIO_Y3_Q20', 'C', 'Somewhat open, if opportunities arise', 3),
('BSC_BIO_Y3_Q20_D', 'BSC_BIO_Y3_Q20', 'D', 'Not open, committed to biotechnology', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Degree alignment satisfaction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q21', NULL, 'BSC', 3, 'Career Commitment & Identity', 'How well does your biotechnology degree align with your career goals?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q21_A', 'BSC_BIO_Y3_Q21', 'A', 'Very well aligned', 1),
('BSC_BIO_Y3_Q21_B', 'BSC_BIO_Y3_Q21', 'B', 'Moderately aligned', 2),
('BSC_BIO_Y3_Q21_C', 'BSC_BIO_Y3_Q21', 'C', 'Somewhat misaligned', 3),
('BSC_BIO_Y3_Q21_D', 'BSC_BIO_Y3_Q21', 'D', 'Not aligned, considering other paths', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Biotechnology identity pride
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q22', NULL, 'BSC', 3, 'Career Commitment & Identity', 'How proud are you of being a biotechnology student?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q22_A', 'BSC_BIO_Y3_Q22', 'A', 'Very proud, it''s meaningful', 1),
('BSC_BIO_Y3_Q22_B', 'BSC_BIO_Y3_Q22', 'B', 'Moderately proud', 2),
('BSC_BIO_Y3_Q22_C', 'BSC_BIO_Y3_Q22', 'C', 'Somewhat proud', 3),
('BSC_BIO_Y3_Q22_D', 'BSC_BIO_Y3_Q22', 'D', 'Not particularly proud', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Long-term career vision clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q23', NULL, 'BSC', 3, 'Career Commitment & Identity', 'How clear is your long-term career vision?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q23_A', 'BSC_BIO_Y3_Q23', 'A', 'Very clear, specific goals', 1),
('BSC_BIO_Y3_Q23_B', 'BSC_BIO_Y3_Q23', 'B', 'Somewhat clear, general direction', 2),
('BSC_BIO_Y3_Q23_C', 'BSC_BIO_Y3_Q23', 'C', 'Unclear, exploring options', 3),
('BSC_BIO_Y3_Q23_D', 'BSC_BIO_Y3_Q23', 'D', 'Not clear, uncertain', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Commitment level to biotechnology path
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q24', NULL, 'BSC', 3, 'Career Commitment & Identity', 'Overall, how committed are you to the biotechnology career path?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q24_A', 'BSC_BIO_Y3_Q24', 'A', 'Very committed, all-in', 1),
('BSC_BIO_Y3_Q24_B', 'BSC_BIO_Y3_Q24', 'B', 'Committed, but flexible', 2),
('BSC_BIO_Y3_Q24_C', 'BSC_BIO_Y3_Q24', 'C', 'Moderately committed', 3),
('BSC_BIO_Y3_Q24_D', 'BSC_BIO_Y3_Q24', 'D', 'Low commitment, exploring', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- =====================================================

-- Q25: Portfolio/project strength (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q25', NULL, 'BSC', 3, 'Application Readiness', 'What types of projects do you have in your portfolio? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q25_A', 'BSC_BIO_Y3_Q25', 'A', 'Research projects with publications', 1),
('BSC_BIO_Y3_Q25_B', 'BSC_BIO_Y3_Q25', 'B', 'Lab/experimental projects', 2),
('BSC_BIO_Y3_Q25_C', 'BSC_BIO_Y3_Q25', 'C', 'Bioinformatics/computational projects', 3),
('BSC_BIO_Y3_Q25_D', 'BSC_BIO_Y3_Q25', 'D', 'Industry/internship projects', 4),
('BSC_BIO_Y3_Q25_E', 'BSC_BIO_Y3_Q25', 'E', 'Academic coursework projects', 5),
('BSC_BIO_Y3_Q25_F', 'BSC_BIO_Y3_Q25', 'F', 'No significant projects yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Coding/programming proficiency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q26', NULL, 'BSC', 3, 'Application Readiness', 'What is your coding/programming proficiency?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q26_A', 'BSC_BIO_Y3_Q26', 'A', 'High proficiency, comfortable coding', 1),
('BSC_BIO_Y3_Q26_B', 'BSC_BIO_Y3_Q26', 'B', 'Moderate proficiency, basic skills', 2),
('BSC_BIO_Y3_Q26_C', 'BSC_BIO_Y3_Q26', 'C', 'Low proficiency, beginner level', 3),
('BSC_BIO_Y3_Q26_D', 'BSC_BIO_Y3_Q26', 'D', 'No coding experience', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Internship experience status
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q27', NULL, 'BSC', 3, 'Application Readiness', 'What is your internship experience?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q27_A', 'BSC_BIO_Y3_Q27', 'A', 'Completed multiple internships', 1),
('BSC_BIO_Y3_Q27_B', 'BSC_BIO_Y3_Q27', 'B', 'Completed one internship', 2),
('BSC_BIO_Y3_Q27_C', 'BSC_BIO_Y3_Q27', 'C', 'Currently interning or applying', 3),
('BSC_BIO_Y3_Q27_D', 'BSC_BIO_Y3_Q27', 'D', 'No internship experience', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Research experience depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q28', NULL, 'BSC', 3, 'Application Readiness', 'How deep is your research experience?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q28_A', 'BSC_BIO_Y3_Q28', 'A', 'Deep, active research with publications', 1),
('BSC_BIO_Y3_Q28_B', 'BSC_BIO_Y3_Q28', 'B', 'Moderate, research projects completed', 2),
('BSC_BIO_Y3_Q28_C', 'BSC_BIO_Y3_Q28', 'C', 'Some exposure, limited depth', 3),
('BSC_BIO_Y3_Q28_D', 'BSC_BIO_Y3_Q28', 'D', 'No research experience', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Skill building activities (Multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q29', NULL, 'BSC', 3, 'Application Readiness', 'What skill-building activities are you engaged in? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q29_A', 'BSC_BIO_Y3_Q29', 'A', 'Learning programming/bioinformatics', 1),
('BSC_BIO_Y3_Q29_B', 'BSC_BIO_Y3_Q29', 'B', 'Building portfolio projects', 2),
('BSC_BIO_Y3_Q29_C', 'BSC_BIO_Y3_Q29', 'C', 'Taking online courses', 3),
('BSC_BIO_Y3_Q29_D', 'BSC_BIO_Y3_Q29', 'D', 'Participating in competitions/hackathons', 4),
('BSC_BIO_Y3_Q29_E', 'BSC_BIO_Y3_Q29', 'E', 'Networking and industry connections', 5),
('BSC_BIO_Y3_Q29_F', 'BSC_BIO_Y3_Q29', 'F', 'Not actively building skills', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Application readiness self-assessment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q30', NULL, 'BSC', 3, 'Application Readiness', 'How ready do you feel for applications (jobs/higher studies)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q30_A', 'BSC_BIO_Y3_Q30', 'A', 'Very ready, well-prepared', 1),
('BSC_BIO_Y3_Q30_B', 'BSC_BIO_Y3_Q30', 'B', 'Moderately ready, building up', 2),
('BSC_BIO_Y3_Q30_C', 'BSC_BIO_Y3_Q30', 'C', 'Not very ready, need more preparation', 3),
('BSC_BIO_Y3_Q30_D', 'BSC_BIO_Y3_Q30', 'D', 'Not ready, significant gaps', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- =====================================================

-- Q31: Research interest intensity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q31', NULL, 'BSC', 3, 'Research vs Industry Clarity', 'How intense is your interest in research?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q31_A', 'BSC_BIO_Y3_Q31', 'A', 'Very high, passionate about research', 1),
('BSC_BIO_Y3_Q31_B', 'BSC_BIO_Y3_Q31', 'B', 'High, strong interest', 2),
('BSC_BIO_Y3_Q31_C', 'BSC_BIO_Y3_Q31', 'C', 'Moderate interest', 3),
('BSC_BIO_Y3_Q31_D', 'BSC_BIO_Y3_Q31', 'D', 'Low interest, prefer other paths', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Industry job interest level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q32', NULL, 'BSC', 3, 'Research vs Industry Clarity', 'How interested are you in industry jobs?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q32_A', 'BSC_BIO_Y3_Q32', 'A', 'Very interested, actively pursuing', 1),
('BSC_BIO_Y3_Q32_B', 'BSC_BIO_Y3_Q32', 'B', 'Interested, considering industry', 2),
('BSC_BIO_Y3_Q32_C', 'BSC_BIO_Y3_Q32', 'C', 'Moderately interested', 3),
('BSC_BIO_Y3_Q32_D', 'BSC_BIO_Y3_Q32', 'D', 'Not very interested, prefer research', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: PhD interest clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q33', NULL, 'BSC', 3, 'Research vs Industry Clarity', 'How clear are you about pursuing a PhD?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q33_A', 'BSC_BIO_Y3_Q33', 'A', 'Very clear, definitely pursuing', 1),
('BSC_BIO_Y3_Q33_B', 'BSC_BIO_Y3_Q33', 'B', 'Conditional, depends on opportunities', 2),
('BSC_BIO_Y3_Q33_C', 'BSC_BIO_Y3_Q33', 'C', 'Uncertain, exploring', 3),
('BSC_BIO_Y3_Q33_D', 'BSC_BIO_Y3_Q33', 'D', 'Not interested in PhD', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Industry job interest strength
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q34', NULL, 'BSC', 3, 'Research vs Industry Clarity', 'How strong is your interest in industry jobs?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q34_A', 'BSC_BIO_Y3_Q34', 'A', 'Very strong, primary goal', 1),
('BSC_BIO_Y3_Q34_B', 'BSC_BIO_Y3_Q34', 'B', 'Strong, actively considering', 2),
('BSC_BIO_Y3_Q34_C', 'BSC_BIO_Y3_Q34', 'C', 'Moderate, open to it', 3),
('BSC_BIO_Y3_Q34_D', 'BSC_BIO_Y3_Q34', 'D', 'Weak, prefer research', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Research vs industry preference clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q35', NULL, 'BSC', 3, 'Research vs Industry Clarity', 'How clear is your preference between research and industry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q35_A', 'BSC_BIO_Y3_Q35', 'A', 'Very clear, strongly prefer research', 1),
('BSC_BIO_Y3_Q35_B', 'BSC_BIO_Y3_Q35', 'B', 'Clear, leaning towards research', 2),
('BSC_BIO_Y3_Q35_C', 'BSC_BIO_Y3_Q35', 'C', 'Clear, leaning towards industry', 3),
('BSC_BIO_Y3_Q35_D', 'BSC_BIO_Y3_Q35', 'D', 'Very clear, strongly prefer industry', 4),
('BSC_BIO_Y3_Q35_E', 'BSC_BIO_Y3_Q35', 'E', 'Unclear, exploring both', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Preferred work environment (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q36', NULL, 'BSC', 3, 'Research vs Industry Clarity', 'What work environments do you prefer? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q36_A', 'BSC_BIO_Y3_Q36', 'A', 'Academic research labs', 1),
('BSC_BIO_Y3_Q36_B', 'BSC_BIO_Y3_Q36', 'B', 'Industry R&D labs', 2),
('BSC_BIO_Y3_Q36_C', 'BSC_BIO_Y3_Q36', 'C', 'Tech/biotech startups', 3),
('BSC_BIO_Y3_Q36_D', 'BSC_BIO_Y3_Q36', 'D', 'Teaching/education', 4),
('BSC_BIO_Y3_Q36_E', 'BSC_BIO_Y3_Q36', 'E', 'Unclear or flexible', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- =====================================================

-- Q37: Geographic mobility level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q37', NULL, 'BSC', 3, 'Geographic & Mobility', 'How willing are you to relocate for opportunities?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q37_A', 'BSC_BIO_Y3_Q37', 'A', 'Very willing, anywhere in India/abroad', 1),
('BSC_BIO_Y3_Q37_B', 'BSC_BIO_Y3_Q37', 'B', 'Willing, prefer certain regions', 2),
('BSC_BIO_Y3_Q37_C', 'BSC_BIO_Y3_Q37', 'C', 'Moderate willingness, limited mobility', 3),
('BSC_BIO_Y3_Q37_D', 'BSC_BIO_Y3_Q37', 'D', 'Low willingness, prefer staying local', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Metro city necessity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q38', NULL, 'BSC', 3, 'Geographic & Mobility', 'How necessary is it for you to be in a metro city?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q38_A', 'BSC_BIO_Y3_Q38', 'A', 'Very necessary, must be in metro', 1),
('BSC_BIO_Y3_Q38_B', 'BSC_BIO_Y3_Q38', 'B', 'Preferable, but flexible', 2),
('BSC_BIO_Y3_Q38_C', 'BSC_BIO_Y3_Q38', 'C', 'Not necessary, open to any location', 3),
('BSC_BIO_Y3_Q38_D', 'BSC_BIO_Y3_Q38', 'D', 'Prefer non-metro cities', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Preferred cities (Multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q39', NULL, 'BSC', 3, 'Geographic & Mobility', 'Which cities would you prefer to work/study in? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q39_A', 'BSC_BIO_Y3_Q39', 'A', 'Mumbai', 1),
('BSC_BIO_Y3_Q39_B', 'BSC_BIO_Y3_Q39', 'B', 'Delhi/NCR', 2),
('BSC_BIO_Y3_Q39_C', 'BSC_BIO_Y3_Q39', 'C', 'Bangalore', 3),
('BSC_BIO_Y3_Q39_D', 'BSC_BIO_Y3_Q39', 'D', 'Hyderabad', 4),
('BSC_BIO_Y3_Q39_E', 'BSC_BIO_Y3_Q39', 'E', 'Pune', 5),
('BSC_BIO_Y3_Q39_F', 'BSC_BIO_Y3_Q39', 'F', 'Chennai', 6),
('BSC_BIO_Y3_Q39_G', 'BSC_BIO_Y3_Q39', 'G', 'Kolkata', 7),
('BSC_BIO_Y3_Q39_H', 'BSC_BIO_Y3_Q39', 'H', 'Flexible, any city', 8)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Location constraints
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q40', NULL, 'BSC', 3, 'Geographic & Mobility', 'Do you have any location constraints?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q40_A', 'BSC_BIO_Y3_Q40', 'A', 'No constraints, fully flexible', 1),
('BSC_BIO_Y3_Q40_B', 'BSC_BIO_Y3_Q40', 'B', 'Low constraints, some preferences', 2),
('BSC_BIO_Y3_Q40_C', 'BSC_BIO_Y3_Q40', 'C', 'Moderate constraints, limited options', 3),
('BSC_BIO_Y3_Q40_D', 'BSC_BIO_Y3_Q40', 'D', 'High constraints, must stay local', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 8: DECISION ANXIETY & PRESSURE (Q41-Q50)
-- =====================================================

-- Q41: Decision clarity level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q41', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How clear are you about your post-graduation decisions?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q41_A', 'BSC_BIO_Y3_Q41', 'A', 'Very clear, confident decisions', 1),
('BSC_BIO_Y3_Q41_B', 'BSC_BIO_Y3_Q41', 'B', 'Somewhat clear, general direction', 2),
('BSC_BIO_Y3_Q41_C', 'BSC_BIO_Y3_Q41', 'C', 'Unclear, still exploring', 3),
('BSC_BIO_Y3_Q41_D', 'BSC_BIO_Y3_Q41', 'D', 'Very unclear, decision paralysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Primary worries (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q42', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'What are your primary worries right now? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q42_A', 'BSC_BIO_Y3_Q42', 'A', 'Exam failure', 1),
('BSC_BIO_Y3_Q42_B', 'BSC_BIO_Y3_Q42', 'B', 'Financial constraints', 2),
('BSC_BIO_Y3_Q42_C', 'BSC_BIO_Y3_Q42', 'C', 'Making wrong career choice', 3),
('BSC_BIO_Y3_Q42_D', 'BSC_BIO_Y3_Q42', 'D', 'Wasting time', 4),
('BSC_BIO_Y3_Q42_E', 'BSC_BIO_Y3_Q42', 'E', 'Family pressure', 5),
('BSC_BIO_Y3_Q42_F', 'BSC_BIO_Y3_Q42', 'F', 'Comparison with peers', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Time pressure level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q43', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How much time pressure do you feel?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q43_A', 'BSC_BIO_Y3_Q43', 'A', 'Very high pressure, urgent decisions needed', 1),
('BSC_BIO_Y3_Q43_B', 'BSC_BIO_Y3_Q43', 'B', 'High pressure, time-sensitive', 2),
('BSC_BIO_Y3_Q43_C', 'BSC_BIO_Y3_Q43', 'C', 'Moderate pressure', 3),
('BSC_BIO_Y3_Q43_D', 'BSC_BIO_Y3_Q43', 'D', 'Low pressure, can take time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Decision paralysis level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q44', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How much do you experience decision paralysis?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q44_A', 'BSC_BIO_Y3_Q44', 'A', 'High, struggle to make decisions', 1),
('BSC_BIO_Y3_Q44_B', 'BSC_BIO_Y3_Q44', 'B', 'Moderate, sometimes stuck', 2),
('BSC_BIO_Y3_Q44_C', 'BSC_BIO_Y3_Q44', 'C', 'Low, can make decisions', 3),
('BSC_BIO_Y3_Q44_D', 'BSC_BIO_Y3_Q44', 'D', 'Very low, decisive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Support system strength
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q45', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How strong is your support system (family, friends, mentors)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q45_A', 'BSC_BIO_Y3_Q45', 'A', 'Very strong, excellent support', 1),
('BSC_BIO_Y3_Q45_B', 'BSC_BIO_Y3_Q45', 'B', 'Moderate support', 2),
('BSC_BIO_Y3_Q45_C', 'BSC_BIO_Y3_Q45', 'C', 'Weak support, mostly alone', 3),
('BSC_BIO_Y3_Q45_D', 'BSC_BIO_Y3_Q45', 'D', 'No support system', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q46: Exam failure worry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q46', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How worried are you about exam failure?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q46_A', 'BSC_BIO_Y3_Q46', 'A', 'Very worried, major concern', 1),
('BSC_BIO_Y3_Q46_B', 'BSC_BIO_Y3_Q46', 'B', 'Moderately worried', 2),
('BSC_BIO_Y3_Q46_C', 'BSC_BIO_Y3_Q46', 'C', 'Somewhat worried', 3),
('BSC_BIO_Y3_Q46_D', 'BSC_BIO_Y3_Q46', 'D', 'Not worried, confident', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: Financial worry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q47', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How worried are you about financial constraints?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q47_A', 'BSC_BIO_Y3_Q47', 'A', 'Very worried, major concern', 1),
('BSC_BIO_Y3_Q47_B', 'BSC_BIO_Y3_Q47', 'B', 'Moderately worried', 2),
('BSC_BIO_Y3_Q47_C', 'BSC_BIO_Y3_Q47', 'C', 'Somewhat worried', 3),
('BSC_BIO_Y3_Q47_D', 'BSC_BIO_Y3_Q47', 'D', 'Not worried, manageable', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q48: Wrong choice worry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q48', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How worried are you about making the wrong career choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q48_A', 'BSC_BIO_Y3_Q48', 'A', 'Very worried, major concern', 1),
('BSC_BIO_Y3_Q48_B', 'BSC_BIO_Y3_Q48', 'B', 'Moderately worried', 2),
('BSC_BIO_Y3_Q48_C', 'BSC_BIO_Y3_Q48', 'C', 'Somewhat worried', 3),
('BSC_BIO_Y3_Q48_D', 'BSC_BIO_Y3_Q48', 'D', 'Not worried, confident in choices', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q49: Time waste worry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q49', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How worried are you about wasting time?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q49_A', 'BSC_BIO_Y3_Q49', 'A', 'Very worried, major concern', 1),
('BSC_BIO_Y3_Q49_B', 'BSC_BIO_Y3_Q49', 'B', 'Moderately worried', 2),
('BSC_BIO_Y3_Q49_C', 'BSC_BIO_Y3_Q49', 'C', 'Somewhat worried', 3),
('BSC_BIO_Y3_Q49_D', 'BSC_BIO_Y3_Q49', 'D', 'Not worried, time is fine', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q50: Comparison anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q50', NULL, 'BSC', 3, 'Decision Anxiety & Pressure', 'How much do you worry about comparison with peers?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q50_A', 'BSC_BIO_Y3_Q50', 'A', 'Very worried, constant comparison', 1),
('BSC_BIO_Y3_Q50_B', 'BSC_BIO_Y3_Q50', 'B', 'Moderately worried', 2),
('BSC_BIO_Y3_Q50_C', 'BSC_BIO_Y3_Q50', 'C', 'Somewhat worried', 3),
('BSC_BIO_Y3_Q50_D', 'BSC_BIO_Y3_Q50', 'D', 'Not worried, focus on own path', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
