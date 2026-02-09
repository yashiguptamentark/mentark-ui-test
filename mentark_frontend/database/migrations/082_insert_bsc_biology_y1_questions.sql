-- =====================================================
-- MIGRATION 082: Insert B.Sc. Biology Year 1 Questions and Options
-- B.Sc. Biology Year 1 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 B.Sc. Biology Year 1 questions (BSC_BIO_Y1_Q1 to BSC_BIO_Y1_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological Mapping (domain = NULL) - Same as Year 1 Chemistry
-- - Q11-Q30: Academic/Subject-Based (domain = 'academic') - Biology-specific
-- - Q31-Q37: Financial/Social/Cultural (domain = NULL) - 7 questions
-- - Q38-Q40: Interests & Hobbies (domain = NULL) - 3 questions
-- - Year = 1 for all questions
-- - Branch = 'BSC_BIO' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOLOGY YEAR 1 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y1_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y1_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y1_Q%' AND year = 1;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL MAPPING (Q1–Q10)
-- Same as Year 1 Chemistry - Standard psychological questions
-- =====================================================

-- Q1: New abstract concept
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q1', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When you encounter a new mathematical or abstract concept that feels abstract, what helps you most initially?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q1_A', 'BSC_BIO_Y1_Q1', 'A', 'Understanding the logical idea behind it', 1),
('BSC_BIO_Y1_Q1_B', 'BSC_BIO_Y1_Q1', 'B', 'Seeing solved examples', 2),
('BSC_BIO_Y1_Q1_C', 'BSC_BIO_Y1_Q1', 'C', 'Memorising definitions or formulas', 3),
('BSC_BIO_Y1_Q1_D', 'BSC_BIO_Y1_Q1', 'D', 'Waiting until revision time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Proof/explanation not immediately understood
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q2', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'If a proof or explanation is presented in class and you do not follow it immediately, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q2_A', 'BSC_BIO_Y1_Q2', 'A', 'Go through each logical step slowly', 1),
('BSC_BIO_Y1_Q2_B', 'BSC_BIO_Y1_Q2', 'B', 'Look for a simpler explanation', 2),
('BSC_BIO_Y1_Q2_C', 'BSC_BIO_Y1_Q2', 'C', 'Feel doubtful about your ability', 3),
('BSC_BIO_Y1_Q2_D', 'BSC_BIO_Y1_Q2', 'D', 'Skip it for later', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Dense notation/terminology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q3', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When mathematical notation or technical terminology becomes dense, you tend to:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q3_A', 'BSC_BIO_Y1_Q3', 'A', 'Rewrite it in simpler logical form', 1),
('BSC_BIO_Y1_Q3_B', 'BSC_BIO_Y1_Q3', 'B', 'Refer to examples', 2),
('BSC_BIO_Y1_Q3_C', 'BSC_BIO_Y1_Q3', 'C', 'Feel mentally overloaded', 3),
('BSC_BIO_Y1_Q3_D', 'BSC_BIO_Y1_Q3', 'D', 'Memorise symbols without clarity', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Abstraction anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q4', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When abstract concepts feel overwhelming, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q4_A', 'BSC_BIO_Y1_Q4', 'A', 'Break them down into smaller logical components', 1),
('BSC_BIO_Y1_Q4_B', 'BSC_BIO_Y1_Q4', 'B', 'Look for concrete examples or analogies', 2),
('BSC_BIO_Y1_Q4_C', 'BSC_BIO_Y1_Q4', 'C', 'Feel anxious and uncertain', 3),
('BSC_BIO_Y1_Q4_D', 'BSC_BIO_Y1_Q4', 'D', 'Postpone engaging with them', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Effort sustainment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q5', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When working on problems takes longer than expected, your mental state usually becomes:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q5_A', 'BSC_BIO_Y1_Q5', 'A', 'More focused and determined', 1),
('BSC_BIO_Y1_Q5_B', 'BSC_BIO_Y1_Q5', 'B', 'Slightly scattered but still engaged', 2),
('BSC_BIO_Y1_Q5_C', 'BSC_BIO_Y1_Q5', 'C', 'Frustrated and distracted', 3),
('BSC_BIO_Y1_Q5_D', 'BSC_BIO_Y1_Q5', 'D', 'Avoidant and demotivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Uncertainty tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q6', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When you are unsure about an approach, you usually:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q6_A', 'BSC_BIO_Y1_Q6', 'A', 'Explore different logical paths systematically', 1),
('BSC_BIO_Y1_Q6_B', 'BSC_BIO_Y1_Q6', 'B', 'Try a few approaches and see what works', 2),
('BSC_BIO_Y1_Q6_C', 'BSC_BIO_Y1_Q6', 'C', 'Feel uncertain and doubt your reasoning', 3),
('BSC_BIO_Y1_Q6_D', 'BSC_BIO_Y1_Q6', 'D', 'Avoid making a decision until forced', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q7', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'If you do not understand a concept immediately, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q7_A', 'BSC_BIO_Y1_Q7', 'A', 'Break it down patiently and logically', 1),
('BSC_BIO_Y1_Q7_B', 'BSC_BIO_Y1_Q7', 'B', 'Search for alternate explanations or resources', 2),
('BSC_BIO_Y1_Q7_C', 'BSC_BIO_Y1_Q7', 'C', 'Doubt your ability to understand it', 3),
('BSC_BIO_Y1_Q7_D', 'BSC_BIO_Y1_Q7', 'D', 'Skip it temporarily', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8: Recovery from difficulty
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q8', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'After struggling with a difficult problem, you typically:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q8_A', 'BSC_BIO_Y1_Q8', 'A', 'Reflect on what you learned and try again', 1),
('BSC_BIO_Y1_Q8_B', 'BSC_BIO_Y1_Q8', 'B', 'Take a break and return with fresh perspective', 2),
('BSC_BIO_Y1_Q8_C', 'BSC_BIO_Y1_Q8', 'C', 'Feel discouraged and avoid similar problems', 3),
('BSC_BIO_Y1_Q8_D', 'BSC_BIO_Y1_Q8', 'D', 'Move on to easier problems', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Decision-making under ambiguity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q9', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When facing multiple possible approaches, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q9_A', 'BSC_BIO_Y1_Q9', 'A', 'Analyze which approach is most logically sound', 1),
('BSC_BIO_Y1_Q9_B', 'BSC_BIO_Y1_Q9', 'B', 'Try the approach you are most familiar with', 2),
('BSC_BIO_Y1_Q9_C', 'BSC_BIO_Y1_Q9', 'C', 'Feel paralyzed by the choice', 3),
('BSC_BIO_Y1_Q9_D', 'BSC_BIO_Y1_Q9', 'D', 'Delay choosing until you have more information', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Focus maintenance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q10', NULL, 'BSC_BIO', 1, 'Cognitive & Psychological', 'When studying for extended periods, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q10_A', 'BSC_BIO_Y1_Q10', 'A', 'Maintaining logical consistency throughout', 1),
('BSC_BIO_Y1_Q10_B', 'BSC_BIO_Y1_Q10', 'B', 'Managing the volume of information', 2),
('BSC_BIO_Y1_Q10_C', 'BSC_BIO_Y1_Q10', 'C', 'Mental fatigue and loss of concentration', 3),
('BSC_BIO_Y1_Q10_D', 'BSC_BIO_Y1_Q10', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q11–Q30)
-- Biology-specific questions aligned with Year 1 syllabus
-- =====================================================

-- Q11: Cell structure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q11', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When studying cell structure, you understand best when:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q11_A', 'BSC_BIO_Y1_Q11', 'A', 'You grasp organelle interrelationships and functional connections', 1),
('BSC_BIO_Y1_Q11_B', 'BSC_BIO_Y1_Q11', 'B', 'You see diagrams and examples of different cell types', 2),
('BSC_BIO_Y1_Q11_C', 'BSC_BIO_Y1_Q11', 'C', 'You memorize the names and locations of organelles', 3),
('BSC_BIO_Y1_Q11_D', 'BSC_BIO_Y1_Q11', 'D', 'You wait until lab time to study cell structure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Organelle function
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q12', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When analyzing mitochondria function, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q12_A', 'BSC_BIO_Y1_Q12', 'A', 'Connect energy production to membrane structure and electron transport', 1),
('BSC_BIO_Y1_Q12_B', 'BSC_BIO_Y1_Q12', 'B', 'Think of mitochondria as powerhouses with examples', 2),
('BSC_BIO_Y1_Q12_C', 'BSC_BIO_Y1_Q12', 'C', 'Memorize functions without understanding mechanisms', 3),
('BSC_BIO_Y1_Q12_D', 'BSC_BIO_Y1_Q12', 'D', 'Skip organelle details until exam time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: Biomolecules
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q13', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When learning about biomolecules, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q13_A', 'BSC_BIO_Y1_Q13', 'A', 'Understand how structure determines function principle', 1),
('BSC_BIO_Y1_Q13_B', 'BSC_BIO_Y1_Q13', 'B', 'See examples of proteins, carbs, and lipids in action', 2),
('BSC_BIO_Y1_Q13_C', 'BSC_BIO_Y1_Q13', 'C', 'Memorize structures without understanding purpose', 3),
('BSC_BIO_Y1_Q13_D', 'BSC_BIO_Y1_Q13', 'D', 'Focus only on names and skip structure details', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14: Metabolic pathways
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q14', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When studying glycolysis pathway, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q14_A', 'BSC_BIO_Y1_Q14', 'A', 'Follow enzyme sequence and energy yield logic systematically', 1),
('BSC_BIO_Y1_Q14_B', 'BSC_BIO_Y1_Q14', 'B', 'Trace through pathway diagrams step by step', 2),
('BSC_BIO_Y1_Q14_C', 'BSC_BIO_Y1_Q14', 'C', 'Get overwhelmed by multiple enzyme names', 3),
('BSC_BIO_Y1_Q14_D', 'BSC_BIO_Y1_Q14', 'D', 'Memorize pathway without understanding purpose', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Taxonomy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q15', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When classifying angiosperms vs gymnosperms, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q15_A', 'BSC_BIO_Y1_Q15', 'A', 'Apply reproductive structure taxonomy systematically', 1),
('BSC_BIO_Y1_Q15_B', 'BSC_BIO_Y1_Q15', 'B', 'Compare examples of each group side by side', 2),
('BSC_BIO_Y1_Q15_C', 'BSC_BIO_Y1_Q15', 'C', 'Get confused by similar characteristics', 3),
('BSC_BIO_Y1_Q15_D', 'BSC_BIO_Y1_Q15', 'D', 'Memorize names without understanding differences', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: Diversity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q16', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When identifying animal phyla, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q16_A', 'BSC_BIO_Y1_Q16', 'A', 'Use body plan symmetry characteristics logically', 1),
('BSC_BIO_Y1_Q16_B', 'BSC_BIO_Y1_Q16', 'B', 'Match examples to known phyla', 2),
('BSC_BIO_Y1_Q16_C', 'BSC_BIO_Y1_Q16', 'C', 'Find classification overwhelming', 3),
('BSC_BIO_Y1_Q16_D', 'BSC_BIO_Y1_Q16', 'D', 'Rely on memorization only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Microscopy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q17', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When using a compound microscope, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q17_A', 'BSC_BIO_Y1_Q17', 'A', 'Adjust optics systematically for resolution and clarity', 1),
('BSC_BIO_Y1_Q17_B', 'BSC_BIO_Y1_Q17', 'B', 'Follow step-by-step instructions from lab manual', 2),
('BSC_BIO_Y1_Q17_C', 'BSC_BIO_Y1_Q17', 'C', 'Worry about breaking the equipment', 3),
('BSC_BIO_Y1_Q17_D', 'BSC_BIO_Y1_Q17', 'D', 'Rely on lab partner to set it up', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Observation skills
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q18', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When observing onion peel cells, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q18_A', 'BSC_BIO_Y1_Q18', 'A', 'Note precise cell wall and plasma membrane differences', 1),
('BSC_BIO_Y1_Q18_B', 'BSC_BIO_Y1_Q18', 'B', 'Compare what you see with textbook diagrams', 2),
('BSC_BIO_Y1_Q18_C', 'BSC_BIO_Y1_Q18', 'C', 'Feel uncertain about what you are seeing', 3),
('BSC_BIO_Y1_Q18_D', 'BSC_BIO_Y1_Q18', 'D', 'Sketch quickly without careful observation', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Photosynthesis
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q19', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When studying photosynthesis light reactions, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q19_A', 'BSC_BIO_Y1_Q19', 'A', 'Follow electron transport chain logic systematically', 1),
('BSC_BIO_Y1_Q19_B', 'BSC_BIO_Y1_Q19', 'B', 'Trace through reaction diagrams step by step', 2),
('BSC_BIO_Y1_Q19_C', 'BSC_BIO_Y1_Q19', 'C', 'Get confused by multiple steps and products', 3),
('BSC_BIO_Y1_Q19_D', 'BSC_BIO_Y1_Q19', 'D', 'Memorize reaction without understanding flow', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Respiration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q20', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When understanding cellular respiration overview, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q20_A', 'BSC_BIO_Y1_Q20', 'A', 'Connect glycolysis-Krebs-ETC sequence logically', 1),
('BSC_BIO_Y1_Q20_B', 'BSC_BIO_Y1_Q20', 'B', 'Follow pathway diagrams showing each stage', 2),
('BSC_BIO_Y1_Q20_C', 'BSC_BIO_Y1_Q20', 'C', 'Find multiple pathways overwhelming', 3),
('BSC_BIO_Y1_Q20_D', 'BSC_BIO_Y1_Q20', 'D', 'Focus only on ATP production without details', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Cell division
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q21', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When learning about mitosis stages, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q21_A', 'BSC_BIO_Y1_Q21', 'A', 'Understand chromosome behavior and spindle formation logic', 1),
('BSC_BIO_Y1_Q21_B', 'BSC_BIO_Y1_Q21', 'B', 'Visualize stages through diagrams and models', 2),
('BSC_BIO_Y1_Q21_C', 'BSC_BIO_Y1_Q21', 'C', 'Get confused by similar stages', 3),
('BSC_BIO_Y1_Q21_D', 'BSC_BIO_Y1_Q21', 'D', 'Memorize stage names without understanding process', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Enzymes
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q22', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When understanding enzyme action, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q22_A', 'BSC_BIO_Y1_Q22', 'A', 'Grasp lock-and-key and induced-fit models conceptually', 1),
('BSC_BIO_Y1_Q22_B', 'BSC_BIO_Y1_Q22', 'B', 'Think of enzyme examples you know', 2),
('BSC_BIO_Y1_Q22_C', 'BSC_BIO_Y1_Q22', 'C', 'Find enzyme mechanisms abstract', 3),
('BSC_BIO_Y1_Q22_D', 'BSC_BIO_Y1_Q22', 'D', 'Memorize definitions without understanding function', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Plant anatomy
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q23', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When studying plant root structure, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q23_A', 'BSC_BIO_Y1_Q23', 'A', 'Understand tissue organization and function relationships', 1),
('BSC_BIO_Y1_Q23_B', 'BSC_BIO_Y1_Q23', 'B', 'Compare root cross-sections with diagrams', 2),
('BSC_BIO_Y1_Q23_C', 'BSC_BIO_Y1_Q23', 'C', 'Get confused by tissue layers', 3),
('BSC_BIO_Y1_Q23_D', 'BSC_BIO_Y1_Q23', 'D', 'Memorize layer names without understanding purpose', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Animal physiology basics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q24', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When learning about digestive system, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q24_A', 'BSC_BIO_Y1_Q24', 'A', 'Follow food pathway and enzyme action systematically', 1),
('BSC_BIO_Y1_Q24_B', 'BSC_BIO_Y1_Q24', 'B', 'Trace through digestive tract step by step', 2),
('BSC_BIO_Y1_Q24_C', 'BSC_BIO_Y1_Q24', 'C', 'Find multiple organs and enzymes overwhelming', 3),
('BSC_BIO_Y1_Q24_D', 'BSC_BIO_Y1_Q24', 'D', 'Focus only on organ names', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Genetics basics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q25', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When solving Mendelian genetics problems, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q25_A', 'BSC_BIO_Y1_Q25', 'A', 'Apply Punnett square logic systematically', 1),
('BSC_BIO_Y1_Q25_B', 'BSC_BIO_Y1_Q25', 'B', 'Work through example crosses', 2),
('BSC_BIO_Y1_Q25_C', 'BSC_BIO_Y1_Q25', 'C', 'Get confused by dominant and recessive', 3),
('BSC_BIO_Y1_Q25_D', 'BSC_BIO_Y1_Q25', 'D', 'Memorize ratios without understanding', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Ecology basics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q26', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When understanding food chains, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q26_A', 'BSC_BIO_Y1_Q26', 'A', 'Grasp energy flow and trophic level concepts', 1),
('BSC_BIO_Y1_Q26_B', 'BSC_BIO_Y1_Q26', 'B', 'Trace through example food chains', 2),
('BSC_BIO_Y1_Q26_C', 'BSC_BIO_Y1_Q26', 'C', 'Get confused by producer-consumer relationships', 3),
('BSC_BIO_Y1_Q26_D', 'BSC_BIO_Y1_Q26', 'D', 'Memorize examples without understanding flow', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q27: Lab safety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q27', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When handling biological specimens in lab, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q27_A', 'BSC_BIO_Y1_Q27', 'A', 'Follow safety protocols and disposal procedures carefully', 1),
('BSC_BIO_Y1_Q27_B', 'BSC_BIO_Y1_Q27', 'B', 'Watch instructor demonstrations first', 2),
('BSC_BIO_Y1_Q27_C', 'BSC_BIO_Y1_Q27', 'C', 'Worry about contamination constantly', 3),
('BSC_BIO_Y1_Q27_D', 'BSC_BIO_Y1_Q27', 'D', 'Skip safety steps to save time', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: Dissection basics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q28', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When performing basic dissection, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q28_A', 'BSC_BIO_Y1_Q28', 'A', 'Understand anatomical relationships and organ positions', 1),
('BSC_BIO_Y1_Q28_B', 'BSC_BIO_Y1_Q28', 'B', 'Follow dissection guide step by step', 2),
('BSC_BIO_Y1_Q28_C', 'BSC_BIO_Y1_Q28', 'C', 'Feel uncomfortable with dissection process', 3),
('BSC_BIO_Y1_Q28_D', 'BSC_BIO_Y1_Q28', 'D', 'Rely on partner to do the dissection', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Biological classification
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q29', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When using binomial nomenclature, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q29_A', 'BSC_BIO_Y1_Q29', 'A', 'Apply genus-species naming rules systematically', 1),
('BSC_BIO_Y1_Q29_B', 'BSC_BIO_Y1_Q29', 'B', 'Learn through example species names', 2),
('BSC_BIO_Y1_Q29_C', 'BSC_BIO_Y1_Q29', 'C', 'Get confused by Latin names', 3),
('BSC_BIO_Y1_Q29_D', 'BSC_BIO_Y1_Q29', 'D', 'Memorize names without understanding system', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Basic biochemistry
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q30', 'academic', 'BSC_BIO', 1, 'Academic Biology', 'When understanding protein structure levels, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q30_A', 'BSC_BIO_Y1_Q30', 'A', 'Grasp primary-secondary-tertiary-quaternary organization', 1),
('BSC_BIO_Y1_Q30_B', 'BSC_BIO_Y1_Q30', 'B', 'Visualize protein folding through models', 2),
('BSC_BIO_Y1_Q30_C', 'BSC_BIO_Y1_Q30', 'C', 'Find structural levels confusing', 3),
('BSC_BIO_Y1_Q30_D', 'BSC_BIO_Y1_Q30', 'D', 'Focus only on primary structure', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q31–Q37)
-- 7 questions for Indian student context - Same as Chemistry
-- =====================================================

-- Q31: Family financial support
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q31', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Family financial support for fees and books:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q31_A', 'BSC_BIO_Y1_Q31', 'A', 'Full coverage, no worry', 1),
('BSC_BIO_Y1_Q31_B', 'BSC_BIO_Y1_Q31', 'B', 'Partial, I budget extras', 2),
('BSC_BIO_Y1_Q31_C', 'BSC_BIO_Y1_Q31', 'C', 'Strained, adds stress', 3),
('BSC_BIO_Y1_Q31_D', 'BSC_BIO_Y1_Q31', 'D', 'Minimal, seek loans/jobs', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Family career expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q32', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Family career expectations:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q32_A', 'BSC_BIO_Y1_Q32', 'A', 'Support Biology path freely', 1),
('BSC_BIO_Y1_Q32_B', 'BSC_BIO_Y1_Q32', 'B', 'Flexible if stable job', 2),
('BSC_BIO_Y1_Q32_C', 'BSC_BIO_Y1_Q32', 'C', 'Insist on government jobs over science', 3),
('BSC_BIO_Y1_Q32_D', 'BSC_BIO_Y1_Q32', 'D', 'Pressure for quick earnings', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q33: Social support network
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q33', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Social support network:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q33_A', 'BSC_BIO_Y1_Q33', 'A', 'Peers and family encourage studies', 1),
('BSC_BIO_Y1_Q33_B', 'BSC_BIO_Y1_Q33', 'B', 'Friends for group study', 2),
('BSC_BIO_Y1_Q33_C', 'BSC_BIO_Y1_Q33', 'C', 'Isolated, few discuss academics', 3),
('BSC_BIO_Y1_Q33_D', 'BSC_BIO_Y1_Q33', 'D', 'Negative influences distract', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Cultural exposure opportunities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q34', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Cultural exposure opportunities:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q34_A', 'BSC_BIO_Y1_Q34', 'A', 'Attend science fests and workshops', 1),
('BSC_BIO_Y1_Q34_B', 'BSC_BIO_Y1_Q34', 'B', 'Read online science news', 2),
('BSC_BIO_Y1_Q34_C', 'BSC_BIO_Y1_Q34', 'C', 'Limited to local customs', 3),
('BSC_BIO_Y1_Q34_D', 'BSC_BIO_Y1_Q34', 'D', 'No time or access', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Financial constraints on choices
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q35', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Financial constraints on choices:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q35_A', 'BSC_BIO_Y1_Q35', 'A', 'Can afford coaching and books', 1),
('BSC_BIO_Y1_Q35_B', 'BSC_BIO_Y1_Q35', 'B', 'Manage with scholarships', 2),
('BSC_BIO_Y1_Q35_C', 'BSC_BIO_Y1_Q35', 'C', 'Skip extras due to cost', 3),
('BSC_BIO_Y1_Q35_D', 'BSC_BIO_Y1_Q35', 'D', 'Cannot pursue interests', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Part-time work/scholarship need
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q36', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Part-time work or scholarship need:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q36_A', 'BSC_BIO_Y1_Q36', 'A', 'Focus full-time on studies', 1),
('BSC_BIO_Y1_Q36_B', 'BSC_BIO_Y1_Q36', 'B', 'Occasional gigs okay', 2),
('BSC_BIO_Y1_Q36_C', 'BSC_BIO_Y1_Q36', 'C', 'Regular work for fees', 3),
('BSC_BIO_Y1_Q36_D', 'BSC_BIO_Y1_Q36', 'D', 'Depend on aid desperately', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Family expectations vs passion
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q37', NULL, 'BSC_BIO', 1, 'Financial/Social/Cultural', 'Family expectations versus passion:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q37_A', 'BSC_BIO_Y1_Q37', 'A', 'Align with Biology interest', 1),
('BSC_BIO_Y1_Q37_B', 'BSC_BIO_Y1_Q37', 'B', 'Partial overlap', 2),
('BSC_BIO_Y1_Q37_C', 'BSC_BIO_Y1_Q37', 'C', 'Push traditional careers', 3),
('BSC_BIO_Y1_Q37_D', 'BSC_BIO_Y1_Q37', 'D', 'Ignore my field choice', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q38–Q40)
-- 3 questions - Same as Chemistry
-- =====================================================

-- Q38: Non-academic topics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q38', NULL, 'BSC_BIO', 1, 'Interests & Hobbies', 'Non-academic topics exciting you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q38_A', 'BSC_BIO_Y1_Q38', 'A', 'Home biology experiments', 1),
('BSC_BIO_Y1_Q38_B', 'BSC_BIO_Y1_Q38', 'B', 'Gaming or story adventures', 2),
('BSC_BIO_Y1_Q38_C', 'BSC_BIO_Y1_Q38', 'C', 'Endless social scrolling', 3),
('BSC_BIO_Y1_Q38_D', 'BSC_BIO_Y1_Q38', 'D', 'Nothing specific', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q39: How you recharge
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q39', NULL, 'BSC_BIO', 1, 'Interests & Hobbies', 'How you recharge after study:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q39_A', 'BSC_BIO_Y1_Q39', 'A', 'Puzzles or logic games', 1),
('BSC_BIO_Y1_Q39_B', 'BSC_BIO_Y1_Q39', 'B', 'Sports or outings with friends', 2),
('BSC_BIO_Y1_Q39_C', 'BSC_BIO_Y1_Q39', 'C', 'Sleep excessively', 3),
('BSC_BIO_Y1_Q39_D', 'BSC_BIO_Y1_Q39', 'D', 'TV binge without engagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Extracurricular engagement
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y1_Q40', NULL, 'BSC_BIO', 1, 'Interests & Hobbies', 'Extracurricular engagement:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y1_Q40_A', 'BSC_BIO_Y1_Q40', 'A', 'Science club or projects', 1),
('BSC_BIO_Y1_Q40_B', 'BSC_BIO_Y1_Q40', 'B', 'Gaming or sports regularly', 2),
('BSC_BIO_Y1_Q40_C', 'BSC_BIO_Y1_Q40', 'C', 'Minimal due to fatigue', 3),
('BSC_BIO_Y1_Q40_D', 'BSC_BIO_Y1_Q40', 'D', 'None, studies only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 082 COMPLETE
-- =====================================================
-- B.Sc. Biology Year 1 - 40 questions (Q1-Q40) inserted
-- Total: 160 options (4 per question)
-- =====================================================

