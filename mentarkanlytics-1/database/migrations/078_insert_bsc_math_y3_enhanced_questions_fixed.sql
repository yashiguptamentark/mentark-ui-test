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
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q1', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Which advanced mathematics topics make you lose track of time? (Select up to 3)', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q1_A', 'BSC_MATH_Y3_Q1', 'A', 'Pure Mathematics (Algebra, Topology, Number Theory) - the abstract beauty', 1),
  ('BSC_MATH_Y3_Q1_B', 'BSC_MATH_Y3_Q1', 'B', 'Applied Mathematics (Optimization, Numerical Methods) - solving real problems', 2),
  ('BSC_MATH_Y3_Q1_C', 'BSC_MATH_Y3_Q1', 'C', 'Statistics & Probability - patterns in randomness', 3),
  ('BSC_MATH_Y3_Q1_D', 'BSC_MATH_Y3_Q1', 'D', 'Computational Mathematics - algorithms and coding', 4),
  ('BSC_MATH_Y3_Q1_E', 'BSC_MATH_Y3_Q1', 'E', 'Mathematical Finance - markets and derivatives', 5),
  ('BSC_MATH_Y3_Q1_F', 'BSC_MATH_Y3_Q1', 'F', 'Mathematical Physics - physics through math lens', 6),
  ('BSC_MATH_Y3_Q1_G', 'BSC_MATH_Y3_Q1', 'G', 'Discrete Mathematics - combinatorics and graph theory', 7),
  ('BSC_MATH_Y3_Q1_H', 'BSC_MATH_Y3_Q1', 'H', 'Differential Geometry - curves, surfaces, manifolds', 8),
  ('BSC_MATH_Y3_Q1_I', 'BSC_MATH_Y3_Q1', 'I', 'None really excite me that much', 9);

-- Q2: When you think about your favorite math area, you feel:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q2', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'When you think about your favorite mathematics area, what comes to mind?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q2_A', 'BSC_MATH_Y3_Q2', 'A', 'I want to research this deeply - become an expert', 1),
  ('BSC_MATH_Y3_Q2_B', 'BSC_MATH_Y3_Q2', 'B', 'I want to apply this in industry - solve real problems', 2),
  ('BSC_MATH_Y3_Q2_C', 'BSC_MATH_Y3_Q2', 'C', 'I want to teach this - explain it to others', 3),
  ('BSC_MATH_Y3_Q2_D', 'BSC_MATH_Y3_Q2', 'D', 'I''m curious but not sure if I want to commit', 4);

-- Q3: Your specialization preference is:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q3', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How clear are you about which mathematics area you want to specialize in?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q3_A', 'BSC_MATH_Y3_Q3', 'A', 'Very clear - I know exactly what I want', 1),
  ('BSC_MATH_Y3_Q3_B', 'BSC_MATH_Y3_Q3', 'B', 'Somewhat clear - I''m narrowing it down', 2),
  ('BSC_MATH_Y3_Q3_C', 'BSC_MATH_Y3_Q3', 'C', 'Not clear - still exploring different areas', 3);

-- Q4: In research/projects, you prefer:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q4', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'When working on mathematics research or projects, what do you enjoy most?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q4_A', 'BSC_MATH_Y3_Q4', 'A', 'Theoretical proofs - constructing rigorous arguments', 1),
  ('BSC_MATH_Y3_Q4_B', 'BSC_MATH_Y3_Q4', 'B', 'Computational implementations - coding solutions', 2),
  ('BSC_MATH_Y3_Q4_C', 'BSC_MATH_Y3_Q4', 'C', 'Applications to real problems - modeling reality', 3),
  ('BSC_MATH_Y3_Q4_D', 'BSC_MATH_Y3_Q4', 'D', 'Teaching/explaining - helping others understand', 4);

-- Q5: When solving math problems, you enjoy:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q5', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'What type of mathematical problem-solving do you enjoy most?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q5_A', 'BSC_MATH_Y3_Q5', 'A', 'Deep theoretical proofs - working through abstract arguments', 1),
  ('BSC_MATH_Y3_Q5_B', 'BSC_MATH_Y3_Q5', 'B', 'Computational solutions - coding algorithms', 2),
  ('BSC_MATH_Y3_Q5_C', 'BSC_MATH_Y3_Q5', 'C', 'Applied modeling - translating problems into math', 3),
  ('BSC_MATH_Y3_Q5_D', 'BSC_MATH_Y3_Q5', 'D', 'Statistical analysis - finding patterns in data', 4);

