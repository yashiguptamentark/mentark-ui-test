-- =====================================================
-- MIGRATION 078: Insert B.Sc. Mathematics Year 3 Enhanced Questions
-- B.Sc. Mathematics Year 3 - 50 Questions (Q1-Q50)
-- =====================================================
-- 
-- This migration replaces the existing 20 questions with 50 enhanced questions
-- Focus: Decision Clarity, Financial Reality, Competitive Readiness (JAM/NET), Application Readiness
-- Date: 2026-01-06
-- Total Questions: 50 (with multi-select where appropriate)
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. Mathematics YEAR 3 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_MATH_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_MATH_Y3_Q%' AND branch = 'MATH' AND year = 3;

-- =============================================================================
-- SECTION 1: MATHEMATICAL SPECIALIZATION CLARITY (Q1-Q6)
-- Focus: Which math area excites you? What's your specialization?
-- =============================================================================

-- Q1: Which advanced math topics excite you most? (Multi-select, up to 3)
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q1',
  'Which advanced mathematics topics make you lose track of time? (Select up to 3)',
  'multi_select',
  'Mathematical Specialization',
  'B.Sc Mathematics Year 3',
  'Topic Interest',
  3,
  'MATH',
  'easy',
  45
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q1_OPT1', 'BSC_MATH_Y3_Q1', 'Pure Mathematics (Algebra, Topology, Number Theory) - the abstract beauty', 1),
  ('BSC_MATH_Y3_Q1_OPT2', 'BSC_MATH_Y3_Q1', 'Applied Mathematics (Optimization, Numerical Methods) - solving real problems', 2),
  ('BSC_MATH_Y3_Q1_OPT3', 'BSC_MATH_Y3_Q1', 'Statistics & Probability - patterns in randomness', 3),
  ('BSC_MATH_Y3_Q1_OPT4', 'BSC_MATH_Y3_Q1', 'Computational Mathematics - algorithms and coding', 4),
  ('BSC_MATH_Y3_Q1_OPT5', 'BSC_MATH_Y3_Q1', 'Mathematical Finance - markets and derivatives', 5),
  ('BSC_MATH_Y3_Q1_OPT6', 'BSC_MATH_Y3_Q1', 'Mathematical Physics - physics through math lens', 6),
  ('BSC_MATH_Y3_Q1_OPT7', 'BSC_MATH_Y3_Q1', 'Discrete Mathematics - combinatorics and graph theory', 7),
  ('BSC_MATH_Y3_Q1_OPT8', 'BSC_MATH_Y3_Q1', 'Differential Geometry - curves, surfaces, manifolds', 8),
  ('BSC_MATH_Y3_Q1_OPT9', 'BSC_MATH_Y3_Q1', 'None really excite me that much', 9);

-- Q2: When you think about your favorite math area, you feel:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q2',
  'When you think about your favorite mathematics area, what comes to mind?',
  'single_choice',
  'Mathematical Specialization',
  'B.Sc Mathematics Year 3',
  'Career Vision',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q2_OPT1', 'BSC_MATH_Y3_Q2', 'I want to research this deeply - become an expert', 1),
  ('BSC_MATH_Y3_Q2_OPT2', 'BSC_MATH_Y3_Q2', 'I want to apply this in industry - solve real problems', 2),
  ('BSC_MATH_Y3_Q2_OPT3', 'BSC_MATH_Y3_Q2', 'I want to teach this - explain it to others', 3),
  ('BSC_MATH_Y3_Q2_OPT4', 'BSC_MATH_Y3_Q2', 'I''m curious but not sure if I want to commit', 4);

-- Q3: Your specialization preference is:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q3',
  'How clear are you about which mathematics area you want to specialize in?',
  'single_choice',
  'Mathematical Specialization',
  'B.Sc Mathematics Year 3',
  'Clarity Level',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q3_OPT1', 'BSC_MATH_Y3_Q3', 'Very clear - I know exactly what I want', 1),
  ('BSC_MATH_Y3_Q3_OPT2', 'BSC_MATH_Y3_Q3', 'Somewhat clear - I''m narrowing it down', 2),
  ('BSC_MATH_Y3_Q3_OPT3', 'BSC_MATH_Y3_Q3', 'Not clear - still exploring different areas', 3);

-- Q4: In research/projects, you prefer:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q4',
  'When working on mathematics research or projects, what do you enjoy most?',
  'single_choice',
  'Mathematical Specialization',
  'B.Sc Mathematics Year 3',
  'Work Preference',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q4_OPT1', 'BSC_MATH_Y3_Q4', 'Theoretical proofs - constructing rigorous arguments', 1),
  ('BSC_MATH_Y3_Q4_OPT2', 'BSC_MATH_Y3_Q4', 'Computational implementations - coding solutions', 2),
  ('BSC_MATH_Y3_Q4_OPT3', 'BSC_MATH_Y3_Q4', 'Applications to real problems - modeling reality', 3),
  ('BSC_MATH_Y3_Q4_OPT4', 'BSC_MATH_Y3_Q4', 'Teaching/explaining - helping others understand', 4);

