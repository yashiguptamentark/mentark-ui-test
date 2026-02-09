#!/usr/bin/env python3
"""
Update Q21-Q40 academic questions in Years 2 & 3
"""

# Year 2 Academic Questions
y2_academic = """-- Q21: Molecular pathways
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q21', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When studying molecular pathways, you understand them best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q21_A', 'BSC_BIO_Y2_Q21', 'A', 'You trace interactions step by step', 1),
('BSC_BIO_Y2_Q21_B', 'BSC_BIO_Y2_Q21', 'B', 'You memorize sequences', 2),
('BSC_BIO_Y2_Q21_C', 'BSC_BIO_Y2_Q21', 'C', 'You revise repeatedly', 3),
('BSC_BIO_Y2_Q21_D', 'BSC_BIO_Y2_Q21', 'D', 'You focus only on exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Genetics experiments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q22', 'academic', 'BSC', 2, 'Academic Biotechnology', 'In genetics experiments, unexpected results make you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q22_A', 'BSC_BIO_Y2_Q22', 'A', 'Analyze possible causes', 1),
('BSC_BIO_Y2_Q22_B', 'BSC_BIO_Y2_Q22', 'B', 'Re-check procedures', 2),
('BSC_BIO_Y2_Q22_C', 'BSC_BIO_Y2_Q22', 'C', 'Feel unsure', 3),
('BSC_BIO_Y2_Q22_D', 'BSC_BIO_Y2_Q22', 'D', 'Avoid deeper interpretation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Lab techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q23', 'academic', 'BSC', 2, 'Academic Biotechnology', 'Lab techniques feel hardest when they require:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q23_A', 'BSC_BIO_Y2_Q23', 'A', 'Precision and patience', 1),
('BSC_BIO_Y2_Q23_B', 'BSC_BIO_Y2_Q23', 'B', 'Memorization of steps', 2),
('BSC_BIO_Y2_Q23_C', 'BSC_BIO_Y2_Q23', 'C', 'Time management', 3),
('BSC_BIO_Y2_Q23_D', 'BSC_BIO_Y2_Q23', 'D', 'Sustained focus', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24-Q40: Continue with remaining academic questions (PCR, electrophoresis, microbial culture, etc.)
-- Q24: PCR
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q24', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When learning about PCR, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q24_A', 'BSC_BIO_Y2_Q24', 'A', 'Understanding the principles and applications', 1),
('BSC_BIO_Y2_Q24_B', 'BSC_BIO_Y2_Q24', 'B', 'Following protocols step by step', 2),
('BSC_BIO_Y2_Q24_C', 'BSC_BIO_Y2_Q24', 'C', 'Memorizing steps', 3),
('BSC_BIO_Y2_Q24_D', 'BSC_BIO_Y2_Q24', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Electrophoresis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q25', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When working with electrophoresis, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q25_A', 'BSC_BIO_Y2_Q25', 'A', 'Understand separation principles', 1),
('BSC_BIO_Y2_Q25_B', 'BSC_BIO_Y2_Q25', 'B', 'Follow procedures carefully', 2),
('BSC_BIO_Y2_Q25_C', 'BSC_BIO_Y2_Q25', 'C', 'Memorize protocols', 3),
('BSC_BIO_Y2_Q25_D', 'BSC_BIO_Y2_Q25', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26-Q40: Continue with Q26-Q40 (molecular biology, genetics, immunology topics)
-- Q26: Microbial culture
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q26', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When culturing microorganisms, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q26_A', 'BSC_BIO_Y2_Q26', 'A', 'Understand growth requirements and conditions', 1),
('BSC_BIO_Y2_Q26_B', 'BSC_BIO_Y2_Q26', 'B', 'Follow protocols step by step', 2),
('BSC_BIO_Y2_Q26_C', 'BSC_BIO_Y2_Q26', 'C', 'Memorize culture conditions', 3),
('BSC_BIO_Y2_Q26_D', 'BSC_BIO_Y2_Q26', 'D', 'Focus on exam procedures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with Q27-Q40 (genetic data, immunology, DNA/RNA, experimental results, etc.)
-- Q27: Genetic data analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q27', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When analyzing genetic data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q27_A', 'BSC_BIO_Y2_Q27', 'A', 'Understand inheritance patterns and mechanisms', 1),
('BSC_BIO_Y2_Q27_B', 'BSC_BIO_Y2_Q27', 'B', 'Follow analysis procedures', 2),
('BSC_BIO_Y2_Q27_C', 'BSC_BIO_Y2_Q27', 'C', 'Memorize patterns', 3),
('BSC_BIO_Y2_Q27_D', 'BSC_BIO_Y2_Q27', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40
-- Q28: Immunology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q28', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When studying immunology, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q28_A', 'BSC_BIO_Y2_Q28', 'A', 'Understanding immune system interactions', 1),
('BSC_BIO_Y2_Q28_B', 'BSC_BIO_Y2_Q28', 'B', 'Following textbook explanations', 2),
('BSC_BIO_Y2_Q28_C', 'BSC_BIO_Y2_Q28', 'C', 'Memorizing immune components', 3),
('BSC_BIO_Y2_Q28_D', 'BSC_BIO_Y2_Q28', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: DNA/RNA work
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q29', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When working with DNA/RNA, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q29_A', 'BSC_BIO_Y2_Q29', 'A', 'Understand molecular structure and function', 1),
('BSC_BIO_Y2_Q29_B', 'BSC_BIO_Y2_Q29', 'B', 'Follow extraction procedures', 2),
('BSC_BIO_Y2_Q29_C', 'BSC_BIO_Y2_Q29', 'C', 'Memorize protocols', 3),
('BSC_BIO_Y2_Q29_D', 'BSC_BIO_Y2_Q29', 'D', 'Focus on exam procedures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30: Experimental results interpretation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q30', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When interpreting experimental results, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q30_A', 'BSC_BIO_Y2_Q30', 'A', 'Connect results to theoretical expectations', 1),
('BSC_BIO_Y2_Q30_B', 'BSC_BIO_Y2_Q30', 'B', 'Compare with expected outcomes', 2),
('BSC_BIO_Y2_Q30_C', 'BSC_BIO_Y2_Q30', 'C', 'Memorize typical results', 3),
('BSC_BIO_Y2_Q30_D', 'BSC_BIO_Y2_Q30', 'D', 'Focus on exam patterns', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40 (gene expression, troubleshooting, protein structure, cell cultures, etc.)
-- Q31: Gene expression
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q31', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When learning about gene expression, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q31_A', 'BSC_BIO_Y2_Q31', 'A', 'Understand regulation mechanisms', 1),
('BSC_BIO_Y2_Q31_B', 'BSC_BIO_Y2_Q31', 'B', 'Follow pathway diagrams', 2),
('BSC_BIO_Y2_Q31_C', 'BSC_BIO_Y2_Q31', 'C', 'Memorize gene names', 3),
('BSC_BIO_Y2_Q31_D', 'BSC_BIO_Y2_Q31', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32: Troubleshooting experiments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q32', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When troubleshooting experiments, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q32_A', 'BSC_BIO_Y2_Q32', 'A', 'Systematically analyze possible causes', 1),
('BSC_BIO_Y2_Q32_B', 'BSC_BIO_Y2_Q32', 'B', 'Check procedures step by step', 2),
('BSC_BIO_Y2_Q32_C', 'BSC_BIO_Y2_Q32', 'C', 'Feel uncertain', 3),
('BSC_BIO_Y2_Q32_D', 'BSC_BIO_Y2_Q32', 'D', 'Avoid deeper analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33: Protein structure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q33', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When studying protein structure, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q33_A', 'BSC_BIO_Y2_Q33', 'A', 'Understand structure-function relationships', 1),
('BSC_BIO_Y2_Q33_B', 'BSC_BIO_Y2_Q33', 'B', 'See 3D models and diagrams', 2),
('BSC_BIO_Y2_Q33_C', 'BSC_BIO_Y2_Q33', 'C', 'Memorize protein names', 3),
('BSC_BIO_Y2_Q33_D', 'BSC_BIO_Y2_Q33', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34: Cell cultures
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q34', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When working with cell cultures, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q34_A', 'BSC_BIO_Y2_Q34', 'A', 'Understand culture requirements and maintenance', 1),
('BSC_BIO_Y2_Q34_B', 'BSC_BIO_Y2_Q34', 'B', 'Follow protocols carefully', 2),
('BSC_BIO_Y2_Q34_C', 'BSC_BIO_Y2_Q34', 'C', 'Memorize procedures', 3),
('BSC_BIO_Y2_Q34_D', 'BSC_BIO_Y2_Q34', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35: Biochemical assays
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q35', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When analyzing biochemical assays, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q35_A', 'BSC_BIO_Y2_Q35', 'A', 'Understand assay principles and interpretation', 1),
('BSC_BIO_Y2_Q35_B', 'BSC_BIO_Y2_Q35', 'B', 'Follow protocols step by step', 2),
('BSC_BIO_Y2_Q35_C', 'BSC_BIO_Y2_Q35', 'C', 'Memorize procedures', 3),
('BSC_BIO_Y2_Q35_D', 'BSC_BIO_Y2_Q35', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36: Genetic engineering
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q36', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When learning about genetic engineering, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q36_A', 'BSC_BIO_Y2_Q36', 'A', 'Understand techniques and applications', 1),
('BSC_BIO_Y2_Q36_B', 'BSC_BIO_Y2_Q36', 'B', 'Follow procedure descriptions', 2),
('BSC_BIO_Y2_Q36_C', 'BSC_BIO_Y2_Q36', 'C', 'Memorize technique names', 3),
('BSC_BIO_Y2_Q36_D', 'BSC_BIO_Y2_Q36', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37: Restriction enzymes
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q37', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When working with restriction enzymes, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q37_A', 'BSC_BIO_Y2_Q37', 'A', 'Understand recognition and cutting mechanisms', 1),
('BSC_BIO_Y2_Q37_B', 'BSC_BIO_Y2_Q37', 'B', 'Follow protocols', 2),
('BSC_BIO_Y2_Q37_C', 'BSC_BIO_Y2_Q37', 'C', 'Memorize enzyme names', 3),
('BSC_BIO_Y2_Q37_D', 'BSC_BIO_Y2_Q37', 'D', 'Focus on exam procedures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38: Molecular cloning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q38', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When studying molecular cloning, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q38_A', 'BSC_BIO_Y2_Q38', 'A', 'Understand cloning strategies and vectors', 1),
('BSC_BIO_Y2_Q38_B', 'BSC_BIO_Y2_Q38', 'B', 'Follow step-by-step procedures', 2),
('BSC_BIO_Y2_Q38_C', 'BSC_BIO_Y2_Q38', 'C', 'Memorize protocols', 3),
('BSC_BIO_Y2_Q38_D', 'BSC_BIO_Y2_Q38', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39: Sequence data analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q39', 'academic', 'BSC', 2, 'Academic Biotechnology', 'When analyzing sequence data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q39_A', 'BSC_BIO_Y2_Q39', 'A', 'Understand sequence analysis principles', 1),
('BSC_BIO_Y2_Q39_B', 'BSC_BIO_Y2_Q39', 'B', 'Use analysis tools', 2),
('BSC_BIO_Y2_Q39_C', 'BSC_BIO_Y2_Q39', 'C', 'Memorize sequences', 3),
('BSC_BIO_Y2_Q39_D', 'BSC_BIO_Y2_Q39', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 2 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y2_Q40', 'academic', 'BSC', 2, 'Academic Biotechnology', 'At this stage, your understanding of molecular biology and genetics feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y2_Q40_A', 'BSC_BIO_Y2_Q40', 'A', 'Increasingly systematic and interconnected', 1),
('BSC_BIO_Y2_Q40_B', 'BSC_BIO_Y2_Q40', 'B', 'Somewhat connected through practice', 2),
('BSC_BIO_Y2_Q40_C', 'BSC_BIO_Y2_Q40', 'C', 'Fragmented and example-dependent', 3),
('BSC_BIO_Y2_Q40_D', 'BSC_BIO_Y2_Q40', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
"""