-- Q6: Your mathematical identity feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q6', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How do you feel when you say "I''m a mathematics student"?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q6_A', 'BSC_MATH_Y3_Q6', 'A', 'Proud - this is who I am', 1),
  ('BSC_MATH_Y3_Q6_B', 'BSC_MATH_Y3_Q6', 'B', 'Okay - it''s what I study', 2),
  ('BSC_MATH_Y3_Q6_C', 'BSC_MATH_Y3_Q6', 'C', 'Uncertain - not sure if this is right for me', 3);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (Q7-Q12)
-- Focus: JAM/NET prep status, confidence, strategy
-- =============================================================================

-- Q7: JAM (Mathematics) preparation status:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q7', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How long have you been preparing for JAM (Joint Admission Test for M.Sc - Mathematics)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q7_A', 'BSC_MATH_Y3_Q7', 'A', 'Started 6+ months ago - well prepared', 1),
  ('BSC_MATH_Y3_Q7_B', 'BSC_MATH_Y3_Q7', 'B', 'Started 3-6 months ago - making progress', 2),
  ('BSC_MATH_Y3_Q7_C', 'BSC_MATH_Y3_Q7', 'C', 'Just started (1-3 months) - catching up', 3),
  ('BSC_MATH_Y3_Q7_D', 'BSC_MATH_Y3_Q7', 'D', 'Not started yet - planning to', 4),
  ('BSC_MATH_Y3_Q7_E', 'BSC_MATH_Y3_Q7', 'E', 'Not planning to take JAM', 5);

-- Q8: NET (Mathematics) preparation status:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q8', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How long have you been preparing for NET (National Eligibility Test - Mathematical Sciences)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q8_A', 'BSC_MATH_Y3_Q8', 'A', 'Started 6+ months ago - well prepared', 1),
  ('BSC_MATH_Y3_Q8_B', 'BSC_MATH_Y3_Q8', 'B', 'Started 3-6 months ago - making progress', 2),
  ('BSC_MATH_Y3_Q8_C', 'BSC_MATH_Y3_Q8', 'C', 'Just started - catching up', 3),
  ('BSC_MATH_Y3_Q8_D', 'BSC_MATH_Y3_Q8', 'D', 'Not started yet - planning to', 4),
  ('BSC_MATH_Y3_Q8_E', 'BSC_MATH_Y3_Q8', 'E', 'Not planning to take NET', 5);

-- Q9: Your realistic JAM rank expectation:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q9', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Based on your preparation, what JAM rank do you realistically expect?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q9_A', 'BSC_MATH_Y3_Q9', 'A', 'Top 100 - IIT/IISER/ISI guaranteed', 1),
  ('BSC_MATH_Y3_Q9_B', 'BSC_MATH_Y3_Q9', 'B', 'Top 500 - Good IITs possible', 2),
  ('BSC_MATH_Y3_Q9_C', 'BSC_MATH_Y3_Q9', 'C', 'Top 1000 - Decent institutes', 3),
  ('BSC_MATH_Y3_Q9_D', 'BSC_MATH_Y3_Q9', 'D', 'Top 2000+ - Backup options', 4),
  ('BSC_MATH_Y3_Q9_E', 'BSC_MATH_Y3_Q9', 'E', 'Not sure / Not attempting', 5);

-- Q10: Your realistic NET rank expectation:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q10', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Based on your preparation, what NET rank do you realistically expect?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q10_A', 'BSC_MATH_Y3_Q10', 'A', 'Top 100 - Top institutes', 1),
  ('BSC_MATH_Y3_Q10_B', 'BSC_MATH_Y3_Q10', 'B', 'Top 500 - Good institutes', 2),
  ('BSC_MATH_Y3_Q10_C', 'BSC_MATH_Y3_Q10', 'C', 'Top 1000 - Decent options', 3),
  ('BSC_MATH_Y3_Q10_D', 'BSC_MATH_Y3_Q10', 'D', 'Top 2000+ - Backup', 4),
  ('BSC_MATH_Y3_Q10_E', 'BSC_MATH_Y3_Q10', 'E', 'Not sure / Not attempting', 5);

-- Q11: Exam preparation feels:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q11', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How does exam preparation (JAM/NET) feel right now?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q11_A', 'BSC_MATH_Y3_Q11', 'A', 'Manageable - I can handle it', 1),
  ('BSC_MATH_Y3_Q11_B', 'BSC_MATH_Y3_Q11', 'B', 'Challenging but doable', 2),
  ('BSC_MATH_Y3_Q11_C', 'BSC_MATH_Y3_Q11', 'C', 'Overwhelming - too much pressure', 3),
  ('BSC_MATH_Y3_Q11_D', 'BSC_MATH_Y3_Q11', 'D', 'Not a priority for me', 4);