-- Q5: When solving math problems, you enjoy:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q5',
  'What type of mathematical problem-solving do you enjoy most?',
  'single_choice',
  'Mathematical Specialization',
  'B.Sc Mathematics Year 3',
  'Problem Solving Style',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q5_OPT1', 'BSC_MATH_Y3_Q5', 'Deep theoretical proofs - working through abstract arguments', 1),
  ('BSC_MATH_Y3_Q5_OPT2', 'BSC_MATH_Y3_Q5', 'Computational solutions - coding algorithms', 2),
  ('BSC_MATH_Y3_Q5_OPT3', 'BSC_MATH_Y3_Q5', 'Applied modeling - translating problems into math', 3),
  ('BSC_MATH_Y3_Q5_OPT4', 'BSC_MATH_Y3_Q5', 'Statistical analysis - finding patterns in data', 4);

-- Q6: Your mathematical identity feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q6',
  'How do you feel when you say "I''m a mathematics student"?',
  'single_choice',
  'Mathematical Specialization',
  'B.Sc Mathematics Year 3',
  'Identity',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q6_OPT1', 'BSC_MATH_Y3_Q6', 'Proud - this is who I am', 1),
  ('BSC_MATH_Y3_Q6_OPT2', 'BSC_MATH_Y3_Q6', 'Okay - it''s what I study', 2),
  ('BSC_MATH_Y3_Q6_OPT3', 'BSC_MATH_Y3_Q6', 'Uncertain - not sure if this is right for me', 3);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- Focus: JAM/NET prep status, confidence, strategy
-- =============================================================================

-- Q7: JAM (Mathematics) preparation status:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q7',
  'How long have you been preparing for JAM (Joint Admission Test for M.Sc - Mathematics)?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Mathematics Year 3',
  'JAM Prep',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q7_OPT1', 'BSC_MATH_Y3_Q7', 'Started 6+ months ago - well prepared', 1),
  ('BSC_MATH_Y3_Q7_OPT2', 'BSC_MATH_Y3_Q7', 'Started 3-6 months ago - making progress', 2),
  ('BSC_MATH_Y3_Q7_OPT3', 'BSC_MATH_Y3_Q7', 'Just started (1-3 months) - catching up', 3),
  ('BSC_MATH_Y3_Q7_OPT4', 'BSC_MATH_Y3_Q7', 'Not started yet - planning to', 4),
  ('BSC_MATH_Y3_Q7_OPT5', 'BSC_MATH_Y3_Q7', 'Not planning to take JAM', 5);

-- Q8: NET (Mathematics) preparation status:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q8',
  'How long have you been preparing for NET (National Eligibility Test - Mathematical Sciences)?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Mathematics Year 3',
  'NET Prep',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q8_OPT1', 'BSC_MATH_Y3_Q8', 'Started 6+ months ago - well prepared', 1),
  ('BSC_MATH_Y3_Q8_OPT2', 'BSC_MATH_Y3_Q8', 'Started 3-6 months ago - making progress', 2),
  ('BSC_MATH_Y3_Q8_OPT3', 'BSC_MATH_Y3_Q8', 'Just started - catching up', 3),
  ('BSC_MATH_Y3_Q8_OPT4', 'BSC_MATH_Y3_Q8', 'Not started yet - planning to', 4),
  ('BSC_MATH_Y3_Q8_OPT5', 'BSC_MATH_Y3_Q8', 'Not planning to take NET', 5);

-- Q9: Your realistic JAM rank expectation:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q9',
  'Based on your preparation, what JAM rank do you realistically expect?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Mathematics Year 3',
  'JAM Confidence',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q9_OPT1', 'BSC_MATH_Y3_Q9', 'Top 100 - IIT/IISER/ISI guaranteed', 1),
  ('BSC_MATH_Y3_Q9_OPT2', 'BSC_MATH_Y3_Q9', 'Top 500 - Good IITs possible', 2),
  ('BSC_MATH_Y3_Q9_OPT3', 'BSC_MATH_Y3_Q9', 'Top 1000 - Decent institutes', 3),
  ('BSC_MATH_Y3_Q9_OPT4', 'BSC_MATH_Y3_Q9', 'Top 2000+ - Backup options', 4),
  ('BSC_MATH_Y3_Q9_OPT5', 'BSC_MATH_Y3_Q9', 'Not sure / Not attempting', 5);

-- Q10: Your realistic NET rank expectation:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q10',
  'Based on your preparation, what NET rank do you realistically expect?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Mathematics Year 3',
  'NET Confidence',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q10_OPT1', 'BSC_MATH_Y3_Q10', 'Top 100 - Top institutes', 1),
  ('BSC_MATH_Y3_Q10_OPT2', 'BSC_MATH_Y3_Q10', 'Top 500 - Good institutes', 2),
  ('BSC_MATH_Y3_Q10_OPT3', 'BSC_MATH_Y3_Q10', 'Top 1000 - Decent options', 3),
  ('BSC_MATH_Y3_Q10_OPT4', 'BSC_MATH_Y3_Q10', 'Top 2000+ - Backup', 4),
  ('BSC_MATH_Y3_Q10_OPT5', 'BSC_MATH_Y3_Q10', 'Not sure / Not attempting', 5);

-- Q11: Exam preparation feels:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q11',
  'How does exam preparation (JAM/NET) feel right now?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Mathematics Year 3',
  'Prep Pressure',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q11_OPT1', 'BSC_MATH_Y3_Q11', 'Manageable - I can handle it', 1),
  ('BSC_MATH_Y3_Q11_OPT2', 'BSC_MATH_Y3_Q11', 'Challenging but doable', 2),
  ('BSC_MATH_Y3_Q11_OPT3', 'BSC_MATH_Y3_Q11', 'Overwhelming - too much pressure', 3),
  ('BSC_MATH_Y3_Q11_OPT4', 'BSC_MATH_Y3_Q11', 'Not a priority for me', 4);

