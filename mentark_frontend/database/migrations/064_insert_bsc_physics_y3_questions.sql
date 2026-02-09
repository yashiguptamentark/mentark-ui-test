-- Migration: Insert B.Sc Physics Year 3 Questions
-- Description: Inserts 50 questions for B.Sc Physics Year 3 diagnostic
-- Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
-- Date: 2026-01-06
-- Total Questions: 50 (with multi-select where appropriate)

-- =============================================================================
-- SECTION 1: SUBJECT SPECIALIZATION CLARITY (Q1-Q6)
-- Focus: Which physics area excites you? What's your specialization?
-- =============================================================================

-- Q1: Which advanced physics topics excite you most? (Multi-select, up to 3)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q01',
  'Which advanced physics topics make you lose track of time? (Select up to 3)',
  'multi_select',
  'Subject Specialization',
  'B.Sc Physics Year 3',
  'Topic Interest',
  3,
  'BSC_PHYSICS',
  'easy',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q01_opt1', 'bsc_physics_y3_q01', 'Quantum Mechanics - the math and weirdness fascinates me', 1),
  ('bsc_physics_y3_q01_opt2', 'bsc_physics_y3_q01', 'Condensed Matter - materials and their properties', 2),
  ('bsc_physics_y3_q01_opt3', 'bsc_physics_y3_q01', 'Astrophysics - stars, galaxies, the universe', 3),
  ('bsc_physics_y3_q01_opt4', 'bsc_physics_y3_q01', 'Nuclear Physics - particles and forces', 4),
  ('bsc_physics_y3_q01_opt5', 'bsc_physics_y3_q01', 'Optics & Photonics - light and lasers', 5),
  ('bsc_physics_y3_q01_opt6', 'bsc_physics_y3_q01', 'Computational Physics - simulations and coding', 6),
  ('bsc_physics_y3_q01_opt7', 'bsc_physics_y3_q01', 'Statistical Mechanics - probability and systems', 7),
  ('bsc_physics_y3_q01_opt8', 'bsc_physics_y3_q01', 'None really excite me that much', 8);

-- Q2: When you think about your favorite physics area, you feel:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q02',
  'When you think about your favorite physics area, what comes to mind?',
  'single_choice',
  'Subject Specialization',
  'B.Sc Physics Year 3',
  'Career Vision',
  3,
  'BSC_PHYSICS',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q02_opt1', 'bsc_physics_y3_q02', 'I want to research this deeply - become an expert', 1),
  ('bsc_physics_y3_q02_opt2', 'bsc_physics_y3_q02', 'I want to apply this in industry - solve real problems', 2),
  ('bsc_physics_y3_q02_opt3', 'bsc_physics_y3_q02', 'I want to teach this - explain it to others', 3),
  ('bsc_physics_y3_q02_opt4', 'bsc_physics_y3_q02', 'I''m curious but not sure if I want to commit', 4);

-- Q3: Your specialization preference is:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q03',
  'How clear are you about which physics area you want to specialize in?',
  'single_choice',
  'Subject Specialization',
  'B.Sc Physics Year 3',
  'Clarity Level',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q03_opt1', 'bsc_physics_y3_q03', 'Very clear - I know exactly what I want', 1),
  ('bsc_physics_y3_q03_opt2', 'bsc_physics_y3_q03', 'Somewhat clear - I''m narrowing it down', 2),
  ('bsc_physics_y3_q03_opt3', 'bsc_physics_y3_q03', 'Not clear - still exploring different areas', 3);

-- Q4: In lab work, you prefer:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q04',
  'When doing lab work, what do you enjoy most?',
  'single_choice',
  'Subject Specialization',
  'B.Sc Physics Year 3',
  'Lab Preference',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q04_opt1', 'bsc_physics_y3_q04', 'Designing new experiments - being creative', 1),
  ('bsc_physics_y3_q04_opt2', 'bsc_physics_y3_q04', 'Following established protocols - doing it right', 2),
  ('bsc_physics_y3_q04_opt3', 'bsc_physics_y3_q04', 'Analyzing data from experiments - finding patterns', 3),
  ('bsc_physics_y3_q04_opt4', 'bsc_physics_y3_q04', 'I don''t really enjoy lab work', 4);

-- Q5: When solving physics problems, you enjoy:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q05',
  'What type of physics problem-solving do you enjoy most?',
  'single_choice',
  'Subject Specialization',
  'B.Sc Physics Year 3',
  'Problem Solving Style',
  3,
  'BSC_PHYSICS',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q05_opt1', 'bsc_physics_y3_q05', 'Deep theoretical derivations - working through the math', 1),
  ('bsc_physics_y3_q05_opt2', 'bsc_physics_y3_q05', 'Computational simulations - coding solutions', 2),
  ('bsc_physics_y3_q05_opt3', 'bsc_physics_y3_q05', 'Experimental design - planning how to test something', 3),
  ('bsc_physics_y3_q05_opt4', 'bsc_physics_y3_q05', 'Applied problem-solving - real-world applications', 4);