-- Q12: If you don't crack JAM/NET, you would:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q12', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'If you don''t get a good rank in JAM/NET, what would you do?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q12_A', 'BSC_MATH_Y3_Q12', 'A', 'Retry next year - I''ll keep trying', 1),
  ('BSC_MATH_Y3_Q12_B', 'BSC_MATH_Y3_Q12', 'B', 'Be flexible - consider other options', 2),
  ('BSC_MATH_Y3_Q12_C', 'BSC_MATH_Y3_Q12', 'C', 'Pivot to job - start earning', 3),
  ('BSC_MATH_Y3_Q12_D', 'BSC_MATH_Y3_Q12', 'D', 'Explore alternatives - other paths', 4);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (Q13-Q18)
-- Focus: PG financial support, loans, income urgency, family pressure
-- =============================================================================

-- Q13: PG (M.Sc/PhD) financial support level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q13', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Can your family support your postgraduate studies (M.Sc/PhD) financially?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q13_A', 'BSC_MATH_Y3_Q13', 'A', 'Yes - ₹50k-1L per year comfortably', 1),
  ('BSC_MATH_Y3_Q13_B', 'BSC_MATH_Y3_Q13', 'B', 'Partially - ₹30-50k per year', 2),
  ('BSC_MATH_Y3_Q13_C', 'BSC_MATH_Y3_Q13', 'C', 'Limited support - only ₹10-30k per year', 3),
  ('BSC_MATH_Y3_Q13_D', 'BSC_MATH_Y3_Q13', 'D', 'No - cannot support financially', 4);

-- Q14: Education loan burden:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q14', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Do you have any education loans from your B.Sc degree?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q14_A', 'BSC_MATH_Y3_Q14', 'A', 'No loans - fully supported', 1),
  ('BSC_MATH_Y3_Q14_B', 'BSC_MATH_Y3_Q14', 'B', 'Small loan (₹2-5L) - manageable', 2),
  ('BSC_MATH_Y3_Q14_C', 'BSC_MATH_Y3_Q14', 'C', 'Medium loan (₹5-10L) - need to be careful', 3),
  ('BSC_MATH_Y3_Q14_D', 'BSC_MATH_Y3_Q14', 'D', 'High loan (₹10L+) - significant burden', 4);

-- Q15: Income urgency:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q15', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'When do you need to start earning money?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q15_A', 'BSC_MATH_Y3_Q15', 'A', 'Very urgent - within 6 months', 1),
  ('BSC_MATH_Y3_Q15_B', 'BSC_MATH_Y3_Q15', 'B', 'Need to work within 1-2 years', 2),
  ('BSC_MATH_Y3_Q15_C', 'BSC_MATH_Y3_Q15', 'C', 'Can wait 2-3 years - okay with M.Sc', 3),
  ('BSC_MATH_Y3_Q15_D', 'BSC_MATH_Y3_Q15', 'D', 'Can wait 5+ years - fine with PhD path', 4);

-- Q16: Family financial pressure:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q16', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How much pressure do you feel from family to start earning?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q16_A', 'BSC_MATH_Y3_Q16', 'A', 'No pressure - family is supportive', 1),
  ('BSC_MATH_Y3_Q16_B', 'BSC_MATH_Y3_Q16', 'B', 'Some expectations - but manageable', 2),
  ('BSC_MATH_Y3_Q16_C', 'BSC_MATH_Y3_Q16', 'C', 'High expectations - need to earn soon', 3),
  ('BSC_MATH_Y3_Q16_D', 'BSC_MATH_Y3_Q16', 'D', 'Very high pressure - must start working', 4);

-- Q17: Financial risk tolerance for research path:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q17', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How comfortable are you with accepting lower income (stipends) for 7-10 years if you pursue research?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q17_A', 'BSC_MATH_Y3_Q17', 'A', 'Very comfortable - money is not priority', 1),
  ('BSC_MATH_Y3_Q17_B', 'BSC_MATH_Y3_Q17', 'B', 'Somewhat comfortable - if family supports', 2),
  ('BSC_MATH_Y3_Q17_C', 'BSC_MATH_Y3_Q17', 'C', 'Uncomfortable - need better financial returns', 3),
  ('BSC_MATH_Y3_Q17_D', 'BSC_MATH_Y3_Q17', 'D', 'Not at all - need to earn well soon', 4);

-- Q18: Comparison with peers (salary, career):
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q18', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How do you feel when you see B.Tech/Engineering friends getting good jobs?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q18_A', 'BSC_MATH_Y3_Q18', 'A', 'Not bothered - my path is different', 1),
  ('BSC_MATH_Y3_Q18_B', 'BSC_MATH_Y3_Q18', 'B', 'Some anxiety - but I''ll catch up', 2),
  ('BSC_MATH_Y3_Q18_C', 'BSC_MATH_Y3_Q18', 'C', 'High anxiety - I feel behind', 3),
  ('BSC_MATH_Y3_Q18_D', 'BSC_MATH_Y3_Q18', 'D', 'Regret - maybe I should have done B.Tech', 4);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (Q19-Q24)