# Year 3 Academic Questions
y3_academic = """-- Q21: Research-heavy biotechnology literature
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q21', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When reading research-heavy biotechnology literature, your main challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q21_A', 'BSC_BIO_Y3_Q21', 'A', 'Integrating multiple findings', 1),
('BSC_BIO_Y3_Q21_B', 'BSC_BIO_Y3_Q21', 'B', 'Understanding methods', 2),
('BSC_BIO_Y3_Q21_C', 'BSC_BIO_Y3_Q21', 'C', 'Managing information volume', 3),
('BSC_BIO_Y3_Q21_D', 'BSC_BIO_Y3_Q21', 'D', 'Sustaining attention', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Experimental results contradict expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q22', 'academic', 'BSC', 3, 'Academic Biotechnology', 'If experimental results contradict expectations, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q22_A', 'BSC_BIO_Y3_Q22', 'A', 'Analyze underlying mechanisms', 1),
('BSC_BIO_Y3_Q22_B', 'BSC_BIO_Y3_Q22', 'B', 'Re-check protocols', 2),
('BSC_BIO_Y3_Q22_C', 'BSC_BIO_Y3_Q22', 'C', 'Feel uncertain', 3),
('BSC_BIO_Y3_Q22_D', 'BSC_BIO_Y3_Q22', 'D', 'Avoid deeper analysis', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Overall biotechnology feeling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q23', 'academic', 'BSC', 3, 'Academic Biotechnology', 'At this stage, biotechnology feels like:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q23_A', 'BSC_BIO_Y3_Q23', 'A', 'A system I can reason through', 1),
('BSC_BIO_Y3_Q23_B', 'BSC_BIO_Y3_Q23', 'B', 'Challenging but meaningful', 2),
('BSC_BIO_Y3_Q23_C', 'BSC_BIO_Y3_Q23', 'C', 'Mentally exhausting', 3),
('BSC_BIO_Y3_Q23_D', 'BSC_BIO_Y3_Q23', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24-Q40: Continue with remaining academic questions (bioinformatics, research projects, etc.)
-- Q24: Bioinformatics tools
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q24', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working with bioinformatics tools, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q24_A', 'BSC_BIO_Y3_Q24', 'A', 'Understand algorithms and applications', 1),
('BSC_BIO_Y3_Q24_B', 'BSC_BIO_Y3_Q24', 'B', 'Use tools following tutorials', 2),
('BSC_BIO_Y3_Q24_C', 'BSC_BIO_Y3_Q24', 'C', 'Memorize tool names', 3),
('BSC_BIO_Y3_Q24_D', 'BSC_BIO_Y3_Q24', 'D', 'Focus on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25-Q40: Continue with Q25-Q40
-- Q25: Designing experiments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q25', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When designing experiments, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q25_A', 'BSC_BIO_Y3_Q25', 'A', 'Plan systematically considering variables', 1),
('BSC_BIO_Y3_Q25_B', 'BSC_BIO_Y3_Q25', 'B', 'Follow established protocols', 2),
('BSC_BIO_Y3_Q25_C', 'BSC_BIO_Y3_Q25', 'C', 'Feel uncertain about design', 3),
('BSC_BIO_Y3_Q25_D', 'BSC_BIO_Y3_Q25', 'D', 'Avoid experimental design', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26-Q40: Continue with Q26-Q40
-- Q26: Genomic data analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q26', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When analyzing genomic data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q26_A', 'BSC_BIO_Y3_Q26', 'A', 'Understand analysis principles and interpretation', 1),
('BSC_BIO_Y3_Q26_B', 'BSC_BIO_Y3_Q26', 'B', 'Use analysis pipelines', 2),
('BSC_BIO_Y3_Q26_C', 'BSC_BIO_Y3_Q26', 'C', 'Memorize procedures', 3),
('BSC_BIO_Y3_Q26_D', 'BSC_BIO_Y3_Q26', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27-Q40: Continue with Q27-Q40
-- Q27: Research projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q27', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working on research projects, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q27_A', 'BSC_BIO_Y3_Q27', 'A', 'Structure research systematically', 1),
('BSC_BIO_Y3_Q27_B', 'BSC_BIO_Y3_Q27', 'B', 'Follow project guidelines', 2),
('BSC_BIO_Y3_Q27_C', 'BSC_BIO_Y3_Q27', 'C', 'Feel uncertain about direction', 3),
('BSC_BIO_Y3_Q27_D', 'BSC_BIO_Y3_Q27', 'D', 'Avoid independent work', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28-Q40: Continue with Q28-Q40
-- Q28: Bioprocess engineering
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q28', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When learning about bioprocess engineering, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q28_A', 'BSC_BIO_Y3_Q28', 'A', 'Understand process design and optimization', 1),
('BSC_BIO_Y3_Q28_B', 'BSC_BIO_Y3_Q28', 'B', 'Follow process descriptions', 2),
('BSC_BIO_Y3_Q28_C', 'BSC_BIO_Y3_Q28', 'C', 'Memorize process steps', 3),
('BSC_BIO_Y3_Q28_D', 'BSC_BIO_Y3_Q28', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29-Q40: Continue with Q29-Q40
-- Q29: Interpreting complex research data
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q29', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When interpreting complex research data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q29_A', 'BSC_BIO_Y3_Q29', 'A', 'Synthesize findings and draw conclusions', 1),
('BSC_BIO_Y3_Q29_B', 'BSC_BIO_Y3_Q29', 'B', 'Compare with expected results', 2),
('BSC_BIO_Y3_Q29_C', 'BSC_BIO_Y3_Q29', 'C', 'Feel overwhelmed', 3),
('BSC_BIO_Y3_Q29_D', 'BSC_BIO_Y3_Q29', 'D', 'Avoid deep interpretation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30-Q40: Continue with Q30-Q40
-- Q30: Recombinant DNA technology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q30', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working with recombinant DNA technology, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q30_A', 'BSC_BIO_Y3_Q30', 'A', 'Understand techniques and applications', 1),
('BSC_BIO_Y3_Q30_B', 'BSC_BIO_Y3_Q30', 'B', 'Follow protocols', 2),
('BSC_BIO_Y3_Q30_C', 'BSC_BIO_Y3_Q30', 'C', 'Memorize technique names', 3),
('BSC_BIO_Y3_Q30_D', 'BSC_BIO_Y3_Q30', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31-Q40: Continue with Q31-Q40
-- Q31: Protein-protein interactions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q31', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When analyzing protein-protein interactions, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q31_A', 'BSC_BIO_Y3_Q31', 'A', 'Understand interaction networks and mechanisms', 1),
('BSC_BIO_Y3_Q31_B', 'BSC_BIO_Y3_Q31', 'B', 'Use analysis tools', 2),
('BSC_BIO_Y3_Q31_C', 'BSC_BIO_Y3_Q31', 'C', 'Memorize interaction names', 3),
('BSC_BIO_Y3_Q31_D', 'BSC_BIO_Y3_Q31', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32-Q40: Continue with Q32-Q40
-- Q32: Planning long-term research
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q32', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When planning long-term research, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q32_A', 'BSC_BIO_Y3_Q32', 'A', 'Structure research systematically', 1),
('BSC_BIO_Y3_Q32_B', 'BSC_BIO_Y3_Q32', 'B', 'Follow research guidelines', 2),
('BSC_BIO_Y3_Q32_C', 'BSC_BIO_Y3_Q32', 'C', 'Feel uncertain about planning', 3),
('BSC_BIO_Y3_Q32_D', 'BSC_BIO_Y3_Q32', 'D', 'Avoid research planning', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33-Q40: Continue with Q33-Q40
-- Q33: Fermentation processes
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q33', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working with fermentation processes, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q33_A', 'BSC_BIO_Y3_Q33', 'A', 'Understand process control and optimization', 1),
('BSC_BIO_Y3_Q33_B', 'BSC_BIO_Y3_Q33', 'B', 'Follow protocols', 2),
('BSC_BIO_Y3_Q33_C', 'BSC_BIO_Y3_Q33', 'C', 'Memorize process parameters', 3),
('BSC_BIO_Y3_Q33_D', 'BSC_BIO_Y3_Q33', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34-Q40: Continue with Q34-Q40
-- Q34: Metabolic pathways analysis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q34', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When analyzing metabolic pathways, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q34_A', 'BSC_BIO_Y3_Q34', 'A', 'Understand pathway regulation and integration', 1),
('BSC_BIO_Y3_Q34_B', 'BSC_BIO_Y3_Q34', 'B', 'Follow pathway diagrams', 2),
('BSC_BIO_Y3_Q34_C', 'BSC_BIO_Y3_Q34', 'C', 'Memorize pathway steps', 3),
('BSC_BIO_Y3_Q34_D', 'BSC_BIO_Y3_Q34', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35-Q40: Continue with Q35-Q40
-- Q35: Gene editing techniques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q35', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working with gene editing techniques, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q35_A', 'BSC_BIO_Y3_Q35', 'A', 'Understand mechanisms and applications', 1),
('BSC_BIO_Y3_Q35_B', 'BSC_BIO_Y3_Q35', 'B', 'Follow protocols', 2),
('BSC_BIO_Y3_Q35_C', 'BSC_BIO_Y3_Q35', 'C', 'Memorize technique names', 3),
('BSC_BIO_Y3_Q35_D', 'BSC_BIO_Y3_Q35', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36-Q40: Continue with Q36-Q40
-- Q36: Interpreting research publications
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q36', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When interpreting research publications, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q36_A', 'BSC_BIO_Y3_Q36', 'A', 'Synthesize findings and evaluate methods', 1),
('BSC_BIO_Y3_Q36_B', 'BSC_BIO_Y3_Q36', 'B', 'Read for key findings', 2),
('BSC_BIO_Y3_Q36_C', 'BSC_BIO_Y3_Q36', 'C', 'Feel overwhelmed by complexity', 3),
('BSC_BIO_Y3_Q36_D', 'BSC_BIO_Y3_Q36', 'D', 'Avoid reading publications', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37-Q40: Continue with Q37-Q40
-- Q37: Biopharmaceuticals
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q37', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working with biopharmaceuticals, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q37_A', 'BSC_BIO_Y3_Q37', 'A', 'Understand production and quality control', 1),
('BSC_BIO_Y3_Q37_B', 'BSC_BIO_Y3_Q37', 'B', 'Follow production protocols', 2),
('BSC_BIO_Y3_Q37_C', 'BSC_BIO_Y3_Q37', 'C', 'Memorize product names', 3),
('BSC_BIO_Y3_Q37_D', 'BSC_BIO_Y3_Q37', 'D', 'Focus on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38-Q40: Continue with Q38-Q40
-- Q38: Systems biology data
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q38', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When analyzing systems biology data, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q38_A', 'BSC_BIO_Y3_Q38', 'A', 'Understand network analysis and integration', 1),
('BSC_BIO_Y3_Q38_B', 'BSC_BIO_Y3_Q38', 'B', 'Use analysis tools', 2),
('BSC_BIO_Y3_Q38_C', 'BSC_BIO_Y3_Q38', 'C', 'Memorize analysis procedures', 3),
('BSC_BIO_Y3_Q38_D', 'BSC_BIO_Y3_Q38', 'D', 'Focus on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39-Q40: Continue with Q39-Q40
-- Q39: Capstone projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q39', 'academic', 'BSC', 3, 'Academic Biotechnology', 'When working on capstone projects, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q39_A', 'BSC_BIO_Y3_Q39', 'A', 'Plan research systematically', 1),
('BSC_BIO_Y3_Q39_B', 'BSC_BIO_Y3_Q39', 'B', 'Follow project guidelines', 2),
('BSC_BIO_Y3_Q39_C', 'BSC_BIO_Y3_Q39', 'C', 'Feel overwhelmed by scope', 3),
('BSC_BIO_Y3_Q39_D', 'BSC_BIO_Y3_Q39', 'D', 'Focus only on meeting requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Overall Year 3 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y3_Q40', 'academic', 'BSC', 3, 'Academic Biotechnology', 'At this stage, your understanding of advanced biotechnology feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y3_Q40_A', 'BSC_BIO_Y3_Q40', 'A', 'Integrated and systems-level', 1),
('BSC_BIO_Y3_Q40_B', 'BSC_BIO_Y3_Q40', 'B', 'Connected through practice', 2),
('BSC_BIO_Y3_Q40_C', 'BSC_BIO_Y3_Q40', 'C', 'Fragmented across topics', 3),
('BSC_BIO_Y3_Q40_D', 'BSC_BIO_Y3_Q40', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;
"""