-- Q6: Your physics identity feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q06',
  'How do you feel when you say "I''m a physics student"?',
  'single_choice',
  'Subject Specialization',
  'B.Sc Physics Year 3',
  'Identity',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q06_opt1', 'bsc_physics_y3_q06', 'Proud - this is who I am', 1),
  ('bsc_physics_y3_q06_opt2', 'bsc_physics_y3_q06', 'Okay - it''s what I study', 2),
  ('bsc_physics_y3_q06_opt3', 'bsc_physics_y3_q06', 'Uncertain - not sure if this is right for me', 3);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- Focus: JAM/GATE prep status, confidence, strategy
-- =============================================================================

-- Q7: JAM preparation status:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q07',
  'How long have you been preparing for JAM (Joint Admission Test for M.Sc)?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Physics Year 3',
  'JAM Prep',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q07_opt1', 'bsc_physics_y3_q07', 'Started 6+ months ago - well prepared', 1),
  ('bsc_physics_y3_q07_opt2', 'bsc_physics_y3_q07', 'Started 3-6 months ago - making progress', 2),
  ('bsc_physics_y3_q07_opt3', 'bsc_physics_y3_q07', 'Just started (1-3 months) - catching up', 3),
  ('bsc_physics_y3_q07_opt4', 'bsc_physics_y3_q07', 'Not started yet - planning to', 4),
  ('bsc_physics_y3_q07_opt5', 'bsc_physics_y3_q07', 'Not planning to take JAM', 5);

-- Q8: GATE preparation status:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q08',
  'How long have you been preparing for GATE (for M.Tech)?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Physics Year 3',
  'GATE Prep',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q08_opt1', 'bsc_physics_y3_q08', 'Started 6+ months ago - well prepared', 1),
  ('bsc_physics_y3_q08_opt2', 'bsc_physics_y3_q08', 'Started 3-6 months ago - making progress', 2),
  ('bsc_physics_y3_q08_opt3', 'bsc_physics_y3_q08', 'Just started - catching up', 3),
  ('bsc_physics_y3_q08_opt4', 'bsc_physics_y3_q08', 'Not started yet - planning to', 4),
  ('bsc_physics_y3_q08_opt5', 'bsc_physics_y3_q08', 'Not planning to take GATE', 5);

-- Q9: Your realistic JAM rank expectation:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q09',
  'Based on your preparation, what JAM rank do you realistically expect?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Physics Year 3',
  'JAM Confidence',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q09_opt1', 'bsc_physics_y3_q09', 'Top 100 - IIT/IISER guaranteed', 1),
  ('bsc_physics_y3_q09_opt2', 'bsc_physics_y3_q09', 'Top 500 - Good IITs possible', 2),
  ('bsc_physics_y3_q09_opt3', 'bsc_physics_y3_q09', 'Top 1000 - Decent institutes', 3),
  ('bsc_physics_y3_q09_opt4', 'bsc_physics_y3_q09', 'Top 2000+ - Backup options', 4),
  ('bsc_physics_y3_q09_opt5', 'bsc_physics_y3_q09', 'Not sure / Not attempting', 5);

-- Q10: Your realistic GATE rank expectation:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q10',
  'Based on your preparation, what GATE rank do you realistically expect?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Physics Year 3',
  'GATE Confidence',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q10_opt1', 'bsc_physics_y3_q10', 'Top 500 - Top IITs', 1),
  ('bsc_physics_y3_q10_opt2', 'bsc_physics_y3_q10', 'Top 2000 - Good IITs/NITs', 2),
  ('bsc_physics_y3_q10_opt3', 'bsc_physics_y3_q10', 'Top 5000 - Decent options', 3),
  ('bsc_physics_y3_q10_opt4', 'bsc_physics_y3_q10', 'Top 10000+ - Backup', 4),
  ('bsc_physics_y3_q10_opt5', 'bsc_physics_y3_q10', 'Not sure / Not attempting', 5);

-- Q11: Exam preparation feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q11',
  'How does exam preparation (JAM/GATE) feel right now?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Physics Year 3',
  'Prep Pressure',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q11_opt1', 'bsc_physics_y3_q11', 'Manageable - I can handle it', 1),
  ('bsc_physics_y3_q11_opt2', 'bsc_physics_y3_q11', 'Challenging but doable', 2),
  ('bsc_physics_y3_q11_opt3', 'bsc_physics_y3_q11', 'Overwhelming - too much pressure', 3),
  ('bsc_physics_y3_q11_opt4', 'bsc_physics_y3_q11', 'Not a priority for me', 4);