-- Q12: If you don't crack JAM/NET, you would:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q12',
  'If you don''t get a good rank in JAM/NET, what would you do?',
  'single_choice',
  'Competitive Exams',
  'B.Sc Mathematics Year 3',
  'Backup Plan',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q12_OPT1', 'BSC_MATH_Y3_Q12', 'Retry next year - I''ll keep trying', 1),
  ('BSC_MATH_Y3_Q12_OPT2', 'BSC_MATH_Y3_Q12', 'Be flexible - consider other options', 2),
  ('BSC_MATH_Y3_Q12_OPT3', 'BSC_MATH_Y3_Q12', 'Pivot to job - start earning', 3),
  ('BSC_MATH_Y3_Q12_OPT4', 'BSC_MATH_Y3_Q12', 'Explore alternatives - other paths', 4);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- Focus: PG financial support, loans, income urgency, family pressure
-- =============================================================================

-- Q13: PG (M.Sc/PhD) financial support level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q13',
  'Can your family support your postgraduate studies (M.Sc/PhD) financially?',
  'single_choice',
  'Financial Reality',
  'B.Sc Mathematics Year 3',
  'PG Support',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q13_OPT1', 'BSC_MATH_Y3_Q13', 'Yes - ₹50k-1L per year comfortably', 1),
  ('BSC_MATH_Y3_Q13_OPT2', 'BSC_MATH_Y3_Q13', 'Partially - ₹30-50k per year', 2),
  ('BSC_MATH_Y3_Q13_OPT3', 'BSC_MATH_Y3_Q13', 'Limited support - only ₹10-30k per year', 3),
  ('BSC_MATH_Y3_Q13_OPT4', 'BSC_MATH_Y3_Q13', 'No - cannot support financially', 4);

-- Q14: Education loan burden:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q14',
  'Do you have any education loans from your B.Sc degree?',
  'single_choice',
  'Financial Reality',
  'B.Sc Mathematics Year 3',
  'Loan Burden',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q14_OPT1', 'BSC_MATH_Y3_Q14', 'No loans - fully supported', 1),
  ('BSC_MATH_Y3_Q14_OPT2', 'BSC_MATH_Y3_Q14', 'Small loan (₹2-5L) - manageable', 2),
  ('BSC_MATH_Y3_Q14_OPT3', 'BSC_MATH_Y3_Q14', 'Medium loan (₹5-10L) - need to be careful', 3),
  ('BSC_MATH_Y3_Q14_OPT4', 'BSC_MATH_Y3_Q14', 'High loan (₹10L+) - significant burden', 4);

-- Q15: Income urgency:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q15',
  'When do you need to start earning money?',
  'single_choice',
  'Financial Reality',
  'B.Sc Mathematics Year 3',
  'Income Urgency',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q15_OPT1', 'BSC_MATH_Y3_Q15', 'Very urgent - within 6 months', 1),
  ('BSC_MATH_Y3_Q15_OPT2', 'BSC_MATH_Y3_Q15', 'Need to work within 1-2 years', 2),
  ('BSC_MATH_Y3_Q15_OPT3', 'BSC_MATH_Y3_Q15', 'Can wait 2-3 years - okay with M.Sc', 3),
  ('BSC_MATH_Y3_Q15_OPT4', 'BSC_MATH_Y3_Q15', 'Can wait 5+ years - fine with PhD path', 4);

-- Q16: Family financial pressure:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q16',
  'How much pressure do you feel from family to start earning?',
  'single_choice',
  'Financial Reality',
  'B.Sc Mathematics Year 3',
  'Family Pressure',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q16_OPT1', 'BSC_MATH_Y3_Q16', 'No pressure - family is supportive', 1),
  ('BSC_MATH_Y3_Q16_OPT2', 'BSC_MATH_Y3_Q16', 'Some expectations - but manageable', 2),
  ('BSC_MATH_Y3_Q16_OPT3', 'BSC_MATH_Y3_Q16', 'High expectations - need to earn soon', 3),
  ('BSC_MATH_Y3_Q16_OPT4', 'BSC_MATH_Y3_Q16', 'Very high pressure - must start working', 4);

-- Q17: Financial risk tolerance for research path:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q17',
  'How comfortable are you with accepting lower income (stipends) for 7-10 years if you pursue research?',
  'single_choice',
  'Financial Reality',
  'B.Sc Mathematics Year 3',
  'Risk Tolerance',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q17_OPT1', 'BSC_MATH_Y3_Q17', 'Very comfortable - money is not priority', 1),
  ('BSC_MATH_Y3_Q17_OPT2', 'BSC_MATH_Y3_Q17', 'Somewhat comfortable - if family supports', 2),
  ('BSC_MATH_Y3_Q17_OPT3', 'BSC_MATH_Y3_Q17', 'Uncomfortable - need better financial returns', 3),
  ('BSC_MATH_Y3_Q17_OPT4', 'BSC_MATH_Y3_Q17', 'Not at all - need to earn well soon', 4);