-- Focus: Mathematics commitment, pivot openness, degree satisfaction
-- =============================================================================

-- Q19: Mathematics commitment level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q19', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How committed are you to continuing in mathematics?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q19_A', 'BSC_MATH_Y3_Q19', 'A', 'Very high - mathematics is my life', 1),
  ('BSC_MATH_Y3_Q19_B', 'BSC_MATH_Y3_Q19', 'B', 'High - I want to continue in math', 2),
  ('BSC_MATH_Y3_Q19_C', 'BSC_MATH_Y3_Q19', 'C', 'Conditional - if opportunities are good', 3),
  ('BSC_MATH_Y3_Q19_D', 'BSC_MATH_Y3_Q19', 'D', 'Low - open to pivoting away', 4);

-- Q20: Pivot openness:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q20', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Are you open to pivoting to other fields?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q20_A', 'BSC_MATH_Y3_Q20', 'A', 'Yes - Data Science/Tech', 1),
  ('BSC_MATH_Y3_Q20_B', 'BSC_MATH_Y3_Q20', 'B', 'Yes - Finance/Quant', 2),
  ('BSC_MATH_Y3_Q20_C', 'BSC_MATH_Y3_Q20', 'C', 'Yes - Teaching', 3),
  ('BSC_MATH_Y3_Q20_D', 'BSC_MATH_Y3_Q20', 'D', 'No - staying in mathematics', 4);

-- Q21: Degree alignment satisfaction:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q21', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How satisfied are you with your B.Sc Mathematics degree choice?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q21_A', 'BSC_MATH_Y3_Q21', 'A', 'Very satisfied - perfect choice', 1),
  ('BSC_MATH_Y3_Q21_B', 'BSC_MATH_Y3_Q21', 'B', 'Satisfied - good overall', 2),
  ('BSC_MATH_Y3_Q21_C', 'BSC_MATH_Y3_Q21', 'C', 'Mixed feelings - some regrets', 3),
  ('BSC_MATH_Y3_Q21_D', 'BSC_MATH_Y3_Q21', 'D', 'Regret - maybe should have chosen differently', 4);

-- Q22: Mathematical identity pride:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q22', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How proud are you of being a mathematics student?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q22_A', 'BSC_MATH_Y3_Q22', 'A', 'Very proud - it''s my identity', 1),
  ('BSC_MATH_Y3_Q22_B', 'BSC_MATH_Y3_Q22', 'B', 'Moderately proud - it''s part of me', 2),
  ('BSC_MATH_Y3_Q22_C', 'BSC_MATH_Y3_Q22', 'C', 'Not very proud - just a degree', 3);

-- Q23: Career vision clarity:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q23', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'What is your primary career vision?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q23_A', 'BSC_MATH_Y3_Q23', 'A', 'Research - M.Sc → PhD → Professor/Researcher', 1),
  ('BSC_MATH_Y3_Q23_B', 'BSC_MATH_Y3_Q23', 'B', 'Industry - Applied Math/Data Science/Quant Finance', 2),
  ('BSC_MATH_Y3_Q23_C', 'BSC_MATH_Y3_Q23', 'C', 'Teaching - Inspire future mathematicians', 3),
  ('BSC_MATH_Y3_Q23_D', 'BSC_MATH_Y3_Q23', 'D', 'Tech - Software Development with math background', 4),
  ('BSC_MATH_Y3_Q23_E', 'BSC_MATH_Y3_Q23', 'E', 'Unclear - still figuring it out', 5);

-- Q24: Commitment level assessment:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q24', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How committed are you to your chosen career path?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q24_A', 'BSC_MATH_Y3_Q24', 'A', 'Very high - will do whatever it takes', 1),
  ('BSC_MATH_Y3_Q24_B', 'BSC_MATH_Y3_Q24', 'B', 'High - committed but flexible', 2),
  ('BSC_MATH_Y3_Q24_C', 'BSC_MATH_Y3_Q24', 'C', 'Moderate - depends on opportunities', 3),
  ('BSC_MATH_Y3_Q24_D', 'BSC_MATH_Y3_Q24', 'D', 'Low - exploring options', 4);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (Q25-Q30)
-- Focus: Portfolio, coding, research experience, skills, application materials
-- =============================================================================