-- Q12: If you don't crack JAM/GATE, you would:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q12',
  'If you don''t get a good rank in JAM/GATE, what would you do?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Physics Year 3',
  'Backup Plan',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q12_opt1', 'bsc_physics_y3_q12', 'Try again next year - I''m determined', 1),
  ('bsc_physics_y3_q12_opt2', 'bsc_physics_y3_q12', 'Apply to lower-tier institutes - something is better', 2),
  ('bsc_physics_y3_q12_opt3', 'bsc_physics_y3_q12', 'Switch to job search - time to earn', 3),
  ('bsc_physics_y3_q12_opt4', 'bsc_physics_y3_q12', 'Consider other paths - explore options', 4);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- Focus: Family support, loans, income urgency, family pressure
-- =============================================================================

-- Q13: Family financial support for M.Sc/M.Tech:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q13',
  'Can your family support you financially for M.Sc or M.Tech?',
  'single_choice',
  'Financial Reality',
  'B.Sc Physics Year 3',
  'Family Support',
  3,
  'BSC_PHYSICS',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q13_opt1', 'bsc_physics_y3_q13', 'Yes, comfortably - can support ₹50k-1L per year', 1),
  ('bsc_physics_y3_q13_opt2', 'bsc_physics_y3_q13', 'Yes, with planning - can support ₹30-50k per year', 2),
  ('bsc_physics_y3_q13_opt3', 'bsc_physics_y3_q13', 'Limited support - only ₹10-30k per year', 3),
  ('bsc_physics_y3_q13_opt4', 'bsc_physics_y3_q13', 'Cannot support - I need to earn soon', 4);

-- Q14: Do you have education loans?
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q14',
  'Do you have any education loans?',
  'single_choice',
  'Financial Reality',
  'B.Sc Physics Year 3',
  'Loan Burden',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q14_opt1', 'bsc_physics_y3_q14', 'No loans - family paid', 1),
  ('bsc_physics_y3_q14_opt2', 'bsc_physics_y3_q14', 'Small loan (₹2-5 lakhs)', 2),
  ('bsc_physics_y3_q14_opt3', 'bsc_physics_y3_q14', 'Medium loan (₹5-10 lakhs)', 3),
  ('bsc_physics_y3_q14_opt4', 'bsc_physics_y3_q14', 'High loan (₹10+ lakhs)', 4);

-- Q15: Financial independence urgency:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q15',
  'How urgently do you need to start earning money?',
  'single_choice',
  'Financial Reality',
  'B.Sc Physics Year 3',
  'Income Urgency',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q15_opt1', 'bsc_physics_y3_q15', 'Very urgent - need income within 6 months', 1),
  ('bsc_physics_y3_q15_opt2', 'bsc_physics_y3_q15', 'Urgent - need income within 1-2 years', 2),
  ('bsc_physics_y3_q15_opt3', 'bsc_physics_y3_q15', 'Can wait 2-3 years - okay with M.Sc/M.Tech', 3),
  ('bsc_physics_y3_q15_opt4', 'bsc_physics_y3_q15', 'Can wait 5+ years - PhD is fine', 4);

-- Q16: Family expectations about your career:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q16',
  'What do your family members expect from your career?',
  'single_choice',
  'Financial Reality',
  'B.Sc Physics Year 3',
  'Family Pressure',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q16_opt1', 'bsc_physics_y3_q16', 'Do what makes you happy - no pressure', 1),
  ('bsc_physics_y3_q16_opt2', 'bsc_physics_y3_q16', 'We support you but need clarity on your plan', 2),
  ('bsc_physics_y3_q16_opt3', 'bsc_physics_y3_q16', 'You need to start earning soon', 3),
  ('bsc_physics_y3_q16_opt4', 'bsc_physics_y3_q16', 'We invested in your education - show results', 4);

-- Q17: When you see B.Tech friends earning ₹12-15 LPA, you feel:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q17',
  'When you see your B.Tech friends earning ₹12-15 LPA, how do you feel?',
  'single_choice',
  'Financial Reality',
  'B.Sc Physics Year 3',
  'Comparison',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q17_opt1', 'bsc_physics_y3_q17', 'Happy for them - my path is different', 1),
  ('bsc_physics_y3_q17_opt2', 'bsc_physics_y3_q17', 'Slightly anxious but okay with my choice', 2),
  ('bsc_physics_y3_q17_opt3', 'bsc_physics_y3_q17', 'Very anxious - questioning my choice', 3),
  ('bsc_physics_y3_q17_opt4', 'bsc_physics_y3_q17', 'Regretful - should have done B.Tech', 4);

-- Q18: Financial risk tolerance for career:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q18',
  'How much financial risk can you take for your career?',
  'single_choice',
  'Financial Reality',
  'B.Sc Physics Year 3',
  'Risk Tolerance',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q18_opt1', 'bsc_physics_y3_q18', 'High risk - can wait for long-term gain', 1),
  ('bsc_physics_y3_q18_opt2', 'bsc_physics_y3_q18', 'Medium risk - balanced approach', 2),
  ('bsc_physics_y3_q18_opt3', 'bsc_physics_y3_q18', 'Low risk - need stability and income', 3);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- Focus: Physics identity, pivot openness, long-term vision