-- Q18: Comparison with peers (salary, career):
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q18',
  'How do you feel when you see B.Tech/Engineering friends getting good jobs?',
  'single_choice',
  'Financial Reality',
  'B.Sc Mathematics Year 3',
  'Comparison',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q18_OPT1', 'BSC_MATH_Y3_Q18', 'Not bothered - my path is different', 1),
  ('BSC_MATH_Y3_Q18_OPT2', 'BSC_MATH_Y3_Q18', 'Some anxiety - but I''ll catch up', 2),
  ('BSC_MATH_Y3_Q18_OPT3', 'BSC_MATH_Y3_Q18', 'High anxiety - I feel behind', 3),
  ('BSC_MATH_Y3_Q18_OPT4', 'BSC_MATH_Y3_Q18', 'Regret - maybe I should have done B.Tech', 4);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- Focus: Mathematics commitment, pivot openness, degree satisfaction
-- =============================================================================

-- Q19: Mathematics commitment level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q19',
  'How committed are you to continuing in mathematics?',
  'single_choice',
  'Career Commitment',
  'B.Sc Mathematics Year 3',
  'Commitment Level',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q19_OPT1', 'BSC_MATH_Y3_Q19', 'Very high - mathematics is my life', 1),
  ('BSC_MATH_Y3_Q19_OPT2', 'BSC_MATH_Y3_Q19', 'High - I want to continue in math', 2),
  ('BSC_MATH_Y3_Q19_OPT3', 'BSC_MATH_Y3_Q19', 'Conditional - if opportunities are good', 3),
  ('BSC_MATH_Y3_Q19_OPT4', 'BSC_MATH_Y3_Q19', 'Low - open to pivoting away', 4);

-- Q20: Pivot openness:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q20',
  'Are you open to pivoting to other fields?',
  'single_choice',
  'Career Commitment',
  'B.Sc Mathematics Year 3',
  'Pivot Openness',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q20_OPT1', 'BSC_MATH_Y3_Q20', 'Yes - Data Science/Tech', 1),
  ('BSC_MATH_Y3_Q20_OPT2', 'BSC_MATH_Y3_Q20', 'Yes - Finance/Quant', 2),
  ('BSC_MATH_Y3_Q20_OPT3', 'BSC_MATH_Y3_Q20', 'Yes - Teaching', 3),
  ('BSC_MATH_Y3_Q20_OPT4', 'BSC_MATH_Y3_Q20', 'No - staying in mathematics', 4);

-- Q21: Degree alignment satisfaction:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q21',
  'How satisfied are you with your B.Sc Mathematics degree choice?',
  'single_choice',
  'Career Commitment',
  'B.Sc Mathematics Year 3',
  'Degree Satisfaction',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q21_OPT1', 'BSC_MATH_Y3_Q21', 'Very satisfied - perfect choice', 1),
  ('BSC_MATH_Y3_Q21_OPT2', 'BSC_MATH_Y3_Q21', 'Satisfied - good overall', 2),
  ('BSC_MATH_Y3_Q21_OPT3', 'BSC_MATH_Y3_Q21', 'Mixed feelings - some regrets', 3),
  ('BSC_MATH_Y3_Q21_OPT4', 'BSC_MATH_Y3_Q21', 'Regret - maybe should have chosen differently', 4);

-- Q22: Mathematical identity pride:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q22',
  'How proud are you of being a mathematics student?',
  'single_choice',
  'Career Commitment',
  'B.Sc Mathematics Year 3',
  'Identity Pride',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q22_OPT1', 'BSC_MATH_Y3_Q22', 'Very proud - it''s my identity', 1),
  ('BSC_MATH_Y3_Q22_OPT2', 'BSC_MATH_Y3_Q22', 'Moderately proud - it''s part of me', 2),
  ('BSC_MATH_Y3_Q22_OPT3', 'BSC_MATH_Y3_Q22', 'Not very proud - just a degree', 3);

-- Q23: Career vision clarity:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q23',
  'What is your primary career vision?',
  'single_choice',
  'Career Commitment',
  'B.Sc Mathematics Year 3',
  'Career Vision',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q23_OPT1', 'BSC_MATH_Y3_Q23', 'Research - M.Sc → PhD → Professor/Researcher', 1),
  ('BSC_MATH_Y3_Q23_OPT2', 'BSC_MATH_Y3_Q23', 'Industry - Applied Math/Data Science/Quant Finance', 2),
  ('BSC_MATH_Y3_Q23_OPT3', 'BSC_MATH_Y3_Q23', 'Teaching - Inspire future mathematicians', 3),
  ('BSC_MATH_Y3_Q23_OPT4', 'BSC_MATH_Y3_Q23', 'Tech - Software Development with math background', 4),
  ('BSC_MATH_Y3_Q23_OPT5', 'BSC_MATH_Y3_Q23', 'Unclear - still figuring it out', 5);

-- Q24: Commitment level assessment:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q24',
  'How committed are you to your chosen career path?',
  'single_choice',
  'Career Commitment',
  'B.Sc Mathematics Year 3',
  'Path Commitment',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q24_OPT1', 'BSC_MATH_Y3_Q24', 'Very high - will do whatever it takes', 1),
  ('BSC_MATH_Y3_Q24_OPT2', 'BSC_MATH_Y3_Q24', 'High - committed but flexible', 2),
  ('BSC_MATH_Y3_Q24_OPT3', 'BSC_MATH_Y3_Q24', 'Moderate - depends on opportunities', 3),
  ('BSC_MATH_Y3_Q24_OPT4', 'BSC_MATH_Y3_Q24', 'Low - exploring options', 4);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- Focus: Portfolio, coding, research experience, skills, application materials
-- =============================================================================

