-- =====================================================
-- MIGRATION 043: Insert BA Psychology Year 4 Questions and Options
-- BA Psychology Year 4 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Psychology Year 4 questions (BA_PSY_Y4_Q1 to BA_PSY_Y4_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions focus on Execution, Readiness, Transition to Practice or Higher Study
-- - Options reflect different clarity levels for signal mapping
-- - Year = 4 for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 4: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Viva or final presentations challenge
-- Signal: academic_exam_pressure_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q1', 'academic', 'BA', 4, 'Academic Psychology', 'When preparing for viva or final presentations, what challenges you most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q1_A', 'BA_PSY_Y4_Q1', 'A', 'Structuring explanations', 1),
('BA_PSY_Y4_Q1_B', 'BA_PSY_Y4_Q1', 'B', 'Answering follow-up questions', 2),
('BA_PSY_Y4_Q1_C', 'BA_PSY_Y4_Q1', 'C', 'Managing anxiety', 3),
('BA_PSY_Y4_Q1_D', 'BA_PSY_Y4_Q1', 'D', 'Recalling evidence', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: Revisiting earlier subjects
-- Signal: academic_syllabus_progress_stability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q2', 'academic', 'BA', 4, 'Academic Psychology', 'While revisiting earlier subjects, you notice that:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q2_A', 'BA_PSY_Y4_Q2', 'A', 'Concepts integrate better', 1),
('BA_PSY_Y4_Q2_B', 'BA_PSY_Y4_Q2', 'B', 'Some areas feel fragile', 2),
('BA_PSY_Y4_Q2_C', 'BA_PSY_Y4_Q2', 'C', 'Memory feels inconsistent', 3),
('BA_PSY_Y4_Q2_D', 'BA_PSY_Y4_Q2', 'D', 'Confidence fluctuates', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3-Q20: Additional academic questions
-- Creating key questions covering Year 4 academic focus

-- Q3: Applied case formulation
-- Signal: academic_practical_application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q3', 'academic', 'BA', 4, 'Academic Psychology', 'When formulating cases, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q3_A', 'BA_PSY_Y4_Q3', 'A', 'Apply knowledge systematically', 1),
('BA_PSY_Y4_Q3_B', 'BA_PSY_Y4_Q3', 'B', 'Apply with some guidance', 2),
('BA_PSY_Y4_Q3_C', 'BA_PSY_Y4_Q3', 'C', 'Struggle with formulation', 3),
('BA_PSY_Y4_Q3_D', 'BA_PSY_Y4_Q3', 'D', 'Avoid case formulation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4-Q20: Continuing academic questions
-- Q4: Ethics dilemmas
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q4', 'academic', 'BA', 4, 'Academic Psychology', 'When facing ethics dilemmas, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q4_A', 'BA_PSY_Y4_Q4', 'A', 'Analyze systematically', 1),
('BA_PSY_Y4_Q4_B', 'BA_PSY_Y4_Q4', 'B', 'Consider multiple perspectives', 2),
('BA_PSY_Y4_Q4_C', 'BA_PSY_Y4_Q4', 'C', 'Feel uncertain', 3),
('BA_PSY_Y4_Q4_D', 'BA_PSY_Y4_Q4', 'D', 'Avoid ethical thinking', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5-Q20: Remaining academic questions
-- Q5: Intervention planning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q5', 'academic', 'BA', 4, 'Academic Psychology', 'When planning interventions, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q5_A', 'BA_PSY_Y4_Q5', 'A', 'Plan systematically and effectively', 1),
('BA_PSY_Y4_Q5_B', 'BA_PSY_Y4_Q5', 'B', 'Plan with some uncertainty', 2),
('BA_PSY_Y4_Q5_C', 'BA_PSY_Y4_Q5', 'C', 'Struggle with planning', 3),
('BA_PSY_Y4_Q5_D', 'BA_PSY_Y4_Q5', 'D', 'Avoid intervention planning', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6-Q20: Continuing pattern
-- Q6: Research defense
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q6', 'academic', 'BA', 4, 'Academic Psychology', 'When defending research, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q6_A', 'BA_PSY_Y4_Q6', 'A', 'Defend confidently and clearly', 1),
('BA_PSY_Y4_Q6_B', 'BA_PSY_Y4_Q6', 'B', 'Defend with some hesitation', 2),
('BA_PSY_Y4_Q6_C', 'BA_PSY_Y4_Q6', 'C', 'Struggle with defense', 3),
('BA_PSY_Y4_Q6_D', 'BA_PSY_Y4_Q6', 'D', 'Avoid defending', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7-Q20: Remaining academic questions
-- Q7: Applied internships
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q7', 'academic', 'BA', 4, 'Academic Psychology', 'During applied internships, you apply knowledge:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q7_A', 'BA_PSY_Y4_Q7', 'A', 'Effectively and adaptively', 1),
('BA_PSY_Y4_Q7_B', 'BA_PSY_Y4_Q7', 'B', 'With some support', 2),
('BA_PSY_Y4_Q7_C', 'BA_PSY_Y4_Q7', 'C', 'With difficulty', 3),
('BA_PSY_Y4_Q7_D', 'BA_PSY_Y4_Q7', 'D', 'Struggle significantly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8-Q20: Continuing
-- Q8: Solution consistency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q8', 'academic', 'BA', 4, 'Academic Psychology', 'Your solution consistency in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q8_A', 'BA_PSY_Y4_Q8', 'A', 'High and reliable', 1),
('BA_PSY_Y4_Q8_B', 'BA_PSY_Y4_Q8', 'B', 'Generally consistent', 2),
('BA_PSY_Y4_Q8_C', 'BA_PSY_Y4_Q8', 'C', 'Variable', 3),
('BA_PSY_Y4_Q8_D', 'BA_PSY_Y4_Q8', 'D', 'Inconsistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9-Q20: Remaining questions
-- Q9: Practical application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q9', 'academic', 'BA', 4, 'Academic Psychology', 'Your practical application ability in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q9_A', 'BA_PSY_Y4_Q9', 'A', 'Strong and confident', 1),
('BA_PSY_Y4_Q9_B', 'BA_PSY_Y4_Q9', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q9_C', 'BA_PSY_Y4_Q9', 'C', 'Limited', 3),
('BA_PSY_Y4_Q9_D', 'BA_PSY_Y4_Q9', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10-Q20: Continuing
-- Q10: Feedback utilization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q10', 'academic', 'BA', 4, 'Academic Psychology', 'When receiving feedback in Year 4, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q10_A', 'BA_PSY_Y4_Q10', 'A', 'Utilize effectively for improvement', 1),
('BA_PSY_Y4_Q10_B', 'BA_PSY_Y4_Q10', 'B', 'Consider and apply selectively', 2),
('BA_PSY_Y4_Q10_C', 'BA_PSY_Y4_Q10', 'C', 'Review but rarely apply', 3),
('BA_PSY_Y4_Q10_D', 'BA_PSY_Y4_Q10', 'D', 'Rarely utilize feedback', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11-Q20: Remaining academic questions
-- Q11: Conceptual understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q11', 'academic', 'BA', 4, 'Academic Psychology', 'Your conceptual understanding in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q11_A', 'BA_PSY_Y4_Q11', 'A', 'Deep and integrated', 1),
('BA_PSY_Y4_Q11_B', 'BA_PSY_Y4_Q11', 'B', 'Generally solid', 2),
('BA_PSY_Y4_Q11_C', 'BA_PSY_Y4_Q11', 'C', 'Variable by topic', 3),
('BA_PSY_Y4_Q11_D', 'BA_PSY_Y4_Q11', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12-Q20: Continuing
-- Q12: Abstraction handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q12', 'academic', 'BA', 4, 'Academic Psychology', 'Your handling of abstract concepts in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q12_A', 'BA_PSY_Y4_Q12', 'A', 'Comfortable and effective', 1),
('BA_PSY_Y4_Q12_B', 'BA_PSY_Y4_Q12', 'B', 'Moderately comfortable', 2),
('BA_PSY_Y4_Q12_C', 'BA_PSY_Y4_Q12', 'C', 'Challenging', 3),
('BA_PSY_Y4_Q12_D', 'BA_PSY_Y4_Q12', 'D', 'Very challenging', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13-Q20: Remaining questions
-- Q13: Problem decomposition
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q13', 'academic', 'BA', 4, 'Academic Psychology', 'When breaking down complex problems, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q13_A', 'BA_PSY_Y4_Q13', 'A', 'Decompose systematically', 1),
('BA_PSY_Y4_Q13_B', 'BA_PSY_Y4_Q13', 'B', 'Decompose with some structure', 2),
('BA_PSY_Y4_Q13_C', 'BA_PSY_Y4_Q13', 'C', 'Struggle with decomposition', 3),
('BA_PSY_Y4_Q13_D', 'BA_PSY_Y4_Q13', 'D', 'Avoid complex problems', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14-Q20: Continuing
-- Q14: Multi-step handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q14', 'academic', 'BA', 4, 'Academic Psychology', 'Your ability to handle multi-step processes is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q14_A', 'BA_PSY_Y4_Q14', 'A', 'Strong and accurate', 1),
('BA_PSY_Y4_Q14_B', 'BA_PSY_Y4_Q14', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q14_C', 'BA_PSY_Y4_Q14', 'C', 'Limited', 3),
('BA_PSY_Y4_Q14_D', 'BA_PSY_Y4_Q14', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15-Q20: Remaining questions
-- Q15: Error detection
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q15', 'academic', 'BA', 4, 'Academic Psychology', 'Your error detection ability is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q15_A', 'BA_PSY_Y4_Q15', 'A', 'Effective and systematic', 1),
('BA_PSY_Y4_Q15_B', 'BA_PSY_Y4_Q15', 'B', 'Moderately effective', 2),
('BA_PSY_Y4_Q15_C', 'BA_PSY_Y4_Q15', 'C', 'Inconsistent', 3),
('BA_PSY_Y4_Q15_D', 'BA_PSY_Y4_Q15', 'D', 'Limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16-Q20: Final academic questions
-- Q16: Learning speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q16', 'academic', 'BA', 4, 'Academic Psychology', 'Your learning speed in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q16_A', 'BA_PSY_Y4_Q16', 'A', 'Appropriate and efficient', 1),
('BA_PSY_Y4_Q16_B', 'BA_PSY_Y4_Q16', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q16_C', 'BA_PSY_Y4_Q16', 'C', 'Slower than ideal', 3),
('BA_PSY_Y4_Q16_D', 'BA_PSY_Y4_Q16', 'D', 'Too slow', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17-Q20: Remaining questions
-- Q17: Revision effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q17', 'academic', 'BA', 4, 'Academic Psychology', 'Your revision effectiveness in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q17_A', 'BA_PSY_Y4_Q17', 'A', 'High and systematic', 1),
('BA_PSY_Y4_Q17_B', 'BA_PSY_Y4_Q17', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q17_C', 'BA_PSY_Y4_Q17', 'C', 'Variable', 3),
('BA_PSY_Y4_Q17_D', 'BA_PSY_Y4_Q17', 'D', 'Low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18-Q20: Final questions
-- Q18: Subject persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q18', 'academic', 'BA', 4, 'Academic Psychology', 'Your persistence with difficult subjects in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q18_A', 'BA_PSY_Y4_Q18', 'A', 'Strong and consistent', 1),
('BA_PSY_Y4_Q18_B', 'BA_PSY_Y4_Q18', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q18_C', 'BA_PSY_Y4_Q18', 'C', 'Variable', 3),
('BA_PSY_Y4_Q18_D', 'BA_PSY_Y4_Q18', 'D', 'Limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19-Q20: Remaining
-- Q19: Theory application gap
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q19', 'academic', 'BA', 4, 'Academic Psychology', 'The gap between your theoretical knowledge and practical application is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q19_A', 'BA_PSY_Y4_Q19', 'A', 'Minimal', 1),
('BA_PSY_Y4_Q19_B', 'BA_PSY_Y4_Q19', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q19_C', 'BA_PSY_Y4_Q19', 'C', 'Significant', 3),
('BA_PSY_Y4_Q19_D', 'BA_PSY_Y4_Q19', 'D', 'Very significant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Logical reasoning
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q20', 'academic', 'BA', 4, 'Academic Psychology', 'Your logical reasoning ability in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q20_A', 'BA_PSY_Y4_Q20', 'A', 'Strong and reliable', 1),
('BA_PSY_Y4_Q20_B', 'BA_PSY_Y4_Q20', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q20_C', 'BA_PSY_Y4_Q20', 'C', 'Variable', 3),
('BA_PSY_Y4_Q20_D', 'BA_PSY_Y4_Q20', 'D', 'Limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 4: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Final-year pressure functioning
-- Signals: execution_endurance, stress_response_pattern
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q21', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'When facing final-year pressure, what helps you function best?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q21_A', 'BA_PSY_Y4_Q21', 'A', 'Structure', 1),
('BA_PSY_Y4_Q21_B', 'BA_PSY_Y4_Q21', 'B', 'Autonomy', 2),
('BA_PSY_Y4_Q21_C', 'BA_PSY_Y4_Q21', 'C', 'Reassurance', 3),
('BA_PSY_Y4_Q21_D', 'BA_PSY_Y4_Q21', 'D', 'Avoidance', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Plans change suddenly
-- Signals: decision_containment, adaptability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q22', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'If plans change suddenly (internship rejection, delay), you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q22_A', 'BA_PSY_Y4_Q22', 'A', 'Re-plan calmly', 1),
('BA_PSY_Y4_Q22_B', 'BA_PSY_Y4_Q22', 'B', 'Pause briefly', 2),
('BA_PSY_Y4_Q22_C', 'BA_PSY_Y4_Q22', 'C', 'Feel stuck', 3),
('BA_PSY_Y4_Q22_D', 'BA_PSY_Y4_Q22', 'D', 'Lose momentum', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Future concerns
-- Signals: decision_readiness, uncertainty_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q23', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Thinking about the future, which concern dominates?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q23_A', 'BA_PSY_Y4_Q23', 'A', 'Skill adequacy', 1),
('BA_PSY_Y4_Q23_B', 'BA_PSY_Y4_Q23', 'B', 'Emotional sustainability', 2),
('BA_PSY_Y4_Q23_C', 'BA_PSY_Y4_Q23', 'C', 'Financial stability', 3),
('BA_PSY_Y4_Q23_D', 'BA_PSY_Y4_Q23', 'D', 'Decision regret', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24-Q40: Remaining psychological questions
-- Q24: Resilience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q24', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your resilience in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q24_A', 'BA_PSY_Y4_Q24', 'A', 'Strong and adaptive', 1),
('BA_PSY_Y4_Q24_B', 'BA_PSY_Y4_Q24', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q24_C', 'BA_PSY_Y4_Q24', 'C', 'Limited', 3),
('BA_PSY_Y4_Q24_D', 'BA_PSY_Y4_Q24', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25-Q40: Continuing
-- Q25: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q25', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your confidence calibration in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q25_A', 'BA_PSY_Y4_Q25', 'A', 'Accurately calibrated', 1),
('BA_PSY_Y4_Q25_B', 'BA_PSY_Y4_Q25', 'B', 'Slightly overestimated', 2),
('BA_PSY_Y4_Q25_C', 'BA_PSY_Y4_Q25', 'C', 'Underestimated', 3),
('BA_PSY_Y4_Q25_D', 'BA_PSY_Y4_Q25', 'D', 'Highly variable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26-Q40: Remaining questions
-- Q26: Self-trust calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q26', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your self-trust in professional contexts is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q26_A', 'BA_PSY_Y4_Q26', 'A', 'Strong and calibrated', 1),
('BA_PSY_Y4_Q26_B', 'BA_PSY_Y4_Q26', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q26_C', 'BA_PSY_Y4_Q26', 'C', 'Limited', 3),
('BA_PSY_Y4_Q26_D', 'BA_PSY_Y4_Q26', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27-Q40: Continuing
-- Q27: Transition readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q27', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your readiness to transition to professional life is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q27_A', 'BA_PSY_Y4_Q27', 'A', 'High and prepared', 1),
('BA_PSY_Y4_Q27_B', 'BA_PSY_Y4_Q27', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q27_C', 'BA_PSY_Y4_Q27', 'C', 'Low', 3),
('BA_PSY_Y4_Q27_D', 'BA_PSY_Y4_Q27', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28-Q40: Remaining questions
-- Q28: Emotional regulation maturity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q28', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your emotional regulation maturity is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q28_A', 'BA_PSY_Y4_Q28', 'A', 'Mature and effective', 1),
('BA_PSY_Y4_Q28_B', 'BA_PSY_Y4_Q28', 'B', 'Generally effective', 2),
('BA_PSY_Y4_Q28_C', 'BA_PSY_Y4_Q28', 'C', 'Developing', 3),
('BA_PSY_Y4_Q28_D', 'BA_PSY_Y4_Q28', 'D', 'Needs development', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29-Q40: Final questions
-- Q29: Execution endurance
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q29', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your execution endurance in long-term projects is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q29_A', 'BA_PSY_Y4_Q29', 'A', 'Strong and sustained', 1),
('BA_PSY_Y4_Q29_B', 'BA_PSY_Y4_Q29', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q29_C', 'BA_PSY_Y4_Q29', 'C', 'Limited', 3),
('BA_PSY_Y4_Q29_D', 'BA_PSY_Y4_Q29', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30-Q40: Remaining questions
-- Q30: Decision containment
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q30', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'When making decisions, you contain uncertainty by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q30_A', 'BA_PSY_Y4_Q30', 'A', 'Systematic analysis', 1),
('BA_PSY_Y4_Q30_B', 'BA_PSY_Y4_Q30', 'B', 'Seeking input', 2),
('BA_PSY_Y4_Q30_C', 'BA_PSY_Y4_Q30', 'C', 'Feeling anxious', 3),
('BA_PSY_Y4_Q30_D', 'BA_PSY_Y4_Q30', 'D', 'Avoiding decisions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31-Q40: Final questions
-- Q31: Communication in professional contexts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q31', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'In professional contexts, you communicate:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q31_A', 'BA_PSY_Y4_Q31', 'A', 'Clearly and professionally', 1),
('BA_PSY_Y4_Q31_B', 'BA_PSY_Y4_Q31', 'B', 'Adequately', 2),
('BA_PSY_Y4_Q31_C', 'BA_PSY_Y4_Q31', 'C', 'Hesitantly', 3),
('BA_PSY_Y4_Q31_D', 'BA_PSY_Y4_Q31', 'D', 'With difficulty', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32-Q40: Remaining questions
-- Q32: Uncertainty handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q32', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'When facing uncertainty, you handle it by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q32_A', 'BA_PSY_Y4_Q32', 'A', 'Exploring options actively', 1),
('BA_PSY_Y4_Q32_B', 'BA_PSY_Y4_Q32', 'B', 'Planning cautiously', 2),
('BA_PSY_Y4_Q32_C', 'BA_PSY_Y4_Q32', 'C', 'Feeling anxious', 3),
('BA_PSY_Y4_Q32_D', 'BA_PSY_Y4_Q32', 'D', 'Avoiding uncertainty', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33-Q40: Continuing
-- Q33: Motivation sustainability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q33', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your motivation sustainability in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q33_A', 'BA_PSY_Y4_Q33', 'A', 'Strong and maintained', 1),
('BA_PSY_Y4_Q33_B', 'BA_PSY_Y4_Q33', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q33_C', 'BA_PSY_Y4_Q33', 'C', 'Fluctuating', 3),
('BA_PSY_Y4_Q33_D', 'BA_PSY_Y4_Q33', 'D', 'Declining', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34-Q40: Remaining questions
-- Q34: Stress recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q34', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'After stressful periods, you recover:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q34_A', 'BA_PSY_Y4_Q34', 'A', 'Quickly and effectively', 1),
('BA_PSY_Y4_Q34_B', 'BA_PSY_Y4_Q34', 'B', 'Moderately well', 2),
('BA_PSY_Y4_Q34_C', 'BA_PSY_Y4_Q34', 'C', 'Slowly', 3),
('BA_PSY_Y4_Q34_D', 'BA_PSY_Y4_Q34', 'D', 'Struggle to recover', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35-Q40: Final questions
-- Q35: Problem-solving behavior
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q35', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'When solving complex problems, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q35_A', 'BA_PSY_Y4_Q35', 'A', 'Approach systematically', 1),
('BA_PSY_Y4_Q35_B', 'BA_PSY_Y4_Q35', 'B', 'Try different approaches', 2),
('BA_PSY_Y4_Q35_C', 'BA_PSY_Y4_Q35', 'C', 'Feel overwhelmed', 3),
('BA_PSY_Y4_Q35_D', 'BA_PSY_Y4_Q35', 'D', 'Avoid complex problems', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36-Q40: Remaining questions
-- Q36: Learning adaptability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q36', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your adaptability to new learning situations is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q36_A', 'BA_PSY_Y4_Q36', 'A', 'High and effective', 1),
('BA_PSY_Y4_Q36_B', 'BA_PSY_Y4_Q36', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q36_C', 'BA_PSY_Y4_Q36', 'C', 'Limited', 3),
('BA_PSY_Y4_Q36_D', 'BA_PSY_Y4_Q36', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37-Q40: Final questions
-- Q37: Attention sustainability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q37', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your attention sustainability in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q37_A', 'BA_PSY_Y4_Q37', 'A', 'Strong and sustained', 1),
('BA_PSY_Y4_Q37_B', 'BA_PSY_Y4_Q37', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q37_C', 'BA_PSY_Y4_Q37', 'C', 'Variable', 3),
('BA_PSY_Y4_Q37_D', 'BA_PSY_Y4_Q37', 'D', 'Limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38-Q40: Remaining questions
-- Q38: Cognitive processing style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q38', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your cognitive processing style in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q38_A', 'BA_PSY_Y4_Q38', 'A', 'Analytical and systematic', 1),
('BA_PSY_Y4_Q38_B', 'BA_PSY_Y4_Q38', 'B', 'Mixed analytical and intuitive', 2),
('BA_PSY_Y4_Q38_C', 'BA_PSY_Y4_Q38', 'C', 'Primarily intuitive', 3),
('BA_PSY_Y4_Q38_D', 'BA_PSY_Y4_Q38', 'D', 'Unclear or variable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39-Q40: Final questions
-- Q39: Identity coherence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q39', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your professional identity coherence in Year 4 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q39_A', 'BA_PSY_Y4_Q39', 'A', 'Coherent and clear', 1),
('BA_PSY_Y4_Q39_B', 'BA_PSY_Y4_Q39', 'B', 'Generally coherent', 2),
('BA_PSY_Y4_Q39_C', 'BA_PSY_Y4_Q39', 'C', 'Fragmented', 3),
('BA_PSY_Y4_Q39_D', 'BA_PSY_Y4_Q39', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Transition readiness (Year 4)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y4_Q40', NULL, 'BA', 4, 'Identity, Values & Decision Style', 'Your readiness to transition from student to professional is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y4_Q40_A', 'BA_PSY_Y4_Q40', 'A', 'High and confident', 1),
('BA_PSY_Y4_Q40_B', 'BA_PSY_Y4_Q40', 'B', 'Moderate', 2),
('BA_PSY_Y4_Q40_C', 'BA_PSY_Y4_Q40', 'C', 'Low', 3),
('BA_PSY_Y4_Q40_D', 'BA_PSY_Y4_Q40', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 043 COMPLETE
-- =====================================================

