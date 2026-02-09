-- =====================================================
-- MIGRATION 096: Insert B.Sc. Computer Science Year 3 Enhanced Questions
-- B.Sc. CS Year 3 - 50 Questions (Q1-Q50)
-- =====================================================
-- 
-- This migration creates enhanced questions for Year 3
-- Focus: Placement Readiness, Job Search Strategy, Interview Performance, Offer Evaluation, Final Decisions
-- Date: 2026-01-27
-- Total Questions: 50 (with multi-select where appropriate)
-- Sections: 8 (Placement Readiness, Job Search, Interview, Offer, Financial, Commitment, Specialization, Decision Anxiety)
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CS YEAR 3 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CS_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CS_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CS_Y3_Q%' AND branch = 'BSC' AND year = 3;

-- =====================================================
-- SECTION 1: PLACEMENT READINESS (Q1-Q7)
-- =====================================================

-- Q1: Which interview preparation activities are you actively doing? (Multi-select, max 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q1', 'academic', 'BSC', 3, 'Placement Readiness', 'Which interview preparation activities are you actively doing? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q1_A', 'BSC_CS_Y3_Q1', 'A', 'Solving LeetCode/HackerRank problems daily', 1),
('BSC_CS_Y3_Q1_B', 'BSC_CS_Y3_Q1', 'B', 'Practicing system design problems', 2),
('BSC_CS_Y3_Q1_C', 'BSC_CS_Y3_Q1', 'C', 'Mock interviews with peers/seniors', 3),
('BSC_CS_Y3_Q1_D', 'BSC_CS_Y3_Q1', 'D', 'Reviewing data structures and algorithms', 4),
('BSC_CS_Y3_Q1_E', 'BSC_CS_Y3_Q1', 'E', 'Building projects for portfolio', 5),
('BSC_CS_Y3_Q1_F', 'BSC_CS_Y3_Q1', 'F', 'Preparing behavioral interview answers', 6),
('BSC_CS_Y3_Q1_G', 'BSC_CS_Y3_Q1', 'G', 'Not actively preparing yet', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: How many coding problems have you solved on platforms like LeetCode?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q2', 'academic', 'BSC', 3, 'Placement Readiness', 'How many coding problems have you solved on platforms like LeetCode, HackerRank, or CodeChef?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q2_A', 'BSC_CS_Y3_Q2', 'A', '500+ problems solved', 1),
('BSC_CS_Y3_Q2_B', 'BSC_CS_Y3_Q2', 'B', '200-499 problems solved', 2),
('BSC_CS_Y3_Q2_C', 'BSC_CS_Y3_Q2', 'C', '100-199 problems solved', 3),
('BSC_CS_Y3_Q2_D', 'BSC_CS_Y3_Q2', 'D', '50-99 problems solved', 4),
('BSC_CS_Y3_Q2_E', 'BSC_CS_Y3_Q2', 'E', 'Less than 50 problems solved', 5),
('BSC_CS_Y3_Q2_F', 'BSC_CS_Y3_Q2', 'F', 'Haven''t started yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: How comfortable are you with system design questions?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q3', 'academic', 'BSC', 3, 'Placement Readiness', 'How comfortable are you with system design questions (designing scalable systems, databases, APIs)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q3_A', 'BSC_CS_Y3_Q3', 'A', 'Very comfortable - can design complex systems', 1),
('BSC_CS_Y3_Q3_B', 'BSC_CS_Y3_Q3', 'B', 'Somewhat comfortable - can handle basic designs', 2),
('BSC_CS_Y3_Q3_C', 'BSC_CS_Y3_Q3', 'C', 'Learning - still building understanding', 3),
('BSC_CS_Y3_Q3_D', 'BSC_CS_Y3_Q3', 'D', 'Not comfortable - need significant preparation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: How would you rate your coding interview readiness?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q4', 'academic', 'BSC', 3, 'Placement Readiness', 'How would you rate your overall coding interview readiness?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q4_A', 'BSC_CS_Y3_Q4', 'A', 'Ready - confident I can handle most interviews', 1),
('BSC_CS_Y3_Q4_B', 'BSC_CS_Y3_Q4', 'B', 'Getting ready - need a few more months', 2),
('BSC_CS_Y3_Q4_C', 'BSC_CS_Y3_Q4', 'C', 'Needs preparation - significant work needed', 3),
('BSC_CS_Y3_Q4_D', 'BSC_CS_Y3_Q4', 'D', 'Not ready - just starting preparation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: What are your biggest concerns about placement interviews? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q5', 'academic', 'BSC', 3, 'Placement Readiness', 'What are your biggest concerns about placement interviews? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q5_A', 'BSC_CS_Y3_Q5', 'A', 'Not solving problems fast enough', 1),
('BSC_CS_Y3_Q5_B', 'BSC_CS_Y3_Q5', 'B', 'System design questions', 2),
('BSC_CS_Y3_Q5_C', 'BSC_CS_Y3_Q5', 'C', 'Behavioral/HR rounds', 3),
('BSC_CS_Y3_Q5_D', 'BSC_CS_Y3_Q5', 'D', 'Competition from other candidates', 4),
('BSC_CS_Y3_Q5_E', 'BSC_CS_Y3_Q5', 'E', 'Lack of projects/portfolio', 5),
('BSC_CS_Y3_Q5_F', 'BSC_CS_Y3_Q5', 'F', 'Not having enough time to prepare', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: How many mock interviews have you done?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q6', 'academic', 'BSC', 3, 'Placement Readiness', 'How many mock interviews (coding, system design, or behavioral) have you done?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q6_A', 'BSC_CS_Y3_Q6', 'A', '20+ mock interviews', 1),
('BSC_CS_Y3_Q6_B', 'BSC_CS_Y3_Q6', 'B', '10-19 mock interviews', 2),
('BSC_CS_Y3_Q6_C', 'BSC_CS_Y3_Q6', 'C', '5-9 mock interviews', 3),
('BSC_CS_Y3_Q6_D', 'BSC_CS_Y3_Q6', 'D', '1-4 mock interviews', 4),
('BSC_CS_Y3_Q6_E', 'BSC_CS_Y3_Q6', 'E', 'None yet', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: How strong is your project portfolio/GitHub profile?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q7', 'academic', 'BSC', 3, 'Placement Readiness', 'How strong is your project portfolio/GitHub profile for placement interviews?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q7_A', 'BSC_CS_Y3_Q7', 'A', 'Very strong - multiple impressive projects', 1),
('BSC_CS_Y3_Q7_B', 'BSC_CS_Y3_Q7', 'B', 'Good - have some solid projects', 2),
('BSC_CS_Y3_Q7_C', 'BSC_CS_Y3_Q7', 'C', 'Moderate - a few basic projects', 3),
('BSC_CS_Y3_Q7_D', 'BSC_CS_Y3_Q7', 'D', 'Weak - need to build more projects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 2: JOB SEARCH STRATEGY (Q8-Q13)
-- =====================================================

-- Q8: Which types of companies are you targeting? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q8', 'academic', 'BSC', 3, 'Job Search Strategy', 'Which types of companies are you primarily targeting for placements? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q8_A', 'BSC_CS_Y3_Q8', 'A', 'FAANG/MAANG (Meta, Amazon, Apple, Netflix, Google, Microsoft)', 1),
('BSC_CS_Y3_Q8_B', 'BSC_CS_Y3_Q8', 'B', 'Product companies (Flipkart, Swiggy, Razorpay, Zomato)', 2),
('BSC_CS_Y3_Q8_C', 'BSC_CS_Y3_Q8', 'C', 'Mid-tier tech companies', 3),
('BSC_CS_Y3_Q8_D', 'BSC_CS_Y3_Q8', 'D', 'Startups (early-stage, high growth)', 4),
('BSC_CS_Y3_Q8_E', 'BSC_CS_Y3_Q8', 'E', 'Service companies (TCS, Infosys, Wipro)', 5),
('BSC_CS_Y3_Q8_F', 'BSC_CS_Y3_Q8', 'F', 'Open to all types', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: How many companies have you applied to so far?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q9', 'academic', 'BSC', 3, 'Job Search Strategy', 'How many companies have you applied to so far (campus or off-campus)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q9_A', 'BSC_CS_Y3_Q9', 'A', '50+ applications', 1),
('BSC_CS_Y3_Q9_B', 'BSC_CS_Y3_Q9', 'B', '20-49 applications', 2),
('BSC_CS_Y3_Q9_C', 'BSC_CS_Y3_Q9', 'C', '10-19 applications', 3),
('BSC_CS_Y3_Q9_D', 'BSC_CS_Y3_Q9', 'D', '5-9 applications', 4),
('BSC_CS_Y3_Q9_E', 'BSC_CS_Y3_Q9', 'E', 'Less than 5 applications', 5),
('BSC_CS_Y3_Q9_F', 'BSC_CS_Y3_Q9', 'F', 'Haven''t started applying yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: How active are you in networking for placements?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q10', 'academic', 'BSC', 3, 'Job Search Strategy', 'How active are you in networking for placements (LinkedIn, referrals, connecting with alumni)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q10_A', 'BSC_CS_Y3_Q10', 'A', 'Very active - regularly reaching out and building connections', 1),
('BSC_CS_Y3_Q10_B', 'BSC_CS_Y3_Q10', 'B', 'Moderately active - some networking efforts', 2),
('BSC_CS_Y3_Q10_C', 'BSC_CS_Y3_Q10', 'C', 'Occasionally - minimal networking', 3),
('BSC_CS_Y3_Q10_D', 'BSC_CS_Y3_Q10', 'D', 'Not active - relying on campus placements only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: How would you rate your resume quality?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q11', 'academic', 'BSC', 3, 'Job Search Strategy', 'How would you rate the quality of your resume for tech placements?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q11_A', 'BSC_CS_Y3_Q11', 'A', 'Excellent - reviewed by multiple people, optimized', 1),
('BSC_CS_Y3_Q11_B', 'BSC_CS_Y3_Q11', 'B', 'Good - reviewed and improved', 2),
('BSC_CS_Y3_Q11_C', 'BSC_CS_Y3_Q11', 'C', 'Average - needs some improvements', 3),
('BSC_CS_Y3_Q11_D', 'BSC_CS_Y3_Q11', 'D', 'Needs significant work', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: What is your primary job search strategy? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q12', 'academic', 'BSC', 3, 'Job Search Strategy', 'What is your primary job search strategy? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q12_A', 'BSC_CS_Y3_Q12', 'A', 'Campus placements (primary focus)', 1),
('BSC_CS_Y3_Q12_B', 'BSC_CS_Y3_Q12', 'B', 'Off-campus applications (LinkedIn, job portals)', 2),
('BSC_CS_Y3_Q12_C', 'BSC_CS_Y3_Q12', 'C', 'Referrals from seniors/alumni', 3),
('BSC_CS_Y3_Q12_D', 'BSC_CS_Y3_Q12', 'D', 'Internship conversion (convert current internship)', 4),
('BSC_CS_Y3_Q12_E', 'BSC_CS_Y3_Q12', 'E', 'Competitive programming (contests, rankings)', 5),
('BSC_CS_Y3_Q12_F', 'BSC_CS_Y3_Q12', 'F', 'Open source contributions', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: How confident are you about getting a job offer?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q13', 'academic', 'BSC', 3, 'Job Search Strategy', 'How confident are you about getting a job offer during placement season?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q13_A', 'BSC_CS_Y3_Q13', 'A', 'Very confident - expecting multiple offers', 1),
('BSC_CS_Y3_Q13_B', 'BSC_CS_Y3_Q13', 'B', 'Confident - expecting at least one offer', 2),
('BSC_CS_Y3_Q13_C', 'BSC_CS_Y3_Q13', 'C', 'Moderately confident - hopeful but uncertain', 3),
('BSC_CS_Y3_Q13_D', 'BSC_CS_Y3_Q13', 'D', 'Not very confident - worried about placement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 3: INTERVIEW PERFORMANCE (Q14-Q19)
-- =====================================================

-- Q14: How have your coding interview rounds gone so far? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q14', 'academic', 'BSC', 3, 'Interview Performance', 'How have your coding interview rounds gone so far? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q14_A', 'BSC_CS_Y3_Q14', 'A', 'Cleared most coding rounds successfully', 1),
('BSC_CS_Y3_Q14_B', 'BSC_CS_Y3_Q14', 'B', 'Mixed results - some cleared, some failed', 2),
('BSC_CS_Y3_Q14_C', 'BSC_CS_Y3_Q14', 'C', 'Struggling - not clearing coding rounds', 3),
('BSC_CS_Y3_Q14_D', 'BSC_CS_Y3_Q14', 'D', 'Haven''t had coding interviews yet', 4),
('BSC_CS_Y3_Q14_E', 'BSC_CS_Y3_Q14', 'E', 'Time management issues during interviews', 5),
('BSC_CS_Y3_Q14_F', 'BSC_CS_Y3_Q14', 'F', 'Nervousness affecting performance', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: How comfortable are you with behavioral/HR interview rounds?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q15', 'academic', 'BSC', 3, 'Interview Performance', 'How comfortable are you with behavioral/HR interview rounds?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q15_A', 'BSC_CS_Y3_Q15', 'A', 'Very comfortable - well prepared', 1),
('BSC_CS_Y3_Q15_B', 'BSC_CS_Y3_Q15', 'B', 'Somewhat comfortable - need more practice', 2),
('BSC_CS_Y3_Q15_C', 'BSC_CS_Y3_Q15', 'C', 'Uncomfortable - struggle with behavioral questions', 3),
('BSC_CS_Y3_Q15_D', 'BSC_CS_Y3_Q15', 'D', 'Haven''t had behavioral rounds yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: What is your biggest weakness in interviews? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q16', 'academic', 'BSC', 3, 'Interview Performance', 'What is your biggest weakness in interviews? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q16_A', 'BSC_CS_Y3_Q16', 'A', 'Not solving problems fast enough', 1),
('BSC_CS_Y3_Q16_B', 'BSC_CS_Y3_Q16', 'B', 'Communication and explaining approach', 2),
('BSC_CS_Y3_Q16_C', 'BSC_CS_Y3_Q16', 'C', 'Nervousness and anxiety', 3),
('BSC_CS_Y3_Q16_D', 'BSC_CS_Y3_Q16', 'D', 'Lack of confidence in solutions', 4),
('BSC_CS_Y3_Q16_E', 'BSC_CS_Y3_Q16', 'E', 'Not asking clarifying questions', 5),
('BSC_CS_Y3_Q16_F', 'BSC_CS_Y3_Q16', 'F', 'Time management during interviews', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: How many interview rounds have you cleared so far?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q17', 'academic', 'BSC', 3, 'Interview Performance', 'How many complete interview processes (all rounds) have you cleared so far?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q17_A', 'BSC_CS_Y3_Q17', 'A', '5+ complete processes cleared', 1),
('BSC_CS_Y3_Q17_B', 'BSC_CS_Y3_Q17', 'B', '3-4 complete processes cleared', 2),
('BSC_CS_Y3_Q17_C', 'BSC_CS_Y3_Q17', 'C', '1-2 complete processes cleared', 3),
('BSC_CS_Y3_Q17_D', 'BSC_CS_Y3_Q17', 'D', 'Cleared some rounds but not complete process', 4),
('BSC_CS_Y3_Q17_E', 'BSC_CS_Y3_Q17', 'E', 'Haven''t cleared any rounds yet', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: How do you handle rejection from companies?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q18', 'academic', 'BSC', 3, 'Interview Performance', 'How do you typically handle rejection from companies after interviews?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q18_A', 'BSC_CS_Y3_Q18', 'A', 'Learn from it and improve - very resilient', 1),
('BSC_CS_Y3_Q18_B', 'BSC_CS_Y3_Q18', 'B', 'Feel disappointed but move on quickly', 2),
('BSC_CS_Y3_Q18_C', 'BSC_CS_Y3_Q18', 'C', 'It affects my confidence significantly', 3),
('BSC_CS_Y3_Q18_D', 'BSC_CS_Y3_Q18', 'D', 'Haven''t faced rejection yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: How would you rate your overall interview performance?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q19', 'academic', 'BSC', 3, 'Interview Performance', 'How would you rate your overall interview performance so far?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q19_A', 'BSC_CS_Y3_Q19', 'A', 'Excellent - performing very well', 1),
('BSC_CS_Y3_Q19_B', 'BSC_CS_Y3_Q19', 'B', 'Good - performing reasonably well', 2),
('BSC_CS_Y3_Q19_C', 'BSC_CS_Y3_Q19', 'C', 'Average - need to improve', 3),
('BSC_CS_Y3_Q19_D', 'BSC_CS_Y3_Q19', 'D', 'Below average - significant improvement needed', 4),
('BSC_CS_Y3_Q19_E', 'BSC_CS_Y3_Q19', 'E', 'Haven''t had enough interviews to assess', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 4: OFFER EVALUATION (Q20-Q25)
-- =====================================================

-- Q20: What is your minimum acceptable salary expectation?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q20', 'academic', 'BSC', 3, 'Offer Evaluation', 'What is your minimum acceptable salary expectation (LPA - Lakhs Per Annum)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q20_A', 'BSC_CS_Y3_Q20', 'A', '₹20+ LPA', 1),
('BSC_CS_Y3_Q20_B', 'BSC_CS_Y3_Q20', 'B', '₹15-19 LPA', 2),
('BSC_CS_Y3_Q20_C', 'BSC_CS_Y3_Q20', 'C', '₹10-14 LPA', 3),
('BSC_CS_Y3_Q20_D', 'BSC_CS_Y3_Q20', 'D', '₹6-9 LPA', 4),
('BSC_CS_Y3_Q20_E', 'BSC_CS_Y3_Q20', 'E', '₹3-5 LPA (any job is fine)', 5),
('BSC_CS_Y3_Q20_F', 'BSC_CS_Y3_Q20', 'F', 'Flexible - depends on company and role', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: What factors matter most to you in a job offer? (Multi-select, max 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q21', 'academic', 'BSC', 3, 'Offer Evaluation', 'What factors matter most to you in a job offer? (Select up to 3)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q21_A', 'BSC_CS_Y3_Q21', 'A', 'Salary and compensation', 1),
('BSC_CS_Y3_Q21_B', 'BSC_CS_Y3_Q21', 'B', 'Company brand and reputation', 2),
('BSC_CS_Y3_Q21_C', 'BSC_CS_Y3_Q21', 'C', 'Location (city preference)', 3),
('BSC_CS_Y3_Q21_D', 'BSC_CS_Y3_Q21', 'D', 'Role and work type (backend, frontend, full-stack)', 4),
('BSC_CS_Y3_Q21_E', 'BSC_CS_Y3_Q21', 'E', 'Learning and growth opportunities', 5),
('BSC_CS_Y3_Q21_F', 'BSC_CS_Y3_Q21', 'F', 'Work-life balance', 6),
('BSC_CS_Y3_Q21_G', 'BSC_CS_Y3_Q21', 'G', 'Job security and stability', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: How comfortable are you with salary negotiation?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q22', 'academic', 'BSC', 3, 'Offer Evaluation', 'How comfortable are you with negotiating salary and benefits?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q22_A', 'BSC_CS_Y3_Q22', 'A', 'Very comfortable - will negotiate confidently', 1),
('BSC_CS_Y3_Q22_B', 'BSC_CS_Y3_Q22', 'B', 'Somewhat comfortable - will try to negotiate', 2),
('BSC_CS_Y3_Q22_C', 'BSC_CS_Y3_Q22', 'C', 'Uncomfortable - prefer to accept what''s offered', 3),
('BSC_CS_Y3_Q22_D', 'BSC_CS_Y3_Q22', 'D', 'Haven''t thought about it yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Have you received any job offers so far?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q23', 'academic', 'BSC', 3, 'Offer Evaluation', 'Have you received any job offers so far?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q23_A', 'BSC_CS_Y3_Q23', 'A', 'Yes, multiple offers', 1),
('BSC_CS_Y3_Q23_B', 'BSC_CS_Y3_Q23', 'B', 'Yes, one offer', 2),
('BSC_CS_Y3_Q23_C', 'BSC_CS_Y3_Q23', 'C', 'No offers yet, but in process', 3),
('BSC_CS_Y3_Q23_D', 'BSC_CS_Y3_Q23', 'D', 'No offers yet, haven''t reached offer stage', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: If you have offers, what is your decision-making process? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q24', 'academic', 'BSC', 3, 'Offer Evaluation', 'If you have multiple offers or are evaluating offers, what is your decision-making process? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q24_A', 'BSC_CS_Y3_Q24', 'A', 'Compare salary and compensation', 1),
('BSC_CS_Y3_Q24_B', 'BSC_CS_Y3_Q24', 'B', 'Compare company brand and reputation', 2),
('BSC_CS_Y3_Q24_C', 'BSC_CS_Y3_Q24', 'C', 'Compare role and growth opportunities', 3),
('BSC_CS_Y3_Q24_D', 'BSC_CS_Y3_Q24', 'D', 'Seek advice from seniors/family', 4),
('BSC_CS_Y3_Q24_E', 'BSC_CS_Y3_Q24', 'E', 'Accept the first reasonable offer', 5),
('BSC_CS_Y3_Q24_F', 'BSC_CS_Y3_Q24', 'F', 'Wait for better offers', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: How important is company location to you?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q25', 'academic', 'BSC', 3, 'Offer Evaluation', 'How important is company location (city) to you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q25_A', 'BSC_CS_Y3_Q25', 'A', 'Very important - have specific city preferences', 1),
('BSC_CS_Y3_Q25_B', 'BSC_CS_Y3_Q25', 'B', 'Somewhat important - prefer certain cities', 2),
('BSC_CS_Y3_Q25_C', 'BSC_CS_Y3_Q25', 'C', 'Not very important - flexible on location', 3),
('BSC_CS_Y3_Q25_D', 'BSC_CS_Y3_Q25', 'D', 'Open to any location', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 5: FINANCIAL DECISIONS (Q26-Q31)
-- =====================================================

-- Q26: How much financial pressure are you under to get a job?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q26', 'academic', 'BSC', 3, 'Financial Decisions', 'How much financial pressure are you under to get a job and start earning?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q26_A', 'BSC_CS_Y3_Q26', 'A', 'Very high - urgent need to start earning', 1),
('BSC_CS_Y3_Q26_B', 'BSC_CS_Y3_Q26', 'B', 'High - need to start earning soon', 2),
('BSC_CS_Y3_Q26_C', 'BSC_CS_Y3_Q26', 'C', 'Moderate - some financial pressure', 3),
('BSC_CS_Y3_Q26_D', 'BSC_CS_Y3_Q26', 'D', 'Low - can wait for right opportunity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Do you have education loans to repay?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q27', 'academic', 'BSC', 3, 'Financial Decisions', 'Do you have education loans that need to be repaid?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q27_A', 'BSC_CS_Y3_Q27', 'A', 'Yes, significant loan burden', 1),
('BSC_CS_Y3_Q27_B', 'BSC_CS_Y3_Q27', 'B', 'Yes, moderate loan amount', 2),
('BSC_CS_Y3_Q27_C', 'BSC_CS_Y3_Q27', 'C', 'Yes, small loan amount', 3),
('BSC_CS_Y3_Q27_D', 'BSC_CS_Y3_Q27', 'D', 'No education loans', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: What are your family''s expectations regarding your job? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q28', 'academic', 'BSC', 3, 'Financial Decisions', 'What are your family''s expectations regarding your job? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q28_A', 'BSC_CS_Y3_Q28', 'A', 'High salary expectations', 1),
('BSC_CS_Y3_Q28_B', 'BSC_CS_Y3_Q28', 'B', 'Get a job quickly (any job)', 2),
('BSC_CS_Y3_Q28_C', 'BSC_CS_Y3_Q28', 'C', 'Join a reputed company', 3),
('BSC_CS_Y3_Q28_D', 'BSC_CS_Y3_Q28', 'D', 'Supportive - whatever makes me happy', 4),
('BSC_CS_Y3_Q28_E', 'BSC_CS_Y3_Q28', 'E', 'No specific expectations', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: How urgent is your need for financial independence?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q29', 'academic', 'BSC', 3, 'Financial Decisions', 'How urgent is your need for financial independence?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q29_A', 'BSC_CS_Y3_Q29', 'A', 'Very urgent - need to support family', 1),
('BSC_CS_Y3_Q29_B', 'BSC_CS_Y3_Q29', 'B', 'Urgent - want to be independent soon', 2),
('BSC_CS_Y3_Q29_C', 'BSC_CS_Y3_Q29', 'C', 'Moderate - can wait a bit', 3),
('BSC_CS_Y3_Q29_D', 'BSC_CS_Y3_Q29', 'D', 'Not urgent - family can support', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: How realistic are your salary expectations?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q30', 'academic', 'BSC', 3, 'Financial Decisions', 'How realistic do you think your salary expectations are for a B.Sc CS graduate?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q30_A', 'BSC_CS_Y3_Q30', 'A', 'Very realistic - based on research and market data', 1),
('BSC_CS_Y3_Q30_B', 'BSC_CS_Y3_Q30', 'B', 'Somewhat realistic - may need adjustment', 2),
('BSC_CS_Y3_Q30_C', 'BSC_CS_Y3_Q30', 'C', 'Unrealistic - expectations too high', 3),
('BSC_CS_Y3_Q30_D', 'BSC_CS_Y3_Q30', 'D', 'Unrealistic - expectations too low', 4),
('BSC_CS_Y3_Q30_E', 'BSC_CS_Y3_Q30', 'E', 'Not sure - haven''t researched much', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: Would you accept a lower salary for a better company/role?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q31', 'academic', 'BSC', 3, 'Financial Decisions', 'Would you accept a lower salary for a better company brand or role?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q31_A', 'BSC_CS_Y3_Q31', 'A', 'Yes, definitely - brand matters more', 1),
('BSC_CS_Y3_Q31_B', 'BSC_CS_Y3_Q31', 'B', 'Maybe - depends on the difference', 2),
('BSC_CS_Y3_Q31_C', 'BSC_CS_Y3_Q31', 'C', 'No - salary is most important', 3),
('BSC_CS_Y3_Q31_D', 'BSC_CS_Y3_Q31', 'D', 'Not sure - need to evaluate case by case', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 6: CAREER COMMITMENT (Q32-Q37)
-- =====================================================

-- Q32: How committed are you to a career in software engineering/tech?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q32', 'academic', 'BSC', 3, 'Career Commitment', 'How committed are you to a career in software engineering/tech?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q32_A', 'BSC_CS_Y3_Q32', 'A', 'Very committed - this is my career path', 1),
('BSC_CS_Y3_Q32_B', 'BSC_CS_Y3_Q32', 'B', 'Committed - but open to other options', 2),
('BSC_CS_Y3_Q32_C', 'BSC_CS_Y3_Q32', 'C', 'Moderately committed - exploring alternatives', 3),
('BSC_CS_Y3_Q32_D', 'BSC_CS_Y3_Q32', 'D', 'Not very committed - considering other fields', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Are you still considering M.Tech/PhD instead of a job? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q33', 'academic', 'BSC', 3, 'Career Commitment', 'Are you still considering M.Tech/PhD instead of a job? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q33_A', 'BSC_CS_Y3_Q33', 'A', 'Yes, actively preparing for GATE/M.Tech', 1),
('BSC_CS_Y3_Q33_B', 'BSC_CS_Y3_Q33', 'B', 'Yes, considering but not decided', 2),
('BSC_CS_Y3_Q33_C', 'BSC_CS_Y3_Q33', 'C', 'No, focused on job only', 3),
('BSC_CS_Y3_Q33_D', 'BSC_CS_Y3_Q33', 'D', 'Will decide based on placement results', 4),
('BSC_CS_Y3_Q33_E', 'BSC_CS_Y3_Q33', 'E', 'Considering both - job first, M.Tech later', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: How clear are you about your final specialization choice?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q34', 'academic', 'BSC', 3, 'Career Commitment', 'How clear are you about your final specialization choice (Systems, AI/ML, Web, Data Science, etc.)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q34_A', 'BSC_CS_Y3_Q34', 'A', 'Very clear - know exactly what I want', 1),
('BSC_CS_Y3_Q34_B', 'BSC_CS_Y3_Q34', 'B', 'Somewhat clear - narrowed to 2-3 areas', 2),
('BSC_CS_Y3_Q34_C', 'BSC_CS_Y3_Q34', 'C', 'Uncertain - still exploring', 3),
('BSC_CS_Y3_Q34_D', 'BSC_CS_Y3_Q34', 'D', 'Open to any specialization', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Are you considering pivoting to a different field?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q35', 'academic', 'BSC', 3, 'Career Commitment', 'Are you considering pivoting to a different field (non-tech)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q35_A', 'BSC_CS_Y3_Q35', 'A', 'Yes, actively considering other fields', 1),
('BSC_CS_Y3_Q35_B', 'BSC_CS_Y3_Q35', 'B', 'Maybe - if tech doesn''t work out', 2),
('BSC_CS_Y3_Q35_C', 'BSC_CS_Y3_Q35', 'C', 'No - committed to tech', 3),
('BSC_CS_Y3_Q35_D', 'BSC_CS_Y3_Q35', 'D', 'Not sure yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: How satisfied are you with your B.Sc CS journey so far?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q36', 'academic', 'BSC', 3, 'Career Commitment', 'How satisfied are you with your B.Sc CS journey so far?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q36_A', 'BSC_CS_Y3_Q36', 'A', 'Very satisfied - made the right choice', 1),
('BSC_CS_Y3_Q36_B', 'BSC_CS_Y3_Q36', 'B', 'Satisfied - mostly happy with the choice', 2),
('BSC_CS_Y3_Q36_C', 'BSC_CS_Y3_Q36', 'C', 'Neutral - mixed feelings', 3),
('BSC_CS_Y3_Q36_D', 'BSC_CS_Y3_Q36', 'D', 'Unsatisfied - wish I had chosen differently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: What is your long-term career vision? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q37', 'academic', 'BSC', 3, 'Career Commitment', 'What is your long-term career vision? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q37_A', 'BSC_CS_Y3_Q37', 'A', 'Senior engineer/tech lead in product companies', 1),
('BSC_CS_Y3_Q37_B', 'BSC_CS_Y3_Q37', 'B', 'Startup founder/entrepreneur', 2),
('BSC_CS_Y3_Q37_C', 'BSC_CS_Y3_Q37', 'C', 'Research scientist/PhD in CS', 3),
('BSC_CS_Y3_Q37_D', 'BSC_CS_Y3_Q37', 'D', 'Manager/leadership roles', 4),
('BSC_CS_Y3_Q37_E', 'BSC_CS_Y3_Q37', 'E', 'Freelancer/consultant', 5),
('BSC_CS_Y3_Q37_F', 'BSC_CS_Y3_Q37', 'F', 'Not sure yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 7: SPECIALIZATION FINALIZATION (Q38-Q43)
-- =====================================================

-- Q38: Which specialization area are you most likely to pursue? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q38', 'academic', 'BSC', 3, 'Specialization Finalization', 'Which specialization area are you most likely to pursue in your career? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q38_A', 'BSC_CS_Y3_Q38', 'A', 'Systems & Software Engineering (Backend, Distributed Systems)', 1),
('BSC_CS_Y3_Q38_B', 'BSC_CS_Y3_Q38', 'B', 'AI/ML & Data Science', 2),
('BSC_CS_Y3_Q38_C', 'BSC_CS_Y3_Q38', 'C', 'Web & Mobile Development', 3),
('BSC_CS_Y3_Q38_D', 'BSC_CS_Y3_Q38', 'D', 'Cybersecurity & Security Engineering', 4),
('BSC_CS_Y3_Q38_E', 'BSC_CS_Y3_Q38', 'E', 'DevOps & Cloud Engineering', 5),
('BSC_CS_Y3_Q38_F', 'BSC_CS_Y3_Q38', 'F', 'Not decided yet', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: How confident are you in your specialization choice?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q39', 'academic', 'BSC', 3, 'Specialization Finalization', 'How confident are you in your specialization choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q39_A', 'BSC_CS_Y3_Q39', 'A', 'Very confident - sure about my choice', 1),
('BSC_CS_Y3_Q39_B', 'BSC_CS_Y3_Q39', 'B', 'Confident - but open to adjustments', 2),
('BSC_CS_Y3_Q39_C', 'BSC_CS_Y3_Q39', 'C', 'Somewhat confident - may change', 3),
('BSC_CS_Y3_Q39_D', 'BSC_CS_Y3_Q39', 'D', 'Not confident - still deciding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: What influenced your specialization choice? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q40', 'academic', 'BSC', 3, 'Specialization Finalization', 'What influenced your specialization choice? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q40_A', 'BSC_CS_Y3_Q40', 'A', 'Personal interest and passion', 1),
('BSC_CS_Y3_Q40_B', 'BSC_CS_Y3_Q40', 'B', 'Job market demand and salary', 2),
('BSC_CS_Y3_Q40_C', 'BSC_CS_Y3_Q40', 'C', 'Academic performance in that area', 3),
('BSC_CS_Y3_Q40_D', 'BSC_CS_Y3_Q40', 'D', 'Projects and hands-on experience', 4),
('BSC_CS_Y3_Q40_E', 'BSC_CS_Y3_Q40', 'E', 'Advice from seniors/mentors', 5),
('BSC_CS_Y3_Q40_F', 'BSC_CS_Y3_Q40', 'F', 'Trending technology', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q41: How well do your skills align with your specialization choice?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q41', 'academic', 'BSC', 3, 'Specialization Finalization', 'How well do your current skills align with your specialization choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q41_A', 'BSC_CS_Y3_Q41', 'A', 'Very well aligned - strong skills in that area', 1),
('BSC_CS_Y3_Q41_B', 'BSC_CS_Y3_Q41', 'B', 'Moderately aligned - decent skills', 2),
('BSC_CS_Y3_Q41_C', 'BSC_CS_Y3_Q41', 'C', 'Somewhat aligned - need to build more skills', 3),
('BSC_CS_Y3_Q41_D', 'BSC_CS_Y3_Q41', 'D', 'Not well aligned - significant skill gap', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Are you open to changing your specialization after starting work?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q42', 'academic', 'BSC', 3, 'Specialization Finalization', 'Are you open to changing your specialization after starting work?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q42_A', 'BSC_CS_Y3_Q42', 'A', 'Yes, very open to switching', 1),
('BSC_CS_Y3_Q42_B', 'BSC_CS_Y3_Q42', 'B', 'Maybe - if opportunity arises', 2),
('BSC_CS_Y3_Q42_C', 'BSC_CS_Y3_Q42', 'C', 'No - committed to my choice', 3),
('BSC_CS_Y3_Q42_D', 'BSC_CS_Y3_Q42', 'D', 'Not sure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: How important is specialization alignment in your job search?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q43', 'academic', 'BSC', 3, 'Specialization Finalization', 'How important is it that your job aligns with your specialization choice?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q43_A', 'BSC_CS_Y3_Q43', 'A', 'Very important - will only apply to matching roles', 1),
('BSC_CS_Y3_Q43_B', 'BSC_CS_Y3_Q43', 'B', 'Important - prefer matching roles', 2),
('BSC_CS_Y3_Q43_C', 'BSC_CS_Y3_Q43', 'C', 'Not very important - open to any tech role', 3),
('BSC_CS_Y3_Q43_D', 'BSC_CS_Y3_Q43', 'D', 'Not important - any job is fine', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 8: DECISION ANXIETY (Q44-Q50)
-- =====================================================

-- Q44: How anxious are you about placement season?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q44', 'academic', 'BSC', 3, 'Decision Anxiety', 'How anxious are you about placement season?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q44_A', 'BSC_CS_Y3_Q44', 'A', 'Very anxious - constantly worried', 1),
('BSC_CS_Y3_Q44_B', 'BSC_CS_Y3_Q44', 'B', 'Moderately anxious - some worry', 2),
('BSC_CS_Y3_Q44_C', 'BSC_CS_Y3_Q44', 'C', 'Mildly anxious - occasional concern', 3),
('BSC_CS_Y3_Q44_D', 'BSC_CS_Y3_Q44', 'D', 'Not very anxious - confident', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: How much do you compare yourself with peers during placements? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q45', 'academic', 'BSC', 3, 'Decision Anxiety', 'How much do you compare yourself with peers during placements? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q45_A', 'BSC_CS_Y3_Q45', 'A', 'Constantly comparing - affects my confidence', 1),
('BSC_CS_Y3_Q45_B', 'BSC_CS_Y3_Q45', 'B', 'Sometimes comparing - some impact', 2),
('BSC_CS_Y3_Q45_C', 'BSC_CS_Y3_Q45', 'C', 'Rarely comparing - focus on my own journey', 3),
('BSC_CS_Y3_Q45_D', 'BSC_CS_Y3_Q45', 'D', 'Not comparing at all', 4),
('BSC_CS_Y3_Q45_E', 'BSC_CS_Y3_Q45', 'E', 'Comparison motivates me to do better', 5),
('BSC_CS_Y3_Q45_F', 'BSC_CS_Y3_Q45', 'F', 'Comparison makes me feel demotivated', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q46: How much time pressure do you feel for placements?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q46', 'academic', 'BSC', 3, 'Decision Anxiety', 'How much time pressure do you feel for placements (placement season is Aug-Oct)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q46_A', 'BSC_CS_Y3_Q46', 'A', 'Very high pressure - running out of time', 1),
('BSC_CS_Y3_Q46_B', 'BSC_CS_Y3_Q46', 'B', 'High pressure - need to prepare faster', 2),
('BSC_CS_Y3_Q46_C', 'BSC_CS_Y3_Q46', 'C', 'Moderate pressure - manageable timeline', 3),
('BSC_CS_Y3_Q46_D', 'BSC_CS_Y3_Q46', 'D', 'Low pressure - have enough time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: What is your biggest worry about placements? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q47', 'academic', 'BSC', 3, 'Decision Anxiety', 'What is your biggest worry about placements? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q47_A', 'BSC_CS_Y3_Q47', 'A', 'Not getting any job offer', 1),
('BSC_CS_Y3_Q47_B', 'BSC_CS_Y3_Q47', 'B', 'Getting low salary offers', 2),
('BSC_CS_Y3_Q47_C', 'BSC_CS_Y3_Q47', 'C', 'Not getting offers from desired companies', 3),
('BSC_CS_Y3_Q47_D', 'BSC_CS_Y3_Q47', 'D', 'Competition from other candidates', 4),
('BSC_CS_Y3_Q47_E', 'BSC_CS_Y3_Q47', 'E', 'Not being prepared enough', 5),
('BSC_CS_Y3_Q47_F', 'BSC_CS_Y3_Q47', 'F', 'Making wrong career decisions', 6)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q48: How strong is your support system during placements?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q48', 'academic', 'BSC', 3, 'Decision Anxiety', 'How strong is your support system (family, friends, mentors) during placements?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q48_A', 'BSC_CS_Y3_Q48', 'A', 'Very strong - excellent support', 1),
('BSC_CS_Y3_Q48_B', 'BSC_CS_Y3_Q48', 'B', 'Strong - good support', 2),
('BSC_CS_Y3_Q48_C', 'BSC_CS_Y3_Q48', 'C', 'Moderate - some support', 3),
('BSC_CS_Y3_Q48_D', 'BSC_CS_Y3_Q48', 'D', 'Weak - limited support', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q49: How clear are you about your placement goals?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q49', 'academic', 'BSC', 3, 'Decision Anxiety', 'How clear are you about your placement goals (target companies, salary, role)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q49_A', 'BSC_CS_Y3_Q49', 'A', 'Very clear - have specific goals', 1),
('BSC_CS_Y3_Q49_B', 'BSC_CS_Y3_Q49', 'B', 'Somewhat clear - general goals', 2),
('BSC_CS_Y3_Q49_C', 'BSC_CS_Y3_Q49', 'C', 'Unclear - still figuring out', 3),
('BSC_CS_Y3_Q49_D', 'BSC_CS_Y3_Q49', 'D', 'Very unclear - no specific goals', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q50: How do you handle decision paralysis when choosing between offers?
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q50', 'academic', 'BSC', 3, 'Decision Anxiety', 'How do you handle decision paralysis when choosing between multiple offers or options?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q50_A', 'BSC_CS_Y3_Q50', 'A', 'Make decisions quickly and confidently', 1),
('BSC_CS_Y3_Q50_B', 'BSC_CS_Y3_Q50', 'B', 'Take time but eventually decide', 2),
('BSC_CS_Y3_Q50_C', 'BSC_CS_Y3_Q50', 'C', 'Struggle with decisions - need help', 3),
('BSC_CS_Y3_Q50_D', 'BSC_CS_Y3_Q50', 'D', 'Avoid making decisions - procrastinate', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;






