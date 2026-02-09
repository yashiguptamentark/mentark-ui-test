-- =====================================================
-- MIGRATION 086: Insert B.Sc. Biology Year 3 Questions and Options
-- B.Sc. Biology Year 3 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 B.Sc. Biology Year 3 questions (BSC_BIO_Y3_Q1 to BSC_BIO_Y3_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological Mapping (domain = NULL) - Same as Year 1
-- - Q11-Q30: Academic/Subject-Based (domain = 'academic') - Year 3 Biology-specific
-- - Q31-Q37: Financial/Social/Cultural (domain = NULL) - 7 questions
-- - Q38-Q40: Interests & Hobbies (domain = NULL) - 3 questions
-- - Year = 3 for all questions
-- - Branch = 'BSC_BIO' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOLOGY YEAR 3 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y3_Q%' AND year = 3;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL MAPPING (Q1–Q10)
-- Same as Year 1 - Standard psychological questions
-- =====================================================

-- Q1: New abstract concept
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q1', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When you encounter a new mathematical or abstract concept that feels abstract, what helps you most initially?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q1_A', 'BSC_BIO_Y3_Q1', 'A', 'Understanding the logical idea behind it', 1),
('BSC_BIO_Y3_Q1_B', 'BSC_BIO_Y3_Q1', 'B', 'Seeing solved examples', 2),
('BSC_BIO_Y3_Q1_C', 'BSC_BIO_Y3_Q1', 'C', 'Memorising definitions or formulas', 3),
('BSC_BIO_Y3_Q1_D', 'BSC_BIO_Y3_Q1', 'D', 'Waiting until revision time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Proof/explanation not immediately understood
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q2', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'If a proof or explanation is presented in class and you do not follow it immediately, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q2_A', 'BSC_BIO_Y3_Q2', 'A', 'Go through each logical step slowly', 1),
('BSC_BIO_Y3_Q2_B', 'BSC_BIO_Y3_Q2', 'B', 'Look for a simpler explanation', 2),
('BSC_BIO_Y3_Q2_C', 'BSC_BIO_Y3_Q2', 'C', 'Feel doubtful about your ability', 3),
('BSC_BIO_Y3_Q2_D', 'BSC_BIO_Y3_Q2', 'D', 'Skip it for later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Dense notation/terminology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q3', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When mathematical notation or technical terminology becomes dense, you tend to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q3_A', 'BSC_BIO_Y3_Q3', 'A', 'Rewrite it in simpler logical form', 1),
('BSC_BIO_Y3_Q3_B', 'BSC_BIO_Y3_Q3', 'B', 'Refer to examples', 2),
('BSC_BIO_Y3_Q3_C', 'BSC_BIO_Y3_Q3', 'C', 'Feel mentally overloaded', 3),
('BSC_BIO_Y3_Q3_D', 'BSC_BIO_Y3_Q3', 'D', 'Memorise symbols without clarity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Abstraction anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q4', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When abstract concepts feel overwhelming, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q4_A', 'BSC_BIO_Y3_Q4', 'A', 'Break them down into smaller logical components', 1),
('BSC_BIO_Y3_Q4_B', 'BSC_BIO_Y3_Q4', 'B', 'Look for concrete examples or analogies', 2),
('BSC_BIO_Y3_Q4_C', 'BSC_BIO_Y3_Q4', 'C', 'Feel anxious and uncertain', 3),
('BSC_BIO_Y3_Q4_D', 'BSC_BIO_Y3_Q4', 'D', 'Postpone engaging with them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Effort sustainment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q5', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When working on problems takes longer than expected, your mental state usually becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q5_A', 'BSC_BIO_Y3_Q5', 'A', 'More focused and determined', 1),
('BSC_BIO_Y3_Q5_B', 'BSC_BIO_Y3_Q5', 'B', 'Slightly scattered but still engaged', 2),
('BSC_BIO_Y3_Q5_C', 'BSC_BIO_Y3_Q5', 'C', 'Frustrated and distracted', 3),
('BSC_BIO_Y3_Q5_D', 'BSC_BIO_Y3_Q5', 'D', 'Avoidant and demotivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Uncertainty tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q6', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When you are unsure about an approach, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q6_A', 'BSC_BIO_Y3_Q6', 'A', 'Explore different logical paths systematically', 1),
('BSC_BIO_Y3_Q6_B', 'BSC_BIO_Y3_Q6', 'B', 'Try a few approaches and see what works', 2),
('BSC_BIO_Y3_Q6_C', 'BSC_BIO_Y3_Q6', 'C', 'Feel uncertain and doubt your reasoning', 3),
('BSC_BIO_Y3_Q6_D', 'BSC_BIO_Y3_Q6', 'D', 'Avoid making a decision until forced', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q7', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'If you do not understand a concept immediately, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q7_A', 'BSC_BIO_Y3_Q7', 'A', 'Break it down patiently and logically', 1),
('BSC_BIO_Y3_Q7_B', 'BSC_BIO_Y3_Q7', 'B', 'Search for alternate explanations or resources', 2),
('BSC_BIO_Y3_Q7_C', 'BSC_BIO_Y3_Q7', 'C', 'Doubt your ability to understand it', 3),
('BSC_BIO_Y3_Q7_D', 'BSC_BIO_Y3_Q7', 'D', 'Skip it temporarily', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Recovery from difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q8', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'After struggling with a difficult problem, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q8_A', 'BSC_BIO_Y3_Q8', 'A', 'Reflect on what you learned and try again', 1),
('BSC_BIO_Y3_Q8_B', 'BSC_BIO_Y3_Q8', 'B', 'Take a break and return with fresh perspective', 2),
('BSC_BIO_Y3_Q8_C', 'BSC_BIO_Y3_Q8', 'C', 'Feel discouraged and avoid similar problems', 3),
('BSC_BIO_Y3_Q8_D', 'BSC_BIO_Y3_Q8', 'D', 'Move on to easier problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Decision-making under ambiguity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q9', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When facing multiple possible approaches, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q9_A', 'BSC_BIO_Y3_Q9', 'A', 'Analyze which approach is most logically sound', 1),
('BSC_BIO_Y3_Q9_B', 'BSC_BIO_Y3_Q9', 'B', 'Try the approach you are most familiar with', 2),
('BSC_BIO_Y3_Q9_C', 'BSC_BIO_Y3_Q9', 'C', 'Feel paralyzed by the choice', 3),
('BSC_BIO_Y3_Q9_D', 'BSC_BIO_Y3_Q9', 'D', 'Delay choosing until you have more information', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Focus maintenance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q10', NULL, 'BSC_BIO', 3, 'Cognitive & Psychological', 'When studying for extended periods, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q10_A', 'BSC_BIO_Y3_Q10', 'A', 'Maintaining logical consistency throughout', 1),
('BSC_BIO_Y3_Q10_B', 'BSC_BIO_Y3_Q10', 'B', 'Managing the volume of information', 2),
('BSC_BIO_Y3_Q10_C', 'BSC_BIO_Y3_Q10', 'C', 'Mental fatigue and loss of concentration', 3),
('BSC_BIO_Y3_Q10_D', 'BSC_BIO_Y3_Q10', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q11–Q30)
-- Year 3 Biology-specific questions - Advanced topics
-- =====================================================

-- Q11: CRISPR gene editing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q11', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When understanding CRISPR-Cas9 gene editing, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q11_A', 'BSC_BIO_Y3_Q11', 'A', 'Understand guide RNA-target DNA recognition and Cas9 mechanism', 1),
('BSC_BIO_Y3_Q11_B', 'BSC_BIO_Y3_Q11', 'B', 'Learn through specific CRISPR application examples', 2),
('BSC_BIO_Y3_Q11_C', 'BSC_BIO_Y3_Q11', 'C', 'Get confused by off-target effects and specificity', 3),
('BSC_BIO_Y3_Q11_D', 'BSC_BIO_Y3_Q11', 'D', 'Focus only on applications, not mechanism', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Gene therapy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q12', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When studying viral vector gene therapy, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q12_A', 'BSC_BIO_Y3_Q12', 'A', 'Grasp delivery-integration challenges and safety considerations', 1),
('BSC_BIO_Y3_Q12_B', 'BSC_BIO_Y3_Q12', 'B', 'Study specific gene therapy case studies', 2),
('BSC_BIO_Y3_Q12_C', 'BSC_BIO_Y3_Q12', 'C', 'Find vector selection overwhelming', 3),
('BSC_BIO_Y3_Q12_D', 'BSC_BIO_Y3_Q12', 'D', 'Memorize examples without understanding principles', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Research design
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q13', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When designing a research project hypothesis, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q13_A', 'BSC_BIO_Y3_Q13', 'A', 'Formulate testable predictions based on literature gaps', 1),
('BSC_BIO_Y3_Q13_B', 'BSC_BIO_Y3_Q13', 'B', 'Extend existing research questions', 2),
('BSC_BIO_Y3_Q13_C', 'BSC_BIO_Y3_Q13', 'C', 'Feel uncertain about hypothesis formulation', 3),
('BSC_BIO_Y3_Q13_D', 'BSC_BIO_Y3_Q13', 'D', 'Rely entirely on supervisor guidance', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Statistical analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q14', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When analyzing RNA-seq data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q14_A', 'BSC_BIO_Y3_Q14', 'A', 'Apply differential expression statistics and multiple testing corrections', 1),
('BSC_BIO_Y3_Q14_B', 'BSC_BIO_Y3_Q14', 'B', 'Use bioinformatics pipelines and compare results', 2),
('BSC_BIO_Y3_Q14_C', 'BSC_BIO_Y3_Q14', 'C', 'Find statistical methods overwhelming', 3),
('BSC_BIO_Y3_Q14_D', 'BSC_BIO_Y3_Q14', 'D', 'Report fold changes without statistical validation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Bioinformatics tools
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q15', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When constructing phylogenetic trees, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q15_A', 'BSC_BIO_Y3_Q15', 'A', 'Understand bootstrap confidence values and tree-building algorithms', 1),
('BSC_BIO_Y3_Q15_B', 'BSC_BIO_Y3_Q15', 'B', 'Run software and interpret tree topology', 2),
('BSC_BIO_Y3_Q15_C', 'BSC_BIO_Y3_Q15', 'C', 'Get confused by different tree-building methods', 3),
('BSC_BIO_Y3_Q15_D', 'BSC_BIO_Y3_Q15', 'D', 'Use tools without understanding output meaning', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Scientific writing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q16', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When writing results section, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q16_A', 'BSC_BIO_Y3_Q16', 'A', 'Present data with proper significance and clear interpretation', 1),
('BSC_BIO_Y3_Q16_B', 'BSC_BIO_Y3_Q16', 'B', 'Follow standard results section format', 2),
('BSC_BIO_Y3_Q16_C', 'BSC_BIO_Y3_Q16', 'C', 'Find scientific writing challenging', 3),
('BSC_BIO_Y3_Q16_D', 'BSC_BIO_Y3_Q16', 'D', 'Describe observations without analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Biotech integration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q17', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When understanding GM crop development pipeline, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q17_A', 'BSC_BIO_Y3_Q17', 'A', 'Connect lab-field-commercial stages systematically', 1),
('BSC_BIO_Y3_Q17_B', 'BSC_BIO_Y3_Q17', 'B', 'Study specific GM crop examples', 2),
('BSC_BIO_Y3_Q17_C', 'BSC_BIO_Y3_Q17', 'C', 'Find regulatory aspects overwhelming', 3),
('BSC_BIO_Y3_Q17_D', 'BSC_BIO_Y3_Q17', 'D', 'Focus only on lab techniques, not applications', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Career specialization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q18', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When choosing between PhD vs industry career paths, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q18_A', 'BSC_BIO_Y3_Q18', 'A', 'Understand skill requirements and career trajectories for each', 1),
('BSC_BIO_Y3_Q18_B', 'BSC_BIO_Y3_Q18', 'B', 'Learn from alumni career examples', 2),
('BSC_BIO_Y3_Q18_C', 'BSC_BIO_Y3_Q18', 'C', 'Feel uncertain about career choice', 3),
('BSC_BIO_Y3_Q18_D', 'BSC_BIO_Y3_Q18', 'D', 'Postpone career planning until graduation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Systems integration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q19', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When connecting gene regulation to phenotype, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q19_A', 'BSC_BIO_Y3_Q19', 'A', 'Follow molecular-to-organism logic across multiple levels', 1),
('BSC_BIO_Y3_Q19_B', 'BSC_BIO_Y3_Q19', 'B', 'Study specific gene-phenotype examples', 2),
('BSC_BIO_Y3_Q19_C', 'BSC_BIO_Y3_Q19', 'C', 'Find multi-level integration challenging', 3),
('BSC_BIO_Y3_Q19_D', 'BSC_BIO_Y3_Q19', 'D', 'Focus on one level at a time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Grant writing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q20', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When structuring a grant proposal, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q20_A', 'BSC_BIO_Y3_Q20', 'A', 'Organize significance-methods-results-budget systematically', 1),
('BSC_BIO_Y3_Q20_B', 'BSC_BIO_Y3_Q20', 'B', 'Follow successful proposal templates', 2),
('BSC_BIO_Y3_Q20_C', 'BSC_BIO_Y3_Q20', 'C', 'Find proposal writing overwhelming', 3),
('BSC_BIO_Y3_Q20_D', 'BSC_BIO_Y3_Q20', 'D', 'Focus only on methods, skip other sections', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Multi-omics integration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q21', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When integrating genomics, proteomics, and metabolomics data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q21_A', 'BSC_BIO_Y3_Q21', 'A', 'Understand data integration strategies and cross-platform validation', 1),
('BSC_BIO_Y3_Q21_B', 'BSC_BIO_Y3_Q21', 'B', 'Use integration software tools', 2),
('BSC_BIO_Y3_Q21_C', 'BSC_BIO_Y3_Q21', 'C', 'Find multiple data types overwhelming', 3),
('BSC_BIO_Y3_Q21_D', 'BSC_BIO_Y3_Q21', 'D', 'Analyze each omics type separately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Protein modeling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q22', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When using protein structure prediction tools, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q22_A', 'BSC_BIO_Y3_Q22', 'A', 'Understand algorithm principles and interpret confidence scores', 1),
('BSC_BIO_Y3_Q22_B', 'BSC_BIO_Y3_Q22', 'B', 'Run tools and compare with known structures', 2),
('BSC_BIO_Y3_Q22_C', 'BSC_BIO_Y3_Q22', 'C', 'Get confused by different prediction methods', 3),
('BSC_BIO_Y3_Q22_D', 'BSC_BIO_Y3_Q22', 'D', 'Use tools without understanding limitations', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Advanced experimental design
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q23', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When planning multi-omics experiments, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q23_A', 'BSC_BIO_Y3_Q23', 'A', 'Design integrated sampling and analysis strategies', 1),
('BSC_BIO_Y3_Q23_B', 'BSC_BIO_Y3_Q23', 'B', 'Follow established multi-omics protocols', 2),
('BSC_BIO_Y3_Q23_C', 'BSC_BIO_Y3_Q23', 'C', 'Find experimental complexity overwhelming', 3),
('BSC_BIO_Y3_Q23_D', 'BSC_BIO_Y3_Q23', 'D', 'Plan experiments one omics type at a time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Data visualization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q24', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When creating publication-quality figures, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q24_A', 'BSC_BIO_Y3_Q24', 'A', 'Apply data visualization principles and statistical representation', 1),
('BSC_BIO_Y3_Q24_B', 'BSC_BIO_Y3_Q24', 'B', 'Use standard figure formats from publications', 2),
('BSC_BIO_Y3_Q24_C', 'BSC_BIO_Y3_Q24', 'C', 'Find figure design challenging', 3),
('BSC_BIO_Y3_Q24_D', 'BSC_BIO_Y3_Q24', 'D', 'Create basic plots without refinement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Scientific collaboration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q25', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When working in interdisciplinary research teams, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q25_A', 'BSC_BIO_Y3_Q25', 'A', 'Communicate across fields and integrate diverse expertise', 1),
('BSC_BIO_Y3_Q25_B', 'BSC_BIO_Y3_Q25', 'B', 'Learn from team members with different backgrounds', 2),
('BSC_BIO_Y3_Q25_C', 'BSC_BIO_Y3_Q25', 'C', 'Find interdisciplinary communication challenging', 3),
('BSC_BIO_Y3_Q25_D', 'BSC_BIO_Y3_Q25', 'D', 'Work only within your specialization', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Next-gen sequencing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q26', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When understanding next-generation sequencing principles, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q26_A', 'BSC_BIO_Y3_Q26', 'A', 'Grasp sequencing chemistry and read quality assessment', 1),
('BSC_BIO_Y3_Q26_B', 'BSC_BIO_Y3_Q26', 'B', 'Learn through specific sequencing platform examples', 2),
('BSC_BIO_Y3_Q26_C', 'BSC_BIO_Y3_Q26', 'C', 'Get confused by different sequencing technologies', 3),
('BSC_BIO_Y3_Q26_D', 'BSC_BIO_Y3_Q26', 'D', 'Focus only on applications, not technology', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Proteomics analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q27', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When analyzing mass spectrometry proteomics data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q27_A', 'BSC_BIO_Y3_Q27', 'A', 'Interpret peptide spectra and protein identification scores', 1),
('BSC_BIO_Y3_Q27_B', 'BSC_BIO_Y3_Q27', 'B', 'Use proteomics software and compare results', 2),
('BSC_BIO_Y3_Q27_C', 'BSC_BIO_Y3_Q27', 'C', 'Find spectral interpretation challenging', 3),
('BSC_BIO_Y3_Q27_D', 'BSC_BIO_Y3_Q27', 'D', 'Rely on software output without validation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Metabolomics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q28', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When working with metabolomics data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q28_A', 'BSC_BIO_Y3_Q28', 'A', 'Understand metabolite identification and pathway analysis', 1),
('BSC_BIO_Y3_Q28_B', 'BSC_BIO_Y3_Q28', 'B', 'Use metabolomics databases and tools', 2),
('BSC_BIO_Y3_Q28_C', 'BSC_BIO_Y3_Q28', 'C', 'Get confused by metabolite annotation', 3),
('BSC_BIO_Y3_Q28_D', 'BSC_BIO_Y3_Q28', 'D', 'Focus only on peak detection, not identification', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Research ethics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q29', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When considering research ethics in biological studies, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q29_A', 'BSC_BIO_Y3_Q29', 'A', 'Apply ethical principles systematically to experimental design', 1),
('BSC_BIO_Y3_Q29_B', 'BSC_BIO_Y3_Q29', 'B', 'Follow institutional ethics guidelines', 2),
('BSC_BIO_Y3_Q29_C', 'BSC_BIO_Y3_Q29', 'C', 'Find ethical considerations complex', 3),
('BSC_BIO_Y3_Q29_D', 'BSC_BIO_Y3_Q29', 'D', 'Focus only on scientific merit, not ethics', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Literature synthesis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q30', 'academic', 'BSC_BIO', 3, 'Academic Biology', 'When synthesizing literature for introduction section, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q30_A', 'BSC_BIO_Y3_Q30', 'A', 'Identify knowledge gaps and build logical argument', 1),
('BSC_BIO_Y3_Q30_B', 'BSC_BIO_Y3_Q30', 'B', 'Summarize key papers in your field', 2),
('BSC_BIO_Y3_Q30_C', 'BSC_BIO_Y3_Q30', 'C', 'Find literature review overwhelming', 3),
('BSC_BIO_Y3_Q30_D', 'BSC_BIO_Y3_Q30', 'D', 'List papers without synthesis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q31–Q37)
-- 7 questions for Indian student context - Same as Year 1
-- =====================================================

-- Q31: Family financial support
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q31', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Family financial support for fees and books:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q31_A', 'BSC_BIO_Y3_Q31', 'A', 'Full coverage, no worry', 1),
('BSC_BIO_Y3_Q31_B', 'BSC_BIO_Y3_Q31', 'B', 'Partial, I budget extras', 2),
('BSC_BIO_Y3_Q31_C', 'BSC_BIO_Y3_Q31', 'C', 'Strained, adds stress', 3),
('BSC_BIO_Y3_Q31_D', 'BSC_BIO_Y3_Q31', 'D', 'Minimal, seek loans/jobs', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Family career expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q32', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Family career expectations:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q32_A', 'BSC_BIO_Y3_Q32', 'A', 'Support Biology path freely', 1),
('BSC_BIO_Y3_Q32_B', 'BSC_BIO_Y3_Q32', 'B', 'Flexible if stable job', 2),
('BSC_BIO_Y3_Q32_C', 'BSC_BIO_Y3_Q32', 'C', 'Insist on government jobs over science', 3),
('BSC_BIO_Y3_Q32_D', 'BSC_BIO_Y3_Q32', 'D', 'Pressure for quick earnings', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Social support network
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q33', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Social support network:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q33_A', 'BSC_BIO_Y3_Q33', 'A', 'Peers and family encourage studies', 1),
('BSC_BIO_Y3_Q33_B', 'BSC_BIO_Y3_Q33', 'B', 'Friends for group study', 2),
('BSC_BIO_Y3_Q33_C', 'BSC_BIO_Y3_Q33', 'C', 'Isolated, few discuss academics', 3),
('BSC_BIO_Y3_Q33_D', 'BSC_BIO_Y3_Q33', 'D', 'Negative influences distract', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Cultural exposure opportunities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q34', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Cultural exposure opportunities:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q34_A', 'BSC_BIO_Y3_Q34', 'A', 'Attend science fests and workshops', 1),
('BSC_BIO_Y3_Q34_B', 'BSC_BIO_Y3_Q34', 'B', 'Read online science news', 2),
('BSC_BIO_Y3_Q34_C', 'BSC_BIO_Y3_Q34', 'C', 'Limited to local customs', 3),
('BSC_BIO_Y3_Q34_D', 'BSC_BIO_Y3_Q34', 'D', 'No time or access', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Financial constraints on choices
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q35', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Financial constraints on choices:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q35_A', 'BSC_BIO_Y3_Q35', 'A', 'Can afford coaching and books', 1),
('BSC_BIO_Y3_Q35_B', 'BSC_BIO_Y3_Q35', 'B', 'Manage with scholarships', 2),
('BSC_BIO_Y3_Q35_C', 'BSC_BIO_Y3_Q35', 'C', 'Skip extras due to cost', 3),
('BSC_BIO_Y3_Q35_D', 'BSC_BIO_Y3_Q35', 'D', 'Cannot pursue interests', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Part-time work/scholarship need
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q36', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Part-time work or scholarship need:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q36_A', 'BSC_BIO_Y3_Q36', 'A', 'Focus full-time on studies', 1),
('BSC_BIO_Y3_Q36_B', 'BSC_BIO_Y3_Q36', 'B', 'Occasional gigs okay', 2),
('BSC_BIO_Y3_Q36_C', 'BSC_BIO_Y3_Q36', 'C', 'Regular work for fees', 3),
('BSC_BIO_Y3_Q36_D', 'BSC_BIO_Y3_Q36', 'D', 'Depend on aid desperately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Family expectations vs passion
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q37', NULL, 'BSC_BIO', 3, 'Financial/Social/Cultural', 'Family expectations versus passion:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q37_A', 'BSC_BIO_Y3_Q37', 'A', 'Align with Biology interest', 1),
('BSC_BIO_Y3_Q37_B', 'BSC_BIO_Y3_Q37', 'B', 'Partial overlap', 2),
('BSC_BIO_Y3_Q37_C', 'BSC_BIO_Y3_Q37', 'C', 'Push traditional careers', 3),
('BSC_BIO_Y3_Q37_D', 'BSC_BIO_Y3_Q37', 'D', 'Ignore my field choice', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q38–Q40)
-- 3 questions - Same as Year 1
-- =====================================================

-- Q38: Non-academic topics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q38', NULL, 'BSC_BIO', 3, 'Interests & Hobbies', 'Non-academic topics exciting you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q38_A', 'BSC_BIO_Y3_Q38', 'A', 'Home biology experiments', 1),
('BSC_BIO_Y3_Q38_B', 'BSC_BIO_Y3_Q38', 'B', 'Gaming or story adventures', 2),
('BSC_BIO_Y3_Q38_C', 'BSC_BIO_Y3_Q38', 'C', 'Endless social scrolling', 3),
('BSC_BIO_Y3_Q38_D', 'BSC_BIO_Y3_Q38', 'D', 'Nothing specific', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: How you recharge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q39', NULL, 'BSC_BIO', 3, 'Interests & Hobbies', 'How you recharge after study:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q39_A', 'BSC_BIO_Y3_Q39', 'A', 'Puzzles or logic games', 1),
('BSC_BIO_Y3_Q39_B', 'BSC_BIO_Y3_Q39', 'B', 'Sports or outings with friends', 2),
('BSC_BIO_Y3_Q39_C', 'BSC_BIO_Y3_Q39', 'C', 'Sleep excessively', 3),
('BSC_BIO_Y3_Q39_D', 'BSC_BIO_Y3_Q39', 'D', 'TV binge without engagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Extracurricular engagement
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q40', NULL, 'BSC_BIO', 3, 'Interests & Hobbies', 'Extracurricular engagement:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q40_A', 'BSC_BIO_Y3_Q40', 'A', 'Science club or projects', 1),
('BSC_BIO_Y3_Q40_B', 'BSC_BIO_Y3_Q40', 'B', 'Gaming or sports regularly', 2),
('BSC_BIO_Y3_Q40_C', 'BSC_BIO_Y3_Q40', 'C', 'Minimal due to fatigue', 3),
('BSC_BIO_Y3_Q40_D', 'BSC_BIO_Y3_Q40', 'D', 'None, studies only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 086 COMPLETE
-- =====================================================
-- B.Sc. Biology Year 3 - 40 questions (Q1-Q40) inserted
-- Total: 160 options (4 per question)
-- =====================================================

