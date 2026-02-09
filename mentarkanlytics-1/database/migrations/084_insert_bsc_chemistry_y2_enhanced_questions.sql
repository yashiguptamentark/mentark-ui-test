-- =====================================================
-- MIGRATION 084: Insert Enhanced B.Sc. Chemistry Year 2 Questions
-- B.Sc. Chemistry Year 2 - 40 Questions (Q1-Q40) with Multi-Select Support
-- =====================================================
-- 
-- This migration replaces the generic Q1-Q10 with Year 2-specific questions
-- and enhances the academic questions to be more specialization-focused
--
-- Structure:
-- - Q1-Q10: Specialization Discovery & Year 2 Reflection (10 questions, 3 multi-select)
-- - Q11-Q26: Chemistry Specialization Deep Dive (16 questions, 2 multi-select)
-- - Q27-Q30: Research & Skills (4 questions, 1 multi-select)
-- - Q31-Q35: Competitive Exams & Career Decision (5 questions, 1 multi-select)
-- - Q36-Q40: Financial & Practical (5 questions, 1 multi-select)
--
-- Total: 40 questions (32 single-select, 8 multi-select)
-- Multi-select questions: Q2, Q5, Q11, Q20, Q28, Q32, Q37, Q40
-- Year = 2 for all questions
-- Branch = 'BSC_CHEM' for all questions
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CHEMISTRY YEAR 2 QUESTIONS
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CHEM_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CHEM_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CHEM_Y2_Q%' AND year = 2;

-- =====================================================
-- SECTION A: SPECIALIZATION DISCOVERY & YEAR 2 REFLECTION (Q1-Q10)
-- =====================================================