-- =============================================================================

-- Q19: You see yourself as a physicist in 10 years:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q19',
  'Do you see yourself as a physicist in 10 years?',
  'single_choice',
  'Career Commitment',
  'B.Sc Physics Year 3',
  'Long-term Vision',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q19_opt1', 'bsc_physics_y3_q19', 'Definitely yes - this is my path', 1),
  ('bsc_physics_y3_q19_opt2', 'bsc_physics_y3_q19', 'Probably yes - likely to continue', 2),
  ('bsc_physics_y3_q19_opt3', 'bsc_physics_y3_q19', 'Maybe - depends on opportunities', 3),
  ('bsc_physics_y3_q19_opt4', 'bsc_physics_y3_q19', 'Probably not - considering other paths', 4);

-- Q20: If you had to pivot away from physics, you would consider: (Multi-select, up to 3)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q20',
  'If you had to switch away from physics, which paths would you consider? (Select up to 3)',
  'multi_select',
  'Career Commitment',
  'B.Sc Physics Year 3',
  'Pivot Options',
  3,
  'BSC_PHYSICS',
  'moderate',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q20_opt1', 'bsc_physics_y3_q20', 'Data Science / Machine Learning', 1),
  ('bsc_physics_y3_q20_opt2', 'bsc_physics_y3_q20', 'Software Engineering / Tech', 2),
  ('bsc_physics_y3_q20_opt3', 'bsc_physics_y3_q20', 'Finance / Quantitative Finance', 3),
  ('bsc_physics_y3_q20_opt4', 'bsc_physics_y3_q20', 'MBA / Business', 4),
  ('bsc_physics_y3_q20_opt5', 'bsc_physics_y3_q20', 'Teaching (schools/coaching)', 5),
  ('bsc_physics_y3_q20_opt6', 'bsc_physics_y3_q20', 'Not considering any pivot', 6);

-- Q21: Your B.Sc Physics degree feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q21',
  'How do you feel about your B.Sc Physics degree now?',
  'single_choice',
  'Career Commitment',
  'B.Sc Physics Year 3',
  'Degree Satisfaction',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q21_opt1', 'bsc_physics_y3_q21', 'Perfect fit - exactly what I wanted', 1),
  ('bsc_physics_y3_q21_opt2', 'bsc_physics_y3_q21', 'Good but incomplete - need more', 2),
  ('bsc_physics_y3_q21_opt3', 'bsc_physics_y3_q21', 'Not what I expected', 3),
  ('bsc_physics_y3_q21_opt4', 'bsc_physics_y3_q21', 'Wasted time - should have done B.Tech', 4);

-- Q22: You feel proud saying "I'm a physics graduate":
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q22',
  'How proud do you feel saying "I''m a physics graduate"?',
  'single_choice',
  'Career Commitment',
  'B.Sc Physics Year 3',
  'Identity Pride',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q22_opt1', 'bsc_physics_y3_q22', 'Very proud - this is who I am', 1),
  ('bsc_physics_y3_q22_opt2', 'bsc_physics_y3_q22', 'Moderately proud - it''s okay', 2),
  ('bsc_physics_y3_q22_opt3', 'bsc_physics_y3_q22', 'Not really proud - just a degree', 3);

-- Q23: Long-term career vision (5-10 years):
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q23',
  'Where do you see yourself in 5-10 years?',
  'single_choice',
  'Career Commitment',
  'B.Sc Physics Year 3',
  'Career Vision',
  3,
  'BSC_PHYSICS',
  'moderate',
  35
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q23_opt1', 'bsc_physics_y3_q23', 'Research scientist / Professor', 1),
  ('bsc_physics_y3_q23_opt2', 'bsc_physics_y3_q23', 'Industry R&D engineer', 2),
  ('bsc_physics_y3_q23_opt3', 'bsc_physics_y3_q23', 'Data scientist / Tech professional', 3),
  ('bsc_physics_y3_q23_opt4', 'bsc_physics_y3_q23', 'Teacher / Educator', 4),
  ('bsc_physics_y3_q23_opt5', 'bsc_physics_y3_q23', 'Business / Management role', 5),
  ('bsc_physics_y3_q23_opt6', 'bsc_physics_y3_q23', 'Unclear / Don''t know', 6);

