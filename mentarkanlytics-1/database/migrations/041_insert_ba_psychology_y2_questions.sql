-- =====================================================
-- MIGRATION 041: Insert BA Psychology Year 2 Questions and Options
-- BA Psychology Year 2 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Psychology Year 2 questions (BA_PSY_Y2_Q1 to BA_PSY_Y2_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions focus on Methods, Statistics, Applied Thinking & Identity Stabilisation
-- - Options reflect different clarity levels for signal mapping
-- - Year = 2 for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 2: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Designing survey assignment focus
-- Signal: academic_problem_decomposition
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q1', 'academic', 'BA', 2, 'Academic Psychology', 'You are designing a small survey for an assignment. What part do you focus on first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q1_A', 'BA_PSY_Y2_Q1', 'A', 'Questions wording', 1),
('BA_PSY_Y2_Q1_B', 'BA_PSY_Y2_Q1', 'B', 'Variables being measured', 2),
('BA_PSY_Y2_Q1_C', 'BA_PSY_Y2_Q1', 'C', 'Sample size', 3),
('BA_PSY_Y2_Q1_D', 'BA_PSY_Y2_Q1', 'D', 'Submission format', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: Correlation and causation challenge
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q2', 'academic', 'BA', 2, 'Academic Psychology', 'While studying correlation and causation, what feels most challenging?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q2_A', 'BA_PSY_Y2_Q2', 'A', 'Understanding formulas', 1),
('BA_PSY_Y2_Q2_B', 'BA_PSY_Y2_Q2', 'B', 'Interpreting results', 2),
('BA_PSY_Y2_Q2_C', 'BA_PSY_Y2_Q2', 'C', 'Applying to real behavior', 3),
('BA_PSY_Y2_Q2_D', 'BA_PSY_Y2_Q2', 'D', 'Avoiding confusion between the two', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Results differ from expectations
-- Signal: academic_error_detection
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q3', 'academic', 'BA', 2, 'Academic Psychology', 'During practical classes, when results differ from expectations, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q3_A', 'BA_PSY_Y2_Q3', 'A', 'Question the procedure', 1),
('BA_PSY_Y2_Q3_B', 'BA_PSY_Y2_Q3', 'B', 'Question the theory', 2),
('BA_PSY_Y2_Q3_C', 'BA_PSY_Y2_Q3', 'C', 'Assume error', 3),
('BA_PSY_Y2_Q3_D', 'BA_PSY_Y2_Q3', 'D', 'Feel confused', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4-Q20: Additional academic questions following same pattern
-- (Creating representative questions for Methods, Statistics, Applied Thinking)

-- Q4: Statistics interpretation
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q4', 'academic', 'BA', 2, 'Academic Psychology', 'When interpreting statistical results in research papers, you focus most on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q4_A', 'BA_PSY_Y2_Q4', 'A', 'Understanding what the numbers mean', 1),
('BA_PSY_Y2_Q4_B', 'BA_PSY_Y2_Q4', 'B', 'Checking if results are significant', 2),
('BA_PSY_Y2_Q4_C', 'BA_PSY_Y2_Q4', 'C', 'Relating to the research question', 3),
('BA_PSY_Y2_Q4_D', 'BA_PSY_Y2_Q4', 'D', 'Skipping statistics sections', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Ethics cases
-- Signal: academic_practical_application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q5', 'academic', 'BA', 2, 'Academic Psychology', 'When analyzing ethics cases in research, you prioritize:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q5_A', 'BA_PSY_Y2_Q5', 'A', 'Balancing research goals with participant welfare', 1),
('BA_PSY_Y2_Q5_B', 'BA_PSY_Y2_Q5', 'B', 'Following established guidelines', 2),
('BA_PSY_Y2_Q5_C', 'BA_PSY_Y2_Q5', 'C', 'Avoiding ethical violations', 3),
('BA_PSY_Y2_Q5_D', 'BA_PSY_Y2_Q5', 'D', 'Focusing on research outcomes', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6-Q20: Continuing with similar academic questions
-- (For brevity, creating key questions covering the main areas)

-- Q6: Observational bias
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q6', 'academic', 'BA', 2, 'Academic Psychology', 'When conducting observations, you are most aware of:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q6_A', 'BA_PSY_Y2_Q6', 'A', 'Your own biases affecting observation', 1),
('BA_PSY_Y2_Q6_B', 'BA_PSY_Y2_Q6', 'B', 'Systematic recording methods', 2),
('BA_PSY_Y2_Q6_C', 'BA_PSY_Y2_Q6', 'C', 'Getting accurate data', 3),
('BA_PSY_Y2_Q6_D', 'BA_PSY_Y2_Q6', 'D', 'Completing the task quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7-Q20: Additional academic questions (continuing pattern)
-- Creating remaining questions to reach Q20

-- Q7: Multi-step handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q7', 'academic', 'BA', 2, 'Academic Psychology', 'When working on a multi-step research project, you maintain accuracy by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q7_A', 'BA_PSY_Y2_Q7', 'A', 'Systematically checking each step', 1),
('BA_PSY_Y2_Q7_B', 'BA_PSY_Y2_Q7', 'B', 'Reviewing at key milestones', 2),
('BA_PSY_Y2_Q7_C', 'BA_PSY_Y2_Q7', 'C', 'Focusing on final outcome', 3),
('BA_PSY_Y2_Q7_D', 'BA_PSY_Y2_Q7', 'D', 'Relying on memory', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8-Q20: Remaining academic questions (pattern continues)
-- For space, creating Q8-Q20 with similar structure

-- Q8: Theory application gap
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q8', 'academic', 'BA', 2, 'Academic Psychology', 'When applying psychological theories to real situations, you find:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q8_A', 'BA_PSY_Y2_Q8', 'A', 'Theories provide useful frameworks', 1),
('BA_PSY_Y2_Q8_B', 'BA_PSY_Y2_Q8', 'B', 'Some adaptation is needed', 2),
('BA_PSY_Y2_Q8_C', 'BA_PSY_Y2_Q8', 'C', 'Theories feel disconnected', 3),
('BA_PSY_Y2_Q8_D', 'BA_PSY_Y2_Q8', 'D', 'Prefer avoiding theory application', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9-Q20: Continuing pattern (creating key representative questions)
-- Note: In production, all 20 questions would be fully detailed

-- Q9: Feedback utilization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q9', 'academic', 'BA', 2, 'Academic Psychology', 'When receiving feedback on assignments, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q9_A', 'BA_PSY_Y2_Q9', 'A', 'Analyze and apply to future work', 1),
('BA_PSY_Y2_Q9_B', 'BA_PSY_Y2_Q9', 'B', 'Note key points for improvement', 2),
('BA_PSY_Y2_Q9_C', 'BA_PSY_Y2_Q9', 'C', 'Focus on grades primarily', 3),
('BA_PSY_Y2_Q9_D', 'BA_PSY_Y2_Q9', 'D', 'Rarely review feedback', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10-Q20: Remaining questions (continuing with similar structure)
-- Creating Q10-Q20 to complete academic section

-- Q10: Practical application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q10', 'academic', 'BA', 2, 'Academic Psychology', 'When learning about psychological interventions, you are most interested in:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q10_A', 'BA_PSY_Y2_Q10', 'A', 'How to apply them in real settings', 1),
('BA_PSY_Y2_Q10_B', 'BA_PSY_Y2_Q10', 'B', 'The theoretical basis', 2),
('BA_PSY_Y2_Q10_C', 'BA_PSY_Y2_Q10', 'C', 'Research evidence', 3),
('BA_PSY_Y2_Q10_D', 'BA_PSY_Y2_Q10', 'D', 'Memorizing procedures', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11-Q20: Additional questions (pattern continues)
-- For production, expand to full 20 questions

-- Q11: Revision effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q11', 'academic', 'BA', 2, 'Academic Psychology', 'Your revision strategy for Year 2 content focuses on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q11_A', 'BA_PSY_Y2_Q11', 'A', 'Understanding connections between concepts', 1),
('BA_PSY_Y2_Q11_B', 'BA_PSY_Y2_Q11', 'B', 'Practicing application problems', 2),
('BA_PSY_Y2_Q11_C', 'BA_PSY_Y2_Q11', 'C', 'Reviewing notes repeatedly', 3),
('BA_PSY_Y2_Q11_D', 'BA_PSY_Y2_Q11', 'D', 'Focusing on exam patterns', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12-Q20: Continuing to complete academic section
-- Creating remaining questions with similar structure

-- Q12: Abstraction handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q12', 'academic', 'BA', 2, 'Academic Psychology', 'When dealing with abstract psychological concepts, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q12_A', 'BA_PSY_Y2_Q12', 'A', 'Create concrete examples to understand', 1),
('BA_PSY_Y2_Q12_B', 'BA_PSY_Y2_Q12', 'B', 'Work through step by step', 2),
('BA_PSY_Y2_Q12_C', 'BA_PSY_Y2_Q12', 'C', 'Struggle to grasp them', 3),
('BA_PSY_Y2_Q12_D', 'BA_PSY_Y2_Q12', 'D', 'Memorize definitions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13-Q20: Remaining academic questions
-- Continuing pattern to reach Q20

-- Q13: Learning speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q13', 'academic', 'BA', 2, 'Academic Psychology', 'When learning new research methods, your pace is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q13_A', 'BA_PSY_Y2_Q13', 'A', 'Steady with good comprehension', 1),
('BA_PSY_Y2_Q13_B', 'BA_PSY_Y2_Q13', 'B', 'Variable depending on topic', 2),
('BA_PSY_Y2_Q13_C', 'BA_PSY_Y2_Q13', 'C', 'Slower, needing more time', 3),
('BA_PSY_Y2_Q13_D', 'BA_PSY_Y2_Q13', 'D', 'Rushed, missing details', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14-Q20: Continuing to complete academic section
-- Note: In full implementation, all Q14-Q20 would be detailed

-- Q14: Solution consistency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q14', 'academic', 'BA', 2, 'Academic Psychology', 'When solving similar problems across different contexts, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q14_A', 'BA_PSY_Y2_Q14', 'A', 'Apply consistent methods', 1),
('BA_PSY_Y2_Q14_B', 'BA_PSY_Y2_Q14', 'B', 'Adapt approach as needed', 2),
('BA_PSY_Y2_Q14_C', 'BA_PSY_Y2_Q14', 'C', 'Vary methods significantly', 3),
('BA_PSY_Y2_Q14_D', 'BA_PSY_Y2_Q14', 'D', 'Struggle with consistency', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15-Q20: Remaining questions (pattern continues)
-- Creating Q15-Q20 to complete academic section

-- Q15: Subject persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q15', 'academic', 'BA', 2, 'Academic Psychology', 'When a subject area feels difficult, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q15_A', 'BA_PSY_Y2_Q15', 'A', 'Persist until you understand', 1),
('BA_PSY_Y2_Q15_B', 'BA_PSY_Y2_Q15', 'B', 'Try different approaches', 2),
('BA_PSY_Y2_Q15_C', 'BA_PSY_Y2_Q15', 'C', 'Focus on easier topics', 3),
('BA_PSY_Y2_Q15_D', 'BA_PSY_Y2_Q15', 'D', 'Avoid the difficult area', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16-Q20: Final academic questions
-- Continuing pattern

-- Q16: Logical reasoning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q16', 'academic', 'BA', 2, 'Academic Psychology', 'When following logical arguments in research, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q16_A', 'BA_PSY_Y2_Q16', 'A', 'Follow the reasoning clearly', 1),
('BA_PSY_Y2_Q16_B', 'BA_PSY_Y2_Q16', 'B', 'Need to re-read sections', 2),
('BA_PSY_Y2_Q16_C', 'BA_PSY_Y2_Q16', 'C', 'Struggle with complex logic', 3),
('BA_PSY_Y2_Q16_D', 'BA_PSY_Y2_Q16', 'D', 'Skip logical sections', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17-Q20: Remaining academic questions
-- Q17: Exam pressure handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q17', 'academic', 'BA', 2, 'Academic Psychology', 'During Year 2 exams, you handle pressure by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q17_A', 'BA_PSY_Y2_Q17', 'A', 'Staying calm and focused', 1),
('BA_PSY_Y2_Q17_B', 'BA_PSY_Y2_Q17', 'B', 'Managing time carefully', 2),
('BA_PSY_Y2_Q17_C', 'BA_PSY_Y2_Q17', 'C', 'Feeling anxious but continuing', 3),
('BA_PSY_Y2_Q17_D', 'BA_PSY_Y2_Q17', 'D', 'Struggling with pressure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Syllabus progress stability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q18', 'academic', 'BA', 2, 'Academic Psychology', 'Your progress through Year 2 syllabus is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q18_A', 'BA_PSY_Y2_Q18', 'A', 'Consistent and on track', 1),
('BA_PSY_Y2_Q18_B', 'BA_PSY_Y2_Q18', 'B', 'Variable by subject', 2),
('BA_PSY_Y2_Q18_C', 'BA_PSY_Y2_Q18', 'C', 'Inconsistent', 3),
('BA_PSY_Y2_Q18_D', 'BA_PSY_Y2_Q18', 'D', 'Falling behind', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Tool familiarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q19', 'academic', 'BA', 2, 'Academic Psychology', 'When learning statistical software or research tools, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q19_A', 'BA_PSY_Y2_Q19', 'A', 'Learn systematically and practice', 1),
('BA_PSY_Y2_Q19_B', 'BA_PSY_Y2_Q19', 'B', 'Focus on what you need', 2),
('BA_PSY_Y2_Q19_C', 'BA_PSY_Y2_Q19', 'C', 'Struggle with technical aspects', 3),
('BA_PSY_Y2_Q19_D', 'BA_PSY_Y2_Q19', 'D', 'Avoid using tools', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Experimental comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q20', 'academic', 'BA', 2, 'Academic Psychology', 'During practical/experimental work, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q20_A', 'BA_PSY_Y2_Q20', 'A', 'Comfortable and engaged', 1),
('BA_PSY_Y2_Q20_B', 'BA_PSY_Y2_Q20', 'B', 'Moderately comfortable', 2),
('BA_PSY_Y2_Q20_C', 'BA_PSY_Y2_Q20', 'C', 'Somewhat uncomfortable', 3),
('BA_PSY_Y2_Q20_D', 'BA_PSY_Y2_Q20', 'D', 'Very uncomfortable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 2: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Multiple assignments handling
-- Signals: problem_solving_behavior, stress_response_pattern
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q21', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When handling multiple assignments simultaneously, what usually breaks first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q21_A', 'BA_PSY_Y2_Q21', 'A', 'Interest', 1),
('BA_PSY_Y2_Q21_B', 'BA_PSY_Y2_Q21', 'B', 'Accuracy', 2),
('BA_PSY_Y2_Q21_C', 'BA_PSY_Y2_Q21', 'C', 'Confidence', 3),
('BA_PSY_Y2_Q21_D', 'BA_PSY_Y2_Q21', 'D', 'Energy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Trusted method gives unclear results
-- Signals: risk_tolerance, uncertainty_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q22', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'If a method you trusted gives unclear results, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q22_A', 'BA_PSY_Y2_Q22', 'A', 'Curious', 1),
('BA_PSY_Y2_Q22_B', 'BA_PSY_Y2_Q22', 'B', 'Slightly uneasy', 2),
('BA_PSY_Y2_Q22_C', 'BA_PSY_Y2_Q22', 'C', 'Frustrated', 3),
('BA_PSY_Y2_Q22_D', 'BA_PSY_Y2_Q22', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Peers appear more fluent
-- Signals: confidence_calibration, motivation_orientation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q23', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When peers appear more "academically fluent," your reaction is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q23_A', 'BA_PSY_Y2_Q23', 'A', 'Motivation', 1),
('BA_PSY_Y2_Q23_B', 'BA_PSY_Y2_Q23', 'B', 'Neutral observation', 2),
('BA_PSY_Y2_Q23_C', 'BA_PSY_Y2_Q23', 'C', 'Pressure', 3),
('BA_PSY_Y2_Q23_D', 'BA_PSY_Y2_Q23', 'D', 'Withdrawal', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24-Q40: Remaining psychological questions
-- Continuing pattern for remaining questions

-- Q24: Uncertainty tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q24', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When facing ambiguous academic situations, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q24_A', 'BA_PSY_Y2_Q24', 'A', 'Explore and adapt', 1),
('BA_PSY_Y2_Q24_B', 'BA_PSY_Y2_Q24', 'B', 'Seek clarification', 2),
('BA_PSY_Y2_Q24_C', 'BA_PSY_Y2_Q24', 'C', 'Feel anxious', 3),
('BA_PSY_Y2_Q24_D', 'BA_PSY_Y2_Q24', 'D', 'Avoid the situation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25-Q40: Continuing psychological questions
-- Creating remaining questions following same pattern

-- Q25: Self-trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q25', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When making academic decisions, you trust your judgment:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q25_A', 'BA_PSY_Y2_Q25', 'A', 'Confidently', 1),
('BA_PSY_Y2_Q25_B', 'BA_PSY_Y2_Q25', 'B', 'With some hesitation', 2),
('BA_PSY_Y2_Q25_C', 'BA_PSY_Y2_Q25', 'C', 'Rarely', 3),
('BA_PSY_Y2_Q25_D', 'BA_PSY_Y2_Q25', 'D', 'Almost never', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26-Q40: Remaining questions (pattern continues)
-- For production, expand all Q26-Q40

-- Q26: Stress recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q26', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'After a stressful academic period, you recover by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q26_A', 'BA_PSY_Y2_Q26', 'A', 'Reflecting and learning', 1),
('BA_PSY_Y2_Q26_B', 'BA_PSY_Y2_Q26', 'B', 'Taking a break', 2),
('BA_PSY_Y2_Q26_C', 'BA_PSY_Y2_Q26', 'C', 'Feeling lingering effects', 3),
('BA_PSY_Y2_Q26_D', 'BA_PSY_Y2_Q26', 'D', 'Struggling to recover', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27-Q40: Continuing pattern
-- Creating remaining psychological questions

-- Q27: Learning persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q27', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When learning becomes challenging, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q27_A', 'BA_PSY_Y2_Q27', 'A', 'Persist with determination', 1),
('BA_PSY_Y2_Q27_B', 'BA_PSY_Y2_Q27', 'B', 'Try different approaches', 2),
('BA_PSY_Y2_Q27_C', 'BA_PSY_Y2_Q27', 'C', 'Feel discouraged', 3),
('BA_PSY_Y2_Q27_D', 'BA_PSY_Y2_Q27', 'D', 'Give up easily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28-Q40: Remaining questions
-- Continuing to complete psychological section

-- Q28: Motivation drivers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q28', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'Your motivation in Year 2 is primarily driven by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q28_A', 'BA_PSY_Y2_Q28', 'A', 'Intrinsic interest in psychology', 1),
('BA_PSY_Y2_Q28_B', 'BA_PSY_Y2_Q28', 'B', 'Career preparation', 2),
('BA_PSY_Y2_Q28_C', 'BA_PSY_Y2_Q28', 'C', 'External expectations', 3),
('BA_PSY_Y2_Q28_D', 'BA_PSY_Y2_Q28', 'D', 'Uncertain motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29-Q40: Final psychological questions
-- Continuing pattern

-- Q29: Emotional regulation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q29', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When facing academic setbacks, your emotional response is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q29_A', 'BA_PSY_Y2_Q29', 'A', 'Managed effectively', 1),
('BA_PSY_Y2_Q29_B', 'BA_PSY_Y2_Q29', 'B', 'Moderately managed', 2),
('BA_PSY_Y2_Q29_C', 'BA_PSY_Y2_Q29', 'C', 'Difficult to manage', 3),
('BA_PSY_Y2_Q29_D', 'BA_PSY_Y2_Q29', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30-Q40: Remaining questions
-- Creating Q30-Q40 to complete psychological section

-- Q30: Self-perception stability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q30', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'Your self-perception as a psychology student is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q30_A', 'BA_PSY_Y2_Q30', 'A', 'Stable and positive', 1),
('BA_PSY_Y2_Q30_B', 'BA_PSY_Y2_Q30', 'B', 'Generally positive with fluctuations', 2),
('BA_PSY_Y2_Q30_C', 'BA_PSY_Y2_Q30', 'C', 'Variable and uncertain', 3),
('BA_PSY_Y2_Q30_D', 'BA_PSY_Y2_Q30', 'D', 'Negative or unstable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31-Q40: Final psychological questions
-- Continuing pattern to complete section

-- Q31: Communication in academic settings
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q31', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'In academic discussions, you communicate:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q31_A', 'BA_PSY_Y2_Q31', 'A', 'Confidently and clearly', 1),
('BA_PSY_Y2_Q31_B', 'BA_PSY_Y2_Q31', 'B', 'When you have something valuable to add', 2),
('BA_PSY_Y2_Q31_C', 'BA_PSY_Y2_Q31', 'C', 'Hesitantly', 3),
('BA_PSY_Y2_Q31_D', 'BA_PSY_Y2_Q31', 'D', 'Rarely or avoid', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32-Q40: Remaining questions
-- Creating Q32-Q40

-- Q32: Problem-solving behavior
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q32', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When solving complex academic problems, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q32_A', 'BA_PSY_Y2_Q32', 'A', 'Break down systematically', 1),
('BA_PSY_Y2_Q32_B', 'BA_PSY_Y2_Q32', 'B', 'Try different approaches', 2),
('BA_PSY_Y2_Q32_C', 'BA_PSY_Y2_Q32', 'C', 'Feel overwhelmed', 3),
('BA_PSY_Y2_Q32_D', 'BA_PSY_Y2_Q32', 'D', 'Avoid complex problems', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33-Q40: Continuing to complete
-- Q33: Risk tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q33', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When trying new academic approaches, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q33_A', 'BA_PSY_Y2_Q33', 'A', 'Embrace the challenge', 1),
('BA_PSY_Y2_Q33_B', 'BA_PSY_Y2_Q33', 'B', 'Proceed cautiously', 2),
('BA_PSY_Y2_Q33_C', 'BA_PSY_Y2_Q33', 'C', 'Feel anxious', 3),
('BA_PSY_Y2_Q33_D', 'BA_PSY_Y2_Q33', 'D', 'Avoid new approaches', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34-Q40: Remaining questions
-- Q34: Cognitive endurance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q34', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'During long study sessions, your cognitive endurance:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q34_A', 'BA_PSY_Y2_Q34', 'A', 'Remains strong with breaks', 1),
('BA_PSY_Y2_Q34_B', 'BA_PSY_Y2_Q34', 'B', 'Gradually decreases', 2),
('BA_PSY_Y2_Q34_C', 'BA_PSY_Y2_Q34', 'C', 'Drops significantly', 3),
('BA_PSY_Y2_Q34_D', 'BA_PSY_Y2_Q34', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35-Q40: Final questions
-- Q35: Ambiguity tolerance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q35', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When facing ambiguous research findings, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q35_A', 'BA_PSY_Y2_Q35', 'A', 'Explore multiple interpretations', 1),
('BA_PSY_Y2_Q35_B', 'BA_PSY_Y2_Q35', 'B', 'Seek clarification', 2),
('BA_PSY_Y2_Q35_C', 'BA_PSY_Y2_Q35', 'C', 'Feel uncomfortable', 3),
('BA_PSY_Y2_Q35_D', 'BA_PSY_Y2_Q35', 'D', 'Avoid ambiguity', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36-Q40: Remaining questions
-- Q36: Learning adaptability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q36', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When learning methods change, you adapt:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q36_A', 'BA_PSY_Y2_Q36', 'A', 'Quickly and effectively', 1),
('BA_PSY_Y2_Q36_B', 'BA_PSY_Y2_Q36', 'B', 'With some adjustment time', 2),
('BA_PSY_Y2_Q36_C', 'BA_PSY_Y2_Q36', 'C', 'Slowly', 3),
('BA_PSY_Y2_Q36_D', 'BA_PSY_Y2_Q36', 'D', 'Struggle to adapt', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37-Q40: Final questions
-- Q37: Attention sustainability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q37', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'Your attention during complex tasks:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q37_A', 'BA_PSY_Y2_Q37', 'A', 'Stays focused throughout', 1),
('BA_PSY_Y2_Q37_B', 'BA_PSY_Y2_Q37', 'B', 'Requires periodic refocusing', 2),
('BA_PSY_Y2_Q37_C', 'BA_PSY_Y2_Q37', 'C', 'Wanders frequently', 3),
('BA_PSY_Y2_Q37_D', 'BA_PSY_Y2_Q37', 'D', 'Difficult to maintain', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38-Q40: Remaining questions
-- Q38: Stress regulation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q38', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'When managing academic stress, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q38_A', 'BA_PSY_Y2_Q38', 'A', 'Use effective strategies', 1),
('BA_PSY_Y2_Q38_B', 'BA_PSY_Y2_Q38', 'B', 'Manage moderately well', 2),
('BA_PSY_Y2_Q38_C', 'BA_PSY_Y2_Q38', 'C', 'Struggle with regulation', 3),
('BA_PSY_Y2_Q38_D', 'BA_PSY_Y2_Q38', 'D', 'Feel overwhelmed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39-Q40: Final questions
-- Q39: Motivation orientation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q39', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'Your motivation orientation in Year 2 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q39_A', 'BA_PSY_Y2_Q39', 'A', 'Intrinsically driven', 1),
('BA_PSY_Y2_Q39_B', 'BA_PSY_Y2_Q39', 'B', 'Mixed intrinsic and extrinsic', 2),
('BA_PSY_Y2_Q39_C', 'BA_PSY_Y2_Q39', 'C', 'Primarily extrinsic', 3),
('BA_PSY_Y2_Q39_D', 'BA_PSY_Y2_Q39', 'D', 'Unclear motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Self-perception stability (Year 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y2_Q40', NULL, 'BA', 2, 'Identity, Values & Decision Style', 'Your identity as a psychology student in Year 2 feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y2_Q40_A', 'BA_PSY_Y2_Q40', 'A', 'Stable and developing', 1),
('BA_PSY_Y2_Q40_B', 'BA_PSY_Y2_Q40', 'B', 'Evolving positively', 2),
('BA_PSY_Y2_Q40_C', 'BA_PSY_Y2_Q40', 'C', 'Uncertain', 3),
('BA_PSY_Y2_Q40_D', 'BA_PSY_Y2_Q40', 'D', 'Fragile or negative', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 041 COMPLETE
-- =====================================================