-- Q25: Portfolio strength (Multi-select, up to 3):
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q25',
  'What do you have in your portfolio? (Select up to 3)',
  'multi_select',
  'Application Readiness',
  'B.Sc Mathematics Year 3',
  'Portfolio',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q25_OPT1', 'BSC_MATH_Y3_Q25', 'GitHub with coding projects', 1),
  ('BSC_MATH_Y3_Q25_OPT2', 'BSC_MATH_Y3_Q25', 'Research projects/thesis', 2),
  ('BSC_MATH_Y3_Q25_OPT3', 'BSC_MATH_Y3_Q25', 'Competitive programming profiles', 3),
  ('BSC_MATH_Y3_Q25_OPT4', 'BSC_MATH_Y3_Q25', 'Mathematical modeling projects', 4),
  ('BSC_MATH_Y3_Q25_OPT5', 'BSC_MATH_Y3_Q25', 'Publications/papers', 5),
  ('BSC_MATH_Y3_Q25_OPT6', 'BSC_MATH_Y3_Q25', 'Not much - need to build', 6);

-- Q26: Coding proficiency level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q26',
  'How would you rate your coding/programming skills?',
  'single_choice',
  'Application Readiness',
  'B.Sc Mathematics Year 3',
  'Coding Skills',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q26_OPT1', 'BSC_MATH_Y3_Q26', 'Advanced - Python/R/MATLAB proficient', 1),
  ('BSC_MATH_Y3_Q26_OPT2', 'BSC_MATH_Y3_Q26', 'Intermediate - can code basic programs', 2),
  ('BSC_MATH_Y3_Q26_OPT3', 'BSC_MATH_Y3_Q26', 'Beginner - learning basics', 3),
  ('BSC_MATH_Y3_Q26_OPT4', 'BSC_MATH_Y3_Q26', 'None - haven''t learned coding', 4);

-- Q27: Research/internship experience:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q27',
  'Do you have any research or internship experience?',
  'single_choice',
  'Application Readiness',
  'B.Sc Mathematics Year 3',
  'Experience',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q27_OPT1', 'BSC_MATH_Y3_Q27', 'Yes - research project with professor', 1),
  ('BSC_MATH_Y3_Q27_OPT2', 'BSC_MATH_Y3_Q27', 'Yes - attempted/planned internship', 2),
  ('BSC_MATH_Y3_Q27_OPT3', 'BSC_MATH_Y3_Q27', 'Yes - internship planned for summer', 3),
  ('BSC_MATH_Y3_Q27_OPT4', 'BSC_MATH_Y3_Q27', 'No - not considering', 4);

-- Q28: Skills inventory (Multi-select, up to 5):
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q28',
  'Which skills do you have? (Select all that apply)',
  'multi_select',
  'Application Readiness',
  'B.Sc Mathematics Year 3',
  'Skills',
  3,
  'MATH',
  'easy',
  35
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q28_OPT1', 'BSC_MATH_Y3_Q28', 'Python/R/MATLAB programming', 1),
  ('BSC_MATH_Y3_Q28_OPT2', 'BSC_MATH_Y3_Q28', 'Data analysis and statistics', 2),
  ('BSC_MATH_Y3_Q28_OPT3', 'BSC_MATH_Y3_Q28', 'LaTeX for mathematical writing', 3),
  ('BSC_MATH_Y3_Q28_OPT4', 'BSC_MATH_Y3_Q28', 'Teaching/tutoring experience', 4),
  ('BSC_MATH_Y3_Q28_OPT5', 'BSC_MATH_Y3_Q28', 'Mathematical software (MATHEMATICA, SAGE)', 5),
  ('BSC_MATH_Y3_Q28_OPT6', 'BSC_MATH_Y3_Q28', 'Machine Learning basics', 6),
  ('BSC_MATH_Y3_Q28_OPT7', 'BSC_MATH_Y3_Q28', 'Competitive programming', 7),
  ('BSC_MATH_Y3_Q28_OPT8', 'BSC_MATH_Y3_Q28', 'None - need to build skills', 8);

-- Q29: Application materials readiness:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q29',
  'How ready are your application materials (SOP, LOR, transcripts)?',
  'single_choice',
  'Application Readiness',
  'B.Sc Mathematics Year 3',
  'Materials Readiness',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q29_OPT1', 'BSC_MATH_Y3_Q29', 'Well prepared - everything ready', 1),
  ('BSC_MATH_Y3_Q29_OPT2', 'BSC_MATH_Y3_Q29', 'Partially ready - working on it', 2),
  ('BSC_MATH_Y3_Q29_OPT3', 'BSC_MATH_Y3_Q29', 'Not started - need to begin soon', 3),
  ('BSC_MATH_Y3_Q29_OPT4', 'BSC_MATH_Y3_Q29', 'Not planning to apply', 4);

-- Q30: Skill building momentum:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q30',
  'How actively are you building skills outside coursework?',
  'single_choice',
  'Application Readiness',
  'B.Sc Mathematics Year 3',
  'Skill Building',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q30_OPT1', 'BSC_MATH_Y3_Q30', 'Very active - multiple projects ongoing', 1),
  ('BSC_MATH_Y3_Q30_OPT2', 'BSC_MATH_Y3_Q30', 'Moderately active - some learning', 2),
  ('BSC_MATH_Y3_Q30_OPT3', 'BSC_MATH_Y3_Q30', 'Low activity - focused on exams', 3),
  ('BSC_MATH_Y3_Q30_OPT4', 'BSC_MATH_Y3_Q30', 'Not building skills - just coursework', 4);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- Focus: Research interest, industry interest, PhD interest, work environment