-- Q24: Commitment to physics path:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q24',
  'How committed are you to continuing in physics?',
  'single_choice',
  'Career Commitment',
  'B.Sc Physics Year 3',
  'Commitment Level',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q24_opt1', 'bsc_physics_y3_q24', 'Fully committed - no doubts', 1),
  ('bsc_physics_y3_q24_opt2', 'bsc_physics_y3_q24', 'Committed but open to alternatives', 2),
  ('bsc_physics_y3_q24_opt3', 'bsc_physics_y3_q24', 'Exploring - not fully committed', 3),
  ('bsc_physics_y3_q24_opt4', 'bsc_physics_y3_q24', 'Low commitment - actively considering exit', 4);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- Focus: Portfolio, projects, internships, skills
-- =============================================================================

-- Q25: Do you have physics projects/portfolio?
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q25',
  'Do you have physics projects or a portfolio to show?',
  'single_choice',
  'Application Readiness',
  'B.Sc Physics Year 3',
  'Portfolio',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q25_opt1', 'bsc_physics_y3_q25', 'Yes - multiple projects (3+)', 1),
  ('bsc_physics_y3_q25_opt2', 'bsc_physics_y3_q25', 'Some projects (1-2)', 2),
  ('bsc_physics_y3_q25_opt3', 'bsc_physics_y3_q25', 'No projects yet', 3);

-- Q26: Coding skills level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q26',
  'What''s your coding skill level?',
  'single_choice',
  'Application Readiness',
  'B.Sc Physics Year 3',
  'Coding Skills',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q26_opt1', 'bsc_physics_y3_q26', 'Advanced - Python/C++/MATLAB, multiple projects', 1),
  ('bsc_physics_y3_q26_opt2', 'bsc_physics_y3_q26', 'Intermediate - basics, some projects', 2),
  ('bsc_physics_y3_q26_opt3', 'bsc_physics_y3_q26', 'Beginner - just learning', 3),
  ('bsc_physics_y3_q26_opt4', 'bsc_physics_y3_q26', 'No coding skills', 4);

-- Q27: Internship/industry exposure:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q27',
  'Have you done any internships or industry exposure?',
  'single_choice',
  'Application Readiness',
  'B.Sc Physics Year 3',
  'Internship',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q27_opt1', 'bsc_physics_y3_q27', 'Yes - done 1+ internships', 1),
  ('bsc_physics_y3_q27_opt2', 'bsc_physics_y3_q27', 'Applied but didn''t get', 2),
  ('bsc_physics_y3_q27_opt3', 'bsc_physics_y3_q27', 'Planning to apply', 3),
  ('bsc_physics_y3_q27_opt4', 'bsc_physics_y3_q27', 'Not considering internships', 4);

-- Q28: Research experience:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q28',
  'Do you have any research experience?',
  'single_choice',
  'Application Readiness',
  'B.Sc Physics Year 3',
  'Research Experience',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q28_opt1', 'bsc_physics_y3_q28', 'Yes - worked with professor on project', 1),
  ('bsc_physics_y3_q28_opt2', 'bsc_physics_y3_q28', 'Some exposure - read papers, attended seminars', 2),
  ('bsc_physics_y3_q28_opt3', 'bsc_physics_y3_q28', 'No research exposure', 3);

-- Q29: Skills you've built outside syllabus: (Multi-select, up to 3)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q29',
  'What skills have you built outside your syllabus? (Select up to 3)',
  'multi_select',
  'Application Readiness',
  'B.Sc Physics Year 3',
  'Skills Building',
  3,
  'BSC_PHYSICS',
  'moderate',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q29_opt1', 'bsc_physics_y3_q29', 'Coding (Python, MATLAB, etc.)', 1),
  ('bsc_physics_y3_q29_opt2', 'bsc_physics_y3_q29', 'Data analysis', 2),
  ('bsc_physics_y3_q29_opt3', 'bsc_physics_y3_q29', 'Scientific writing', 3),
  ('bsc_physics_y3_q29_opt4', 'bsc_physics_y3_q29', 'Teaching / Tutoring', 4),
  ('bsc_physics_y3_q29_opt5', 'bsc_physics_y3_q29', 'None significant', 5);

-- Q30: Application readiness for M.Sc/M.Tech:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q30',
  'How ready are you to apply for M.Sc or M.Tech?',
  'single_choice',
  'Application Readiness',
  'B.Sc Physics Year 3',
  'Readiness Level',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q30_opt1', 'bsc_physics_y3_q30', 'Ready - portfolio, projects, prep done', 1),
  ('bsc_physics_y3_q30_opt2', 'bsc_physics_y3_q30', 'Building - in progress', 2),
  ('bsc_physics_y3_q30_opt3', 'bsc_physics_y3_q30', 'Not ready - need to build', 3);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- Focus: Research interest vs industry interest, work environment
-- =============================================================================

