-- =====================================================
-- MIGRATION 081: Insert Enhanced B.Sc. Chemistry Year 1 Questions
-- B.Sc. Chemistry Year 1 - 40 Questions (Q1-Q40) with Multi-Select Support
-- =====================================================
-- 
-- This migration replaces/updates the existing 40 questions with enhanced versions
-- that include multi-select questions (8 total) following Physics Y1 pattern
--
-- Structure:
-- - Q1-Q8: Identity & Choice (8 questions, 3 multi-select)
-- - Q9-Q16: Chemistry Triangle (8 questions, 1 multi-select)
-- - Q17-Q24: Chemical Foundation (8 questions, 1 multi-select)
-- - Q25-Q30: Learning & Persistence (6 questions, 2 multi-select)
-- - Q31-Q36: Career Vision (6 questions, 1 multi-select)
-- - Q37-Q40: Financial & Practical (4 questions, 1 multi-select)
--
-- Total: 40 questions (32 single-select, 8 multi-select)
-- Multi-select questions: Q3, Q5, Q7, Q16, Q24, Q29, Q30, Q35, Q40
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CHEMISTRY YEAR 1 QUESTIONS
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CHEM_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CHEM_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CHEM_Y1_Q%' AND year = 1;

-- =====================================================
-- SECTION A: IDENTITY & CHOICE (Q1-Q8) - 8 questions
-- =====================================================