-- Q25: Portfolio strength (Multi-select, up to 3):
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q25', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'What do you have in your portfolio? (Select up to 3)', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q25_A', 'BSC_MATH_Y3_Q25', 'A', 'GitHub with coding projects', 1),
  ('BSC_MATH_Y3_Q25_B', 'BSC_MATH_Y3_Q25', 'B', 'Research projects/thesis', 2),
  ('BSC_MATH_Y3_Q25_C', 'BSC_MATH_Y3_Q25', 'C', 'Competitive programming profiles', 3),
  ('BSC_MATH_Y3_Q25_D', 'BSC_MATH_Y3_Q25', 'D', 'Mathematical modeling projects', 4),
  ('BSC_MATH_Y3_Q25_E', 'BSC_MATH_Y3_Q25', 'E', 'Publications/papers', 5),
  ('BSC_MATH_Y3_Q25_F', 'BSC_MATH_Y3_Q25', 'F', 'Not much - need to build', 6);

-- Q26: Coding proficiency level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q26', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How would you rate your coding/programming skills?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q26_A', 'BSC_MATH_Y3_Q26', 'A', 'Advanced - Python/R/MATLAB proficient', 1),
  ('BSC_MATH_Y3_Q26_B', 'BSC_MATH_Y3_Q26', 'B', 'Intermediate - can code basic programs', 2),
  ('BSC_MATH_Y3_Q26_C', 'BSC_MATH_Y3_Q26', 'C', 'Beginner - learning basics', 3),
  ('BSC_MATH_Y3_Q26_D', 'BSC_MATH_Y3_Q26', 'D', 'None - haven''t learned coding', 4);

-- Q27: Research/internship experience:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q27', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Do you have any research or internship experience?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q27_A', 'BSC_MATH_Y3_Q27', 'A', 'Yes - research project with professor', 1),
  ('BSC_MATH_Y3_Q27_B', 'BSC_MATH_Y3_Q27', 'B', 'Yes - attempted/planned internship', 2),
  ('BSC_MATH_Y3_Q27_C', 'BSC_MATH_Y3_Q27', 'C', 'Yes - internship planned for summer', 3),
  ('BSC_MATH_Y3_Q27_D', 'BSC_MATH_Y3_Q27', 'D', 'No - not considering', 4);

-- Q28: Skills inventory (Multi-select, up to 5):
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q28', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Which skills do you have? (Select all that apply)', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q28_A', 'BSC_MATH_Y3_Q28', 'A', 'Python/R/MATLAB programming', 1),
  ('BSC_MATH_Y3_Q28_B', 'BSC_MATH_Y3_Q28', 'B', 'Data analysis and statistics', 2),
  ('BSC_MATH_Y3_Q28_C', 'BSC_MATH_Y3_Q28', 'C', 'LaTeX for mathematical writing', 3),
  ('BSC_MATH_Y3_Q28_D', 'BSC_MATH_Y3_Q28', 'D', 'Teaching/tutoring experience', 4),
  ('BSC_MATH_Y3_Q28_E', 'BSC_MATH_Y3_Q28', 'E', 'Mathematical software (MATHEMATICA, SAGE)', 5),
  ('BSC_MATH_Y3_Q28_F', 'BSC_MATH_Y3_Q28', 'F', 'Machine Learning basics', 6),
  ('BSC_MATH_Y3_Q28_G', 'BSC_MATH_Y3_Q28', 'G', 'Competitive programming', 7),
  ('BSC_MATH_Y3_Q28_H', 'BSC_MATH_Y3_Q28', 'H', 'None - need to build skills', 8);

-- Q29: Application materials readiness:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q29', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How ready are your application materials (SOP, LOR, transcripts)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q29_A', 'BSC_MATH_Y3_Q29', 'A', 'Well prepared - everything ready', 1),
  ('BSC_MATH_Y3_Q29_B', 'BSC_MATH_Y3_Q29', 'B', 'Partially ready - working on it', 2),
  ('BSC_MATH_Y3_Q29_C', 'BSC_MATH_Y3_Q29', 'C', 'Not started - need to begin soon', 3),
  ('BSC_MATH_Y3_Q29_D', 'BSC_MATH_Y3_Q29', 'D', 'Not planning to apply', 4);

-- Q30: Skill building momentum:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q30', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How actively are you building skills outside coursework?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q30_A', 'BSC_MATH_Y3_Q30', 'A', 'Very active - multiple projects ongoing', 1),
  ('BSC_MATH_Y3_Q30_B', 'BSC_MATH_Y3_Q30', 'B', 'Moderately active - some learning', 2),
  ('BSC_MATH_Y3_Q30_C', 'BSC_MATH_Y3_Q30', 'C', 'Low activity - focused on exams', 3),
  ('BSC_MATH_Y3_Q30_D', 'BSC_MATH_Y3_Q30', 'D', 'Not building skills - just coursework', 4);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (Q31-Q36)
-- Focus: Research interest, industry interest, PhD interest, work environment
-- =============================================================================

