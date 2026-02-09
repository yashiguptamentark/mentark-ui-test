-- =====================================================
-- MIGRATION 084: Insert B.Sc. Biology Year 2 Questions and Options
-- B.Sc. Biology Year 2 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 B.Sc. Biology Year 2 questions (BSC_BIO_Y2_Q1 to BSC_BIO_Y2_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological Mapping (domain = NULL) - Same as Year 1
-- - Q11-Q30: Academic/Subject-Based (domain = 'academic') - Year 2 Biology-specific
-- - Q31-Q37: Financial/Social/Cultural (domain = NULL) - 7 questions
-- - Q38-Q40: Interests & Hobbies (domain = NULL) - 3 questions
-- - Year = 2 for all questions
-- - Branch = 'BSC_BIO' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOLOGY YEAR 2 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y2_Q%' AND year = 2;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL MAPPING (Q1–Q10)
-- Same as Year 1 - Standard psychological questions
-- =====================================================

-- Q1: New abstract concept
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q1', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When you encounter a new mathematical or abstract concept that feels abstract, what helps you most initially?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q1_A', 'BSC_BIO_Y2_Q1', 'A', 'Understanding the logical idea behind it', 1),
('BSC_BIO_Y2_Q1_B', 'BSC_BIO_Y2_Q1', 'B', 'Seeing solved examples', 2),
('BSC_BIO_Y2_Q1_C', 'BSC_BIO_Y2_Q1', 'C', 'Memorising definitions or formulas', 3),
('BSC_BIO_Y2_Q1_D', 'BSC_BIO_Y2_Q1', 'D', 'Waiting until revision time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Proof/explanation not immediately understood
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q2', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'If a proof or explanation is presented in class and you do not follow it immediately, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q2_A', 'BSC_BIO_Y2_Q2', 'A', 'Go through each logical step slowly', 1),
('BSC_BIO_Y2_Q2_B', 'BSC_BIO_Y2_Q2', 'B', 'Look for a simpler explanation', 2),
('BSC_BIO_Y2_Q2_C', 'BSC_BIO_Y2_Q2', 'C', 'Feel doubtful about your ability', 3),
('BSC_BIO_Y2_Q2_D', 'BSC_BIO_Y2_Q2', 'D', 'Skip it for later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Dense notation/terminology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q3', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When mathematical notation or technical terminology becomes dense, you tend to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q3_A', 'BSC_BIO_Y2_Q3', 'A', 'Rewrite it in simpler logical form', 1),
('BSC_BIO_Y2_Q3_B', 'BSC_BIO_Y2_Q3', 'B', 'Refer to examples', 2),
('BSC_BIO_Y2_Q3_C', 'BSC_BIO_Y2_Q3', 'C', 'Feel mentally overloaded', 3),
('BSC_BIO_Y2_Q3_D', 'BSC_BIO_Y2_Q3', 'D', 'Memorise symbols without clarity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Abstraction anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q4', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When abstract concepts feel overwhelming, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q4_A', 'BSC_BIO_Y2_Q4', 'A', 'Break them down into smaller logical components', 1),
('BSC_BIO_Y2_Q4_B', 'BSC_BIO_Y2_Q4', 'B', 'Look for concrete examples or analogies', 2),
('BSC_BIO_Y2_Q4_C', 'BSC_BIO_Y2_Q4', 'C', 'Feel anxious and uncertain', 3),
('BSC_BIO_Y2_Q4_D', 'BSC_BIO_Y2_Q4', 'D', 'Postpone engaging with them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Effort sustainment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q5', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When working on problems takes longer than expected, your mental state usually becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q5_A', 'BSC_BIO_Y2_Q5', 'A', 'More focused and determined', 1),
('BSC_BIO_Y2_Q5_B', 'BSC_BIO_Y2_Q5', 'B', 'Slightly scattered but still engaged', 2),
('BSC_BIO_Y2_Q5_C', 'BSC_BIO_Y2_Q5', 'C', 'Frustrated and distracted', 3),
('BSC_BIO_Y2_Q5_D', 'BSC_BIO_Y2_Q5', 'D', 'Avoidant and demotivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Uncertainty tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q6', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When you are unsure about an approach, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q6_A', 'BSC_BIO_Y2_Q6', 'A', 'Explore different logical paths systematically', 1),
('BSC_BIO_Y2_Q6_B', 'BSC_BIO_Y2_Q6', 'B', 'Try a few approaches and see what works', 2),
('BSC_BIO_Y2_Q6_C', 'BSC_BIO_Y2_Q6', 'C', 'Feel uncertain and doubt your reasoning', 3),
('BSC_BIO_Y2_Q6_D', 'BSC_BIO_Y2_Q6', 'D', 'Avoid making a decision until forced', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q7', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'If you do not understand a concept immediately, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q7_A', 'BSC_BIO_Y2_Q7', 'A', 'Break it down patiently and logically', 1),
('BSC_BIO_Y2_Q7_B', 'BSC_BIO_Y2_Q7', 'B', 'Search for alternate explanations or resources', 2),
('BSC_BIO_Y2_Q7_C', 'BSC_BIO_Y2_Q7', 'C', 'Doubt your ability to understand it', 3),
('BSC_BIO_Y2_Q7_D', 'BSC_BIO_Y2_Q7', 'D', 'Skip it temporarily', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Recovery from difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q8', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'After struggling with a difficult problem, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q8_A', 'BSC_BIO_Y2_Q8', 'A', 'Reflect on what you learned and try again', 1),
('BSC_BIO_Y2_Q8_B', 'BSC_BIO_Y2_Q8', 'B', 'Take a break and return with fresh perspective', 2),
('BSC_BIO_Y2_Q8_C', 'BSC_BIO_Y2_Q8', 'C', 'Feel discouraged and avoid similar problems', 3),
('BSC_BIO_Y2_Q8_D', 'BSC_BIO_Y2_Q8', 'D', 'Move on to easier problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Decision-making under ambiguity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q9', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When facing multiple possible approaches, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q9_A', 'BSC_BIO_Y2_Q9', 'A', 'Analyze which approach is most logically sound', 1),
('BSC_BIO_Y2_Q9_B', 'BSC_BIO_Y2_Q9', 'B', 'Try the approach you are most familiar with', 2),
('BSC_BIO_Y2_Q9_C', 'BSC_BIO_Y2_Q9', 'C', 'Feel paralyzed by the choice', 3),
('BSC_BIO_Y2_Q9_D', 'BSC_BIO_Y2_Q9', 'D', 'Delay choosing until you have more information', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Focus maintenance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q10', NULL, 'BSC_BIO', 2, 'Cognitive & Psychological', 'When studying for extended periods, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q10_A', 'BSC_BIO_Y2_Q10', 'A', 'Maintaining logical consistency throughout', 1),
('BSC_BIO_Y2_Q10_B', 'BSC_BIO_Y2_Q10', 'B', 'Managing the volume of information', 2),
('BSC_BIO_Y2_Q10_C', 'BSC_BIO_Y2_Q10', 'C', 'Mental fatigue and loss of concentration', 3),
('BSC_BIO_Y2_Q10_D', 'BSC_BIO_Y2_Q10', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q11–Q30)
-- Year 2 Biology-specific questions
-- =====================================================

-- Q11: DNA replication
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q11', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding DNA replication semiconservative nature, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q11_A', 'BSC_BIO_Y2_Q11', 'A', 'Understand helicase-polymerase coordination and strand synthesis logic', 1),
('BSC_BIO_Y2_Q11_B', 'BSC_BIO_Y2_Q11', 'B', 'Visualize replication fork through diagrams', 2),
('BSC_BIO_Y2_Q11_C', 'BSC_BIO_Y2_Q11', 'C', 'Get confused by leading and lagging strands', 3),
('BSC_BIO_Y2_Q11_D', 'BSC_BIO_Y2_Q11', 'D', 'Memorize steps without understanding mechanism', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Transcription
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q12', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When studying transcription process, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q12_A', 'BSC_BIO_Y2_Q12', 'A', 'Follow promoter-RNA polymerase mechanism systematically', 1),
('BSC_BIO_Y2_Q12_B', 'BSC_BIO_Y2_Q12', 'B', 'Trace through transcription diagrams step by step', 2),
('BSC_BIO_Y2_Q12_C', 'BSC_BIO_Y2_Q12', 'C', 'Find initiation-elongation-termination confusing', 3),
('BSC_BIO_Y2_Q12_D', 'BSC_BIO_Y2_Q12', 'D', 'Focus only on DNA-RNA differences', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Gene regulation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q13', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding gene regulation mechanisms, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q13_A', 'BSC_BIO_Y2_Q13', 'A', 'Grasp transcriptional/translational control and regulatory elements', 1),
('BSC_BIO_Y2_Q13_B', 'BSC_BIO_Y2_Q13', 'B', 'Learn through specific gene regulation examples', 2),
('BSC_BIO_Y2_Q13_C', 'BSC_BIO_Y2_Q13', 'C', 'Get confused by multiple regulation levels', 3),
('BSC_BIO_Y2_Q13_D', 'BSC_BIO_Y2_Q13', 'D', 'Memorize examples without understanding principles', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: PCR technique
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q14', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding PCR amplification steps, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q14_A', 'BSC_BIO_Y2_Q14', 'A', 'Grasp denaturation-annealing-extension cycle logic', 1),
('BSC_BIO_Y2_Q14_B', 'BSC_BIO_Y2_Q14', 'B', 'Follow PCR protocol step by step', 2),
('BSC_BIO_Y2_Q14_C', 'BSC_BIO_Y2_Q14', 'C', 'Find temperature cycling confusing', 3),
('BSC_BIO_Y2_Q14_D', 'BSC_BIO_Y2_Q14', 'D', 'Memorize steps without understanding purpose', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Gel electrophoresis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q15', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding gel electrophoresis DNA separation, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q15_A', 'BSC_BIO_Y2_Q15', 'A', 'Apply size-charge migration principles systematically', 1),
('BSC_BIO_Y2_Q15_B', 'BSC_BIO_Y2_Q15', 'B', 'Interpret gel patterns from examples', 2),
('BSC_BIO_Y2_Q15_C', 'BSC_BIO_Y2_Q15', 'C', 'Get confused by band interpretation', 3),
('BSC_BIO_Y2_Q15_D', 'BSC_BIO_Y2_Q15', 'D', 'Focus only on running gels, not analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Sequence analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q16', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When using BLAST sequence alignment, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q16_A', 'BSC_BIO_Y2_Q16', 'A', 'Apply algorithm matching principles and interpret E-values', 1),
('BSC_BIO_Y2_Q16_B', 'BSC_BIO_Y2_Q16', 'B', 'Run BLAST and compare results with known sequences', 2),
('BSC_BIO_Y2_Q16_C', 'BSC_BIO_Y2_Q16', 'C', 'Find bioinformatics tools overwhelming', 3),
('BSC_BIO_Y2_Q16_D', 'BSC_BIO_Y2_Q16', 'D', 'Use tools without understanding output', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Immune response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q17', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding antibody-antigen interaction, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q17_A', 'BSC_BIO_Y2_Q17', 'A', 'Understand specificity and immune memory mechanisms', 1),
('BSC_BIO_Y2_Q17_B', 'BSC_BIO_Y2_Q17', 'B', 'Learn through vaccine and antibody examples', 2),
('BSC_BIO_Y2_Q17_C', 'BSC_BIO_Y2_Q17', 'C', 'Get confused by innate vs adaptive immunity', 3),
('BSC_BIO_Y2_Q17_D', 'BSC_BIO_Y2_Q17', 'D', 'Memorize immune cell types without understanding function', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Systems thinking
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q18', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When analyzing plant hormone signaling pathways, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q18_A', 'BSC_BIO_Y2_Q18', 'A', 'Connect signal transduction cascades across levels', 1),
('BSC_BIO_Y2_Q18_B', 'BSC_BIO_Y2_Q18', 'B', 'Study specific hormone examples and their effects', 2),
('BSC_BIO_Y2_Q18_C', 'BSC_BIO_Y2_Q18', 'C', 'Find interconnected pathways overwhelming', 3),
('BSC_BIO_Y2_Q18_D', 'BSC_BIO_Y2_Q18', 'D', 'Focus on individual hormones, not systems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Recombinant DNA
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q19', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding restriction enzyme cloning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q19_A', 'BSC_BIO_Y2_Q19', 'A', 'Understand sticky-end ligation strategy and vector selection', 1),
('BSC_BIO_Y2_Q19_B', 'BSC_BIO_Y2_Q19', 'B', 'Follow cloning protocols step by step', 2),
('BSC_BIO_Y2_Q19_C', 'BSC_BIO_Y2_Q19', 'C', 'Get confused by multiple enzyme choices', 3),
('BSC_BIO_Y2_Q19_D', 'BSC_BIO_Y2_Q19', 'D', 'Memorize protocols without understanding design', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Linkage analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q20', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When analyzing genetic linkage and recombination, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q20_A', 'BSC_BIO_Y2_Q20', 'A', 'Calculate recombination frequencies and map gene positions', 1),
('BSC_BIO_Y2_Q20_B', 'BSC_BIO_Y2_Q20', 'B', 'Work through linkage example problems', 2),
('BSC_BIO_Y2_Q20_C', 'BSC_BIO_Y2_Q20', 'C', 'Find recombination calculations confusing', 3),
('BSC_BIO_Y2_Q20_D', 'BSC_BIO_Y2_Q20', 'D', 'Memorize linkage ratios without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Translation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q21', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When studying translation from mRNA to protein, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q21_A', 'BSC_BIO_Y2_Q21', 'A', 'Follow ribosome-tRNA-codon interactions systematically', 1),
('BSC_BIO_Y2_Q21_B', 'BSC_BIO_Y2_Q21', 'B', 'Trace through translation diagrams', 2),
('BSC_BIO_Y2_Q21_C', 'BSC_BIO_Y2_Q21', 'C', 'Get confused by initiation-elongation-termination', 3),
('BSC_BIO_Y2_Q21_D', 'BSC_BIO_Y2_Q21', 'D', 'Focus only on genetic code table', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Experimental design
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q22', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When designing a hypothesis testing experiment, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q22_A', 'BSC_BIO_Y2_Q22', 'A', 'Design proper controls and variables systematically', 1),
('BSC_BIO_Y2_Q22_B', 'BSC_BIO_Y2_Q22', 'B', 'Follow experimental design templates', 2),
('BSC_BIO_Y2_Q22_C', 'BSC_BIO_Y2_Q22', 'C', 'Find experimental planning overwhelming', 3),
('BSC_BIO_Y2_Q22_D', 'BSC_BIO_Y2_Q22', 'D', 'Copy experimental designs without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Data interpretation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q23', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When analyzing enzyme kinetics data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q23_A', 'BSC_BIO_Y2_Q23', 'A', 'Interpret Lineweaver-Burk plots and derive kinetic parameters', 1),
('BSC_BIO_Y2_Q23_B', 'BSC_BIO_Y2_Q23', 'B', 'Compare data with standard curves', 2),
('BSC_BIO_Y2_Q23_C', 'BSC_BIO_Y2_Q23', 'C', 'Find graph interpretation challenging', 3),
('BSC_BIO_Y2_Q23_D', 'BSC_BIO_Y2_Q23', 'D', 'Report raw data without analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Developmental biology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q24', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When studying embryology and development, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q24_A', 'BSC_BIO_Y2_Q24', 'A', 'Understand differentiation and morphogenesis processes', 1),
('BSC_BIO_Y2_Q24_B', 'BSC_BIO_Y2_Q24', 'B', 'Study developmental stages through diagrams', 2),
('BSC_BIO_Y2_Q24_C', 'BSC_BIO_Y2_Q24', 'C', 'Get confused by multiple developmental pathways', 3),
('BSC_BIO_Y2_Q24_D', 'BSC_BIO_Y2_Q24', 'D', 'Memorize stages without understanding mechanisms', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Physiology systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q25', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding nervous system function, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q25_A', 'BSC_BIO_Y2_Q25', 'A', 'Connect neuron structure to signal transmission mechanisms', 1),
('BSC_BIO_Y2_Q25_B', 'BSC_BIO_Y2_Q25', 'B', 'Learn through specific system examples', 2),
('BSC_BIO_Y2_Q25_C', 'BSC_BIO_Y2_Q25', 'C', 'Find multiple systems overwhelming', 3),
('BSC_BIO_Y2_Q25_D', 'BSC_BIO_Y2_Q25', 'D', 'Focus on anatomy, not physiology', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Microbiology techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q26', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When culturing bacteria, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q26_A', 'BSC_BIO_Y2_Q26', 'A', 'Understand growth conditions and aseptic technique principles', 1),
('BSC_BIO_Y2_Q26_B', 'BSC_BIO_Y2_Q26', 'B', 'Follow culturing protocols carefully', 2),
('BSC_BIO_Y2_Q26_C', 'BSC_BIO_Y2_Q26', 'C', 'Worry about contamination constantly', 3),
('BSC_BIO_Y2_Q26_D', 'BSC_BIO_Y2_Q26', 'D', 'Rely on lab partner for technique', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Population genetics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q27', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When applying Hardy-Weinberg equilibrium, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q27_A', 'BSC_BIO_Y2_Q27', 'A', 'Apply equilibrium principles and calculate allele frequencies', 1),
('BSC_BIO_Y2_Q27_B', 'BSC_BIO_Y2_Q27', 'B', 'Work through example problems', 2),
('BSC_BIO_Y2_Q27_C', 'BSC_BIO_Y2_Q27', 'C', 'Find population genetics math confusing', 3),
('BSC_BIO_Y2_Q27_D', 'BSC_BIO_Y2_Q27', 'D', 'Memorize formulas without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Ecology interactions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q28', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When analyzing ecosystem interactions, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q28_A', 'BSC_BIO_Y2_Q28', 'A', 'Understand competition, predation, and mutualism dynamics', 1),
('BSC_BIO_Y2_Q28_B', 'BSC_BIO_Y2_Q28', 'B', 'Study specific ecosystem examples', 2),
('BSC_BIO_Y2_Q28_C', 'BSC_BIO_Y2_Q28', 'C', 'Find multiple interactions overwhelming', 3),
('BSC_BIO_Y2_Q28_D', 'BSC_BIO_Y2_Q28', 'D', 'Focus on individual species, not interactions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Biotechnology applications
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q29', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When understanding recombinant protein production, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q29_A', 'BSC_BIO_Y2_Q29', 'A', 'Connect cloning-expression-purification pipeline logically', 1),
('BSC_BIO_Y2_Q29_B', 'BSC_BIO_Y2_Q29', 'B', 'Learn through specific protein examples', 2),
('BSC_BIO_Y2_Q29_C', 'BSC_BIO_Y2_Q29', 'C', 'Get confused by multiple expression systems', 3),
('BSC_BIO_Y2_Q29_D', 'BSC_BIO_Y2_Q29', 'D', 'Focus only on final product, not process', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Bioinformatics databases
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q30', 'academic', 'BSC_BIO', 2, 'Academic Biology', 'When using biological databases (GenBank, UniProt), you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q30_A', 'BSC_BIO_Y2_Q30', 'A', 'Understand database structure and search strategies', 1),
('BSC_BIO_Y2_Q30_B', 'BSC_BIO_Y2_Q30', 'B', 'Navigate databases through examples', 2),
('BSC_BIO_Y2_Q30_C', 'BSC_BIO_Y2_Q30', 'C', 'Find database interfaces overwhelming', 3),
('BSC_BIO_Y2_Q30_D', 'BSC_BIO_Y2_Q30', 'D', 'Use databases without understanding organization', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q31–Q37)
-- 7 questions for Indian student context - Same as Year 1
-- =====================================================

-- Q31: Family financial support
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q31', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Family financial support for fees and books:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q31_A', 'BSC_BIO_Y2_Q31', 'A', 'Full coverage, no worry', 1),
('BSC_BIO_Y2_Q31_B', 'BSC_BIO_Y2_Q31', 'B', 'Partial, I budget extras', 2),
('BSC_BIO_Y2_Q31_C', 'BSC_BIO_Y2_Q31', 'C', 'Strained, adds stress', 3),
('BSC_BIO_Y2_Q31_D', 'BSC_BIO_Y2_Q31', 'D', 'Minimal, seek loans/jobs', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Family career expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q32', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Family career expectations:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q32_A', 'BSC_BIO_Y2_Q32', 'A', 'Support Biology path freely', 1),
('BSC_BIO_Y2_Q32_B', 'BSC_BIO_Y2_Q32', 'B', 'Flexible if stable job', 2),
('BSC_BIO_Y2_Q32_C', 'BSC_BIO_Y2_Q32', 'C', 'Insist on government jobs over science', 3),
('BSC_BIO_Y2_Q32_D', 'BSC_BIO_Y2_Q32', 'D', 'Pressure for quick earnings', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Social support network
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q33', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Social support network:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q33_A', 'BSC_BIO_Y2_Q33', 'A', 'Peers and family encourage studies', 1),
('BSC_BIO_Y2_Q33_B', 'BSC_BIO_Y2_Q33', 'B', 'Friends for group study', 2),
('BSC_BIO_Y2_Q33_C', 'BSC_BIO_Y2_Q33', 'C', 'Isolated, few discuss academics', 3),
('BSC_BIO_Y2_Q33_D', 'BSC_BIO_Y2_Q33', 'D', 'Negative influences distract', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Cultural exposure opportunities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q34', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Cultural exposure opportunities:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q34_A', 'BSC_BIO_Y2_Q34', 'A', 'Attend science fests and workshops', 1),
('BSC_BIO_Y2_Q34_B', 'BSC_BIO_Y2_Q34', 'B', 'Read online science news', 2),
('BSC_BIO_Y2_Q34_C', 'BSC_BIO_Y2_Q34', 'C', 'Limited to local customs', 3),
('BSC_BIO_Y2_Q34_D', 'BSC_BIO_Y2_Q34', 'D', 'No time or access', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Financial constraints on choices
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q35', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Financial constraints on choices:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q35_A', 'BSC_BIO_Y2_Q35', 'A', 'Can afford coaching and books', 1),
('BSC_BIO_Y2_Q35_B', 'BSC_BIO_Y2_Q35', 'B', 'Manage with scholarships', 2),
('BSC_BIO_Y2_Q35_C', 'BSC_BIO_Y2_Q35', 'C', 'Skip extras due to cost', 3),
('BSC_BIO_Y2_Q35_D', 'BSC_BIO_Y2_Q35', 'D', 'Cannot pursue interests', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Part-time work/scholarship need
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q36', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Part-time work or scholarship need:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q36_A', 'BSC_BIO_Y2_Q36', 'A', 'Focus full-time on studies', 1),
('BSC_BIO_Y2_Q36_B', 'BSC_BIO_Y2_Q36', 'B', 'Occasional gigs okay', 2),
('BSC_BIO_Y2_Q36_C', 'BSC_BIO_Y2_Q36', 'C', 'Regular work for fees', 3),
('BSC_BIO_Y2_Q36_D', 'BSC_BIO_Y2_Q36', 'D', 'Depend on aid desperately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Family expectations vs passion
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q37', NULL, 'BSC_BIO', 2, 'Financial/Social/Cultural', 'Family expectations versus passion:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q37_A', 'BSC_BIO_Y2_Q37', 'A', 'Align with Biology interest', 1),
('BSC_BIO_Y2_Q37_B', 'BSC_BIO_Y2_Q37', 'B', 'Partial overlap', 2),
('BSC_BIO_Y2_Q37_C', 'BSC_BIO_Y2_Q37', 'C', 'Push traditional careers', 3),
('BSC_BIO_Y2_Q37_D', 'BSC_BIO_Y2_Q37', 'D', 'Ignore my field choice', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q38–Q40)
-- 3 questions - Same as Year 1
-- =====================================================

-- Q38: Non-academic topics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q38', NULL, 'BSC_BIO', 2, 'Interests & Hobbies', 'Non-academic topics exciting you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q38_A', 'BSC_BIO_Y2_Q38', 'A', 'Home biology experiments', 1),
('BSC_BIO_Y2_Q38_B', 'BSC_BIO_Y2_Q38', 'B', 'Gaming or story adventures', 2),
('BSC_BIO_Y2_Q38_C', 'BSC_BIO_Y2_Q38', 'C', 'Endless social scrolling', 3),
('BSC_BIO_Y2_Q38_D', 'BSC_BIO_Y2_Q38', 'D', 'Nothing specific', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: How you recharge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q39', NULL, 'BSC_BIO', 2, 'Interests & Hobbies', 'How you recharge after study:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q39_A', 'BSC_BIO_Y2_Q39', 'A', 'Puzzles or logic games', 1),
('BSC_BIO_Y2_Q39_B', 'BSC_BIO_Y2_Q39', 'B', 'Sports or outings with friends', 2),
('BSC_BIO_Y2_Q39_C', 'BSC_BIO_Y2_Q39', 'C', 'Sleep excessively', 3),
('BSC_BIO_Y2_Q39_D', 'BSC_BIO_Y2_Q39', 'D', 'TV binge without engagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Extracurricular engagement
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q40', NULL, 'BSC_BIO', 2, 'Interests & Hobbies', 'Extracurricular engagement:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q40_A', 'BSC_BIO_Y2_Q40', 'A', 'Science club or projects', 1),
('BSC_BIO_Y2_Q40_B', 'BSC_BIO_Y2_Q40', 'B', 'Gaming or sports regularly', 2),
('BSC_BIO_Y2_Q40_C', 'BSC_BIO_Y2_Q40', 'C', 'Minimal due to fatigue', 3),
('BSC_BIO_Y2_Q40_D', 'BSC_BIO_Y2_Q40', 'D', 'None, studies only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 084 COMPLETE
-- =====================================================
-- B.Sc. Biology Year 2 - 40 questions (Q1-Q40) inserted
-- Total: 160 options (4 per question)
-- =====================================================