-- Q31: Research work feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q31',
  'How do you feel about research work (papers, projects)?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Physics Year 3',
  'Research Interest',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q31_opt1', 'bsc_physics_y3_q31', 'Exciting - want to do more', 1),
  ('bsc_physics_y3_q31_opt2', 'bsc_physics_y3_q31', 'Interesting but challenging', 2),
  ('bsc_physics_y3_q31_opt3', 'bsc_physics_y3_q31', 'Okay - not passionate', 3),
  ('bsc_physics_y3_q31_opt4', 'bsc_physics_y3_q31', 'Boring - not for me', 4);

-- Q32: Industry R&D work feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q32',
  'How do you feel about industry R&D work?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Physics Year 3',
  'Industry Interest',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q32_opt1', 'bsc_physics_y3_q32', 'Exciting - want to apply physics', 1),
  ('bsc_physics_y3_q32_opt2', 'bsc_physics_y3_q32', 'Interesting - good balance', 2),
  ('bsc_physics_y3_q32_opt3', 'bsc_physics_y3_q32', 'Okay - need to explore', 3),
  ('bsc_physics_y3_q32_opt4', 'bsc_physics_y3_q32', 'Not interested', 4);

-- Q33: PhD path feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q33',
  'How do you feel about doing a PhD?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Physics Year 3',
  'PhD Interest',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q33_opt1', 'bsc_physics_y3_q33', 'Definitely want to do', 1),
  ('bsc_physics_y3_q33_opt2', 'bsc_physics_y3_q33', 'Considering - if I get good institute', 2),
  ('bsc_physics_y3_q33_opt3', 'bsc_physics_y3_q33', 'Not sure', 3),
  ('bsc_physics_y3_q33_opt4', 'bsc_physics_y3_q33', 'Don''t want to do', 4);

-- Q34: Industry job feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q34',
  'How do you feel about getting an industry job (after M.Tech or directly)?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Physics Year 3',
  'Industry Job Interest',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q34_opt1', 'bsc_physics_y3_q34', 'Want to start earning', 1),
  ('bsc_physics_y3_q34_opt2', 'bsc_physics_y3_q34', 'Considering as option', 2),
  ('bsc_physics_y3_q34_opt3', 'bsc_physics_y3_q34', 'Not interested', 3);

-- Q35: Research vs Industry preference:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q35',
  'Do you prefer research or industry work?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Physics Year 3',
  'Preference',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q35_opt1', 'bsc_physics_y3_q35', 'Strongly prefer research', 1),
  ('bsc_physics_y3_q35_opt2', 'bsc_physics_y3_q35', 'Prefer research but open to industry', 2),
  ('bsc_physics_y3_q35_opt3', 'bsc_physics_y3_q35', 'Prefer industry but open to research', 3),
  ('bsc_physics_y3_q35_opt4', 'bsc_physics_y3_q35', 'Strongly prefer industry', 4),
  ('bsc_physics_y3_q35_opt5', 'bsc_physics_y3_q35', 'Don''t know', 5);

-- Q36: Work environment preference:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q36',
  'Which work environment appeals to you most?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Physics Year 3',
  'Work Environment',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q36_opt1', 'bsc_physics_y3_q36', 'Academic - university, research labs', 1),
  ('bsc_physics_y3_q36_opt2', 'bsc_physics_y3_q36', 'Industry R&D - companies, startups', 2),
  ('bsc_physics_y3_q36_opt3', 'bsc_physics_y3_q36', 'Tech companies - data science, software', 3),
  ('bsc_physics_y3_q36_opt4', 'bsc_physics_y3_q36', 'Teaching - schools, colleges', 4),
  ('bsc_physics_y3_q36_opt5', 'bsc_physics_y3_q36', 'Flexible / Don''t know', 5);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- Focus: Location flexibility, metro necessity
-- =============================================================================

-- Q37: Location flexibility for higher studies/job:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q37',
  'How flexible are you about location for higher studies or job?',
  'single_choice',
  'Geographic & Mobility',
  'B.Sc Physics Year 3',
  'Mobility',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q37_opt1', 'bsc_physics_y3_q37', 'Anywhere in India - fully flexible', 1),
  ('bsc_physics_y3_q37_opt2', 'bsc_physics_y3_q37', 'Metros and major cities only', 2),
  ('bsc_physics_y3_q37_opt3', 'bsc_physics_y3_q37', 'Specific regions only', 3),
  ('bsc_physics_y3_q37_opt4', 'bsc_physics_y3_q37', 'Same state/city - prefer staying close', 4);

-- Q38: Metro city necessity:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q38',
  'Do you need to be in a metro city (Mumbai, Delhi, Bangalore, etc.)?',
  'single_choice',
  'Geographic & Mobility',
  'B.Sc Physics Year 3',
  'Metro Necessity',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q38_opt1', 'bsc_physics_y3_q38', 'Must be in metro - opportunities are there', 1),
  ('bsc_physics_y3_q38_opt2', 'bsc_physics_y3_q38', 'Prefer metro but flexible', 2),
  ('bsc_physics_y3_q38_opt3', 'bsc_physics_y3_q38', 'Not necessary - anywhere is fine', 3);

