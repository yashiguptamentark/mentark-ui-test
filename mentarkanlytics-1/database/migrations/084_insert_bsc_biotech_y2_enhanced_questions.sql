-- =====================================================
-- MIGRATION 084: Insert B.Sc. Biotechnology Year 2 Enhanced Questions
-- B.Sc. Biotechnology Year 2 - 42 Questions (Q1-Q42)
-- =====================================================
-- 
-- This migration creates enhanced questions for Year 2
-- Focus: Specialization, Research Readiness, Competitive Positioning, Skill Building
-- Date: 2026-01-06
-- Total Questions: 42 (with multi-select where appropriate)
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOTECHNOLOGY YEAR 2 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y2_Q%' AND branch = 'BSC' AND year = 2;

-- =====================================================
-- SECTION A — SPECIALIZATION DISCOVERY (Q1–Q8)
-- =====================================================

-- Q1: Preferred biotechnology specialization area (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q1', NULL, 'BSC', 2, 'Specialization Discovery', 'Which biotechnology specialization areas interest you most? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q1_A', 'BSC_BIO_Y2_Q1', 'A', 'Molecular Biology & Genetics', 1),
('BSC_BIO_Y2_Q1_B', 'BSC_BIO_Y2_Q1', 'B', 'Biochemistry & Enzymology', 2),
('BSC_BIO_Y2_Q1_C', 'BSC_BIO_Y2_Q1', 'C', 'Microbiology & Fermentation', 3),
('BSC_BIO_Y2_Q1_D', 'BSC_BIO_Y2_Q1', 'D', 'Biotechnology Applications (Pharma, Agriculture)', 4),
('BSC_BIO_Y2_Q1_E', 'BSC_BIO_Y2_Q1', 'E', 'Bioinformatics & Computational Biology', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Approach to complex biological systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q2', NULL, 'BSC', 2, 'Specialization Discovery', 'When studying complex biological systems (e.g., metabolic pathways, gene regulation), you prefer to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q2_A', 'BSC_BIO_Y2_Q2', 'A', 'Understand the molecular mechanisms in detail', 1),
('BSC_BIO_Y2_Q2_B', 'BSC_BIO_Y2_Q2', 'B', 'Focus on practical applications and outcomes', 2),
('BSC_BIO_Y2_Q2_C', 'BSC_BIO_Y2_Q2', 'C', 'Use computational tools to model and analyze', 3),
('BSC_BIO_Y2_Q2_D', 'BSC_BIO_Y2_Q2', 'D', 'Learn enough to pass exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Lab work preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q3', NULL, 'BSC', 2, 'Specialization Discovery', 'Your preferred approach to lab work is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q3_A', 'BSC_BIO_Y2_Q3', 'A', 'Designing and conducting independent experiments', 1),
('BSC_BIO_Y2_Q3_B', 'BSC_BIO_Y2_Q3', 'B', 'Following protocols precisely and optimizing conditions', 2),
('BSC_BIO_Y2_Q3_C', 'BSC_BIO_Y2_Q3', 'C', 'Analyzing data and interpreting results', 3),
('BSC_BIO_Y2_Q3_D', 'BSC_BIO_Y2_Q3', 'D', 'Minimal lab work, prefer theory', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Career path orientation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q4', NULL, 'BSC', 2, 'Specialization Discovery', 'Your career path orientation leans toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q4_A', 'BSC_BIO_Y2_Q4', 'A', 'Research & Academia (PhD, Postdoc)', 1),
('BSC_BIO_Y2_Q4_B', 'BSC_BIO_Y2_Q4', 'B', 'Industry R&D (Pharma, Biotech companies)', 2),
('BSC_BIO_Y2_Q4_C', 'BSC_BIO_Y2_Q4', 'C', 'Applied Biotechnology (Production, Quality Control)', 3),
('BSC_BIO_Y2_Q4_D', 'BSC_BIO_Y2_Q4', 'D', 'Uncertain, exploring options', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Interdisciplinary interests (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q5', NULL, 'BSC', 2, 'Specialization Discovery', 'Which interdisciplinary areas interest you? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q5_A', 'BSC_BIO_Y2_Q5', 'A', 'Biotechnology + Computer Science (Bioinformatics)', 1),
('BSC_BIO_Y2_Q5_B', 'BSC_BIO_Y2_Q5', 'B', 'Biotechnology + Chemistry (Biochemistry)', 2),
('BSC_BIO_Y2_Q5_C', 'BSC_BIO_Y2_Q5', 'C', 'Biotechnology + Engineering (Biomedical Engineering)', 3),
('BSC_BIO_Y2_Q5_D', 'BSC_BIO_Y2_Q5', 'D', 'Biotechnology + Business (Biotech Entrepreneurship)', 4),
('BSC_BIO_Y2_Q5_E', 'BSC_BIO_Y2_Q5', 'E', 'Pure Biotechnology focus', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Depth vs breadth preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q6', NULL, 'BSC', 2, 'Specialization Discovery', 'When learning biotechnology topics, you prefer:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q6_A', 'BSC_BIO_Y2_Q6', 'A', 'Deep dive into specific areas', 1),
('BSC_BIO_Y2_Q6_B', 'BSC_BIO_Y2_Q6', 'B', 'Broad overview of multiple areas', 2),
('BSC_BIO_Y2_Q6_C', 'BSC_BIO_Y2_Q6', 'C', 'Balance of depth and breadth', 3),
('BSC_BIO_Y2_Q6_D', 'BSC_BIO_Y2_Q6', 'D', 'Whatever is required for exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Theoretical vs applied orientation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q7', NULL, 'BSC', 2, 'Specialization Discovery', 'Your orientation toward biotechnology is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q7_A', 'BSC_BIO_Y2_Q7', 'A', 'Strongly theoretical (understanding mechanisms)', 1),
('BSC_BIO_Y2_Q7_B', 'BSC_BIO_Y2_Q7', 'B', 'Strongly applied (solving real-world problems)', 2),
('BSC_BIO_Y2_Q7_C', 'BSC_BIO_Y2_Q7', 'C', 'Balanced (theory informs application)', 3),
('BSC_BIO_Y2_Q7_D', 'BSC_BIO_Y2_Q7', 'D', 'Uncertain', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Specialization clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q8', NULL, 'BSC', 2, 'Specialization Discovery', 'How clear are you about your biotechnology specialization interest?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q8_A', 'BSC_BIO_Y2_Q8', 'A', 'Very clear, I know exactly what I want', 1),
('BSC_BIO_Y2_Q8_B', 'BSC_BIO_Y2_Q8', 'B', 'Somewhat clear, narrowed down to 2-3 areas', 2),
('BSC_BIO_Y2_Q8_C', 'BSC_BIO_Y2_Q8', 'C', 'Uncertain, still exploring', 3),
('BSC_BIO_Y2_Q8_D', 'BSC_BIO_Y2_Q8', 'D', 'Not clear at all', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — RESEARCH READINESS (Q9–Q15)
-- =====================================================

-- Q9: Research project experience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q9', NULL, 'BSC', 2, 'Research Readiness', 'Have you been involved in any research projects or independent lab work?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q9_A', 'BSC_BIO_Y2_Q9', 'A', 'Yes, actively working on a project', 1),
('BSC_BIO_Y2_Q9_B', 'BSC_BIO_Y2_Q9', 'B', 'Yes, completed a small project', 2),
('BSC_BIO_Y2_Q9_C', 'BSC_BIO_Y2_Q9', 'C', 'Interested but not started yet', 3),
('BSC_BIO_Y2_Q9_D', 'BSC_BIO_Y2_Q9', 'D', 'Not interested in research', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Professor/mentor interaction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q10', NULL, 'BSC', 2, 'Research Readiness', 'How often do you interact with professors or mentors about research or career guidance?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q10_A', 'BSC_BIO_Y2_Q10', 'A', 'Regularly, at least monthly', 1),
('BSC_BIO_Y2_Q10_B', 'BSC_BIO_Y2_Q10', 'B', 'Occasionally, a few times per semester', 2),
('BSC_BIO_Y2_Q10_C', 'BSC_BIO_Y2_Q10', 'C', 'Rarely, only when needed', 3),
('BSC_BIO_Y2_Q10_D', 'BSC_BIO_Y2_Q10', 'D', 'Never', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: Scientific literature reading
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q11', NULL, 'BSC', 2, 'Research Readiness', 'How often do you read scientific papers or research articles?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q11_A', 'BSC_BIO_Y2_Q11', 'A', 'Regularly, for interest and learning', 1),
('BSC_BIO_Y2_Q11_B', 'BSC_BIO_Y2_Q11', 'B', 'Occasionally, when required for assignments', 2),
('BSC_BIO_Y2_Q11_C', 'BSC_BIO_Y2_Q11', 'C', 'Rarely, find them difficult', 3),
('BSC_BIO_Y2_Q11_D', 'BSC_BIO_Y2_Q11', 'D', 'Never', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Research question formulation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q12', NULL, 'BSC', 2, 'Research Readiness', 'When you encounter an interesting biological phenomenon, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q12_A', 'BSC_BIO_Y2_Q12', 'A', 'Formulate research questions and hypotheses', 1),
('BSC_BIO_Y2_Q12_B', 'BSC_BIO_Y2_Q12', 'B', 'Look up existing research on it', 2),
('BSC_BIO_Y2_Q12_C', 'BSC_BIO_Y2_Q12', 'C', 'Find it interesting but move on', 3),
('BSC_BIO_Y2_Q12_D', 'BSC_BIO_Y2_Q12', 'D', 'Don''t think about it deeply', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Academic path commitment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q13', NULL, 'BSC', 2, 'Research Readiness', 'How committed are you to pursuing higher studies (M.Sc, PhD)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q13_A', 'BSC_BIO_Y2_Q13', 'A', 'Very committed, definitely pursuing', 1),
('BSC_BIO_Y2_Q13_B', 'BSC_BIO_Y2_Q13', 'B', 'Likely, but exploring options', 2),
('BSC_BIO_Y2_Q13_C', 'BSC_BIO_Y2_Q13', 'C', 'Uncertain, considering alternatives', 3),
('BSC_BIO_Y2_Q13_D', 'BSC_BIO_Y2_Q13', 'D', 'Not planning higher studies', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Scientific writing experience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q14', NULL, 'BSC', 2, 'Research Readiness', 'Your experience with scientific writing (reports, papers) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q14_A', 'BSC_BIO_Y2_Q14', 'A', 'Comfortable, have written multiple reports', 1),
('BSC_BIO_Y2_Q14_B', 'BSC_BIO_Y2_Q14', 'B', 'Some experience, improving', 2),
('BSC_BIO_Y2_Q14_C', 'BSC_BIO_Y2_Q14', 'C', 'Limited experience, find it challenging', 3),
('BSC_BIO_Y2_Q14_D', 'BSC_BIO_Y2_Q14', 'D', 'No experience', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Research enthusiasm (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q15', NULL, 'BSC', 2, 'Research Readiness', 'What excites you most about research? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q15_A', 'BSC_BIO_Y2_Q15', 'A', 'Discovering new knowledge', 1),
('BSC_BIO_Y2_Q15_B', 'BSC_BIO_Y2_Q15', 'B', 'Solving practical problems', 2),
('BSC_BIO_Y2_Q15_C', 'BSC_BIO_Y2_Q15', 'C', 'Working independently', 3),
('BSC_BIO_Y2_Q15_D', 'BSC_BIO_Y2_Q15', 'D', 'Contributing to scientific community', 4),
('BSC_BIO_Y2_Q15_E', 'BSC_BIO_Y2_Q15', 'E', 'Not particularly excited about research', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — ADVANCED FOUNDATIONS (Q16–Q20)
-- =====================================================

-- Q16: Advanced lab techniques comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q16', NULL, 'BSC', 2, 'Advanced Foundations', 'How comfortable are you with advanced lab techniques (PCR, gel electrophoresis, protein purification)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q16_A', 'BSC_BIO_Y2_Q16', 'A', 'Very comfortable, can perform independently', 1),
('BSC_BIO_Y2_Q16_B', 'BSC_BIO_Y2_Q16', 'B', 'Comfortable with guidance', 2),
('BSC_BIO_Y2_Q16_C', 'BSC_BIO_Y2_Q16', 'C', 'Somewhat familiar, need practice', 3),
('BSC_BIO_Y2_Q16_D', 'BSC_BIO_Y2_Q16', 'D', 'Not familiar', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Biochemistry and molecular biology depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q17', NULL, 'BSC', 2, 'Advanced Foundations', 'Your understanding of advanced biochemistry and molecular biology concepts is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q17_A', 'BSC_BIO_Y2_Q17', 'A', 'Strong, can explain complex mechanisms', 1),
('BSC_BIO_Y2_Q17_B', 'BSC_BIO_Y2_Q17', 'B', 'Good, understand most concepts', 2),
('BSC_BIO_Y2_Q17_C', 'BSC_BIO_Y2_Q17', 'C', 'Adequate, some gaps', 3),
('BSC_BIO_Y2_Q17_D', 'BSC_BIO_Y2_Q17', 'D', 'Weak, struggling with fundamentals', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Data analysis and statistics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q18', NULL, 'BSC', 2, 'Advanced Foundations', 'Your comfort level with analyzing experimental data and statistics is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q18_A', 'BSC_BIO_Y2_Q18', 'A', 'Very comfortable, use statistical tools', 1),
('BSC_BIO_Y2_Q18_B', 'BSC_BIO_Y2_Q18', 'B', 'Comfortable with basic analysis', 2),
('BSC_BIO_Y2_Q18_C', 'BSC_BIO_Y2_Q18', 'C', 'Somewhat comfortable, learning', 3),
('BSC_BIO_Y2_Q18_D', 'BSC_BIO_Y2_Q18', 'D', 'Uncomfortable, avoid it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Bioinformatics tools familiarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q19', NULL, 'BSC', 2, 'Advanced Foundations', 'How familiar are you with bioinformatics tools (BLAST, sequence analysis, databases)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q19_A', 'BSC_BIO_Y2_Q19', 'A', 'Very familiar, use regularly', 1),
('BSC_BIO_Y2_Q19_B', 'BSC_BIO_Y2_Q19', 'B', 'Somewhat familiar, used a few times', 2),
('BSC_BIO_Y2_Q19_C', 'BSC_BIO_Y2_Q19', 'C', 'Heard of them, not used', 3),
('BSC_BIO_Y2_Q19_D', 'BSC_BIO_Y2_Q19', 'D', 'Not familiar', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Foundation strength self-assessment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q20', NULL, 'BSC', 2, 'Advanced Foundations', 'Overall, how would you rate your biotechnology foundation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q20_A', 'BSC_BIO_Y2_Q20', 'A', 'Strong, confident in fundamentals', 1),
('BSC_BIO_Y2_Q20_B', 'BSC_BIO_Y2_Q20', 'B', 'Good, minor gaps', 2),
('BSC_BIO_Y2_Q20_C', 'BSC_BIO_Y2_Q20', 'C', 'Adequate, some areas need work', 3),
('BSC_BIO_Y2_Q20_D', 'BSC_BIO_Y2_Q20', 'D', 'Weak, significant gaps', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — SKILL BUILDING MOMENTUM (Q21–Q26)
-- =====================================================

-- Q21: Self-learning activity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q21', NULL, 'BSC', 2, 'Skill Building', 'How often do you learn new biotechnology skills outside of coursework?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q21_A', 'BSC_BIO_Y2_Q21', 'A', 'Regularly, actively building skills', 1),
('BSC_BIO_Y2_Q21_B', 'BSC_BIO_Y2_Q21', 'B', 'Occasionally, when needed', 2),
('BSC_BIO_Y2_Q21_C', 'BSC_BIO_Y2_Q21', 'C', 'Rarely, focus on coursework', 3),
('BSC_BIO_Y2_Q21_D', 'BSC_BIO_Y2_Q21', 'D', 'Never', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Coding/programming skills
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q22', NULL, 'BSC', 2, 'Skill Building', 'Your programming/coding skills (Python, R, MATLAB) are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q22_A', 'BSC_BIO_Y2_Q22', 'A', 'Proficient, can write scripts independently', 1),
('BSC_BIO_Y2_Q22_B', 'BSC_BIO_Y2_Q22', 'B', 'Basic, can modify existing code', 2),
('BSC_BIO_Y2_Q22_C', 'BSC_BIO_Y2_Q22', 'C', 'Beginner, learning', 3),
('BSC_BIO_Y2_Q22_D', 'BSC_BIO_Y2_Q22', 'D', 'No coding experience', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Internship/industry exposure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q23', NULL, 'BSC', 2, 'Skill Building', 'Have you pursued internships or industry exposure?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q23_A', 'BSC_BIO_Y2_Q23', 'A', 'Yes, completed or currently in one', 1),
('BSC_BIO_Y2_Q23_B', 'BSC_BIO_Y2_Q23', 'B', 'Actively applying', 2),
('BSC_BIO_Y2_Q23_C', 'BSC_BIO_Y2_Q23', 'C', 'Planning to apply', 3),
('BSC_BIO_Y2_Q23_D', 'BSC_BIO_Y2_Q23', 'D', 'Not interested', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Skill investment level (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q24', NULL, 'BSC', 2, 'Skill Building', 'Which skills are you actively developing? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q24_A', 'BSC_BIO_Y2_Q24', 'A', 'Advanced lab techniques', 1),
('BSC_BIO_Y2_Q24_B', 'BSC_BIO_Y2_Q24', 'B', 'Bioinformatics and computational tools', 2),
('BSC_BIO_Y2_Q24_C', 'BSC_BIO_Y2_Q24', 'C', 'Scientific writing and communication', 3),
('BSC_BIO_Y2_Q24_D', 'BSC_BIO_Y2_Q24', 'D', 'Industry-specific skills', 4),
('BSC_BIO_Y2_Q24_E', 'BSC_BIO_Y2_Q24', 'E', 'Not actively developing skills', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Portfolio/project building
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q25', NULL, 'BSC', 2, 'Skill Building', 'Are you building a portfolio of projects or work samples?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q25_A', 'BSC_BIO_Y2_Q25', 'A', 'Yes, actively maintaining one', 1),
('BSC_BIO_Y2_Q25_B', 'BSC_BIO_Y2_Q25', 'B', 'Started, but not consistent', 2),
('BSC_BIO_Y2_Q25_C', 'BSC_BIO_Y2_Q25', 'C', 'Planning to start', 3),
('BSC_BIO_Y2_Q25_D', 'BSC_BIO_Y2_Q25', 'D', 'Not interested', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Skill building momentum
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q26', NULL, 'BSC', 2, 'Skill Building', 'How would you describe your skill-building momentum?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q26_A', 'BSC_BIO_Y2_Q26', 'A', 'High, consistently learning', 1),
('BSC_BIO_Y2_Q26_B', 'BSC_BIO_Y2_Q26', 'B', 'Moderate, occasional learning', 2),
('BSC_BIO_Y2_Q26_C', 'BSC_BIO_Y2_Q26', 'C', 'Low, mostly coursework', 3),
('BSC_BIO_Y2_Q26_D', 'BSC_BIO_Y2_Q26', 'D', 'None, just completing degree', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION E — COMPETITIVE POSITIONING (Q27–Q32)
-- =====================================================

-- Q27: Exam preparation intensity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q27', NULL, 'BSC', 2, 'Competitive Positioning', 'How intensively are you preparing for competitive exams (GATE, CSIR-NET, etc.)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q27_A', 'BSC_BIO_Y2_Q27', 'A', 'Very intensive, dedicated daily preparation', 1),
('BSC_BIO_Y2_Q27_B', 'BSC_BIO_Y2_Q27', 'B', 'Moderate, regular preparation', 2),
('BSC_BIO_Y2_Q27_C', 'BSC_BIO_Y2_Q27', 'C', 'Light, occasional preparation', 3),
('BSC_BIO_Y2_Q27_D', 'BSC_BIO_Y2_Q27', 'D', 'Not preparing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Mock test performance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q28', NULL, 'BSC', 2, 'Competitive Positioning', 'How do you perform in mock tests or practice exams?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q28_A', 'BSC_BIO_Y2_Q28', 'A', 'Consistently above average', 1),
('BSC_BIO_Y2_Q28_B', 'BSC_BIO_Y2_Q28', 'B', 'Around average', 2),
('BSC_BIO_Y2_Q28_C', 'BSC_BIO_Y2_Q28', 'C', 'Below average, improving', 3),
('BSC_BIO_Y2_Q28_D', 'BSC_BIO_Y2_Q28', 'D', 'Haven''t taken mock tests', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Top-tier program confidence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q29', NULL, 'BSC', 2, 'Competitive Positioning', 'How confident are you about getting into top-tier M.Sc/PhD programs?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q29_A', 'BSC_BIO_Y2_Q29', 'A', 'Very confident', 1),
('BSC_BIO_Y2_Q29_B', 'BSC_BIO_Y2_Q29', 'B', 'Moderately confident', 2),
('BSC_BIO_Y2_Q29_C', 'BSC_BIO_Y2_Q29', 'C', 'Somewhat uncertain', 3),
('BSC_BIO_Y2_Q29_D', 'BSC_BIO_Y2_Q29', 'D', 'Not confident', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Strategic planning for exams
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q30', NULL, 'BSC', 2, 'Competitive Positioning', 'Do you have a strategic plan for competitive exam preparation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q30_A', 'BSC_BIO_Y2_Q30', 'A', 'Yes, detailed plan with timeline', 1),
('BSC_BIO_Y2_Q30_B', 'BSC_BIO_Y2_Q30', 'B', 'Yes, general plan', 2),
('BSC_BIO_Y2_Q30_C', 'BSC_BIO_Y2_Q30', 'C', 'Planning to create one', 3),
('BSC_BIO_Y2_Q30_D', 'BSC_BIO_Y2_Q30', 'D', 'No plan', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: Stress resilience during exams
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q31', NULL, 'BSC', 2, 'Competitive Positioning', 'How do you handle stress during competitive exam preparation?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q31_A', 'BSC_BIO_Y2_Q31', 'A', 'Handle it well, stay focused', 1),
('BSC_BIO_Y2_Q31_B', 'BSC_BIO_Y2_Q31', 'B', 'Manageable, occasional stress', 2),
('BSC_BIO_Y2_Q31_C', 'BSC_BIO_Y2_Q31', 'C', 'Struggle with stress', 3),
('BSC_BIO_Y2_Q31_D', 'BSC_BIO_Y2_Q31', 'D', 'Avoid stressful situations', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Competitive readiness self-assessment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q32', NULL, 'BSC', 2, 'Competitive Positioning', 'Overall, how ready do you feel for competitive exams?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q32_A', 'BSC_BIO_Y2_Q32', 'A', 'Very ready', 1),
('BSC_BIO_Y2_Q32_B', 'BSC_BIO_Y2_Q32', 'B', 'Moderately ready', 2),
('BSC_BIO_Y2_Q32_C', 'BSC_BIO_Y2_Q32', 'C', 'Somewhat ready, need more preparation', 3),
('BSC_BIO_Y2_Q32_D', 'BSC_BIO_Y2_Q32', 'D', 'Not ready', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION F — FINANCIAL & CAREER PLANNING (Q33–Q38)
-- =====================================================

-- Q33: Financial pressure level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q33', NULL, 'BSC', 2, 'Financial Planning', 'How much financial pressure do you feel regarding higher education costs?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q33_A', 'BSC_BIO_Y2_Q33', 'A', 'No pressure, family can support', 1),
('BSC_BIO_Y2_Q33_B', 'BSC_BIO_Y2_Q33', 'B', 'Some pressure, manageable', 2),
('BSC_BIO_Y2_Q33_C', 'BSC_BIO_Y2_Q33', 'C', 'Significant pressure', 3),
('BSC_BIO_Y2_Q33_D', 'BSC_BIO_Y2_Q33', 'D', 'High pressure, need financial aid', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Family support for higher studies
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q34', NULL, 'BSC', 2, 'Financial Planning', 'How supportive is your family regarding pursuing higher studies?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q34_A', 'BSC_BIO_Y2_Q34', 'A', 'Very supportive, encouraging', 1),
('BSC_BIO_Y2_Q34_B', 'BSC_BIO_Y2_Q34', 'B', 'Supportive, with conditions', 2),
('BSC_BIO_Y2_Q34_C', 'BSC_BIO_Y2_Q34', 'C', 'Neutral, no strong opinion', 3),
('BSC_BIO_Y2_Q34_D', 'BSC_BIO_Y2_Q34', 'D', 'Not supportive, prefer job', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Stipend acceptance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q35', NULL, 'BSC', 2, 'Financial Planning', 'Would you accept a PhD program with a modest stipend?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q35_A', 'BSC_BIO_Y2_Q35', 'A', 'Yes, definitely', 1),
('BSC_BIO_Y2_Q35_B', 'BSC_BIO_Y2_Q35', 'B', 'Yes, if program is good', 2),
('BSC_BIO_Y2_Q35_C', 'BSC_BIO_Y2_Q35', 'C', 'Uncertain, depends on amount', 3),
('BSC_BIO_Y2_Q35_D', 'BSC_BIO_Y2_Q35', 'D', 'No, need better financial support', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Career timeline patience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q36', NULL, 'BSC', 2, 'Financial Planning', 'How patient are you with a longer career timeline (M.Sc + PhD = 5-7 years)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q36_A', 'BSC_BIO_Y2_Q36', 'A', 'Very patient, committed to long-term', 1),
('BSC_BIO_Y2_Q36_B', 'BSC_BIO_Y2_Q36', 'B', 'Moderately patient', 2),
('BSC_BIO_Y2_Q36_C', 'BSC_BIO_Y2_Q36', 'C', 'Somewhat impatient', 3),
('BSC_BIO_Y2_Q36_D', 'BSC_BIO_Y2_Q36', 'D', 'Want to start earning soon', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Masters vs Job decision (Multi-select, up to 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q37', NULL, 'BSC', 2, 'Career Planning', 'What factors influence your decision between M.Sc and job? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q37_A', 'BSC_BIO_Y2_Q37', 'A', 'Interest in research', 1),
('BSC_BIO_Y2_Q37_B', 'BSC_BIO_Y2_Q37', 'B', 'Financial considerations', 2),
('BSC_BIO_Y2_Q37_C', 'BSC_BIO_Y2_Q37', 'C', 'Career advancement opportunities', 3),
('BSC_BIO_Y2_Q37_D', 'BSC_BIO_Y2_Q37', 'D', 'Family expectations', 4),
('BSC_BIO_Y2_Q37_E', 'BSC_BIO_Y2_Q37', 'E', 'Uncertain, exploring both', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Job market awareness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q38', NULL, 'BSC', 2, 'Career Planning', 'How aware are you of biotechnology job market opportunities?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q38_A', 'BSC_BIO_Y2_Q38', 'A', 'Very aware, actively researching', 1),
('BSC_BIO_Y2_Q38_B', 'BSC_BIO_Y2_Q38', 'B', 'Somewhat aware', 2),
('BSC_BIO_Y2_Q38_C', 'BSC_BIO_Y2_Q38', 'C', 'Limited awareness', 3),
('BSC_BIO_Y2_Q38_D', 'BSC_BIO_Y2_Q38', 'D', 'Not aware', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION G — TRAJECTORY & RESILIENCE (Q39–Q42)
-- =====================================================

-- Q39: Academic performance satisfaction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q39', NULL, 'BSC', 2, 'Trajectory Health', 'How satisfied are you with your academic performance so far?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q39_A', 'BSC_BIO_Y2_Q39', 'A', 'Very satisfied', 1),
('BSC_BIO_Y2_Q39_B', 'BSC_BIO_Y2_Q39', 'B', 'Satisfied, could be better', 2),
('BSC_BIO_Y2_Q39_C', 'BSC_BIO_Y2_Q39', 'C', 'Somewhat dissatisfied', 3),
('BSC_BIO_Y2_Q39_D', 'BSC_BIO_Y2_Q39', 'D', 'Very dissatisfied', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Biotechnology commitment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q40', NULL, 'BSC', 2, 'Trajectory Health', 'How committed are you to continuing in biotechnology?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q40_A', 'BSC_BIO_Y2_Q40', 'A', 'Very committed, no doubt', 1),
('BSC_BIO_Y2_Q40_B', 'BSC_BIO_Y2_Q40', 'B', 'Committed, but open to alternatives', 2),
('BSC_BIO_Y2_Q40_C', 'BSC_BIO_Y2_Q40', 'C', 'Uncertain, considering other fields', 3),
('BSC_BIO_Y2_Q40_D', 'BSC_BIO_Y2_Q40', 'D', 'Planning to switch', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q41: Pivot consideration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q41', NULL, 'BSC', 2, 'Trajectory Health', 'Have you considered pivoting to a different field?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q41_A', 'BSC_BIO_Y2_Q41', 'A', 'No, staying in biotechnology', 1),
('BSC_BIO_Y2_Q41_B', 'BSC_BIO_Y2_Q41', 'B', 'Briefly considered, decided to stay', 2),
('BSC_BIO_Y2_Q41_C', 'BSC_BIO_Y2_Q41', 'C', 'Actively considering', 3),
('BSC_BIO_Y2_Q41_D', 'BSC_BIO_Y2_Q41', 'D', 'Definitely planning to pivot', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Long-term career vision
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q42', NULL, 'BSC', 2, 'Trajectory Health', 'How clear is your long-term career vision?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q42_A', 'BSC_BIO_Y2_Q42', 'A', 'Very clear, have a specific path', 1),
('BSC_BIO_Y2_Q42_B', 'BSC_BIO_Y2_Q42', 'B', 'Somewhat clear, general direction', 2),
('BSC_BIO_Y2_Q42_C', 'BSC_BIO_Y2_Q42', 'C', 'Uncertain, exploring options', 3),
('BSC_BIO_Y2_Q42_D', 'BSC_BIO_Y2_Q42', 'D', 'Not clear at all', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