-- =============================================================================

-- Q31: Research interest level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q31',
  'How interested are you in pursuing research?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Mathematics Year 3',
  'Research Interest',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q31_OPT1', 'BSC_MATH_Y3_Q31', 'Very high - research is my passion', 1),
  ('BSC_MATH_Y3_Q31_OPT2', 'BSC_MATH_Y3_Q31', 'High - interested in research', 2),
  ('BSC_MATH_Y3_Q31_OPT3', 'BSC_MATH_Y3_Q31', 'Moderate - open to research', 3),
  ('BSC_MATH_Y3_Q31_OPT4', 'BSC_MATH_Y3_Q31', 'Low - prefer industry/teaching', 4);

-- Q32: Industry interest level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q32',
  'How interested are you in industry careers (Data Science, Quant Finance, Tech)?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Mathematics Year 3',
  'Industry Interest',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q32_OPT1', 'BSC_MATH_Y3_Q32', 'Very high - industry appeals to me', 1),
  ('BSC_MATH_Y3_Q32_OPT2', 'BSC_MATH_Y3_Q32', 'High - interested in industry', 2),
  ('BSC_MATH_Y3_Q32_OPT3', 'BSC_MATH_Y3_Q32', 'Moderate - considering it', 3),
  ('BSC_MATH_Y3_Q32_OPT4', 'BSC_MATH_Y3_Q32', 'Low - prefer research/teaching', 4);

-- Q33: PhD interest level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q33',
  'How interested are you in pursuing a PhD?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Mathematics Year 3',
  'PhD Interest',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q33_OPT1', 'BSC_MATH_Y3_Q33', 'Very high - PhD is my goal', 1),
  ('BSC_MATH_Y3_Q33_OPT2', 'BSC_MATH_Y3_Q33', 'Conditional - if I get good M.Sc', 2),
  ('BSC_MATH_Y3_Q33_OPT3', 'BSC_MATH_Y3_Q33', 'Uncertain - exploring options', 3),
  ('BSC_MATH_Y3_Q33_OPT4', 'BSC_MATH_Y3_Q33', 'Low - not interested in PhD', 4);

-- Q34: Industry job interest:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q34',
  'How interested are you in getting an industry job after B.Sc or M.Sc?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Mathematics Year 3',
  'Industry Job Interest',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q34_OPT1', 'BSC_MATH_Y3_Q34', 'High - want industry job', 1),
  ('BSC_MATH_Y3_Q34_OPT2', 'BSC_MATH_Y3_Q34', 'Moderate - considering it', 2),
  ('BSC_MATH_Y3_Q34_OPT3', 'BSC_MATH_Y3_Q34', 'Low - prefer research/teaching', 3),
  ('BSC_MATH_Y3_Q34_OPT4', 'BSC_MATH_Y3_Q34', 'Not interested', 4);

-- Q35: Research vs Industry preference:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q35',
  'If you had to choose between research and industry, which do you prefer?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Mathematics Year 3',
  'Preference',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q35_OPT1', 'BSC_MATH_Y3_Q35', 'Definitely research', 1),
  ('BSC_MATH_Y3_Q35_OPT2', 'BSC_MATH_Y3_Q35', 'Leaning towards research', 2),
  ('BSC_MATH_Y3_Q35_OPT3', 'BSC_MATH_Y3_Q35', 'Leaning towards industry', 3),
  ('BSC_MATH_Y3_Q35_OPT4', 'BSC_MATH_Y3_Q35', 'Definitely industry', 4),
  ('BSC_MATH_Y3_Q35_OPT5', 'BSC_MATH_Y3_Q35', 'Unclear - need more information', 5);

-- Q36: Work environment preference:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q36',
  'What work environment do you prefer?',
  'single_choice',
  'Research vs Industry',
  'B.Sc Mathematics Year 3',
  'Work Environment',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q36_OPT1', 'BSC_MATH_Y3_Q36', 'Academic - universities, research institutes', 1),
  ('BSC_MATH_Y3_Q36_OPT2', 'BSC_MATH_Y3_Q36', 'Industry R&D - applied mathematics in companies', 2),
  ('BSC_MATH_Y3_Q36_OPT3', 'BSC_MATH_Y3_Q36', 'Tech companies - data science, software', 3),
  ('BSC_MATH_Y3_Q36_OPT4', 'BSC_MATH_Y3_Q36', 'Teaching - schools, colleges', 4),
  ('BSC_MATH_Y3_Q36_OPT5', 'BSC_MATH_Y3_Q36', 'Unclear - still exploring', 5);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- Focus: Geographic mobility, metro necessity, city preferences, location constraints
-- =============================================================================

-- Q37: Geographic mobility level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q37',
  'How flexible are you about relocating for studies or job?',
  'single_choice',
  'Geographic & Mobility',
  'B.Sc Mathematics Year 3',
  'Mobility',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q37_OPT1', 'BSC_MATH_Y3_Q37', 'Very flexible - can go anywhere in India', 1),
  ('BSC_MATH_Y3_Q37_OPT2', 'BSC_MATH_Y3_Q37', 'Flexible - open to most cities', 2),
  ('BSC_MATH_Y3_Q37_OPT3', 'BSC_MATH_Y3_Q37', 'Somewhat flexible - prefer specific regions', 3),
  ('BSC_MATH_Y3_Q37_OPT4', 'BSC_MATH_Y3_Q37', 'Low flexibility - need to stay nearby', 4);