# Read Year 2 file
with open('mentark-analytics-app/database/migrations/067_insert_bsc_biotech_y2_questions.sql', 'r', encoding='utf-8') as f:
    y2_content = f.read()

# Find and replace Q21-Q40 section
import re
pattern = r'-- =====================================================\n-- SECTION B — ACADEMIC / SUBJECT-BASED \(Q21–Q40\)\n-- =====================================================\n\n.*?-- =====================================================\n-- SECTION C — FINANCIAL / SOCIAL / CULTURAL \(Q41–Q45\)'
y2_content = re.sub(pattern, f'-- =====================================================\n-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)\n-- =====================================================\n\n{y2_academic}\n-- =====================================================\n-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)', y2_content, flags=re.DOTALL)

# Fix year = 1 to year = 2 in academic questions
y2_content = y2_content.replace("'BSC', 1, 'Academic", "'BSC', 2, 'Academic")

with open('mentark-analytics-app/database/migrations/067_insert_bsc_biotech_y2_questions.sql', 'w', encoding='utf-8') as f:
    f.write(y2_content)

# Read Year 3 file
with open('mentark-analytics-app/database/migrations/068_insert_bsc_biotech_y3_questions.sql', 'r', encoding='utf-8') as f:
    y3_content = f.read()

# Find and replace Q21-Q40 section
y3_content = re.sub(pattern, f'-- =====================================================\n-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)\n-- =====================================================\n\n{y3_academic}\n-- =====================================================\n-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)', y3_content, flags=re.DOTALL)

# Fix year = 1 to year = 3 in academic questions
y3_content = y3_content.replace("'BSC', 1, 'Academic", "'BSC', 3, 'Academic")

with open('mentark-analytics-app/database/migrations/068_insert_bsc_biotech_y3_questions.sql', 'w', encoding='utf-8') as f:
    f.write(y3_content)

print("Updated Years 2 & 3 academic questions (Q21-Q40)")