-- Q31: Research interest level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q31', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How interested are you in pursuing research?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q31_A', 'BSC_MATH_Y3_Q31', 'A', 'Very high - research is my passion', 1),
  ('BSC_MATH_Y3_Q31_B', 'BSC_MATH_Y3_Q31', 'B', 'High - interested in research', 2),
  ('BSC_MATH_Y3_Q31_C', 'BSC_MATH_Y3_Q31', 'C', 'Moderate - open to research', 3),
  ('BSC_MATH_Y3_Q31_D', 'BSC_MATH_Y3_Q31', 'D', 'Low - prefer industry/teaching', 4);

-- Q32: Industry interest level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q32', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How interested are you in industry careers (Data Science, Quant Finance, Tech)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q32_A', 'BSC_MATH_Y3_Q32', 'A', 'Very high - industry appeals to me', 1),
  ('BSC_MATH_Y3_Q32_B', 'BSC_MATH_Y3_Q32', 'B', 'High - interested in industry', 2),
  ('BSC_MATH_Y3_Q32_C', 'BSC_MATH_Y3_Q32', 'C', 'Moderate - considering it', 3),
  ('BSC_MATH_Y3_Q32_D', 'BSC_MATH_Y3_Q32', 'D', 'Low - prefer research/teaching', 4);

-- Q33: PhD interest level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q33', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How interested are you in pursuing a PhD?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q33_A', 'BSC_MATH_Y3_Q33', 'A', 'Very high - PhD is my goal', 1),
  ('BSC_MATH_Y3_Q33_B', 'BSC_MATH_Y3_Q33', 'B', 'Conditional - if I get good M.Sc', 2),
  ('BSC_MATH_Y3_Q33_C', 'BSC_MATH_Y3_Q33', 'C', 'Uncertain - exploring options', 3),
  ('BSC_MATH_Y3_Q33_D', 'BSC_MATH_Y3_Q33', 'D', 'Low - not interested in PhD', 4);

-- Q34: Industry job interest:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q34', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How interested are you in getting an industry job after B.Sc or M.Sc?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q34_A', 'BSC_MATH_Y3_Q34', 'A', 'High - want industry job', 1),
  ('BSC_MATH_Y3_Q34_B', 'BSC_MATH_Y3_Q34', 'B', 'Moderate - considering it', 2),
  ('BSC_MATH_Y3_Q34_C', 'BSC_MATH_Y3_Q34', 'C', 'Low - prefer research/teaching', 3),
  ('BSC_MATH_Y3_Q34_D', 'BSC_MATH_Y3_Q34', 'D', 'Not interested', 4);

-- Q35: Research vs Industry preference:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q35', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'If you had to choose between research and industry, which do you prefer?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q35_A', 'BSC_MATH_Y3_Q35', 'A', 'Definitely research', 1),
  ('BSC_MATH_Y3_Q35_B', 'BSC_MATH_Y3_Q35', 'B', 'Leaning towards research', 2),
  ('BSC_MATH_Y3_Q35_C', 'BSC_MATH_Y3_Q35', 'C', 'Leaning towards industry', 3),
  ('BSC_MATH_Y3_Q35_D', 'BSC_MATH_Y3_Q35', 'D', 'Definitely industry', 4),
  ('BSC_MATH_Y3_Q35_E', 'BSC_MATH_Y3_Q35', 'E', 'Unclear - need more information', 5);

-- Q36: Work environment preference:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q36', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'What work environment do you prefer?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q36_A', 'BSC_MATH_Y3_Q36', 'A', 'Academic - universities, research institutes', 1),
  ('BSC_MATH_Y3_Q36_B', 'BSC_MATH_Y3_Q36', 'B', 'Industry R&D - applied mathematics in companies', 2),
  ('BSC_MATH_Y3_Q36_C', 'BSC_MATH_Y3_Q36', 'C', 'Tech companies - data science, software', 3),
  ('BSC_MATH_Y3_Q36_D', 'BSC_MATH_Y3_Q36', 'D', 'Teaching - schools, colleges', 4),
  ('BSC_MATH_Y3_Q36_E', 'BSC_MATH_Y3_Q36', 'E', 'Unclear - still exploring', 5);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (Q37-Q40)
-- Focus: Geographic mobility, metro necessity, city preferences, location constraints
-- =============================================================================

-- Q37: Geographic mobility level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q37', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How flexible are you about relocating for studies or job?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q37_A', 'BSC_MATH_Y3_Q37', 'A', 'Very flexible - can go anywhere in India', 1),
  ('BSC_MATH_Y3_Q37_B', 'BSC_MATH_Y3_Q37', 'B', 'Flexible - open to most cities', 2),
  ('BSC_MATH_Y3_Q37_C', 'BSC_MATH_Y3_Q37', 'C', 'Somewhat flexible - prefer specific regions', 3),
  ('BSC_MATH_Y3_Q37_D', 'BSC_MATH_Y3_Q37', 'D', 'Low flexibility - need to stay nearby', 4);

