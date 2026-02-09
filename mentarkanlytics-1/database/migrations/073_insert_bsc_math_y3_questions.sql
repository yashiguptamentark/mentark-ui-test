-- =====================================================
-- MIGRATION 073: Insert B.Sc. Mathematics Year 3 Questions and Options
-- B.Sc. Mathematics Year 3 - 20 Questions (Q1-Q20)
-- =====================================================
-- 
-- This migration inserts:
-- - 20 B.Sc. Mathematics Year 3 questions (BSC_MATH_Y3_Q1 to BSC_MATH_Y3_Q20)
-- - 80 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL)
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic')
-- - Year = 3 for all questions
-- - Branch = 'MATH' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. Mathematics YEAR 3 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_MATH_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_MATH_Y3_Q%' AND branch = 'MATH' AND year = 3;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- =====================================================

-- Q1: Multiple mathematical areas intersection
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q1', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When multiple mathematical areas intersect, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q1_A', 'BSC_MATH_Y3_Q1', 'A', 'Try to integrate ideas conceptually', 1),
('BSC_MATH_Y3_Q1_B', 'BSC_MATH_Y3_Q1', 'B', 'Focus on one area at a time', 2),
('BSC_MATH_Y3_Q1_C', 'BSC_MATH_Y3_Q1', 'C', 'Feel mentally overwhelmed', 3),
('BSC_MATH_Y3_Q1_D', 'BSC_MATH_Y3_Q1', 'D', 'Avoid deep synthesis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Advanced topics strain
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q2', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When studying advanced topics (topology / complex analysis), your main strain is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q2_A', 'BSC_MATH_Y3_Q2', 'A', 'Sustaining abstraction over time', 1),
('BSC_MATH_Y3_Q2_B', 'BSC_MATH_Y3_Q2', 'B', 'Managing definitions', 2),
('BSC_MATH_Y3_Q2_C', 'BSC_MATH_Y3_Q2', 'C', 'Maintaining attention', 3),
('BSC_MATH_Y3_Q2_D', 'BSC_MATH_Y3_Q2', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Research literature reading
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q3', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When reading research-level mathematics literature, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q3_A', 'BSC_MATH_Y3_Q3', 'A', 'Integrate multiple findings conceptually', 1),
('BSC_MATH_Y3_Q3_B', 'BSC_MATH_Y3_Q3', 'B', 'Focus on understanding methods step by step', 2),
('BSC_MATH_Y3_Q3_C', 'BSC_MATH_Y3_Q3', 'C', 'Feel overwhelmed by information volume', 3),
('BSC_MATH_Y3_Q3_D', 'BSC_MATH_Y3_Q3', 'D', 'Struggle to sustain attention', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Long-term mathematical projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q4', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When working on long-term mathematical projects, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q4_A', 'BSC_MATH_Y3_Q4', 'A', 'Maintain intellectual endurance throughout', 1),
('BSC_MATH_Y3_Q4_B', 'BSC_MATH_Y3_Q4', 'B', 'Break work into manageable phases', 2),
('BSC_MATH_Y3_Q4_C', 'BSC_MATH_Y3_Q4', 'C', 'Experience attention fatigue', 3),
('BSC_MATH_Y3_Q4_D', 'BSC_MATH_Y3_Q4', 'D', 'Show signs of final year burnout', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Transition readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q5', NULL, 'MATH', 3, 'Cognitive & Psychological', 'As you approach the end of your degree, mathematics feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q5_A', 'BSC_MATH_Y3_Q5', 'A', 'A system I can reason through with confidence', 1),
('BSC_MATH_Y3_Q5_B', 'BSC_MATH_Y3_Q5', 'B', 'Challenging but meaningful', 2),
('BSC_MATH_Y3_Q5_C', 'BSC_MATH_Y3_Q5', 'C', 'Mentally exhausting', 3),
('BSC_MATH_Y3_Q5_D', 'BSC_MATH_Y3_Q5', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Synthesis ability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q6', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When connecting ideas from different mathematical areas, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q6_A', 'BSC_MATH_Y3_Q6', 'A', 'See conceptual connections naturally', 1),
('BSC_MATH_Y3_Q6_B', 'BSC_MATH_Y3_Q6', 'B', 'Work through connections systematically', 2),
('BSC_MATH_Y3_Q6_C', 'BSC_MATH_Y3_Q6', 'C', 'Feel integration overwhelm', 3),
('BSC_MATH_Y3_Q6_D', 'BSC_MATH_Y3_Q6', 'D', 'Avoid synthesis and focus on individual areas', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Advanced abstraction endurance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q7', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When studying highly abstract mathematics, your endurance is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q7_A', 'BSC_MATH_Y3_Q7', 'A', 'Strong - I can sustain abstraction over long periods', 1),
('BSC_MATH_Y3_Q7_B', 'BSC_MATH_Y3_Q7', 'B', 'Moderate - I need breaks but can continue', 2),
('BSC_MATH_Y3_Q7_C', 'BSC_MATH_Y3_Q7', 'C', 'Limited - I experience attention fatigue', 3),
('BSC_MATH_Y3_Q7_D', 'BSC_MATH_Y3_Q7', 'D', 'Weak - I struggle to maintain focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Definition management Year 3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q8', NULL, 'MATH', 3, 'Cognitive & Psychological', 'At this stage, managing many advanced definitions:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q8_A', 'BSC_MATH_Y3_Q8', 'A', 'Is manageable through logical organization', 1),
('BSC_MATH_Y3_Q8_B', 'BSC_MATH_Y3_Q8', 'B', 'Requires systematic review', 2),
('BSC_MATH_Y3_Q8_C', 'BSC_MATH_Y3_Q8', 'C', 'Creates definition management load', 3),
('BSC_MATH_Y3_Q8_D', 'BSC_MATH_Y3_Q8', 'D', 'Is overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Post-UG transition
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q9', NULL, 'MATH', 3, 'Cognitive & Psychological', 'When thinking about post-graduation, your mathematical readiness feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q9_A', 'BSC_MATH_Y3_Q9', 'A', 'Confident in my reasoning and synthesis abilities', 1),
('BSC_MATH_Y3_Q9_B', 'BSC_MATH_Y3_Q9', 'B', 'Adequate but need more practice', 2),
('BSC_MATH_Y3_Q9_C', 'BSC_MATH_Y3_Q9', 'C', 'Uncertain about my capabilities', 3),
('BSC_MATH_Y3_Q9_D', 'BSC_MATH_Y3_Q9', 'D', 'Concerned about transition readiness', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Final year mathematical identity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q10', NULL, 'MATH', 3, 'Cognitive & Psychological', 'At this stage, your relationship with mathematics is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q10_A', 'BSC_MATH_Y3_Q10', 'A', 'A coherent system I can reason through', 1),
('BSC_MATH_Y3_Q10_B', 'BSC_MATH_Y3_Q10', 'B', 'Challenging but engaging', 2),
('BSC_MATH_Y3_Q10_C', 'BSC_MATH_Y3_Q10', 'C', 'Mentally exhausting', 3),
('BSC_MATH_Y3_Q10_D', 'BSC_MATH_Y3_Q10', 'D', 'Overwhelming and avoidant', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- =====================================================

-- Q11: Advanced topics study
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q11', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When studying advanced topics (topology / complex analysis), your main strain is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q11_A', 'BSC_MATH_Y3_Q11', 'A', 'Sustaining abstraction over time', 1),
('BSC_MATH_Y3_Q11_B', 'BSC_MATH_Y3_Q11', 'B', 'Managing definitions', 2),
('BSC_MATH_Y3_Q11_C', 'BSC_MATH_Y3_Q11', 'C', 'Maintaining attention', 3),
('BSC_MATH_Y3_Q11_D', 'BSC_MATH_Y3_Q11', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Research projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q12', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When working on research projects or internships, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q12_A', 'BSC_MATH_Y3_Q12', 'A', 'Integrate mathematical concepts from multiple areas', 1),
('BSC_MATH_Y3_Q12_B', 'BSC_MATH_Y3_Q12', 'B', 'Focus on one mathematical area at a time', 2),
('BSC_MATH_Y3_Q12_C', 'BSC_MATH_Y3_Q12', 'C', 'Feel overwhelmed by integration requirements', 3),
('BSC_MATH_Y3_Q12_D', 'BSC_MATH_Y3_Q12', 'D', 'Avoid deep mathematical synthesis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Genetic engineering / Biotechnology applications
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q13', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When applying mathematics to real-world problems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q13_A', 'BSC_MATH_Y3_Q13', 'A', 'Synthesize mathematical knowledge across domains', 1),
('BSC_MATH_Y3_Q13_B', 'BSC_MATH_Y3_Q13', 'B', 'Apply specific mathematical techniques', 2),
('BSC_MATH_Y3_Q13_C', 'BSC_MATH_Y3_Q13', 'C', 'Feel uncertain about application', 3),
('BSC_MATH_Y3_Q13_D', 'BSC_MATH_Y3_Q13', 'D', 'Prefer theoretical over applied work', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Bioinformatics / Data analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q14', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When working with mathematical data analysis, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q14_A', 'BSC_MATH_Y3_Q14', 'A', 'Understand the mathematical foundations', 1),
('BSC_MATH_Y3_Q14_B', 'BSC_MATH_Y3_Q14', 'B', 'Focus on computational methods', 2),
('BSC_MATH_Y3_Q14_C', 'BSC_MATH_Y3_Q14', 'C', 'Rely on software tools', 3),
('BSC_MATH_Y3_Q14_D', 'BSC_MATH_Y3_Q14', 'D', 'Feel overwhelmed by complexity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Advanced proof techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q15', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When learning advanced proof techniques, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q15_A', 'BSC_MATH_Y3_Q15', 'A', 'Understand their logical structure and synthesis', 1),
('BSC_MATH_Y3_Q15_B', 'BSC_MATH_Y3_Q15', 'B', 'Study examples of their application', 2),
('BSC_MATH_Y3_Q15_C', 'BSC_MATH_Y3_Q15', 'C', 'Memorize when to use each technique', 3),
('BSC_MATH_Y3_Q15_D', 'BSC_MATH_Y3_Q15', 'D', 'Practice problems using the techniques', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Mathematical research literature
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q16', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When reading research-level mathematics literature, your main challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q16_A', 'BSC_MATH_Y3_Q16', 'A', 'Integrating multiple findings', 1),
('BSC_MATH_Y3_Q16_B', 'BSC_MATH_Y3_Q16', 'B', 'Understanding methods', 2),
('BSC_MATH_Y3_Q16_C', 'BSC_MATH_Y3_Q16', 'C', 'Managing information volume', 3),
('BSC_MATH_Y3_Q16_D', 'BSC_MATH_Y3_Q16', 'D', 'Sustaining attention', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Cross-domain mathematical connections
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q17', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When seeing connections between different mathematical domains, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q17_A', 'BSC_MATH_Y3_Q17', 'A', 'Synthesize the connections conceptually', 1),
('BSC_MATH_Y3_Q17_B', 'BSC_MATH_Y3_Q17', 'B', 'Work through connections systematically', 2),
('BSC_MATH_Y3_Q17_C', 'BSC_MATH_Y3_Q17', 'C', 'Feel integration overwhelm', 3),
('BSC_MATH_Y3_Q17_D', 'BSC_MATH_Y3_Q17', 'D', 'Focus on individual domains separately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Advanced mathematical synthesis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q18', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When synthesizing advanced mathematical concepts, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q18_A', 'BSC_MATH_Y3_Q18', 'A', 'Integrate ideas through logical reasoning', 1),
('BSC_MATH_Y3_Q18_B', 'BSC_MATH_Y3_Q18', 'B', 'Build synthesis through examples', 2),
('BSC_MATH_Y3_Q18_C', 'BSC_MATH_Y3_Q18', 'C', 'Struggle with integration complexity', 3),
('BSC_MATH_Y3_Q18_D', 'BSC_MATH_Y3_Q18', 'D', 'Avoid deep synthesis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Long-term mathematical projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q19', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'When working on long-term mathematical projects, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q19_A', 'BSC_MATH_Y3_Q19', 'A', 'Maintaining consistency in reasoning', 1),
('BSC_MATH_Y3_Q19_B', 'BSC_MATH_Y3_Q19', 'B', 'Managing project complexity', 2),
('BSC_MATH_Y3_Q19_C', 'BSC_MATH_Y3_Q19', 'C', 'Meeting deadlines', 3),
('BSC_MATH_Y3_Q19_D', 'BSC_MATH_Y3_Q19', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Mathematical maturity Year 3
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_MATH_Y3_Q20', 'academic', 'MATH', 3, 'Academic / Subject Handling', 'At this stage, your mathematical learning is characterized by:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_MATH_Y3_Q20_A', 'BSC_MATH_Y3_Q20', 'A', 'Advanced synthesis and intellectual endurance', 1),
('BSC_MATH_Y3_Q20_B', 'BSC_MATH_Y3_Q20', 'B', 'Increased comfort with advanced topics', 2),
('BSC_MATH_Y3_Q20_C', 'BSC_MATH_Y3_Q20', 'C', 'Greater focus on exam preparation', 3),
('BSC_MATH_Y3_Q20_D', 'BSC_MATH_Y3_Q20', 'D', 'Signs of burnout and avoidance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