-- Q1: Choice Clarity (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q1', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'When you decided to pursue B.Sc Chemistry, how clear were you about this choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q1_A', 'BSC_CHEM_Y1_Q1', 'A', 'Very clear - I''ve always wanted to study chemistry', 1),
('BSC_CHEM_Y1_Q1_B', 'BSC_CHEM_Y1_Q1', 'B', 'Fairly clear - I liked chemistry in school', 2),
('BSC_CHEM_Y1_Q1_C', 'BSC_CHEM_Y1_Q1', 'C', 'Somewhat uncertain - It seemed like a good option', 3),
('BSC_CHEM_Y1_Q1_D', 'BSC_CHEM_Y1_Q1', 'D', 'Unclear - I didn''t know what else to do', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Alternative Streams Considered (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q2', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'Did you consider other science streams (Physics, Biology, Mathematics) before choosing Chemistry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q2_A', 'BSC_CHEM_Y1_Q2', 'A', 'No, Chemistry was always my first choice', 1),
('BSC_CHEM_Y1_Q2_B', 'BSC_CHEM_Y1_Q2', 'B', 'I considered Physics but chose Chemistry', 2),
('BSC_CHEM_Y1_Q2_C', 'BSC_CHEM_Y1_Q2', 'C', 'I considered Biology but chose Chemistry', 3),
('BSC_CHEM_Y1_Q2_D', 'BSC_CHEM_Y1_Q2', 'D', 'I considered multiple streams equally', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: What Excites You About Chemistry? (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q3', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'What excites you most about chemistry? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q3_A', 'BSC_CHEM_Y1_Q3', 'A', 'Understanding how molecules interact and react', 1),
('BSC_CHEM_Y1_Q3_B', 'BSC_CHEM_Y1_Q3', 'B', 'Solving stoichiometry and calculation problems', 2),
('BSC_CHEM_Y1_Q3_C', 'BSC_CHEM_Y1_Q3', 'C', 'Working in the lab and doing experiments', 3),
('BSC_CHEM_Y1_Q3_D', 'BSC_CHEM_Y1_Q3', 'D', 'The beauty of reaction mechanisms and electron flow', 4),
('BSC_CHEM_Y1_Q3_E', 'BSC_CHEM_Y1_Q3', 'E', 'Career opportunities in pharma and industry', 5),
('BSC_CHEM_Y1_Q3_F', 'BSC_CHEM_Y1_Q3', 'F', 'Honestly, not much excites me yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Career Awareness at Entry (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q4', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'When you chose Chemistry, how much did you know about career paths for chemistry graduates?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q4_A', 'BSC_CHEM_Y1_Q4', 'A', 'A lot - I researched various career options', 1),
('BSC_CHEM_Y1_Q4_B', 'BSC_CHEM_Y1_Q4', 'B', 'Some - I knew about research, pharma, and teaching', 2),
('BSC_CHEM_Y1_Q4_C', 'BSC_CHEM_Y1_Q4', 'C', 'Very little - Just assumed I''d figure it out', 3),
('BSC_CHEM_Y1_Q4_D', 'BSC_CHEM_Y1_Q4', 'D', 'Nothing - I had no idea what chemistry graduates do', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Who/What Influenced Your Decision? (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q5', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'Who or what influenced your decision to study chemistry? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q5_A', 'BSC_CHEM_Y1_Q5', 'A', 'My own curiosity and interest', 1),
('BSC_CHEM_Y1_Q5_B', 'BSC_CHEM_Y1_Q5', 'B', 'A great chemistry teacher', 2),
('BSC_CHEM_Y1_Q5_C', 'BSC_CHEM_Y1_Q5', 'C', 'Science documentaries or chemistry books', 3),
('BSC_CHEM_Y1_Q5_D', 'BSC_CHEM_Y1_Q5', 'D', 'Family expectations', 4),
('BSC_CHEM_Y1_Q5_E', 'BSC_CHEM_Y1_Q5', 'E', 'Good grades in chemistry in school', 5),
('BSC_CHEM_Y1_Q5_F', 'BSC_CHEM_Y1_Q5', 'F', 'It was the best option available to me', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Current Feelings About Chemistry Choice (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q6', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'Now that you''re in B.Sc Chemistry, how do you feel about your choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q6_A', 'BSC_CHEM_Y1_Q6', 'A', 'More excited than ever - This is definitely for me', 1),
('BSC_CHEM_Y1_Q6_B', 'BSC_CHEM_Y1_Q6', 'B', 'Still interested but discovering what I like', 2),
('BSC_CHEM_Y1_Q6_C', 'BSC_CHEM_Y1_Q6', 'C', 'Unsure - Some parts are interesting, others not', 3),
('BSC_CHEM_Y1_Q6_D', 'BSC_CHEM_Y1_Q6', 'D', 'Having doubts - Maybe this wasn''t the right choice', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Ideal Work Environment (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q7', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'If you could work anywhere after completing your chemistry education, where would it be? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q7_A', 'BSC_CHEM_Y1_Q7', 'A', 'Research labs (CSIR, NCL, IICT)', 1),
('BSC_CHEM_Y1_Q7_B', 'BSC_CHEM_Y1_Q7', 'B', 'Pharmaceutical companies (Dr. Reddy''s, Sun Pharma)', 2),
('BSC_CHEM_Y1_Q7_C', 'BSC_CHEM_Y1_Q7', 'C', 'Analytical labs or quality control', 3),
('BSC_CHEM_Y1_Q7_D', 'BSC_CHEM_Y1_Q7', 'D', 'Teaching at college/university', 4),
('BSC_CHEM_Y1_Q7_E', 'BSC_CHEM_Y1_Q7', 'E', 'Chemical industry (manufacturing, R&D)', 5),
('BSC_CHEM_Y1_Q7_F', 'BSC_CHEM_Y1_Q7', 'F', 'Data science or tech (with chemistry background)', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: High School Chemistry Preference (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q8', NULL, 'BSC_CHEM', 1, 'Identity & Choice', 'In high school, which aspect of chemistry did you enjoy most?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q8_A', 'BSC_CHEM_Y1_Q8', 'A', 'Organic chemistry and reactions', 1),
('BSC_CHEM_Y1_Q8_B', 'BSC_CHEM_Y1_Q8', 'B', 'Physical chemistry and calculations', 2),
('BSC_CHEM_Y1_Q8_C', 'BSC_CHEM_Y1_Q8', 'C', 'Inorganic chemistry and periodic trends', 3),
('BSC_CHEM_Y1_Q8_D', 'BSC_CHEM_Y1_Q8', 'D', 'Lab practicals and experiments', 4),
('BSC_CHEM_Y1_Q8_E', 'BSC_CHEM_Y1_Q8', 'E', 'I struggled with most of it', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B: CHEMISTRY TRIANGLE (Q9-Q16) - 8 questions
-- =====================================================

-- Q9: Theoretical vs Quantitative vs Experimental Preference (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q9', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'Which appeals to you more?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q9_A', 'BSC_CHEM_Y1_Q9', 'A', 'Understanding why reactions happen (mechanisms, electron flow)', 1),
('BSC_CHEM_Y1_Q9_B', 'BSC_CHEM_Y1_Q9', 'B', 'Solving stoichiometry and equilibrium calculations', 2),
('BSC_CHEM_Y1_Q9_C', 'BSC_CHEM_Y1_Q9', 'C', 'Doing lab work and synthesizing compounds', 3),
('BSC_CHEM_Y1_Q9_D', 'BSC_CHEM_Y1_Q9', 'D', 'I enjoy all three equally', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Reaction Mechanisms Understanding (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q10', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'When learning reaction mechanisms (like SN1, SN2, E1, E2), you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q10_A', 'BSC_CHEM_Y1_Q10', 'A', 'Understand electron flow and intermediate stability', 1),
('BSC_CHEM_Y1_Q10_B', 'BSC_CHEM_Y1_Q10', 'B', 'Follow examples and practice many problems', 2),
('BSC_CHEM_Y1_Q10_C', 'BSC_CHEM_Y1_Q10', 'C', 'Memorize patterns without deep understanding', 3),
('BSC_CHEM_Y1_Q10_D', 'BSC_CHEM_Y1_Q10', 'D', 'Get confused by the complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: Stoichiometry Comfort (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q11', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'When balancing equations and solving stoichiometry problems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q11_A', 'BSC_CHEM_Y1_Q11', 'A', 'Apply mole concept systematically and confidently', 1),
('BSC_CHEM_Y1_Q11_B', 'BSC_CHEM_Y1_Q11', 'B', 'Can solve most problems with some effort', 2),
('BSC_CHEM_Y1_Q11_C', 'BSC_CHEM_Y1_Q11', 'C', 'Struggle with unit conversions and calculations', 3),
('BSC_CHEM_Y1_Q11_D', 'BSC_CHEM_Y1_Q11', 'D', 'Find it very challenging and avoid such problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Lab Work Feelings (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q12', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'How do you feel about lab practicals?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q12_A', 'BSC_CHEM_Y1_Q12', 'A', 'I love them - Lab is where chemistry comes alive', 1),
('BSC_CHEM_Y1_Q12_B', 'BSC_CHEM_Y1_Q12', 'B', 'I enjoy them but prefer theory', 2),
('BSC_CHEM_Y1_Q12_C', 'BSC_CHEM_Y1_Q12', 'C', 'I find them tedious and time-consuming', 3),
('BSC_CHEM_Y1_Q12_D', 'BSC_CHEM_Y1_Q12', 'D', 'I feel anxious about safety and making mistakes', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: When Lab Experiment Fails (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q13', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'When your lab experiment doesn''t give expected results, what do you do?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q13_A', 'BSC_CHEM_Y1_Q13', 'A', 'Analyze what went wrong and try again', 1),
('BSC_CHEM_Y1_Q13_B', 'BSC_CHEM_Y1_Q13', 'B', 'Check calculations and procedure steps', 2),
('BSC_CHEM_Y1_Q13_C', 'BSC_CHEM_Y1_Q13', 'C', 'Feel discouraged and want to give up', 3),
('BSC_CHEM_Y1_Q13_D', 'BSC_CHEM_Y1_Q13', 'D', 'Blame equipment or external factors', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Instrument Handling Confidence (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q14', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'How confident are you handling lab equipment (burettes, pipettes, pH meters, etc.)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q14_A', 'BSC_CHEM_Y1_Q14', 'A', 'Very confident - I handle equipment easily', 1),
('BSC_CHEM_Y1_Q14_B', 'BSC_CHEM_Y1_Q14', 'B', 'Moderately confident - With practice I''m fine', 2),
('BSC_CHEM_Y1_Q14_C', 'BSC_CHEM_Y1_Q14', 'C', 'Somewhat nervous - I worry about breaking things', 3),
('BSC_CHEM_Y1_Q14_D', 'BSC_CHEM_Y1_Q14', 'D', 'Not confident - I avoid handling equipment', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Data Analysis Interest (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q15', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'How do you feel about analyzing experimental data (plotting graphs, calculating errors, interpreting results)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q15_A', 'BSC_CHEM_Y1_Q15', 'A', 'I enjoy it - Data tells a story', 1),
('BSC_CHEM_Y1_Q15_B', 'BSC_CHEM_Y1_Q15', 'B', 'It''s okay - Necessary part of lab work', 2),
('BSC_CHEM_Y1_Q15_C', 'BSC_CHEM_Y1_Q15', 'C', 'I find it tedious', 3),
('BSC_CHEM_Y1_Q15_D', 'BSC_CHEM_Y1_Q15', 'D', 'I struggle with calculations and graphs', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Ideal Chemistry Activity (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q16', 'academic', 'BSC_CHEM', 1, 'Chemistry Triangle', 'If you could spend a day doing chemistry, what would you choose? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q16_A', 'BSC_CHEM_Y1_Q16', 'A', 'Reading about reaction mechanisms and electron flow', 1),
('BSC_CHEM_Y1_Q16_B', 'BSC_CHEM_Y1_Q16', 'B', 'Solving stoichiometry and equilibrium problems', 2),
('BSC_CHEM_Y1_Q16_C', 'BSC_CHEM_Y1_Q16', 'C', 'Synthesizing a new compound in the lab', 3),
('BSC_CHEM_Y1_Q16_D', 'BSC_CHEM_Y1_Q16', 'D', 'Analyzing samples using instruments (HPLC, GC-MS)', 4),
('BSC_CHEM_Y1_Q16_E', 'BSC_CHEM_Y1_Q16', 'E', 'Designing green chemistry processes', 5),
('BSC_CHEM_Y1_Q16_F', 'BSC_CHEM_Y1_Q16', 'F', 'Teaching chemistry concepts to others', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C: CHEMICAL FOUNDATION (Q17-Q24) - 8 questions
-- =====================================================

-- Q17: Chemical Bonding Understanding (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q17', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'When learning about chemical bonding, you understand it best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q17_A', 'BSC_CHEM_Y1_Q17', 'A', 'You understand electron pairs and VSEPR logic', 1),
('BSC_CHEM_Y1_Q17_B', 'BSC_CHEM_Y1_Q17', 'B', 'You see examples like H2O and NH3', 2),
('BSC_CHEM_Y1_Q17_C', 'BSC_CHEM_Y1_Q17', 'C', 'You memorize bond types and their properties', 3),
('BSC_CHEM_Y1_Q17_D', 'BSC_CHEM_Y1_Q17', 'D', 'You wait until lab time to study bonding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Periodic Trends Application (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q18', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'When predicting properties across periods, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q18_A', 'BSC_CHEM_Y1_Q18', 'A', 'Apply trends logically (atomic size, electronegativity)', 1),
('BSC_CHEM_Y1_Q18_B', 'BSC_CHEM_Y1_Q18', 'B', 'Compare element examples you know', 2),
('BSC_CHEM_Y1_Q18_C', 'BSC_CHEM_Y1_Q18', 'C', 'Memorize without understanding trends', 3),
('BSC_CHEM_Y1_Q18_D', 'BSC_CHEM_Y1_Q18', 'D', 'Skip predictions and memorize', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Organic Chemistry Interest (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q19', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'How do you feel about organic chemistry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q19_A', 'BSC_CHEM_Y1_Q19', 'A', 'I love it - Mechanisms and synthesis are fascinating', 1),
('BSC_CHEM_Y1_Q19_B', 'BSC_CHEM_Y1_Q19', 'B', 'It''s interesting but challenging', 2),
('BSC_CHEM_Y1_Q19_C', 'BSC_CHEM_Y1_Q19', 'C', 'I find it overwhelming with too many reactions', 3),
('BSC_CHEM_Y1_Q19_D', 'BSC_CHEM_Y1_Q19', 'D', 'I prefer other branches of chemistry', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Physical Chemistry Comfort (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q20', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'How comfortable are you with physical chemistry (thermodynamics, kinetics, quantum chemistry)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q20_A', 'BSC_CHEM_Y1_Q20', 'A', 'Very comfortable - I enjoy the math and derivations', 1),
('BSC_CHEM_Y1_Q20_B', 'BSC_CHEM_Y1_Q20', 'B', 'Moderately comfortable - With practice I understand', 2),
('BSC_CHEM_Y1_Q20_C', 'BSC_CHEM_Y1_Q20', 'C', 'Struggling - The math is challenging', 3),
('BSC_CHEM_Y1_Q20_D', 'BSC_CHEM_Y1_Q20', 'D', 'Very uncomfortable - I avoid physical chemistry', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Inorganic Chemistry Preference (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q21', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'How do you feel about inorganic chemistry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q21_A', 'BSC_CHEM_Y1_Q21', 'A', 'I enjoy it - Coordination compounds and periodic trends', 1),
('BSC_CHEM_Y1_Q21_B', 'BSC_CHEM_Y1_Q21', 'B', 'It''s okay - Some parts are interesting', 2),
('BSC_CHEM_Y1_Q21_C', 'BSC_CHEM_Y1_Q21', 'C', 'I find it mostly memorization', 3),
('BSC_CHEM_Y1_Q21_D', 'BSC_CHEM_Y1_Q21', 'D', 'I prefer other branches', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Analytical Chemistry Interest (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q22', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'How interested are you in analytical chemistry (qualitative/quantitative analysis, instrumentation)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q22_A', 'BSC_CHEM_Y1_Q22', 'A', 'Very interested - I love precision and analysis', 1),
('BSC_CHEM_Y1_Q22_B', 'BSC_CHEM_Y1_Q22', 'B', 'Moderately interested - It''s practical', 2),
('BSC_CHEM_Y1_Q22_C', 'BSC_CHEM_Y1_Q22', 'C', 'Not very interested - Too routine', 3),
('BSC_CHEM_Y1_Q22_D', 'BSC_CHEM_Y1_Q22', 'D', 'Not interested - I prefer synthesis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Lab Safety Awareness (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q23', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'In lab when working with acids and hazardous chemicals, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q23_A', 'BSC_CHEM_Y1_Q23', 'A', 'Follow MSDS protocols and safety procedures first', 1),
('BSC_CHEM_Y1_Q23_B', 'BSC_CHEM_Y1_Q23', 'B', 'Watch peer demonstrations and follow instructions', 2),
('BSC_CHEM_Y1_Q23_C', 'BSC_CHEM_Y1_Q23', 'C', 'Worry constantly about spills and accidents', 3),
('BSC_CHEM_Y1_Q23_D', 'BSC_CHEM_Y1_Q23', 'D', 'Rush without proper safety gear', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Which Chemistry Areas Fascinate You? (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q24', 'academic', 'BSC_CHEM', 1, 'Chemical Foundation', 'Which areas of chemistry fascinate you most? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q24_A', 'BSC_CHEM_Y1_Q24', 'A', 'Organic synthesis and drug design', 1),
('BSC_CHEM_Y1_Q24_B', 'BSC_CHEM_Y1_Q24', 'B', 'Physical chemistry and quantum mechanics', 2),
('BSC_CHEM_Y1_Q24_C', 'BSC_CHEM_Y1_Q24', 'C', 'Inorganic materials and coordination chemistry', 3),
('BSC_CHEM_Y1_Q24_D', 'BSC_CHEM_Y1_Q24', 'D', 'Analytical chemistry and instrumentation', 4),
('BSC_CHEM_Y1_Q24_E', 'BSC_CHEM_Y1_Q24', 'E', 'Biochemistry and medicinal chemistry', 5),
('BSC_CHEM_Y1_Q24_F', 'BSC_CHEM_Y1_Q24', 'F', 'Green chemistry and sustainability', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D: LEARNING & PERSISTENCE (Q25-Q30) - 6 questions
-- =====================================================

-- Q25: When You Don't Understand a Concept (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q25', NULL, 'BSC_CHEM', 1, 'Learning & Persistence', 'When you don''t understand a chemistry concept immediately, how do you react?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q25_A', 'BSC_CHEM_Y1_Q25', 'A', 'I break it down and work through it step by step', 1),
('BSC_CHEM_Y1_Q25_B', 'BSC_CHEM_Y1_Q25', 'B', 'I search for alternate explanations or resources', 2),
('BSC_CHEM_Y1_Q25_C', 'BSC_CHEM_Y1_Q25', 'C', 'I doubt my ability to understand it', 3),
('BSC_CHEM_Y1_Q25_D', 'BSC_CHEM_Y1_Q25', 'D', 'I skip it temporarily and move on', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Problem Persistence Duration (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q26', NULL, 'BSC_CHEM', 1, 'Learning & Persistence', 'When stuck on a difficult chemistry problem, how long do you typically persist before giving up?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q26_A', 'BSC_CHEM_Y1_Q26', 'A', 'Hours - I don''t give up easily', 1),
('BSC_CHEM_Y1_Q26_B', 'BSC_CHEM_Y1_Q26', 'B', '30-60 minutes - I try different approaches', 2),
('BSC_CHEM_Y1_Q26_C', 'BSC_CHEM_Y1_Q26', 'C', '15-30 minutes - Then I look for help', 3),
('BSC_CHEM_Y1_Q26_D', 'BSC_CHEM_Y1_Q26', 'D', 'Less than 15 minutes - I move on quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Bouncing Back from Poor Performance (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q27', NULL, 'BSC_CHEM', 1, 'Learning & Persistence', 'If you perform poorly in a chemistry exam or lab, how do you bounce back?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q27_A', 'BSC_CHEM_Y1_Q27', 'A', 'I analyze mistakes and create a study plan', 1),
('BSC_CHEM_Y1_Q27_B', 'BSC_CHEM_Y1_Q27', 'B', 'I take a break and return with fresh perspective', 2),
('BSC_CHEM_Y1_Q27_C', 'BSC_CHEM_Y1_Q27', 'C', 'I feel discouraged and lose motivation', 3),
('BSC_CHEM_Y1_Q27_D', 'BSC_CHEM_Y1_Q27', 'D', 'I blame external factors and avoid studying', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Learning Patience Acceptance (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q28', NULL, 'BSC_CHEM', 1, 'Learning & Persistence', 'Do you accept that mastering chemistry takes time and consistent effort?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q28_A', 'BSC_CHEM_Y1_Q28', 'A', 'Yes, I''m patient and committed to the long journey', 1),
('BSC_CHEM_Y1_Q28_B', 'BSC_CHEM_Y1_Q28', 'B', 'Mostly, but I sometimes get frustrated', 2),
('BSC_CHEM_Y1_Q28_C', 'BSC_CHEM_Y1_Q28', 'C', 'I want quick results and get impatient', 3),
('BSC_CHEM_Y1_Q28_D', 'BSC_CHEM_Y1_Q28', 'D', 'I doubt I can ever master it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Preferred Study Methods (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q29', NULL, 'BSC_CHEM', 1, 'Learning & Persistence', 'How do you prefer to study chemistry? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q29_A', 'BSC_CHEM_Y1_Q29', 'A', 'Reading textbooks and understanding concepts', 1),
('BSC_CHEM_Y1_Q29_B', 'BSC_CHEM_Y1_Q29', 'B', 'Watching video lectures and animations', 2),
('BSC_CHEM_Y1_Q29_C', 'BSC_CHEM_Y1_Q29', 'C', 'Solving practice problems', 3),
('BSC_CHEM_Y1_Q29_D', 'BSC_CHEM_Y1_Q29', 'D', 'Working through mechanisms step by step', 4),
('BSC_CHEM_Y1_Q29_E', 'BSC_CHEM_Y1_Q29', 'E', 'Group study and discussions', 5),
('BSC_CHEM_Y1_Q29_F', 'BSC_CHEM_Y1_Q29', 'F', 'Lab work and hands-on practice', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Resources Beyond Textbook (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q30', NULL, 'BSC_CHEM', 1, 'Learning & Persistence', 'Beyond your textbook and class notes, what resources do you use? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q30_A', 'BSC_CHEM_Y1_Q30', 'A', 'Online video lectures (Khan Academy, YouTube)', 1),
('BSC_CHEM_Y1_Q30_B', 'BSC_CHEM_Y1_Q30', 'B', 'Chemistry apps and molecular visualization tools', 2),
('BSC_CHEM_Y1_Q30_C', 'BSC_CHEM_Y1_Q30', 'C', 'Practice problem books and question banks', 3),
('BSC_CHEM_Y1_Q30_D', 'BSC_CHEM_Y1_Q30', 'D', 'Research papers and advanced textbooks', 4),
('BSC_CHEM_Y1_Q30_E', 'BSC_CHEM_Y1_Q30', 'E', 'Chemistry forums and online communities', 5),
('BSC_CHEM_Y1_Q30_F', 'BSC_CHEM_Y1_Q30', 'F', 'I mainly rely on class notes and textbook', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION E: CAREER VISION (Q31-Q36) - 6 questions
-- =====================================================

-- Q31: Research vs Industry Preference (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q31', NULL, 'BSC_CHEM', 1, 'Career Vision', 'Do you see yourself more in research or industry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q31_A', 'BSC_CHEM_Y1_Q31', 'A', 'Definitely research - I want to discover new things', 1),
('BSC_CHEM_Y1_Q31_B', 'BSC_CHEM_Y1_Q31', 'B', 'Industry - I want to apply chemistry to real problems', 2),
('BSC_CHEM_Y1_Q31_C', 'BSC_CHEM_Y1_Q31', 'C', 'Both - Research in industry R&D', 3),
('BSC_CHEM_Y1_Q31_D', 'BSC_CHEM_Y1_Q31', 'D', 'I''m not sure yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Teaching Interest (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q32', NULL, 'BSC_CHEM', 1, 'Career Vision', 'Have you considered a career in teaching?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q32_A', 'BSC_CHEM_Y1_Q32', 'A', 'Yes, I''d love to teach chemistry', 1),
('BSC_CHEM_Y1_Q32_B', 'BSC_CHEM_Y1_Q32', 'B', 'Maybe, if I can''t do research', 2),
('BSC_CHEM_Y1_Q32_C', 'BSC_CHEM_Y1_Q32', 'C', 'Not really interested', 3),
('BSC_CHEM_Y1_Q32_D', 'BSC_CHEM_Y1_Q32', 'D', 'I haven''t thought about it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: M.Sc Planning (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q33', NULL, 'BSC_CHEM', 1, 'Career Vision', 'Are you already thinking about pursuing M.Sc after B.Sc?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q33_A', 'BSC_CHEM_Y1_Q33', 'A', 'Yes, definitely planning for M.Sc', 1),
('BSC_CHEM_Y1_Q33_B', 'BSC_CHEM_Y1_Q33', 'B', 'Maybe, depending on opportunities', 2),
('BSC_CHEM_Y1_Q33_C', 'BSC_CHEM_Y1_Q33', 'C', 'Not sure yet', 3),
('BSC_CHEM_Y1_Q33_D', 'BSC_CHEM_Y1_Q33', 'D', 'No, I want to work after B.Sc', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Tech/Data Science Transition Consideration (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q34', NULL, 'BSC_CHEM', 1, 'Career Vision', 'Have you considered transitioning to tech fields like Data Science or AI?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q34_A', 'BSC_CHEM_Y1_Q34', 'A', 'Yes, I''m actively learning programming', 1),
('BSC_CHEM_Y1_Q34_B', 'BSC_CHEM_Y1_Q34', 'B', 'Maybe, as a backup option', 2),
('BSC_CHEM_Y1_Q34_C', 'BSC_CHEM_Y1_Q34', 'C', 'Not really, I want to stay in chemistry', 3),
('BSC_CHEM_Y1_Q34_D', 'BSC_CHEM_Y1_Q34', 'D', 'I haven''t thought about it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Which Chemistry Career Paths Interest You? (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q35', NULL, 'BSC_CHEM', 1, 'Career Vision', 'Which chemistry career paths interest you? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q35_A', 'BSC_CHEM_Y1_Q35', 'A', 'Academic research and PhD', 1),
('BSC_CHEM_Y1_Q35_B', 'BSC_CHEM_Y1_Q35', 'B', 'Pharmaceutical R&D', 2),
('BSC_CHEM_Y1_Q35_C', 'BSC_CHEM_Y1_Q35', 'C', 'Analytical chemistry and quality control', 3),
('BSC_CHEM_Y1_Q35_D', 'BSC_CHEM_Y1_Q35', 'D', 'Teaching at college/university', 4),
('BSC_CHEM_Y1_Q35_E', 'BSC_CHEM_Y1_Q35', 'E', 'Chemical industry (manufacturing, process)', 5),
('BSC_CHEM_Y1_Q35_F', 'BSC_CHEM_Y1_Q35', 'F', 'Data science with chemistry background', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Competitive Exam Awareness (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q36', NULL, 'BSC_CHEM', 1, 'Career Vision', 'Are you aware of competitive exams like GATE Chemistry, CSIR-NET, or IIT JAM Chemistry?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q36_A', 'BSC_CHEM_Y1_Q36', 'A', 'Yes, I know about all of them and plan to take them', 1),
('BSC_CHEM_Y1_Q36_B', 'BSC_CHEM_Y1_Q36', 'B', 'I know about some of them', 2),
('BSC_CHEM_Y1_Q36_C', 'BSC_CHEM_Y1_Q36', 'C', 'I''ve heard of them but don''t know details', 3),
('BSC_CHEM_Y1_Q36_D', 'BSC_CHEM_Y1_Q36', 'D', 'No, I''m not aware of these exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION F: FINANCIAL & PRACTICAL (Q37-Q40) - 4 questions
-- =====================================================

-- Q37: Income Urgency (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q37', NULL, 'BSC_CHEM', 1, 'Financial & Practical', 'How soon do you need to start earning after graduation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q37_A', 'BSC_CHEM_Y1_Q37', 'A', 'I can afford to pursue M.Sc and PhD (8-10 years)', 1),
('BSC_CHEM_Y1_Q37_B', 'BSC_CHEM_Y1_Q37', 'B', 'I can do M.Sc but need job after that (5 years)', 2),
('BSC_CHEM_Y1_Q37_C', 'BSC_CHEM_Y1_Q37', 'C', 'I need to work immediately after B.Sc (3 years)', 3),
('BSC_CHEM_Y1_Q37_D', 'BSC_CHEM_Y1_Q37', 'D', 'I need to earn while studying', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Family Support Level (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q38', NULL, 'BSC_CHEM', 1, 'Financial & Practical', 'How supportive is your family of your chemistry education and career choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q38_A', 'BSC_CHEM_Y1_Q38', 'A', 'Very supportive - They encourage my passion', 1),
('BSC_CHEM_Y1_Q38_B', 'BSC_CHEM_Y1_Q38', 'B', 'Supportive but want me to consider job security', 2),
('BSC_CHEM_Y1_Q38_C', 'BSC_CHEM_Y1_Q38', 'C', 'Neutral - They let me decide', 3),
('BSC_CHEM_Y1_Q38_D', 'BSC_CHEM_Y1_Q38', 'D', 'They prefer I choose a more "practical" career', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Backup Career Plan (single-select)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CHEM_Y1_Q39', NULL, 'BSC_CHEM', 1, 'Financial & Practical', 'Do you have a backup career plan if chemistry doesn''t work out?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q39_A', 'BSC_CHEM_Y1_Q39', 'A', 'No, I''m committed to chemistry', 1),
('BSC_CHEM_Y1_Q39_B', 'BSC_CHEM_Y1_Q39', 'B', 'Yes, teaching or government jobs', 2),
('BSC_CHEM_Y1_Q39_C', 'BSC_CHEM_Y1_Q39', 'C', 'Yes, data science or tech', 3),
('BSC_CHEM_Y1_Q39_D', 'BSC_CHEM_Y1_Q39', 'D', 'I haven''t thought about it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: 10-Year Vision (multi-select, up to 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y1_Q40', NULL, 'BSC_CHEM', 1, 'Financial & Practical', 'Where do you see yourself 10 years from now? (Select up to 3)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y1_Q40_A', 'BSC_CHEM_Y1_Q40', 'A', 'PhD completed, working as a researcher', 1),
('BSC_CHEM_Y1_Q40_B', 'BSC_CHEM_Y1_Q40', 'B', 'Working in pharmaceutical industry R&D', 2),
('BSC_CHEM_Y1_Q40_C', 'BSC_CHEM_Y1_Q40', 'C', 'Teaching chemistry at college/university', 3),
('BSC_CHEM_Y1_Q40_D', 'BSC_CHEM_Y1_Q40', 'D', 'Working in analytical labs or quality control', 4),
('BSC_CHEM_Y1_Q40_E', 'BSC_CHEM_Y1_Q40', 'E', 'In data science or tech with chemistry background', 5),
('BSC_CHEM_Y1_Q40_F', 'BSC_CHEM_Y1_Q40', 'F', 'I honestly don''t know yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 081 COMPLETE
-- =====================================================
-- B.Sc. Chemistry Year 1 - 40 Enhanced Questions (Q1-Q40)
-- Multi-select questions: Q3, Q5, Q7, Q16, Q24, Q29, Q30, Q35, Q40 (9 total)
-- Single-select questions: 31 total
-- =====================================================