-- Q38: Metro city necessity:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q38',
  'Do you need to be in a metro city?',
  'single_choice',
  'Geographic & Mobility',
  'B.Sc Mathematics Year 3',
  'Metro Necessity',
  3,
  'MATH',
  'easy',
  20
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q38_OPT1', 'BSC_MATH_Y3_Q38', 'Yes - high necessity', 1),
  ('BSC_MATH_Y3_Q38_OPT2', 'BSC_MATH_Y3_Q38', 'Preferable but not necessary', 2),
  ('BSC_MATH_Y3_Q38_OPT3', 'BSC_MATH_Y3_Q38', 'No - okay with any city', 3);

-- Q39: City preferences (Multi-select, up to 3):
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q39',
  'Which cities would you prefer? (Select up to 3)',
  'multi_select',
  'Geographic & Mobility',
  'B.Sc Mathematics Year 3',
  'City Preferences',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q39_OPT1', 'BSC_MATH_Y3_Q39', 'Mumbai', 1),
  ('BSC_MATH_Y3_Q39_OPT2', 'BSC_MATH_Y3_Q39', 'Delhi/NCR', 2),
  ('BSC_MATH_Y3_Q39_OPT3', 'BSC_MATH_Y3_Q39', 'Bangalore', 3),
  ('BSC_MATH_Y3_Q39_OPT4', 'BSC_MATH_Y3_Q39', 'Hyderabad', 4),
  ('BSC_MATH_Y3_Q39_OPT5', 'BSC_MATH_Y3_Q39', 'Pune', 5),
  ('BSC_MATH_Y3_Q39_OPT6', 'BSC_MATH_Y3_Q39', 'Chennai', 6),
  ('BSC_MATH_Y3_Q39_OPT7', 'BSC_MATH_Y3_Q39', 'Kolkata', 7),
  ('BSC_MATH_Y3_Q39_OPT8', 'BSC_MATH_Y3_Q39', 'Flexible - any city works', 8);

-- Q40: Location constraints:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q40',
  'Do you have any location constraints?',
  'single_choice',
  'Geographic & Mobility',
  'B.Sc Mathematics Year 3',
  'Location Constraints',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q40_OPT1', 'BSC_MATH_Y3_Q40', 'No constraints - can go anywhere', 1),
  ('BSC_MATH_Y3_Q40_OPT2', 'BSC_MATH_Y3_Q40', 'Some constraints - prefer specific region', 2),
  ('BSC_MATH_Y3_Q40_OPT3', 'BSC_MATH_Y3_Q40', 'High constraints - need to stay nearby', 3);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (Q41-Q45)
-- Focus: Decision clarity, primary worries, time pressure, decision paralysis, support
-- =============================================================================

-- Q41: Decision clarity level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q41',
  'How clear are you about what you want to do after graduation?',
  'single_choice',
  'Pressure & Decision Anxiety',
  'B.Sc Mathematics Year 3',
  'Decision Clarity',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q41_OPT1', 'BSC_MATH_Y3_Q41', 'Very clear - know exactly what I want', 1),
  ('BSC_MATH_Y3_Q41_OPT2', 'BSC_MATH_Y3_Q41', 'Somewhat clear - have a few options', 2),
  ('BSC_MATH_Y3_Q41_OPT3', 'BSC_MATH_Y3_Q41', 'Not clear - confused about next steps', 3);

-- Q42: Primary worries:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q42',
  'What is your biggest worry right now?',
  'single_choice',
  'Pressure & Decision Anxiety',
  'B.Sc Mathematics Year 3',
  'Primary Worries',
  3,
  'MATH',
  'easy',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q42_OPT1', 'BSC_MATH_Y3_Q42', 'Financial - will I earn enough?', 1),
  ('BSC_MATH_Y3_Q42_OPT2', 'BSC_MATH_Y3_Q42', 'Career - what path should I choose?', 2),
  ('BSC_MATH_Y3_Q42_OPT3', 'BSC_MATH_Y3_Q42', 'Family - meeting expectations', 3),
  ('BSC_MATH_Y3_Q42_OPT4', 'BSC_MATH_Y3_Q42', 'Competitiveness - will I get into good institutes?', 4),
  ('BSC_MATH_Y3_Q42_OPT5', 'BSC_MATH_Y3_Q42', 'Time - am I too late?', 5);

-- Q43: Time pressure level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q43',
  'How much time pressure do you feel to make decisions?',
  'single_choice',
  'Pressure & Decision Anxiety',
  'B.Sc Mathematics Year 3',
  'Time Pressure',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q43_OPT1', 'BSC_MATH_Y3_Q43', 'Very high - need to decide immediately', 1),
  ('BSC_MATH_Y3_Q43_OPT2', 'BSC_MATH_Y3_Q43', 'High - decisions coming soon', 2),
  ('BSC_MATH_Y3_Q43_OPT3', 'BSC_MATH_Y3_Q43', 'Moderate - have some time', 3),
  ('BSC_MATH_Y3_Q43_OPT4', 'BSC_MATH_Y3_Q43', 'Low - can take time to decide', 4);

-- Q44: Decision paralysis level:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q44',
  'Do you feel paralyzed by too many options?',
  'single_choice',
  'Pressure & Decision Anxiety',
  'B.Sc Mathematics Year 3',
  'Decision Paralysis',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q44_OPT1', 'BSC_MATH_Y3_Q44', 'Yes - overwhelmed by choices', 1),
  ('BSC_MATH_Y3_Q44_OPT2', 'BSC_MATH_Y3_Q44', 'Somewhat - it''s confusing', 2),
  ('BSC_MATH_Y3_Q44_OPT3', 'BSC_MATH_Y3_Q44', 'No - can make decisions', 3);

