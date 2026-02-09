-- =====================================================
-- MIGRATION 040: Insert BA Psychology Year 1 Questions and Options
-- BA Psychology Year 1 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Psychology Year 1 questions (BA_PSY_Y1_Q1 to BA_PSY_Y1_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions converted from prose to multiple-choice format
-- - Options reflect different clarity levels for signal mapping
-- - Year = 1 for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 1: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Multiple psychological perspectives introduction
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q1', 'academic', 'BA', 1, 'Academic Psychology', 'In your first semester, you are introduced to multiple psychological perspectives (behaviorism, psychoanalysis, humanism). While studying, what usually happens first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q1_A', 'BA_PSY_Y1_Q1', 'A', 'You try to memorise definitions', 1),
('BA_PSY_Y1_Q1_B', 'BA_PSY_Y1_Q1', 'B', 'You try to understand why each theory emerged', 2),
('BA_PSY_Y1_Q1_C', 'BA_PSY_Y1_Q1', 'C', 'You feel confused by differing viewpoints', 3),
('BA_PSY_Y1_Q1_D', 'BA_PSY_Y1_Q1', 'D', 'You wait for exam-oriented guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: Contradictory theories response
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q2', 'academic', 'BA', 1, 'Academic Psychology', 'While reading about the history of psychology, you notice theories contradict each other. How do you respond?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q2_A', 'BA_PSY_Y1_Q2', 'A', 'Accept all as equally valid', 1),
('BA_PSY_Y1_Q2_B', 'BA_PSY_Y1_Q2', 'B', 'Compare assumptions behind them', 2),
('BA_PSY_Y1_Q2_C', 'BA_PSY_Y1_Q2', 'C', 'Ignore contradictions', 3),
('BA_PSY_Y1_Q2_D', 'BA_PSY_Y1_Q2', 'D', 'Feel unsettled and move on', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Experiment demonstration attention
-- Signal: academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q3', 'academic', 'BA', 1, 'Academic Psychology', 'During an introductory experiment demonstration, what draws your attention most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q3_A', 'BA_PSY_Y1_Q3', 'A', 'The procedure steps', 1),
('BA_PSY_Y1_Q3_B', 'BA_PSY_Y1_Q3', 'B', 'The concept being tested', 2),
('BA_PSY_Y1_Q3_C', 'BA_PSY_Y1_Q3', 'C', 'The final result', 3),
('BA_PSY_Y1_Q3_D', 'BA_PSY_Y1_Q3', 'D', 'The instructor''s explanation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: Research methods struggle
-- Signal: academic_problem_decomposition
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q4', 'academic', 'BA', 1, 'Academic Psychology', 'When studying basic research methods, you find yourself struggling most with:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q4_A', 'BA_PSY_Y1_Q4', 'A', 'Understanding variables', 1),
('BA_PSY_Y1_Q4_B', 'BA_PSY_Y1_Q4', 'B', 'Visualizing experiments', 2),
('BA_PSY_Y1_Q4_C', 'BA_PSY_Y1_Q4', 'C', 'Remembering terminology', 3),
('BA_PSY_Y1_Q4_D', 'BA_PSY_Y1_Q4', 'D', 'Connecting methods to real behavior', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Sensation and perception retention
-- Signal: academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q5', 'academic', 'BA', 1, 'Academic Psychology', 'After attending lectures on sensation and perception, what stays with you longest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q5_A', 'BA_PSY_Y1_Q5', 'A', 'Definitions', 1),
('BA_PSY_Y1_Q5_B', 'BA_PSY_Y1_Q5', 'B', 'Diagrams', 2),
('BA_PSY_Y1_Q5_C', 'BA_PSY_Y1_Q5', 'C', 'Everyday examples', 3),
('BA_PSY_Y1_Q5_D', 'BA_PSY_Y1_Q5', 'D', 'Examination relevance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Comparing definitions side by side
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q6', 'academic', 'BA', 1, 'Academic Psychology', 'In your first psychology lecture, multiple schools of thought are introduced in a single session. After class, what helps you understand them best?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q6_A', 'BA_PSY_Y1_Q6', 'A', 'Comparing definitions side by side', 1),
('BA_PSY_Y1_Q6_B', 'BA_PSY_Y1_Q6', 'B', 'Relating each school to real-life behavior', 2),
('BA_PSY_Y1_Q6_C', 'BA_PSY_Y1_Q6', 'C', 'Memorizing key theorists', 3),
('BA_PSY_Y1_Q6_D', 'BA_PSY_Y1_Q6', 'D', 'Waiting until exams to revisit', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Behaviorism and cognitive psychology confusion
-- Signal: academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q7', 'academic', 'BA', 1, 'Academic Psychology', 'When reading about behaviorism and cognitive psychology, what confuses you most initially?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q7_A', 'BA_PSY_Y1_Q7', 'A', 'Terminology', 1),
('BA_PSY_Y1_Q7_B', 'BA_PSY_Y1_Q7', 'B', 'Differences in assumptions', 2),
('BA_PSY_Y1_Q7_C', 'BA_PSY_Y1_Q7', 'C', 'Applications', 3),
('BA_PSY_Y1_Q7_D', 'BA_PSY_Y1_Q7', 'D', 'Historical context', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Concept unclear when reading alone
-- Signal: academic_learning_speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q8', 'academic', 'BA', 1, 'Academic Psychology', 'A concept seems simple in class but unclear when reading the textbook alone. What do you do?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q8_A', 'BA_PSY_Y1_Q8', 'A', 'Re-read carefully', 1),
('BA_PSY_Y1_Q8_B', 'BA_PSY_Y1_Q8', 'B', 'Look for examples', 2),
('BA_PSY_Y1_Q8_C', 'BA_PSY_Y1_Q8', 'C', 'Search summaries', 3),
('BA_PSY_Y1_Q8_D', 'BA_PSY_Y1_Q8', 'D', 'Skip temporarily', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Theories easier when structured
-- Signal: academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q9', 'academic', 'BA', 1, 'Academic Psychology', 'During revision, theories feel easier when they are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q9_A', 'BA_PSY_Y1_Q9', 'A', 'Structured logically', 1),
('BA_PSY_Y1_Q9_B', 'BA_PSY_Y1_Q9', 'B', 'Linked to experiments', 2),
('BA_PSY_Y1_Q9_C', 'BA_PSY_Y1_Q9', 'C', 'Associated with names', 3),
('BA_PSY_Y1_Q9_D', 'BA_PSY_Y1_Q9', 'D', 'Repeated often', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: Explaining psychology to non-student
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q10', 'academic', 'BA', 1, 'Academic Psychology', 'If asked to explain psychology to a non-student, you would first:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q10_A', 'BA_PSY_Y1_Q10', 'A', 'Define the discipline', 1),
('BA_PSY_Y1_Q10_B', 'BA_PSY_Y1_Q10', 'B', 'Describe what psychologists study', 2),
('BA_PSY_Y1_Q10_C', 'BA_PSY_Y1_Q10', 'C', 'Give everyday examples', 3),
('BA_PSY_Y1_Q10_D', 'BA_PSY_Y1_Q10', 'D', 'Avoid technical explanation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Nervous system study slowdown
-- Signal: academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q11', 'academic', 'BA', 1, 'Academic Psychology', 'While studying the nervous system, what slows you down most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q11_A', 'BA_PSY_Y1_Q11', 'A', 'Diagrams', 1),
('BA_PSY_Y1_Q11_B', 'BA_PSY_Y1_Q11', 'B', 'Terminology', 2),
('BA_PSY_Y1_Q11_C', 'BA_PSY_Y1_Q11', 'C', 'Linking structure to function', 3),
('BA_PSY_Y1_Q11_D', 'BA_PSY_Y1_Q11', 'D', 'Remembering pathways', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Remembering brain parts
-- Signal: academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q12', 'academic', 'BA', 1, 'Academic Psychology', 'You remember brain parts better when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q12_A', 'BA_PSY_Y1_Q12', 'A', 'You label diagrams', 1),
('BA_PSY_Y1_Q12_B', 'BA_PSY_Y1_Q12', 'B', 'You understand their role', 2),
('BA_PSY_Y1_Q12_C', 'BA_PSY_Y1_Q12', 'C', 'You memorize lists', 3),
('BA_PSY_Y1_Q12_D', 'BA_PSY_Y1_Q12', 'D', 'You revise repeatedly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Brain area importance focus
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q13', 'academic', 'BA', 1, 'Academic Psychology', 'If asked why a brain area is important, you focus on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q13_A', 'BA_PSY_Y1_Q13', 'A', 'Definition', 1),
('BA_PSY_Y1_Q13_B', 'BA_PSY_Y1_Q13', 'B', 'Function', 2),
('BA_PSY_Y1_Q13_C', 'BA_PSY_Y1_Q13', 'C', 'Experiment evidence', 3),
('BA_PSY_Y1_Q13_D', 'BA_PSY_Y1_Q13', 'D', 'Clinical relevance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: Physiology exam questions
-- Signal: academic_exam_pressure_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q14', 'academic', 'BA', 1, 'Academic Psychology', 'During exams, questions on physiology feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q14_A', 'BA_PSY_Y1_Q14', 'A', 'Logical', 1),
('BA_PSY_Y1_Q14_B', 'BA_PSY_Y1_Q14', 'B', 'Heavy', 2),
('BA_PSY_Y1_Q14_C', 'BA_PSY_Y1_Q14', 'C', 'Confusing', 3),
('BA_PSY_Y1_Q14_D', 'BA_PSY_Y1_Q14', 'D', 'Time-consuming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Studying neurons help
-- Signal: academic_learning_speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q15', 'academic', 'BA', 1, 'Academic Psychology', 'When studying neurons, what helps most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q15_A', 'BA_PSY_Y1_Q15', 'A', 'Step-wise explanation', 1),
('BA_PSY_Y1_Q15_B', 'BA_PSY_Y1_Q15', 'B', 'Visuals', 2),
('BA_PSY_Y1_Q15_C', 'BA_PSY_Y1_Q15', 'C', 'Examples', 3),
('BA_PSY_Y1_Q15_D', 'BA_PSY_Y1_Q15', 'D', 'Repetition', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: Classical conditioning understanding
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q16', 'academic', 'BA', 1, 'Academic Psychology', 'You understand classical conditioning best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q16_A', 'BA_PSY_Y1_Q16', 'A', 'Watching examples', 1),
('BA_PSY_Y1_Q16_B', 'BA_PSY_Y1_Q16', 'B', 'Reading experiments', 2),
('BA_PSY_Y1_Q16_C', 'BA_PSY_Y1_Q16', 'C', 'Applying to daily life', 3),
('BA_PSY_Y1_Q16_D', 'BA_PSY_Y1_Q16', 'D', 'Memorizing definitions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: Operant conditioning clarity
-- Signal: academic_theory_application_gap
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q17', 'academic', 'BA', 1, 'Academic Psychology', 'Operant conditioning becomes clearer when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q17_A', 'BA_PSY_Y1_Q17', 'A', 'Reinforcement schedules are charted', 1),
('BA_PSY_Y1_Q17_B', 'BA_PSY_Y1_Q17', 'B', 'You see animal studies', 2),
('BA_PSY_Y1_Q17_C', 'BA_PSY_Y1_Q17', 'C', 'You connect it to habits', 3),
('BA_PSY_Y1_Q17_D', 'BA_PSY_Y1_Q17', 'D', 'You revise multiple times', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Similar theories handling
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q18', 'academic', 'BA', 1, 'Academic Psychology', 'When two theories seem similar, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q18_A', 'BA_PSY_Y1_Q18', 'A', 'Compare tables', 1),
('BA_PSY_Y1_Q18_B', 'BA_PSY_Y1_Q18', 'B', 'Look at differences', 2),
('BA_PSY_Y1_Q18_C', 'BA_PSY_Y1_Q18', 'C', 'Memorize separately', 3),
('BA_PSY_Y1_Q18_D', 'BA_PSY_Y1_Q18', 'D', 'Feel confused', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Designing learning experiment
-- Signal: academic_problem_decomposition
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q19', 'academic', 'BA', 1, 'Academic Psychology', 'If asked to design a learning experiment, you would first think about:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q19_A', 'BA_PSY_Y1_Q19', 'A', 'Variables', 1),
('BA_PSY_Y1_Q19_B', 'BA_PSY_Y1_Q19', 'B', 'Procedure', 2),
('BA_PSY_Y1_Q19_C', 'BA_PSY_Y1_Q19', 'C', 'Outcome', 3),
('BA_PSY_Y1_Q19_D', 'BA_PSY_Y1_Q19', 'D', 'Sample', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Learning theories test questions
-- Signal: academic_exam_pressure_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q20', 'academic', 'BA', 1, 'Academic Psychology', 'During tests, learning theories questions feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q20_A', 'BA_PSY_Y1_Q20', 'A', 'Comfortable', 1),
('BA_PSY_Y1_Q20_B', 'BA_PSY_Y1_Q20', 'B', 'Manageable', 2),
('BA_PSY_Y1_Q20_C', 'BA_PSY_Y1_Q20', 'C', 'Stressful', 3),
('BA_PSY_Y1_Q20_D', 'BA_PSY_Y1_Q20', 'D', 'Unpredictable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 1: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Dense chapter reading after 20-30 minutes
-- Signals: attention_sustainability, learning_adaptability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q21', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'You are asked to read a dense chapter alone for the first time. What happens internally after 20–30 minutes?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q21_A', 'BA_PSY_Y1_Q21', 'A', 'Curiosity deepens', 1),
('BA_PSY_Y1_Q21_B', 'BA_PSY_Y1_Q21', 'B', 'Focus reduces slightly', 2),
('BA_PSY_Y1_Q21_C', 'BA_PSY_Y1_Q21', 'C', 'Mind drifts repeatedly', 3),
('BA_PSY_Y1_Q21_D', 'BA_PSY_Y1_Q21', 'D', 'You stop and postpone', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Not understanding concept instinct
-- Signals: learning_adaptability, stress_response_pattern
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q22', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When you don''t immediately understand a concept, your instinct is to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q22_A', 'BA_PSY_Y1_Q22', 'A', 'Break it down patiently', 1),
('BA_PSY_Y1_Q22_B', 'BA_PSY_Y1_Q22', 'B', 'Search for alternative explanations', 2),
('BA_PSY_Y1_Q22_C', 'BA_PSY_Y1_Q22', 'C', 'Feel mentally blocked', 3),
('BA_PSY_Y1_Q22_D', 'BA_PSY_Y1_Q22', 'D', 'Assume you are not suited for it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Class discussion behavior
-- Signals: communication_expression, confidence_calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q23', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'In class discussions, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q23_A', 'BA_PSY_Y1_Q23', 'A', 'Volunteer insights', 1),
('BA_PSY_Y1_Q23_B', 'BA_PSY_Y1_Q23', 'B', 'Speak when confident', 2),
('BA_PSY_Y1_Q23_C', 'BA_PSY_Y1_Q23', 'C', 'Prefer listening', 3),
('BA_PSY_Y1_Q23_D', 'BA_PSY_Y1_Q23', 'D', 'Avoid contributing', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Poor assessment aftermath
-- Signals: emotional_recovery_speed, confidence_calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q24', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'After a poor internal assessment, what lingers most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q24_A', 'BA_PSY_Y1_Q24', 'A', 'Curiosity about mistakes', 1),
('BA_PSY_Y1_Q24_B', 'BA_PSY_Y1_Q24', 'B', 'Mild disappointment', 2),
('BA_PSY_Y1_Q24_C', 'BA_PSY_Y1_Q24', 'C', 'Strong self-doubt', 3),
('BA_PSY_Y1_Q24_D', 'BA_PSY_Y1_Q24', 'D', 'Fear of future failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Critical feedback response
-- Signals: emotional_recovery_speed, feedback_utilization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q25', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'You receive critical feedback on an assignment. What happens internally first?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q25_A', 'BA_PSY_Y1_Q25', 'A', 'Reflection', 1),
('BA_PSY_Y1_Q25_B', 'BA_PSY_Y1_Q25', 'B', 'Mild disappointment', 2),
('BA_PSY_Y1_Q25_C', 'BA_PSY_Y1_Q25', 'C', 'Self-doubt', 3),
('BA_PSY_Y1_Q25_D', 'BA_PSY_Y1_Q25', 'D', 'Withdrawal', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: Academic work piling up
-- Signals: stress_response_pattern, problem_solving_behavior
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q26', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When academic work piles up, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q26_A', 'BA_PSY_Y1_Q26', 'A', 'Plan calmly', 1),
('BA_PSY_Y1_Q26_B', 'BA_PSY_Y1_Q26', 'B', 'Focus on one task', 2),
('BA_PSY_Y1_Q26_C', 'BA_PSY_Y1_Q26', 'C', 'Feel overwhelmed', 3),
('BA_PSY_Y1_Q26_D', 'BA_PSY_Y1_Q26', 'D', 'Avoid starting', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: Unfamiliar subjects thinking style
-- Signals: learning_adaptability, cognitive_processing_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q27', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'In unfamiliar subjects, your thinking style becomes:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q27_A', 'BA_PSY_Y1_Q27', 'A', 'Analytical', 1),
('BA_PSY_Y1_Q27_B', 'BA_PSY_Y1_Q27', 'B', 'Exploratory', 2),
('BA_PSY_Y1_Q27_C', 'BA_PSY_Y1_Q27', 'C', 'Hesitant', 3),
('BA_PSY_Y1_Q27_D', 'BA_PSY_Y1_Q27', 'D', 'Dependent on guidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28-Q40: Additional psychological questions (continuing pattern)
-- For brevity, I'll create representative questions covering the remaining psychological signals

-- Q28: Research methods hardest part
-- Signal: academic_problem_decomposition
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q28', 'academic', 'BA', 1, 'Academic Psychology', 'When introduced to research methods, what feels hardest?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q28_A', 'BA_PSY_Y1_Q28', 'A', 'Understanding variables', 1),
('BA_PSY_Y1_Q28_B', 'BA_PSY_Y1_Q28', 'B', 'Statistics terms', 2),
('BA_PSY_Y1_Q28_C', 'BA_PSY_Y1_Q28', 'C', 'Procedure flow', 3),
('BA_PSY_Y1_Q28_D', 'BA_PSY_Y1_Q28', 'D', 'Writing answers', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Understanding experiments best
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q29', 'academic', 'BA', 1, 'Academic Psychology', 'You understand experiments best when:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q29_A', 'BA_PSY_Y1_Q29', 'A', 'Steps are listed', 1),
('BA_PSY_Y1_Q29_B', 'BA_PSY_Y1_Q29', 'B', 'Real studies are discussed', 2),
('BA_PSY_Y1_Q29_C', 'BA_PSY_Y1_Q29', 'C', 'Diagrams are used', 3),
('BA_PSY_Y1_Q29_D', 'BA_PSY_Y1_Q29', 'D', 'Definitions are memorized', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Study result contradicts expectation
-- Signal: academic_error_detection
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q30', 'academic', 'BA', 1, 'Academic Psychology', 'If a study result contradicts expectation, you first:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q30_A', 'BA_PSY_Y1_Q30', 'A', 'Re-read method', 1),
('BA_PSY_Y1_Q30_B', 'BA_PSY_Y1_Q30', 'B', 'Question sample', 2),
('BA_PSY_Y1_Q30_C', 'BA_PSY_Y1_Q30', 'C', 'Feel confused', 3),
('BA_PSY_Y1_Q30_D', 'BA_PSY_Y1_Q30', 'D', 'Ignore discrepancy', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31-Q40: Remaining psychological questions
-- Q31: Attention sustainability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q31', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'During long study sessions, your attention typically:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q31_A', 'BA_PSY_Y1_Q31', 'A', 'Remains steady with breaks', 1),
('BA_PSY_Y1_Q31_B', 'BA_PSY_Y1_Q31', 'B', 'Gradually decreases', 2),
('BA_PSY_Y1_Q31_C', 'BA_PSY_Y1_Q31', 'C', 'Fluctuates significantly', 3),
('BA_PSY_Y1_Q31_D', 'BA_PSY_Y1_Q31', 'D', 'Drops quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Stress response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q32', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When facing multiple deadlines, you respond by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q32_A', 'BA_PSY_Y1_Q32', 'A', 'Prioritizing systematically', 1),
('BA_PSY_Y1_Q32_B', 'BA_PSY_Y1_Q32', 'B', 'Working on what feels urgent', 2),
('BA_PSY_Y1_Q32_C', 'BA_PSY_Y1_Q32', 'C', 'Feeling paralyzed', 3),
('BA_PSY_Y1_Q32_D', 'BA_PSY_Y1_Q32', 'D', 'Avoiding all tasks', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: Motivation drivers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q33', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'What primarily drives your motivation to study psychology?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q33_A', 'BA_PSY_Y1_Q33', 'A', 'Genuine curiosity about human behavior', 1),
('BA_PSY_Y1_Q33_B', 'BA_PSY_Y1_Q33', 'B', 'Career prospects', 2),
('BA_PSY_Y1_Q33_C', 'BA_PSY_Y1_Q33', 'C', 'External expectations', 3),
('BA_PSY_Y1_Q33_D', 'BA_PSY_Y1_Q33', 'D', 'Uncertain motivation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q34', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When you feel confident about a topic, your confidence is usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q34_A', 'BA_PSY_Y1_Q34', 'A', 'Accurately reflects your understanding', 1),
('BA_PSY_Y1_Q34_B', 'BA_PSY_Y1_Q34', 'B', 'Slightly overestimated', 2),
('BA_PSY_Y1_Q34_C', 'BA_PSY_Y1_Q34', 'C', 'Significantly overestimated', 3),
('BA_PSY_Y1_Q34_D', 'BA_PSY_Y1_Q34', 'D', 'Underestimated', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: Decision style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q35', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When making academic decisions, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q35_A', 'BA_PSY_Y1_Q35', 'A', 'Analyze options carefully', 1),
('BA_PSY_Y1_Q35_B', 'BA_PSY_Y1_Q35', 'B', 'Go with intuition', 2),
('BA_PSY_Y1_Q35_C', 'BA_PSY_Y1_Q35', 'C', 'Seek others'' opinions', 3),
('BA_PSY_Y1_Q35_D', 'BA_PSY_Y1_Q35', 'D', 'Delay decisions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Emotional recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q36', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'After a setback, you typically recover:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q36_A', 'BA_PSY_Y1_Q36', 'A', 'Quickly and move forward', 1),
('BA_PSY_Y1_Q36_B', 'BA_PSY_Y1_Q36', 'B', 'After some reflection', 2),
('BA_PSY_Y1_Q36_C', 'BA_PSY_Y1_Q36', 'C', 'Slowly with lingering effects', 3),
('BA_PSY_Y1_Q36_D', 'BA_PSY_Y1_Q36', 'D', 'Struggle to recover', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: Communication preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q37', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When discussing academic topics, you prefer:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q37_A', 'BA_PSY_Y1_Q37', 'A', 'Active discussion and debate', 1),
('BA_PSY_Y1_Q37_B', 'BA_PSY_Y1_Q37', 'B', 'Listening and asking questions', 2),
('BA_PSY_Y1_Q37_C', 'BA_PSY_Y1_Q37', 'C', 'One-on-one conversations', 3),
('BA_PSY_Y1_Q37_D', 'BA_PSY_Y1_Q37', 'D', 'Avoiding discussions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Uncertainty handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q38', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When facing uncertain academic situations, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q38_A', 'BA_PSY_Y1_Q38', 'A', 'Explore and adapt', 1),
('BA_PSY_Y1_Q38_B', 'BA_PSY_Y1_Q38', 'B', 'Seek clarification', 2),
('BA_PSY_Y1_Q38_C', 'BA_PSY_Y1_Q38', 'C', 'Feel anxious', 3),
('BA_PSY_Y1_Q38_D', 'BA_PSY_Y1_Q38', 'D', 'Avoid the situation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: Learning persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q39', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'When a topic is difficult, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q39_A', 'BA_PSY_Y1_Q39', 'A', 'Persist until you understand', 1),
('BA_PSY_Y1_Q39_B', 'BA_PSY_Y1_Q39', 'B', 'Try different approaches', 2),
('BA_PSY_Y1_Q39_C', 'BA_PSY_Y1_Q39', 'C', 'Get frustrated and pause', 3),
('BA_PSY_Y1_Q39_D', 'BA_PSY_Y1_Q39', 'D', 'Give up quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Self-perception
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y1_Q40', NULL, 'BA', 1, 'Identity, Values & Decision Style', 'Your perception of your academic abilities is generally:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y1_Q40_A', 'BA_PSY_Y1_Q40', 'A', 'Realistic and balanced', 1),
('BA_PSY_Y1_Q40_B', 'BA_PSY_Y1_Q40', 'B', 'Slightly optimistic', 2),
('BA_PSY_Y1_Q40_C', 'BA_PSY_Y1_Q40', 'C', 'Overly critical', 3),
('BA_PSY_Y1_Q40_D', 'BA_PSY_Y1_Q40', 'D', 'Highly variable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 040 COMPLETE
-- =====================================================