-- Q38: Metro city necessity:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q38', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Do you need to be in a metro city?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q38_A', 'BSC_MATH_Y3_Q38', 'A', 'Yes - high necessity', 1),
  ('BSC_MATH_Y3_Q38_B', 'BSC_MATH_Y3_Q38', 'B', 'Preferable but not necessary', 2),
  ('BSC_MATH_Y3_Q38_C', 'BSC_MATH_Y3_Q38', 'C', 'No - okay with any city', 3);

-- Q39: City preferences (Multi-select, up to 3):
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q39', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Which cities would you prefer? (Select up to 3)', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q39_A', 'BSC_MATH_Y3_Q39', 'A', 'Mumbai', 1),
  ('BSC_MATH_Y3_Q39_B', 'BSC_MATH_Y3_Q39', 'B', 'Delhi/NCR', 2),
  ('BSC_MATH_Y3_Q39_C', 'BSC_MATH_Y3_Q39', 'C', 'Bangalore', 3),
  ('BSC_MATH_Y3_Q39_D', 'BSC_MATH_Y3_Q39', 'D', 'Hyderabad', 4),
  ('BSC_MATH_Y3_Q39_E', 'BSC_MATH_Y3_Q39', 'E', 'Pune', 5),
  ('BSC_MATH_Y3_Q39_F', 'BSC_MATH_Y3_Q39', 'F', 'Chennai', 6),
  ('BSC_MATH_Y3_Q39_G', 'BSC_MATH_Y3_Q39', 'G', 'Kolkata', 7),
  ('BSC_MATH_Y3_Q39_H', 'BSC_MATH_Y3_Q39', 'H', 'Flexible - any city works', 8);

-- Q40: Location constraints:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q40', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Do you have any location constraints?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q40_A', 'BSC_MATH_Y3_Q40', 'A', 'No constraints - can go anywhere', 1),
  ('BSC_MATH_Y3_Q40_B', 'BSC_MATH_Y3_Q40', 'B', 'Some constraints - prefer specific region', 2),
  ('BSC_MATH_Y3_Q40_C', 'BSC_MATH_Y3_Q40', 'C', 'High constraints - need to stay nearby', 3);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (Q41-Q45)
-- Focus: Decision clarity, primary worries, time pressure, decision paralysis, support
-- =============================================================================

-- Q41: Decision clarity level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q41', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How clear are you about what you want to do after graduation?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q41_A', 'BSC_MATH_Y3_Q41', 'A', 'Very clear - know exactly what I want', 1),
  ('BSC_MATH_Y3_Q41_B', 'BSC_MATH_Y3_Q41', 'B', 'Somewhat clear - have a few options', 2),
  ('BSC_MATH_Y3_Q41_C', 'BSC_MATH_Y3_Q41', 'C', 'Not clear - confused about next steps', 3);

-- Q42: Primary worries:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q42', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'What is your biggest worry right now?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q42_A', 'BSC_MATH_Y3_Q42', 'A', 'Financial - will I earn enough?', 1),
  ('BSC_MATH_Y3_Q42_B', 'BSC_MATH_Y3_Q42', 'B', 'Career - what path should I choose?', 2),
  ('BSC_MATH_Y3_Q42_C', 'BSC_MATH_Y3_Q42', 'C', 'Family - meeting expectations', 3),
  ('BSC_MATH_Y3_Q42_D', 'BSC_MATH_Y3_Q42', 'D', 'Competitiveness - will I get into good institutes?', 4),
  ('BSC_MATH_Y3_Q42_E', 'BSC_MATH_Y3_Q42', 'E', 'Time - am I too late?', 5);

-- Q43: Time pressure level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q43', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How much time pressure do you feel to make decisions?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q43_A', 'BSC_MATH_Y3_Q43', 'A', 'Very high - need to decide immediately', 1),
  ('BSC_MATH_Y3_Q43_B', 'BSC_MATH_Y3_Q43', 'B', 'High - decisions coming soon', 2),
  ('BSC_MATH_Y3_Q43_C', 'BSC_MATH_Y3_Q43', 'C', 'Moderate - have some time', 3),
  ('BSC_MATH_Y3_Q43_D', 'BSC_MATH_Y3_Q43', 'D', 'Low - can take time to decide', 4);

-- Q44: Decision paralysis level:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q44', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Do you feel paralyzed by too many options?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q44_A', 'BSC_MATH_Y3_Q44', 'A', 'Yes - overwhelmed by choices', 1),
  ('BSC_MATH_Y3_Q44_B', 'BSC_MATH_Y3_Q44', 'B', 'Somewhat - it''s confusing', 2),
  ('BSC_MATH_Y3_Q44_C', 'BSC_MATH_Y3_Q44', 'C', 'No - can make decisions', 3);