-- Q1: Specialization Clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q1', 'psychological', 'BSC_CHEM', 2, 'Specialization Discovery', 'If someone asks "What kind of chemist do you want to be?" - can you answer clearly?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q1_A', 'BSC_CHEM_Y2_Q1', 'A', 'Yes - I know exactly (Organic/Inorganic/Physical/Analytical)', 1),
('BSC_CHEM_Y2_Q1_B', 'BSC_CHEM_Y2_Q1', 'B', 'Sort of - I have 2-3 options I''m considering', 2),
('BSC_CHEM_Y2_Q1_C', 'BSC_CHEM_Y2_Q1', 'C', 'Not really - I''m still exploring different areas', 3),
('BSC_CHEM_Y2_Q1_D', 'BSC_CHEM_Y2_Q1', 'D', 'No clue - everything feels confusing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Which Chemistry Branches Interest You? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q2', 'academic', 'BSC_CHEM', 2, 'Specialization Discovery', 'Which chemistry branches interest you most? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q2_A', 'BSC_CHEM_Y2_Q2', 'A', 'Organic Chemistry - synthesis, reactions, mechanisms', 1),
('BSC_CHEM_Y2_Q2_B', 'BSC_CHEM_Y2_Q2', 'B', 'Inorganic Chemistry - coordination compounds, materials', 2),
('BSC_CHEM_Y2_Q2_C', 'BSC_CHEM_Y2_Q2', 'C', 'Physical Chemistry - thermodynamics, quantum chemistry', 3),
('BSC_CHEM_Y2_Q2_D', 'BSC_CHEM_Y2_Q2', 'D', 'Analytical Chemistry - instrumentation, quality control', 4),
('BSC_CHEM_Y2_Q2_E', 'BSC_CHEM_Y2_Q2', 'E', 'Industrial/Applied Chemistry - real-world applications', 5),
('BSC_CHEM_Y2_Q2_F', 'BSC_CHEM_Y2_Q2', 'F', 'I''m not sure yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Year 1 vs Year 2 Interest Change
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q3', 'psychological', 'BSC_CHEM', 2, 'Year 2 Reflection', 'Compared to Year 1, your interest in chemistry has:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q3_A', 'BSC_CHEM_Y2_Q3', 'A', 'Increased significantly - I love it more now', 1),
('BSC_CHEM_Y2_Q3_B', 'BSC_CHEM_Y2_Q3', 'B', 'Stayed the same - still interested', 2),
('BSC_CHEM_Y2_Q3_C', 'BSC_CHEM_Y2_Q3', 'C', 'Decreased - some courses are boring', 3),
('BSC_CHEM_Y2_Q3_D', 'BSC_CHEM_Y2_Q3', 'D', 'Decreased significantly - questioning my choice', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Year 1 vs Year 2 Performance
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q4', 'academic', 'BSC_CHEM', 2, 'Year 2 Reflection', 'Your performance in Year 2 compared to Year 1:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q4_A', 'BSC_CHEM_Y2_Q4', 'A', 'Improved - I understand concepts better now', 1),
('BSC_CHEM_Y2_Q4_B', 'BSC_CHEM_Y2_Q4', 'B', 'Stayed similar - maintaining my level', 2),
('BSC_CHEM_Y2_Q4_C', 'BSC_CHEM_Y2_Q4', 'C', 'Declined - Year 2 is more challenging', 3),
('BSC_CHEM_Y2_Q4_D', 'BSC_CHEM_Y2_Q4', 'D', 'Declined significantly - struggling with advanced topics', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Which Year 2 Courses Excite You? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q5', 'academic', 'BSC_CHEM', 2, 'Year 2 Reflection', 'Among the courses you''re studying this year, which ones make you lose track of time? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q5_A', 'BSC_CHEM_Y2_Q5', 'A', 'Organic Chemistry II - reactions and mechanisms', 1),
('BSC_CHEM_Y2_Q5_B', 'BSC_CHEM_Y2_Q5', 'B', 'Physical Chemistry II - thermodynamics and kinetics', 2),
('BSC_CHEM_Y2_Q5_C', 'BSC_CHEM_Y2_Q5', 'C', 'Inorganic Chemistry II - coordination compounds', 3),
('BSC_CHEM_Y2_Q5_D', 'BSC_CHEM_Y2_Q5', 'D', 'Analytical Chemistry - instrumentation and methods', 4),
('BSC_CHEM_Y2_Q5_E', 'BSC_CHEM_Y2_Q5', 'E', 'Spectroscopy - IR, NMR, Mass spec', 5),
('BSC_CHEM_Y2_Q5_F', 'BSC_CHEM_Y2_Q5', 'F', 'None really - just getting through them', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Career Clarity Change
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q6', 'psychological', 'BSC_CHEM', 2, 'Year 2 Reflection', 'Your career clarity compared to Year 1:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q6_A', 'BSC_CHEM_Y2_Q6', 'A', 'Much clearer - I know what I want to do', 1),
('BSC_CHEM_Y2_Q6_B', 'BSC_CHEM_Y2_Q6', 'B', 'Somewhat clearer - narrowing down options', 2),
('BSC_CHEM_Y2_Q6_C', 'BSC_CHEM_Y2_Q6', 'C', 'Same - still exploring', 3),
('BSC_CHEM_Y2_Q6_D', 'BSC_CHEM_Y2_Q6', 'D', 'More confused - too many options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Lab vs Theory Preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q7', 'academic', 'BSC_CHEM', 2, 'Specialization Discovery', 'Your professor gives you a choice: Either work on a theoretical problem set OR do a hands-on lab experiment. What do you pick?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q7_A', 'BSC_CHEM_Y2_Q7', 'A', 'Problem set - I prefer working with equations and mechanisms', 1),
('BSC_CHEM_Y2_Q7_B', 'BSC_CHEM_Y2_Q7', 'B', 'Lab experiment - I like seeing chemistry in action', 2),
('BSC_CHEM_Y2_Q7_C', 'BSC_CHEM_Y2_Q7', 'C', 'Depends on the topic, both are interesting', 3),
('BSC_CHEM_Y2_Q7_D', 'BSC_CHEM_Y2_Q7', 'D', 'Whichever is easier to finish quickly', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: What Influenced Specialization Interest?
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q8', 'psychological', 'BSC_CHEM', 2, 'Specialization Discovery', 'What influenced your interest in a particular chemistry branch?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q8_A', 'BSC_CHEM_Y2_Q8', 'A', 'A great professor who made it interesting', 1),
('BSC_CHEM_Y2_Q8_B', 'BSC_CHEM_Y2_Q8', 'B', 'Doing well in that course', 2),
('BSC_CHEM_Y2_Q8_C', 'BSC_CHEM_Y2_Q8', 'C', 'Career opportunities in that field', 3),
('BSC_CHEM_Y2_Q8_D', 'BSC_CHEM_Y2_Q8', 'D', 'I haven''t developed a preference yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Advanced Concepts Comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q9', 'academic', 'BSC_CHEM', 2, 'Specialization Discovery', 'When you encounter advanced concepts like quantum chemistry, complex mechanisms, or sophisticated instrumentation, what''s your reaction?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q9_A', 'BSC_CHEM_Y2_Q9', 'A', 'Excited - I love challenging concepts', 1),
('BSC_CHEM_Y2_Q9_B', 'BSC_CHEM_Y2_Q9', 'B', 'Okay - I can work through them step by step', 2),
('BSC_CHEM_Y2_Q9_C', 'BSC_CHEM_Y2_Q9', 'C', 'Nervous - I need help from notes or classmates', 3),
('BSC_CHEM_Y2_Q9_D', 'BSC_CHEM_Y2_Q9', 'D', 'Overwhelmed - I usually skip these in exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Commitment Level
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q10', 'psychological', 'BSC_CHEM', 2, 'Specialization Discovery', 'How committed are you to pursuing chemistry as your career?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q10_A', 'BSC_CHEM_Y2_Q10', 'A', 'Very committed - Chemistry is my passion', 1),
('BSC_CHEM_Y2_Q10_B', 'BSC_CHEM_Y2_Q10', 'B', 'Committed - I see a future in chemistry', 2),
('BSC_CHEM_Y2_Q10_C', 'BSC_CHEM_Y2_Q10', 'C', 'Somewhat committed - exploring other options too', 3),
('BSC_CHEM_Y2_Q10_D', 'BSC_CHEM_Y2_Q10', 'D', 'Not very committed - considering pivoting', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B: CHEMISTRY SPECIALIZATION DEEP DIVE (Q11-Q26)
-- =====================================================

-- Q11: Organic Chemistry Specialization - Synthesis Planning (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q11', 'academic', 'BSC_CHEM', 2, 'Organic Chemistry', 'What aspects of organic chemistry excite you most? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q11_A', 'BSC_CHEM_Y2_Q11', 'A', 'Planning multi-step syntheses', 1),
('BSC_CHEM_Y2_Q11_B', 'BSC_CHEM_Y2_Q11', 'B', 'Understanding reaction mechanisms in depth', 2),
('BSC_CHEM_Y2_Q11_C', 'BSC_CHEM_Y2_Q11', 'C', 'Designing new compounds (drugs, materials)', 3),
('BSC_CHEM_Y2_Q11_D', 'BSC_CHEM_Y2_Q11', 'D', 'Medicinal chemistry and drug discovery', 4),
('BSC_CHEM_Y2_Q11_E', 'BSC_CHEM_Y2_Q11', 'E', 'Natural product synthesis', 5),
('BSC_CHEM_Y2_Q11_F', 'BSC_CHEM_Y2_Q11', 'F', 'Not particularly interested in organic', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Organic Chemistry - Reaction Mechanism Understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q12', 'academic', 'BSC_CHEM', 2, 'Organic Chemistry', 'When studying reaction mechanisms (SN1, SN2, E1, E2, etc.), you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q12_A', 'BSC_CHEM_Y2_Q12', 'A', 'Love understanding the electron flow and intermediates', 1),
('BSC_CHEM_Y2_Q12_B', 'BSC_CHEM_Y2_Q12', 'B', 'Can follow them but prefer memorizing patterns', 2),
('BSC_CHEM_Y2_Q12_C', 'BSC_CHEM_Y2_Q12', 'C', 'Find them confusing - too many steps', 3),
('BSC_CHEM_Y2_Q12_D', 'BSC_CHEM_Y2_Q12', 'D', 'Just memorize which reaction goes where', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Organic Chemistry - Multi-step Synthesis
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q13', 'academic', 'BSC_CHEM', 2, 'Organic Chemistry', 'When given a target molecule to synthesize, you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q13_A', 'BSC_CHEM_Y2_Q13', 'A', 'Enjoy planning the retrosynthetic analysis', 1),
('BSC_CHEM_Y2_Q13_B', 'BSC_CHEM_Y2_Q13', 'B', 'Can work through it with some help', 2),
('BSC_CHEM_Y2_Q13_C', 'BSC_CHEM_Y2_Q13', 'C', 'Find it overwhelming - too many possibilities', 3),
('BSC_CHEM_Y2_Q13_D', 'BSC_CHEM_Y2_Q13', 'D', 'Prefer single-step reactions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Inorganic Chemistry - Coordination Compounds
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q14', 'academic', 'BSC_CHEM', 2, 'Inorganic Chemistry', 'When studying coordination compounds and crystal field theory, you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q14_A', 'BSC_CHEM_Y2_Q14', 'A', 'Love understanding the geometry and bonding', 1),
('BSC_CHEM_Y2_Q14_B', 'BSC_CHEM_Y2_Q14', 'B', 'Find it interesting but challenging', 2),
('BSC_CHEM_Y2_Q14_C', 'BSC_CHEM_Y2_Q14', 'C', 'Find it abstract and hard to visualize', 3),
('BSC_CHEM_Y2_Q14_D', 'BSC_CHEM_Y2_Q14', 'D', 'Prefer other chemistry topics', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Inorganic Chemistry - Materials Interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q15', 'academic', 'BSC_CHEM', 2, 'Inorganic Chemistry', 'How interested are you in materials chemistry (nanomaterials, catalysts, etc.)?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q15_A', 'BSC_CHEM_Y2_Q15', 'A', 'Very interested - want to learn more', 1),
('BSC_CHEM_Y2_Q15_B', 'BSC_CHEM_Y2_Q15', 'B', 'Moderately interested', 2),
('BSC_CHEM_Y2_Q15_C', 'BSC_CHEM_Y2_Q15', 'C', 'Not very interested', 3),
('BSC_CHEM_Y2_Q15_D', 'BSC_CHEM_Y2_Q15', 'D', 'Haven''t thought about it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Physical Chemistry - Quantum Chemistry
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q16', 'academic', 'BSC_CHEM', 2, 'Physical Chemistry', 'When studying quantum chemistry and molecular orbital theory, you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q16_A', 'BSC_CHEM_Y2_Q16', 'A', 'Love the mathematical beauty and concepts', 1),
('BSC_CHEM_Y2_Q16_B', 'BSC_CHEM_Y2_Q16', 'B', 'Can follow it but find it abstract', 2),
('BSC_CHEM_Y2_Q16_C', 'BSC_CHEM_Y2_Q16', 'C', 'Struggle with the math and concepts', 3),
('BSC_CHEM_Y2_Q16_D', 'BSC_CHEM_Y2_Q16', 'D', 'Prefer more practical chemistry', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Physical Chemistry - Thermodynamics Comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q17', 'academic', 'BSC_CHEM', 2, 'Physical Chemistry', 'When calculating Gibbs free energy changes and equilibrium constants, you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q17_A', 'BSC_CHEM_Y2_Q17', 'A', 'Apply thermodynamic relationships systematically', 1),
('BSC_CHEM_Y2_Q17_B', 'BSC_CHEM_Y2_Q17', 'B', 'Work through numerical examples step by step', 2),
('BSC_CHEM_Y2_Q17_C', 'BSC_CHEM_Y2_Q17', 'C', 'Get confused by sign conventions', 3),
('BSC_CHEM_Y2_Q17_D', 'BSC_CHEM_Y2_Q17', 'D', 'Memorize formulas without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Analytical Chemistry - Instrumentation Interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q18', 'academic', 'BSC_CHEM', 2, 'Analytical Chemistry', 'How interested are you in analytical instrumentation (HPLC, GC-MS, NMR, etc.)?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q18_A', 'BSC_CHEM_Y2_Q18', 'A', 'Very interested - want to master these techniques', 1),
('BSC_CHEM_Y2_Q18_B', 'BSC_CHEM_Y2_Q18', 'B', 'Moderately interested - useful skills', 2),
('BSC_CHEM_Y2_Q18_C', 'BSC_CHEM_Y2_Q18', 'C', 'Not very interested', 3),
('BSC_CHEM_Y2_Q18_D', 'BSC_CHEM_Y2_Q18', 'D', 'Find it boring - just button pushing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Analytical Chemistry - Spectroscopic Interpretation
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q19', 'academic', 'BSC_CHEM', 2, 'Analytical Chemistry', 'When analyzing IR, NMR, or Mass spectra for structure elucidation, you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q19_A', 'BSC_CHEM_Y2_Q19', 'A', 'Enjoy the puzzle-solving aspect', 1),
('BSC_CHEM_Y2_Q19_B', 'BSC_CHEM_Y2_Q19', 'B', 'Can do it with reference tables', 2),
('BSC_CHEM_Y2_Q19_C', 'BSC_CHEM_Y2_Q19', 'C', 'Find it confusing - too many peaks', 3),
('BSC_CHEM_Y2_Q19_D', 'BSC_CHEM_Y2_Q19', 'D', 'Prefer other analytical methods', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Which Advanced Topics Fascinate You? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q20', 'academic', 'BSC_CHEM', 2, 'Chemistry Specialization', 'Which advanced chemistry topics fascinate you? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q20_A', 'BSC_CHEM_Y2_Q20', 'A', 'Green chemistry and sustainability', 1),
('BSC_CHEM_Y2_Q20_B', 'BSC_CHEM_Y2_Q20', 'B', 'Computational chemistry and modeling', 2),
('BSC_CHEM_Y2_Q20_C', 'BSC_CHEM_Y2_Q20', 'C', 'Biochemistry and medicinal chemistry', 3),
('BSC_CHEM_Y2_Q20_D', 'BSC_CHEM_Y2_Q20', 'D', 'Industrial process chemistry', 4),
('BSC_CHEM_Y2_Q20_E', 'BSC_CHEM_Y2_Q20', 'E', 'Materials science and nanotechnology', 5),
('BSC_CHEM_Y2_Q20_F', 'BSC_CHEM_Y2_Q20', 'F', 'Environmental chemistry', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Industrial Application Awareness
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q21', 'academic', 'BSC_CHEM', 2, 'Chemistry Specialization', 'How aware are you of industrial applications of chemistry?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q21_A', 'BSC_CHEM_Y2_Q21', 'A', 'Very aware - I research pharma/chemical companies', 1),
('BSC_CHEM_Y2_Q21_B', 'BSC_CHEM_Y2_Q21', 'B', 'Somewhat aware - know about major industries', 2),
('BSC_CHEM_Y2_Q21_C', 'BSC_CHEM_Y2_Q21', 'C', 'Not very aware - focused on academics', 3),
('BSC_CHEM_Y2_Q21_D', 'BSC_CHEM_Y2_Q21', 'D', 'Not aware at all', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Lab Technique Mastery
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q22', 'academic', 'BSC_CHEM', 2, 'Chemistry Specialization', 'How comfortable are you with advanced lab techniques?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q22_A', 'BSC_CHEM_Y2_Q22', 'A', 'Very comfortable - enjoy mastering new techniques', 1),
('BSC_CHEM_Y2_Q22_B', 'BSC_CHEM_Y2_Q22', 'B', 'Moderately comfortable - can learn with practice', 2),
('BSC_CHEM_Y2_Q22_C', 'BSC_CHEM_Y2_Q22', 'C', 'Uncomfortable - prefer theoretical work', 3),
('BSC_CHEM_Y2_Q22_D', 'BSC_CHEM_Y2_Q22', 'D', 'Avoid labs when possible', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Computational Chemistry Interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q23', 'academic', 'BSC_CHEM', 2, 'Chemistry Specialization', 'How interested are you in computational chemistry (molecular modeling, simulations)?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q23_A', 'BSC_CHEM_Y2_Q23', 'A', 'Very interested - want to learn programming for chemistry', 1),
('BSC_CHEM_Y2_Q23_B', 'BSC_CHEM_Y2_Q23', 'B', 'Moderately interested - seems useful', 2),
('BSC_CHEM_Y2_Q23_C', 'BSC_CHEM_Y2_Q23', 'C', 'Not very interested', 3),
('BSC_CHEM_Y2_Q23_D', 'BSC_CHEM_Y2_Q23', 'D', 'Prefer traditional wet lab chemistry', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Research Paper Reading
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q24', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'How often do you read chemistry research papers beyond your syllabus?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q24_A', 'BSC_CHEM_Y2_Q24', 'A', 'Regularly - I enjoy reading about new discoveries', 1),
('BSC_CHEM_Y2_Q24_B', 'BSC_CHEM_Y2_Q24', 'B', 'Occasionally - when something interests me', 2),
('BSC_CHEM_Y2_Q24_C', 'BSC_CHEM_Y2_Q24', 'C', 'Rarely - too difficult to understand', 3),
('BSC_CHEM_Y2_Q24_D', 'BSC_CHEM_Y2_Q24', 'D', 'Never - focus on coursework only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Scientific Writing Comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q25', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'How comfortable are you with scientific writing (lab reports, research summaries)?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q25_A', 'BSC_CHEM_Y2_Q25', 'A', 'Very comfortable - I enjoy writing scientifically', 1),
('BSC_CHEM_Y2_Q25_B', 'BSC_CHEM_Y2_Q25', 'B', 'Moderately comfortable - can do with practice', 2),
('BSC_CHEM_Y2_Q25_C', 'BSC_CHEM_Y2_Q25', 'C', 'Uncomfortable - find it difficult', 3),
('BSC_CHEM_Y2_Q25_D', 'BSC_CHEM_Y2_Q25', 'D', 'Avoid writing when possible', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Professor Interaction
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q26', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'How often do you interact with professors about chemistry beyond class?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q26_A', 'BSC_CHEM_Y2_Q26', 'A', 'Regularly - I ask questions and discuss topics', 1),
('BSC_CHEM_Y2_Q26_B', 'BSC_CHEM_Y2_Q26', 'B', 'Occasionally - when I need help', 2),
('BSC_CHEM_Y2_Q26_C', 'BSC_CHEM_Y2_Q26', 'C', 'Rarely - only for assignments', 3),
('BSC_CHEM_Y2_Q26_D', 'BSC_CHEM_Y2_Q26', 'D', 'Never - prefer to figure things out alone', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C: RESEARCH & SKILLS (Q27-Q30)
-- =====================================================

-- Q27: Research Experience Interest
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q27', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'Have you done or are you interested in doing research projects with professors?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q27_A', 'BSC_CHEM_Y2_Q27', 'A', 'Yes - already doing research', 1),
('BSC_CHEM_Y2_Q27_B', 'BSC_CHEM_Y2_Q27', 'B', 'Yes - want to start soon', 2),
('BSC_CHEM_Y2_Q27_C', 'BSC_CHEM_Y2_Q27', 'C', 'Maybe - not sure how to get started', 3),
('BSC_CHEM_Y2_Q27_D', 'BSC_CHEM_Y2_Q27', 'D', 'No - not interested in research', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Which Skills Do You Want to Develop? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q28', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'Which skills do you want to develop most? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q28_A', 'BSC_CHEM_Y2_Q28', 'A', 'Advanced lab techniques and instrumentation', 1),
('BSC_CHEM_Y2_Q28_B', 'BSC_CHEM_Y2_Q28', 'B', 'Computational chemistry and programming', 2),
('BSC_CHEM_Y2_Q28_C', 'BSC_CHEM_Y2_Q28', 'C', 'Scientific writing and communication', 3),
('BSC_CHEM_Y2_Q28_D', 'BSC_CHEM_Y2_Q28', 'D', 'Data analysis and statistics', 4),
('BSC_CHEM_Y2_Q28_E', 'BSC_CHEM_Y2_Q28', 'E', 'Project management and teamwork', 5),
('BSC_CHEM_Y2_Q28_F', 'BSC_CHEM_Y2_Q28', 'F', 'Not sure yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Problem-Solving Approach
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q29', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'When facing a difficult chemistry problem, you:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q29_A', 'BSC_CHEM_Y2_Q29', 'A', 'Break it down systematically and work through it', 1),
('BSC_CHEM_Y2_Q29_B', 'BSC_CHEM_Y2_Q29', 'B', 'Try different approaches until something works', 2),
('BSC_CHEM_Y2_Q29_C', 'BSC_CHEM_Y2_Q29', 'C', 'Look for similar examples or ask for help', 3),
('BSC_CHEM_Y2_Q29_D', 'BSC_CHEM_Y2_Q29', 'D', 'Get frustrated and move on', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Collaboration Preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q30', 'academic', 'BSC_CHEM', 2, 'Research & Skills', 'When working on chemistry projects, you prefer:', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q30_A', 'BSC_CHEM_Y2_Q30', 'A', 'Working in a team - collaboration helps', 1),
('BSC_CHEM_Y2_Q30_B', 'BSC_CHEM_Y2_Q30', 'B', 'Working independently - I work better alone', 2),
('BSC_CHEM_Y2_Q30_C', 'BSC_CHEM_Y2_Q30', 'C', 'Mix of both - depends on the project', 3),
('BSC_CHEM_Y2_Q30_D', 'BSC_CHEM_Y2_Q30', 'D', 'Avoid projects when possible', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D: COMPETITIVE EXAMS & CAREER DECISION (Q31-Q35)
-- =====================================================

-- Q31: Competitive Exam Planning
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q31', 'psychological', 'BSC_CHEM', 2, 'Competitive Exams', 'Are you planning to take competitive exams (GATE, CSIR-NET, IIT-JAM, etc.)?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q31_A', 'BSC_CHEM_Y2_Q31', 'A', 'Yes - already preparing', 1),
('BSC_CHEM_Y2_Q31_B', 'BSC_CHEM_Y2_Q31', 'B', 'Yes - will start preparing soon', 2),
('BSC_CHEM_Y2_Q31_C', 'BSC_CHEM_Y2_Q31', 'C', 'Maybe - considering it', 3),
('BSC_CHEM_Y2_Q31_D', 'BSC_CHEM_Y2_Q31', 'D', 'No - not planning to take any', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Which Competitive Exams Interest You? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q32', 'psychological', 'BSC_CHEM', 2, 'Competitive Exams', 'Which competitive exams are you considering? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q32_A', 'BSC_CHEM_Y2_Q32', 'A', 'GATE (for M.Tech/PhD)', 1),
('BSC_CHEM_Y2_Q32_B', 'BSC_CHEM_Y2_Q32', 'B', 'CSIR-NET (for PhD/JRF)', 2),
('BSC_CHEM_Y2_Q32_C', 'BSC_CHEM_Y2_Q32', 'C', 'IIT-JAM (for M.Sc)', 3),
('BSC_CHEM_Y2_Q32_D', 'BSC_CHEM_Y2_Q32', 'D', 'Other chemistry-related exams', 4),
('BSC_CHEM_Y2_Q32_E', 'BSC_CHEM_Y2_Q32', 'E', 'Not considering any', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Exam Preparation Confidence
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q33', 'psychological', 'BSC_CHEM', 2, 'Competitive Exams', 'How confident are you about preparing for competitive exams?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q33_A', 'BSC_CHEM_Y2_Q33', 'A', 'Very confident - I have a plan', 1),
('BSC_CHEM_Y2_Q33_B', 'BSC_CHEM_Y2_Q33', 'B', 'Moderately confident - will figure it out', 2),
('BSC_CHEM_Y2_Q33_C', 'BSC_CHEM_Y2_Q33', 'C', 'Not very confident - need guidance', 3),
('BSC_CHEM_Y2_Q33_D', 'BSC_CHEM_Y2_Q33', 'D', 'Not confident at all', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Post-Graduation Plans
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q34', 'psychological', 'BSC_CHEM', 2, 'Career Decision', 'What are your plans after B.Sc Chemistry?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q34_A', 'BSC_CHEM_Y2_Q34', 'A', 'M.Sc Chemistry - want to specialize', 1),
('BSC_CHEM_Y2_Q34_B', 'BSC_CHEM_Y2_Q34', 'B', 'M.Tech Chemical Engineering - applied focus', 2),
('BSC_CHEM_Y2_Q34_C', 'BSC_CHEM_Y2_Q34', 'C', 'PhD directly or after M.Sc', 3),
('BSC_CHEM_Y2_Q34_D', 'BSC_CHEM_Y2_Q34', 'D', 'Job after graduation', 4),
('BSC_CHEM_Y2_Q34_E', 'BSC_CHEM_Y2_Q34', 'E', 'Not sure yet', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Career Path Clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q35', 'psychological', 'BSC_CHEM', 2, 'Career Decision', 'How clear are you about your career path in chemistry?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q35_A', 'BSC_CHEM_Y2_Q35', 'A', 'Very clear - I know exactly what I want', 1),
('BSC_CHEM_Y2_Q35_B', 'BSC_CHEM_Y2_Q35', 'B', 'Somewhat clear - have a general direction', 2),
('BSC_CHEM_Y2_Q35_C', 'BSC_CHEM_Y2_Q35', 'C', 'Not very clear - exploring options', 3),
('BSC_CHEM_Y2_Q35_D', 'BSC_CHEM_Y2_Q35', 'D', 'Very unclear - need guidance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION E: FINANCIAL & PRACTICAL (Q36-Q40)
-- =====================================================

-- Q36: Financial Support for Higher Education
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q36', 'financial', 'BSC_CHEM', 2, 'Financial & Practical', 'How will you finance your higher education (M.Sc/M.Tech/PhD)?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q36_A', 'BSC_CHEM_Y2_Q36', 'A', 'Family support - no financial constraints', 1),
('BSC_CHEM_Y2_Q36_B', 'BSC_CHEM_Y2_Q36', 'B', 'Scholarship/fellowship - will apply', 2),
('BSC_CHEM_Y2_Q36_C', 'BSC_CHEM_Y2_Q36', 'C', 'Loan - will take education loan', 3),
('BSC_CHEM_Y2_Q36_D', 'BSC_CHEM_Y2_Q36', 'D', 'Not sure - financial concerns exist', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Which Financial Factors Concern You? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q37', 'financial', 'BSC_CHEM', 2, 'Financial & Practical', 'Which financial factors concern you about higher education? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q37_A', 'BSC_CHEM_Y2_Q37', 'A', 'Tuition fees for M.Sc/M.Tech', 1),
('BSC_CHEM_Y2_Q37_B', 'BSC_CHEM_Y2_Q37', 'B', 'Living expenses during studies', 2),
('BSC_CHEM_Y2_Q37_C', 'BSC_CHEM_Y2_Q37', 'C', 'Loss of income while studying', 3),
('BSC_CHEM_Y2_Q37_D', 'BSC_CHEM_Y2_Q37', 'D', 'PhD stipend adequacy', 4),
('BSC_CHEM_Y2_Q37_E', 'BSC_CHEM_Y2_Q37', 'E', 'No major concerns', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Geographic Flexibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q38', 'psychological', 'BSC_CHEM', 2, 'Financial & Practical', 'Are you willing to relocate for higher education or job opportunities?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q38_A', 'BSC_CHEM_Y2_Q38', 'A', 'Yes - anywhere in India or abroad', 1),
('BSC_CHEM_Y2_Q38_B', 'BSC_CHEM_Y2_Q38', 'B', 'Yes - within India', 2),
('BSC_CHEM_Y2_Q38_C', 'BSC_CHEM_Y2_Q38', 'C', 'Prefer to stay in current city/state', 3),
('BSC_CHEM_Y2_Q38_D', 'BSC_CHEM_Y2_Q38', 'D', 'Cannot relocate due to family constraints', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: Scholarship Awareness
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q39', 'financial', 'BSC_CHEM', 2, 'Financial & Practical', 'How aware are you of scholarships and fellowships for chemistry students?', 1, 'single_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q39_A', 'BSC_CHEM_Y2_Q39', 'A', 'Very aware - actively researching options', 1),
('BSC_CHEM_Y2_Q39_B', 'BSC_CHEM_Y2_Q39', 'B', 'Somewhat aware - know about major ones', 2),
('BSC_CHEM_Y2_Q39_C', 'BSC_CHEM_Y2_Q39', 'C', 'Not very aware - need to learn more', 3),
('BSC_CHEM_Y2_Q39_D', 'BSC_CHEM_Y2_Q39', 'D', 'Not aware at all', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: What Practical Concerns Do You Have? (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version, question_type) VALUES
('BSC_CHEM_Y2_Q40', 'psychological', 'BSC_CHEM', 2, 'Financial & Practical', 'What practical concerns do you have about your chemistry career? (Select up to 2)', 1, 'multi_select')
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category, question_type = EXCLUDED.question_type;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CHEM_Y2_Q40_A', 'BSC_CHEM_Y2_Q40', 'A', 'Job availability after graduation', 1),
('BSC_CHEM_Y2_Q40_B', 'BSC_CHEM_Y2_Q40', 'B', 'Salary expectations vs reality', 2),
('BSC_CHEM_Y2_Q40_C', 'BSC_CHEM_Y2_Q40', 'C', 'Work-life balance in chemistry careers', 3),
('BSC_CHEM_Y2_Q40_D', 'BSC_CHEM_Y2_Q40', 'D', 'Competition for good positions', 4),
('BSC_CHEM_Y2_Q40_E', 'BSC_CHEM_Y2_Q40', 'E', 'Need for further education (M.Sc/PhD)', 5),
('BSC_CHEM_Y2_Q40_F', 'BSC_CHEM_Y2_Q40', 'F', 'No major concerns', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- END OF MIGRATION 084
-- =====================================================