-- Q45: Support system strength:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q45',
  'How strong is your support system (mentors, family, friends)?',
  'single_choice',
  'Pressure & Decision Anxiety',
  'B.Sc Mathematics Year 3',
  'Support System',
  3,
  'MATH',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q45_OPT1', 'BSC_MATH_Y3_Q45', 'Very strong - good guidance available', 1),
  ('BSC_MATH_Y3_Q45_OPT2', 'BSC_MATH_Y3_Q45', 'Moderate - some support', 2),
  ('BSC_MATH_Y3_Q45_OPT3', 'BSC_MATH_Y3_Q45', 'Weak - need more guidance', 3);

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS (Q46-Q50)
-- Focus: M.Sc application readiness, PhD readiness, industry readiness, teaching readiness, transition summary
-- =============================================================================

-- Q46: M.Sc application readiness:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q46',
  'How ready are you for M.Sc applications?',
  'single_choice',
  'Enhanced Analytics',
  'B.Sc Mathematics Year 3',
  'M.Sc Readiness',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q46_OPT1', 'BSC_MATH_Y3_Q46', 'Very ready - targeting IIT/IISER/ISI', 1),
  ('BSC_MATH_Y3_Q46_OPT2', 'BSC_MATH_Y3_Q46', 'Ready - have backup options', 2),
  ('BSC_MATH_Y3_Q46_OPT3', 'BSC_MATH_Y3_Q46', 'Partially ready - need more preparation', 3),
  ('BSC_MATH_Y3_Q46_OPT4', 'BSC_MATH_Y3_Q46', 'Not ready - need significant work', 4),
  ('BSC_MATH_Y3_Q46_OPT5', 'BSC_MATH_Y3_Q46', 'Not planning M.Sc', 5);

-- Q47: PhD application readiness:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q47',
  'How ready are you for PhD applications (research experience, publications)?',
  'single_choice',
  'Enhanced Analytics',
  'B.Sc Mathematics Year 3',
  'PhD Readiness',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q47_OPT1', 'BSC_MATH_Y3_Q47', 'Very ready - have research experience', 1),
  ('BSC_MATH_Y3_Q47_OPT2', 'BSC_MATH_Y3_Q47', 'Ready - building research profile', 2),
  ('BSC_MATH_Y3_Q47_OPT3', 'BSC_MATH_Y3_Q47', 'Not ready - need research experience', 3),
  ('BSC_MATH_Y3_Q47_OPT4', 'BSC_MATH_Y3_Q47', 'Not planning PhD', 4);

-- Q48: Industry application readiness:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q48',
  'How ready are you for industry job applications (portfolio, skills, internships)?',
  'single_choice',
  'Enhanced Analytics',
  'B.Sc Mathematics Year 3',
  'Industry Readiness',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q48_OPT1', 'BSC_MATH_Y3_Q48', 'Very ready - strong portfolio and skills', 1),
  ('BSC_MATH_Y3_Q48_OPT2', 'BSC_MATH_Y3_Q48', 'Ready - have some projects', 2),
  ('BSC_MATH_Y3_Q48_OPT3', 'BSC_MATH_Y3_Q48', 'Partially ready - need to build more', 3),
  ('BSC_MATH_Y3_Q48_OPT4', 'BSC_MATH_Y3_Q48', 'Not ready - significant skill gaps', 4),
  ('BSC_MATH_Y3_Q48_OPT5', 'BSC_MATH_Y3_Q48', 'Not planning industry jobs', 5);

-- Q49: Teaching career readiness:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q49',
  'How ready are you for a teaching career (interest, qualifications, commitment)?',
  'single_choice',
  'Enhanced Analytics',
  'B.Sc Mathematics Year 3',
  'Teaching Readiness',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q49_OPT1', 'BSC_MATH_Y3_Q49', 'Very ready - passionate about teaching', 1),
  ('BSC_MATH_Y3_Q49_OPT2', 'BSC_MATH_Y3_Q49', 'Ready - interested in teaching', 2),
  ('BSC_MATH_Y3_Q49_OPT3', 'BSC_MATH_Y3_Q49', 'Not ready - need to explore more', 3),
  ('BSC_MATH_Y3_Q49_OPT4', 'BSC_MATH_Y3_Q49', 'Not interested in teaching', 4);

-- Q50: Overall transition readiness summary:
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'BSC_MATH_Y3_Q50',
  'Overall, how ready do you feel for post-graduation transition?',
  'single_choice',
  'Enhanced Analytics',
  'B.Sc Mathematics Year 3',
  'Transition Readiness',
  3,
  'MATH',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('BSC_MATH_Y3_Q50_OPT1', 'BSC_MATH_Y3_Q50', 'Very ready - confident about next steps', 1),
  ('BSC_MATH_Y3_Q50_OPT2', 'BSC_MATH_Y3_Q50', 'Somewhat ready - have a plan', 2),
  ('BSC_MATH_Y3_Q50_OPT3', 'BSC_MATH_Y3_Q50', 'Not very ready - still figuring it out', 3),
  ('BSC_MATH_Y3_Q50_OPT4', 'BSC_MATH_Y3_Q50', 'Not ready - need significant preparation', 4);