-- Q45: Support system strength:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q45', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How strong is your support system (mentors, family, friends)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q45_A', 'BSC_MATH_Y3_Q45', 'A', 'Very strong - good guidance available', 1),
  ('BSC_MATH_Y3_Q45_B', 'BSC_MATH_Y3_Q45', 'B', 'Moderate - some support', 2),
  ('BSC_MATH_Y3_Q45_C', 'BSC_MATH_Y3_Q45', 'C', 'Weak - need more guidance', 3);

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS (Q46-Q50)
-- Focus: M.Sc application readiness, PhD readiness, industry readiness, teaching readiness, transition summary
-- =============================================================================

-- Q46: M.Sc application readiness:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q46', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How ready are you for M.Sc applications?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q46_A', 'BSC_MATH_Y3_Q46', 'A', 'Very ready - targeting IIT/IISER/ISI', 1),
  ('BSC_MATH_Y3_Q46_B', 'BSC_MATH_Y3_Q46', 'B', 'Ready - have backup options', 2),
  ('BSC_MATH_Y3_Q46_C', 'BSC_MATH_Y3_Q46', 'C', 'Partially ready - need more preparation', 3),
  ('BSC_MATH_Y3_Q46_D', 'BSC_MATH_Y3_Q46', 'D', 'Not ready - need significant work', 4),
  ('BSC_MATH_Y3_Q46_E', 'BSC_MATH_Y3_Q46', 'E', 'Not planning M.Sc', 5);

-- Q47: PhD application readiness:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q47', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How ready are you for PhD applications (research experience, publications)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q47_A', 'BSC_MATH_Y3_Q47', 'A', 'Very ready - have research experience', 1),
  ('BSC_MATH_Y3_Q47_B', 'BSC_MATH_Y3_Q47', 'B', 'Ready - building research profile', 2),
  ('BSC_MATH_Y3_Q47_C', 'BSC_MATH_Y3_Q47', 'C', 'Not ready - need research experience', 3),
  ('BSC_MATH_Y3_Q47_D', 'BSC_MATH_Y3_Q47', 'D', 'Not planning PhD', 4);

-- Q48: Industry application readiness:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q48', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How ready are you for industry job applications (portfolio, skills, internships)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q48_A', 'BSC_MATH_Y3_Q48', 'A', 'Very ready - strong portfolio and skills', 1),
  ('BSC_MATH_Y3_Q48_B', 'BSC_MATH_Y3_Q48', 'B', 'Ready - have some projects', 2),
  ('BSC_MATH_Y3_Q48_C', 'BSC_MATH_Y3_Q48', 'C', 'Partially ready - need to build more', 3),
  ('BSC_MATH_Y3_Q48_D', 'BSC_MATH_Y3_Q48', 'D', 'Not ready - significant skill gaps', 4),
  ('BSC_MATH_Y3_Q48_E', 'BSC_MATH_Y3_Q48', 'E', 'Not planning industry jobs', 5);

-- Q49: Teaching career readiness:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q49', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'How ready are you for a teaching career (interest, qualifications, commitment)?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q49_A', 'BSC_MATH_Y3_Q49', 'A', 'Very ready - passionate about teaching', 1),
  ('BSC_MATH_Y3_Q49_B', 'BSC_MATH_Y3_Q49', 'B', 'Ready - interested in teaching', 2),
  ('BSC_MATH_Y3_Q49_C', 'BSC_MATH_Y3_Q49', 'C', 'Not ready - need to explore more', 3),
  ('BSC_MATH_Y3_Q49_D', 'BSC_MATH_Y3_Q49', 'D', 'Not interested in teaching', 4);

-- Q50: Overall transition readiness summary:
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES ('BSC_MATH_Y3_Q50', 'academic', 'MATH', 3, 'B.Sc Mathematics Year 3', 'Overall, how ready do you feel for post-graduation transition?', 1);

INSERT INTO question_options (option_id, question_id, label, text, display_order)
VALUES 
  ('BSC_MATH_Y3_Q50_A', 'BSC_MATH_Y3_Q50', 'A', 'Very ready - confident about next steps', 1),
  ('BSC_MATH_Y3_Q50_B', 'BSC_MATH_Y3_Q50', 'B', 'Somewhat ready - have a plan', 2),
  ('BSC_MATH_Y3_Q50_C', 'BSC_MATH_Y3_Q50', 'C', 'Not very ready - still figuring it out', 3),
  ('BSC_MATH_Y3_Q50_D', 'BSC_MATH_Y3_Q50', 'D', 'Not ready - need significant preparation', 4);