-- Q39: Preferred cities for career: (Multi-select, up to 3)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q39',
  'Which cities would you prefer for your career? (Select up to 3)',
  'multi_select',
  'Geographic & Mobility',
  'B.Sc Physics Year 3',
  'City Preference',
  3,
  'BSC_PHYSICS',
  'moderate',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q39_opt1', 'bsc_physics_y3_q39', 'Mumbai', 1),
  ('bsc_physics_y3_q39_opt2', 'bsc_physics_y3_q39', 'Delhi / NCR', 2),
  ('bsc_physics_y3_q39_opt3', 'bsc_physics_y3_q39', 'Bangalore', 3),
  ('bsc_physics_y3_q39_opt4', 'bsc_physics_y3_q39', 'Hyderabad', 4),
  ('bsc_physics_y3_q39_opt5', 'bsc_physics_y3_q39', 'Pune', 5),
  ('bsc_physics_y3_q39_opt6', 'bsc_physics_y3_q39', 'Chennai', 6),
  ('bsc_physics_y3_q39_opt7', 'bsc_physics_y3_q39', 'Kolkata', 7),
  ('bsc_physics_y3_q39_opt8', 'bsc_physics_y3_q39', 'Anywhere - flexible', 8);

-- Q40: Location constraints impact:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q40',
  'How much do location constraints affect your career choices?',
  'single_choice',
  'Geographic & Mobility',
  'B.Sc Physics Year 3',
  'Constraint Impact',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q40_opt1', 'bsc_physics_y3_q40', 'No constraints - fully flexible', 1),
  ('bsc_physics_y3_q40_opt2', 'bsc_physics_y3_q40', 'Some constraints but manageable', 2),
  ('bsc_physics_y3_q40_opt3', 'bsc_physics_y3_q40', 'Significant constraints - limits options', 3);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (Q41-Q45)
-- Focus: Decision clarity, worries, time pressure, support
-- =============================================================================

-- Q41: Decision-making about next step feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q41',
  'How clear are you about your next step after graduation?',
  'single_choice',
  'Pressure & Decision',
  'B.Sc Physics Year 3',
  'Decision Clarity',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q41_opt1', 'bsc_physics_y3_q41', 'Very clear - I know exactly what to do', 1),
  ('bsc_physics_y3_q41_opt2', 'bsc_physics_y3_q41', 'Somewhat clear - narrowing down', 2),
  ('bsc_physics_y3_q41_opt3', 'bsc_physics_y3_q41', 'Very unclear - confused', 3);

-- Q42: Biggest worries right now? (Multi-select, up to 2)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q42',
  'What are your biggest worries right now? (Select up to 2)',
  'multi_select',
  'Pressure & Decision',
  'B.Sc Physics Year 3',
  'Worries',
  3,
  'BSC_PHYSICS',
  'moderate',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q42_opt1', 'bsc_physics_y3_q42', 'Not getting into good M.Sc/M.Tech', 1),
  ('bsc_physics_y3_q42_opt2', 'bsc_physics_y3_q42', 'Financial pressure', 2),
  ('bsc_physics_y3_q42_opt3', 'bsc_physics_y3_q42', 'Choosing wrong path', 3),
  ('bsc_physics_y3_q42_opt4', 'bsc_physics_y3_q42', 'Wasting time', 4),
  ('bsc_physics_y3_q42_opt5', 'bsc_physics_y3_q42', 'Family expectations', 5),
  ('bsc_physics_y3_q42_opt6', 'bsc_physics_y3_q42', 'Social comparison with friends', 6);

-- Q43: Time pressure feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q43',
  'How much time pressure do you feel right now?',
  'single_choice',
  'Pressure & Decision',
  'B.Sc Physics Year 3',
  'Time Pressure',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q43_opt1', 'bsc_physics_y3_q43', 'Manageable - I have time', 1),
  ('bsc_physics_y3_q43_opt2', 'bsc_physics_y3_q43', 'Moderate - need to decide soon', 2),
  ('bsc_physics_y3_q43_opt3', 'bsc_physics_y3_q43', 'High - decisions needed now', 3),
  ('bsc_physics_y3_q43_opt4', 'bsc_physics_y3_q43', 'Overwhelming - too much pressure', 4);

-- Q44: Decision paralysis level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q44',
  'How easy is it for you to make decisions about your career?',
  'single_choice',
  'Pressure & Decision',
  'B.Sc Physics Year 3',
  'Decision Paralysis',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q44_opt1', 'bsc_physics_y3_q44', 'Can decide easily', 1),
  ('bsc_physics_y3_q44_opt2', 'bsc_physics_y3_q44', 'Takes time but can decide', 2),
  ('bsc_physics_y3_q44_opt3', 'bsc_physics_y3_q44', 'Stuck - can''t decide', 3);

-- Q45: Support system for decisions:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q45',
  'Do you have people to guide you in career decisions?',
  'single_choice',
  'Pressure & Decision',
  'B.Sc Physics Year 3',
  'Support System',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q45_opt1', 'bsc_physics_y3_q45', 'Yes - have mentors/professors to guide', 1),
  ('bsc_physics_y3_q45_opt2', 'bsc_physics_y3_q45', 'Some guidance - family/friends', 2),
  ('bsc_physics_y3_q45_opt3', 'bsc_physics_y3_q45', 'No guidance - figuring alone', 3);

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS - JAM/GATE READINESS (Q46-Q47)
-- Focus: Prep intensity, mock test performance
-- =============================================================================

-- Q46: JAM preparation intensity:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q46',
  'How many hours per week are you spending on JAM preparation?',
  'single_choice',
  'JAM/GATE Readiness',
  'B.Sc Physics Year 3',
  'Prep Intensity',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q46_opt1', 'bsc_physics_y3_q46', '40+ hours per week', 1),
  ('bsc_physics_y3_q46_opt2', 'bsc_physics_y3_q46', '20-40 hours per week', 2),
  ('bsc_physics_y3_q46_opt3', 'bsc_physics_y3_q46', '10-20 hours per week', 3),
  ('bsc_physics_y3_q46_opt4', 'bsc_physics_y3_q46', 'Less than 10 hours per week', 4),
  ('bsc_physics_y3_q46_opt5', 'bsc_physics_y3_q46', 'Not preparing for JAM', 5);

-- Q47: JAM mock test performance:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q47',
  'What rank are you getting in JAM mock tests?',
  'single_choice',
  'JAM/GATE Readiness',
  'B.Sc Physics Year 3',
  'Mock Performance',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q47_opt1', 'bsc_physics_y3_q47', 'Consistently Top 500', 1),
  ('bsc_physics_y3_q47_opt2', 'bsc_physics_y3_q47', 'Top 500-1000', 2),
  ('bsc_physics_y3_q47_opt3', 'bsc_physics_y3_q47', 'Top 1000-2000', 3),
  ('bsc_physics_y3_q47_opt4', 'bsc_physics_y3_q47', 'Below 2000', 4),
  ('bsc_physics_y3_q47_opt5', 'bsc_physics_y3_q47', 'Not taking mocks', 5);

-- =============================================================================
-- SECTION 10: ENHANCED ANALYTICS - APPLICATION PORTFOLIO (Q48-Q49)
-- Focus: Projects, GitHub, publications
-- =============================================================================

-- Q48: Projects you've completed: (Multi-select)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q48',
  'What types of projects have you completed? (Select all that apply)',
  'multi_select',
  'Application Portfolio',
  'B.Sc Physics Year 3',
  'Projects',
  3,
  'BSC_PHYSICS',
  'moderate',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q48_opt1', 'bsc_physics_y3_q48', 'Computational physics projects', 1),
  ('bsc_physics_y3_q48_opt2', 'bsc_physics_y3_q48', 'Experimental projects', 2),
  ('bsc_physics_y3_q48_opt3', 'bsc_physics_y3_q48', 'Theoretical analysis projects', 3),
  ('bsc_physics_y3_q48_opt4', 'bsc_physics_y3_q48', 'Data analysis projects', 4),
  ('bsc_physics_y3_q48_opt5', 'bsc_physics_y3_q48', 'None significant', 5);

-- Q49: GitHub/portfolio presence:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q49',
  'Do you have a GitHub profile or online portfolio?',
  'single_choice',
  'Application Portfolio',
  'B.Sc Physics Year 3',
  'Portfolio Presence',
  3,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q49_opt1', 'bsc_physics_y3_q49', 'Yes - active GitHub with multiple projects', 1),
  ('bsc_physics_y3_q49_opt2', 'bsc_physics_y3_q49', 'Some projects on GitHub', 2),
  ('bsc_physics_y3_q49_opt3', 'bsc_physics_y3_q49', 'No GitHub or portfolio', 3);

-- =============================================================================
-- SECTION 11: ENHANCED ANALYTICS - FINANCIAL FEASIBILITY & DECISION (Q50)
-- Focus: Final decision clarity
-- =============================================================================

-- Q50: Clarity on next step:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y3_q50',
  'Overall, how clear are you about your next step after B.Sc?',
  'single_choice',
  'Decision Confidence',
  'B.Sc Physics Year 3',
  'Final Clarity',
  3,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y3_q50_opt1', 'bsc_physics_y3_q50', 'Very clear - know exactly what to do', 1),
  ('bsc_physics_y3_q50_opt2', 'bsc_physics_y3_q50', 'Somewhat clear - narrowing down', 2),
  ('bsc_physics_y3_q50_opt3', 'bsc_physics_y3_q50', 'Unclear - still confused', 3);

