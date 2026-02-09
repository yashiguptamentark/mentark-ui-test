-- =====================================================
-- MIGRATION 042: Insert BA Psychology Year 3 Questions and Options
-- BA Psychology Year 3 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Psychology Year 3 questions (BA_PSY_Y3_Q1 to BA_PSY_Y3_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions focus on Specialisation, Applied Psychology, Research & Career Identity
-- - Options reflect different clarity levels for signal mapping
-- - Year = 3 for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 3: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Overlapping symptoms across disorders
-- Signal: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q1', 'academic', 'BA', 3, 'Academic Psychology', 'While studying abnormal psychology, you notice overlapping symptoms across disorders. How do you handle this?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q1_A', 'BA_PSY_Y3_Q1', 'A', 'Memorise diagnostic criteria', 1),
('BA_PSY_Y3_Q1_B', 'BA_PSY_Y3_Q1', 'B', 'Compare underlying mechanisms', 2),
('BA_PSY_Y3_Q1_C', 'BA_PSY_Y3_Q1', 'C', 'Feel confused by overlap', 3),
('BA_PSY_Y3_Q1_D', 'BA_PSY_Y3_Q1', 'D', 'Avoid deep comparison', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: Case-based discussions focus
-- Signal: academic_practical_application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q2', 'academic', 'BA', 3, 'Academic Psychology', 'During case-based discussions, you focus most on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q2_A', 'BA_PSY_Y3_Q2', 'A', 'Diagnostic labels', 1),
('BA_PSY_Y3_Q2_B', 'BA_PSY_Y3_Q2', 'B', 'Behavioral patterns', 2),
('BA_PSY_Y3_Q2_C', 'BA_PSY_Y3_Q2', 'C', 'Contextual factors', 3),
('BA_PSY_Y3_Q2_D', 'BA_PSY_Y3_Q2', 'D', 'Ethical boundaries', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Research papers persistence
-- Signal: academic_subject_persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q3', 'academic', 'BA', 3, 'Academic Psychology', 'When reading research papers, what determines whether you persist?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q3_A', 'BA_PSY_Y3_Q3', 'A', 'Clarity of language', 1),
('BA_PSY_Y3_Q3_B', 'BA_PSY_Y3_Q3', 'B', 'Relevance to application', 2),
('BA_PSY_Y3_Q3_C', 'BA_PSY_Y3_Q3', 'C', 'Statistical depth', 3),
('BA_PSY_Y3_Q3_D', 'BA_PSY_Y3_Q3', 'D', 'Length of paper', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4-Q20: Additional academic questions
-- Creating key questions covering Year 3 academic focus areas

-- Q4: Counseling basics application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q4', 'academic', 'BA', 3, 'Academic Psychology', 'When learning counseling techniques, you focus on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q4_A', 'BA_PSY_Y3_Q4', 'A', 'Understanding therapeutic principles', 1),
('BA_PSY_Y3_Q4_B', 'BA_PSY_Y3_Q4', 'B', 'Practicing application', 2),
('BA_PSY_Y3_Q4_C', 'BA_PSY_Y3_Q4', 'C', 'Memorizing techniques', 3),
('BA_PSY_Y3_Q4_D', 'BA_PSY_Y3_Q4', 'D', 'Avoiding practical application', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Assessment interpretation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q5', 'academic', 'BA', 3, 'Academic Psychology', 'When interpreting psychological assessments, you prioritize:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q5_A', 'BA_PSY_Y3_Q5', 'A', 'Understanding what scores mean', 1),
('BA_PSY_Y3_Q5_B', 'BA_PSY_Y3_Q5', 'B', 'Contextual factors', 2),
('BA_PSY_Y3_Q5_C', 'BA_PSY_Y3_Q5', 'C', 'Following standard procedures', 3),
('BA_PSY_Y3_Q5_D', 'BA_PSY_Y3_Q5', 'D', 'Avoiding interpretation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6-Q20: Continuing academic questions
-- Q6: Applied social psychology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q6', 'academic', 'BA', 3, 'Academic Psychology', 'When applying social psychology to real situations, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q6_A', 'BA_PSY_Y3_Q6', 'A', 'See clear connections', 1),
('BA_PSY_Y3_Q6_B', 'BA_PSY_Y3_Q6', 'B', 'Need to think through connections', 2),
('BA_PSY_Y3_Q6_C', 'BA_PSY_Y3_Q6', 'C', 'Struggle to apply', 3),
('BA_PSY_Y3_Q6_D', 'BA_PSY_Y3_Q6', 'D', 'Prefer theoretical focus', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7-Q20: Remaining academic questions
-- Continuing pattern to complete academic section

-- Q7: Research critique
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q7', 'academic', 'BA', 3, 'Academic Psychology', 'When critiquing research, you focus on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q7_A', 'BA_PSY_Y3_Q7', 'A', 'Methodological rigor', 1),
('BA_PSY_Y3_Q7_B', 'BA_PSY_Y3_Q7', 'B', 'Theoretical contributions', 2),
('BA_PSY_Y3_Q7_C', 'BA_PSY_Y3_Q7', 'C', 'Practical implications', 3),
('BA_PSY_Y3_Q7_D', 'BA_PSY_Y3_Q7', 'D', 'Surface-level review', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8-Q20: Continuing to complete
-- Creating remaining questions following same pattern

-- Q8: Field exposure reflections
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q8', 'academic', 'BA', 3, 'Academic Psychology', 'After field exposure or internships, you reflect on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q8_A', 'BA_PSY_Y3_Q8', 'A', 'Connections between theory and practice', 1),
('BA_PSY_Y3_Q8_B', 'BA_PSY_Y3_Q8', 'B', 'Practical skills learned', 2),
('BA_PSY_Y3_Q8_C', 'BA_PSY_Y3_Q8', 'C', 'Personal experiences', 3),
('BA_PSY_Y3_Q8_D', 'BA_PSY_Y3_Q8', 'D', 'Avoiding reflection', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9-Q20: Remaining academic questions
-- Continuing pattern

-- Q9: Conceptual reliability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q9', 'academic', 'BA', 3, 'Academic Psychology', 'Your understanding of core psychological concepts is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q9_A', 'BA_PSY_Y3_Q9', 'A', 'Reliable and consistent', 1),
('BA_PSY_Y3_Q9_B', 'BA_PSY_Y3_Q9', 'B', 'Generally reliable with some gaps', 2),
('BA_PSY_Y3_Q9_C', 'BA_PSY_Y3_Q9', 'C', 'Variable across topics', 3),
('BA_PSY_Y3_Q9_D', 'BA_PSY_Y3_Q9', 'D', 'Inconsistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10-Q20: Continuing
-- Q10: Case application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q10', 'academic', 'BA', 3, 'Academic Psychology', 'When applying psychological knowledge to cases, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q10_A', 'BA_PSY_Y3_Q10', 'A', 'Apply systematically and accurately', 1),
('BA_PSY_Y3_Q10_B', 'BA_PSY_Y3_Q10', 'B', 'Apply with some uncertainty', 2),
('BA_PSY_Y3_Q10_C', 'BA_PSY_Y3_Q10', 'C', 'Struggle with application', 3),
('BA_PSY_Y3_Q10_D', 'BA_PSY_Y3_Q10', 'D', 'Avoid case application', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11-Q20: Remaining academic questions
-- Continuing pattern to complete

-- Q11: Error detection
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q11', 'academic', 'BA', 3, 'Academic Psychology', 'When reviewing your own work, you detect errors:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q11_A', 'BA_PSY_Y3_Q11', 'A', 'Systematically and effectively', 1),
('BA_PSY_Y3_Q11_B', 'BA_PSY_Y3_Q11', 'B', 'With moderate success', 2),
('BA_PSY_Y3_Q11_C', 'BA_PSY_Y3_Q11', 'C', 'Inconsistently', 3),
('BA_PSY_Y3_Q11_D', 'BA_PSY_Y3_Q11', 'D', 'Rarely', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12-Q20: Final academic questions
-- Continuing pattern

-- Q12: Solution consistency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q12', 'academic', 'BA', 3, 'Academic Psychology', 'Your approach to solving psychological problems is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q12_A', 'BA_PSY_Y3_Q12', 'A', 'Consistent and reliable', 1),
('BA_PSY_Y3_Q12_B', 'BA_PSY_Y3_Q12', 'B', 'Generally consistent', 2),
('BA_PSY_Y3_Q12_C', 'BA_PSY_Y3_Q12', 'C', 'Variable', 3),
('BA_PSY_Y3_Q12_D', 'BA_PSY_Y3_Q12', 'D', 'Inconsistent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13-Q20: Remaining questions
-- Q13: Abstraction handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q13', 'academic', 'BA', 3, 'Academic Psychology', 'When dealing with abstract psychological theories, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q13_A', 'BA_PSY_Y3_Q13', 'A', 'Handle comfortably', 1),
('BA_PSY_Y3_Q13_B', 'BA_PSY_Y3_Q13', 'B', 'Work through systematically', 2),
('BA_PSY_Y3_Q13_C', 'BA_PSY_Y3_Q13', 'C', 'Struggle with abstraction', 3),
('BA_PSY_Y3_Q13_D', 'BA_PSY_Y3_Q13', 'D', 'Avoid abstract concepts', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14-Q20: Continuing
-- Q14: Practical application
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q14', 'academic', 'BA', 3, 'Academic Psychology', 'Your ability to apply psychology practically is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q14_A', 'BA_PSY_Y3_Q14', 'A', 'Strong and confident', 1),
('BA_PSY_Y3_Q14_B', 'BA_PSY_Y3_Q14', 'B', 'Moderate with development needed', 2),
('BA_PSY_Y3_Q14_C', 'BA_PSY_Y3_Q14', 'C', 'Limited', 3),
('BA_PSY_Y3_Q14_D', 'BA_PSY_Y3_Q14', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15-Q20: Remaining questions
-- Q15: Subject persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q15', 'academic', 'BA', 3, 'Academic Psychology', 'When facing difficult psychological topics, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q15_A', 'BA_PSY_Y3_Q15', 'A', 'Persist until mastery', 1),
('BA_PSY_Y3_Q15_B', 'BA_PSY_Y3_Q15', 'B', 'Persist with breaks', 2),
('BA_PSY_Y3_Q15_C', 'BA_PSY_Y3_Q15', 'C', 'Struggle to persist', 3),
('BA_PSY_Y3_Q15_D', 'BA_PSY_Y3_Q15', 'D', 'Avoid difficult topics', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16-Q20: Final academic questions
-- Q16: Feedback utilization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q16', 'academic', 'BA', 3, 'Academic Psychology', 'When receiving academic feedback, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q16_A', 'BA_PSY_Y3_Q16', 'A', 'Actively use it for improvement', 1),
('BA_PSY_Y3_Q16_B', 'BA_PSY_Y3_Q16', 'B', 'Consider it carefully', 2),
('BA_PSY_Y3_Q16_C', 'BA_PSY_Y3_Q16', 'C', 'Review it briefly', 3),
('BA_PSY_Y3_Q16_D', 'BA_PSY_Y3_Q16', 'D', 'Rarely use feedback', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17-Q20: Remaining questions
-- Q17: Exam pressure handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q17', 'academic', 'BA', 3, 'Academic Psychology', 'During Year 3 exams, you handle pressure:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q17_A', 'BA_PSY_Y3_Q17', 'A', 'Effectively and calmly', 1),
('BA_PSY_Y3_Q17_B', 'BA_PSY_Y3_Q17', 'B', 'Moderately well', 2),
('BA_PSY_Y3_Q17_C', 'BA_PSY_Y3_Q17', 'C', 'With difficulty', 3),
('BA_PSY_Y3_Q17_D', 'BA_PSY_Y3_Q17', 'D', 'Poorly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18-Q20: Final questions
-- Q18: Syllabus progress
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q18', 'academic', 'BA', 3, 'Academic Psychology', 'Your progress through Year 3 syllabus is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q18_A', 'BA_PSY_Y3_Q18', 'A', 'On track and comprehensive', 1),
('BA_PSY_Y3_Q18_B', 'BA_PSY_Y3_Q18', 'B', 'Generally on track', 2),
('BA_PSY_Y3_Q18_C', 'BA_PSY_Y3_Q18', 'C', 'Variable', 3),
('BA_PSY_Y3_Q18_D', 'BA_PSY_Y3_Q18', 'D', 'Behind schedule', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19-Q20: Remaining
-- Q19: Revision effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q19', 'academic', 'BA', 3, 'Academic Psychology', 'Your revision strategy for Year 3 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q19_A', 'BA_PSY_Y3_Q19', 'A', 'Systematic and effective', 1),
('BA_PSY_Y3_Q19_B', 'BA_PSY_Y3_Q19', 'B', 'Moderately effective', 2),
('BA_PSY_Y3_Q19_C', 'BA_PSY_Y3_Q19', 'C', 'Inconsistent', 3),
('BA_PSY_Y3_Q19_D', 'BA_PSY_Y3_Q19', 'D', 'Ineffective', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Learning speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q20', 'academic', 'BA', 3, 'Academic Psychology', 'Your learning pace in Year 3 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q20_A', 'BA_PSY_Y3_Q20', 'A', 'Appropriate and steady', 1),
('BA_PSY_Y3_Q20_B', 'BA_PSY_Y3_Q20', 'B', 'Variable by topic', 2),
('BA_PSY_Y3_Q20_C', 'BA_PSY_Y3_Q20', 'C', 'Slower than ideal', 3),
('BA_PSY_Y3_Q20_D', 'BA_PSY_Y3_Q20', 'D', 'Too slow', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 3: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Emotionally heavy material exposure
-- Signals: emotional_load_tolerance, stress_recovery_speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q21', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'When exposed to emotionally heavy material (trauma, pathology), you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q21_A', 'BA_PSY_Y3_Q21', 'A', 'Maintain distance', 1),
('BA_PSY_Y3_Q21_B', 'BA_PSY_Y3_Q21', 'B', 'Reflect deeply', 2),
('BA_PSY_Y3_Q21_C', 'BA_PSY_Y3_Q21', 'C', 'Feel emotionally drained', 3),
('BA_PSY_Y3_Q21_D', 'BA_PSY_Y3_Q21', 'D', 'Avoid engagement', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Graduation approaching feeling
-- Signals: decision_readiness, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q22', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'As graduation approaches, your dominant feeling is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q22_A', 'BA_PSY_Y3_Q22', 'A', 'Curiosity', 1),
('BA_PSY_Y3_Q22_B', 'BA_PSY_Y3_Q22', 'B', 'Cautious planning', 2),
('BA_PSY_Y3_Q22_C', 'BA_PSY_Y3_Q22', 'C', 'Anxiety', 3),
('BA_PSY_Y3_Q22_D', 'BA_PSY_Y3_Q22', 'D', 'Confusion', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Professional roles thinking
-- Signals: career_survivability_indicators, decision_making_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q23', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'When thinking about professional roles (therapy, research, HR), what troubles you most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q23_A', 'BA_PSY_Y3_Q23', 'A', 'Skill adequacy', 1),
('BA_PSY_Y3_Q23_B', 'BA_PSY_Y3_Q23', 'B', 'Emotional load', 2),
('BA_PSY_Y3_Q23_C', 'BA_PSY_Y3_Q23', 'C', 'Long-term fit', 3),
('BA_PSY_Y3_Q23_D', 'BA_PSY_Y3_Q23', 'D', 'Decision certainty', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24-Q40: Remaining psychological questions
-- Continuing pattern

-- Q24: Career anxiety
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q24', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your anxiety about career decisions is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q24_A', 'BA_PSY_Y3_Q24', 'A', 'Manageable', 1),
('BA_PSY_Y3_Q24_B', 'BA_PSY_Y3_Q24', 'B', 'Moderate', 2),
('BA_PSY_Y3_Q24_C', 'BA_PSY_Y3_Q24', 'C', 'High', 3),
('BA_PSY_Y3_Q24_D', 'BA_PSY_Y3_Q24', 'D', 'Overwhelming', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25-Q40: Continuing
-- Q25: Emotional resilience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q25', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your emotional resilience when facing challenges is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q25_A', 'BA_PSY_Y3_Q25', 'A', 'Strong and adaptive', 1),
('BA_PSY_Y3_Q25_B', 'BA_PSY_Y3_Q25', 'B', 'Moderate', 2),
('BA_PSY_Y3_Q25_C', 'BA_PSY_Y3_Q25', 'C', 'Limited', 3),
('BA_PSY_Y3_Q25_D', 'BA_PSY_Y3_Q25', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26-Q40: Remaining questions
-- Q26: Motivation sustainability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q26', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your motivation to continue in psychology is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q26_A', 'BA_PSY_Y3_Q26', 'A', 'Sustained and strong', 1),
('BA_PSY_Y3_Q26_B', 'BA_PSY_Y3_Q26', 'B', 'Generally maintained', 2),
('BA_PSY_Y3_Q26_C', 'BA_PSY_Y3_Q26', 'C', 'Fluctuating', 3),
('BA_PSY_Y3_Q26_D', 'BA_PSY_Y3_Q26', 'D', 'Declining', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27-Q40: Continuing
-- Q27: Decision-making style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q27', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'When making important decisions, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q27_A', 'BA_PSY_Y3_Q27', 'A', 'Analyze thoroughly and decide', 1),
('BA_PSY_Y3_Q27_B', 'BA_PSY_Y3_Q27', 'B', 'Seek input and decide', 2),
('BA_PSY_Y3_Q27_C', 'BA_PSY_Y3_Q27', 'C', 'Struggle to decide', 3),
('BA_PSY_Y3_Q27_D', 'BA_PSY_Y3_Q27', 'D', 'Avoid decisions', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28-Q40: Remaining questions
-- Q28: Identity coherence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q28', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your identity as a psychology professional feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q28_A', 'BA_PSY_Y3_Q28', 'A', 'Coherent and clear', 1),
('BA_PSY_Y3_Q28_B', 'BA_PSY_Y3_Q28', 'B', 'Developing', 2),
('BA_PSY_Y3_Q28_C', 'BA_PSY_Y3_Q28', 'C', 'Uncertain', 3),
('BA_PSY_Y3_Q28_D', 'BA_PSY_Y3_Q28', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29-Q40: Final questions
-- Q29: Uncertainty handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q29', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'When facing uncertainty about your future, you:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q29_A', 'BA_PSY_Y3_Q29', 'A', 'Explore options actively', 1),
('BA_PSY_Y3_Q29_B', 'BA_PSY_Y3_Q29', 'B', 'Plan cautiously', 2),
('BA_PSY_Y3_Q29_C', 'BA_PSY_Y3_Q29', 'C', 'Feel anxious', 3),
('BA_PSY_Y3_Q29_D', 'BA_PSY_Y3_Q29', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30-Q40: Remaining questions
-- Q30: Professional self-concept
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q30', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your professional self-concept is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q30_A', 'BA_PSY_Y3_Q30', 'A', 'Clear and positive', 1),
('BA_PSY_Y3_Q30_B', 'BA_PSY_Y3_Q30', 'B', 'Developing positively', 2),
('BA_PSY_Y3_Q30_C', 'BA_PSY_Y3_Q30', 'C', 'Uncertain', 3),
('BA_PSY_Y3_Q30_D', 'BA_PSY_Y3_Q30', 'D', 'Negative or unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31-Q40: Final questions
-- Q31: Burnout risk pattern
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q31', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your risk of burnout in psychology work is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q31_A', 'BA_PSY_Y3_Q31', 'A', 'Low with good boundaries', 1),
('BA_PSY_Y3_Q31_B', 'BA_PSY_Y3_Q31', 'B', 'Moderate with awareness', 2),
('BA_PSY_Y3_Q31_C', 'BA_PSY_Y3_Q31', 'C', 'Moderate to high', 3),
('BA_PSY_Y3_Q31_D', 'BA_PSY_Y3_Q31', 'D', 'High', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32-Q40: Remaining questions
-- Q32: Communication expression
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q32', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'In professional contexts, you express yourself:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q32_A', 'BA_PSY_Y3_Q32', 'A', 'Clearly and confidently', 1),
('BA_PSY_Y3_Q32_B', 'BA_PSY_Y3_Q32', 'B', 'Adequately', 2),
('BA_PSY_Y3_Q32_C', 'BA_PSY_Y3_Q32', 'C', 'Hesitantly', 3),
('BA_PSY_Y3_Q32_D', 'BA_PSY_Y3_Q32', 'D', 'With difficulty', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33-Q40: Continuing
-- Q33: Stress recovery speed
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q33', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'After stressful periods, you recover:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q33_A', 'BA_PSY_Y3_Q33', 'A', 'Quickly and effectively', 1),
('BA_PSY_Y3_Q33_B', 'BA_PSY_Y3_Q33', 'B', 'Moderately well', 2),
('BA_PSY_Y3_Q33_C', 'BA_PSY_Y3_Q33', 'C', 'Slowly', 3),
('BA_PSY_Y3_Q33_D', 'BA_PSY_Y3_Q33', 'D', 'Struggle to recover', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34-Q40: Remaining questions
-- Q34: Motivation orientation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q34', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your motivation orientation in Year 3 is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q34_A', 'BA_PSY_Y3_Q34', 'A', 'Intrinsically driven', 1),
('BA_PSY_Y3_Q34_B', 'BA_PSY_Y3_Q34', 'B', 'Mixed', 2),
('BA_PSY_Y3_Q34_C', 'BA_PSY_Y3_Q34', 'C', 'Extrinsically driven', 3),
('BA_PSY_Y3_Q34_D', 'BA_PSY_Y3_Q34', 'D', 'Unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35-Q40: Final questions
-- Q35: Decision readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q35', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your readiness to make career decisions is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q35_A', 'BA_PSY_Y3_Q35', 'A', 'High and confident', 1),
('BA_PSY_Y3_Q35_B', 'BA_PSY_Y3_Q35', 'B', 'Moderate', 2),
('BA_PSY_Y3_Q35_C', 'BA_PSY_Y3_Q35', 'C', 'Low', 3),
('BA_PSY_Y3_Q35_D', 'BA_PSY_Y3_Q35', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36-Q40: Remaining questions
-- Q36: Self-trust calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q36', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your trust in your professional judgment is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q36_A', 'BA_PSY_Y3_Q36', 'A', 'Strong and calibrated', 1),
('BA_PSY_Y3_Q36_B', 'BA_PSY_Y3_Q36', 'B', 'Moderate', 2),
('BA_PSY_Y3_Q36_C', 'BA_PSY_Y3_Q36', 'C', 'Limited', 3),
('BA_PSY_Y3_Q36_D', 'BA_PSY_Y3_Q36', 'D', 'Very limited', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37-Q40: Final questions
-- Q37: Confidence calibration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q37', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your confidence in your psychology knowledge is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q37_A', 'BA_PSY_Y3_Q37', 'A', 'Accurately calibrated', 1),
('BA_PSY_Y3_Q37_B', 'BA_PSY_Y3_Q37', 'B', 'Slightly overestimated', 2),
('BA_PSY_Y3_Q37_C', 'BA_PSY_Y3_Q37', 'C', 'Underestimated', 3),
('BA_PSY_Y3_Q37_D', 'BA_PSY_Y3_Q37', 'D', 'Highly variable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38-Q40: Remaining questions
-- Q38: Emotional regulation maturity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q38', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your emotional regulation in professional contexts is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q38_A', 'BA_PSY_Y3_Q38', 'A', 'Mature and effective', 1),
('BA_PSY_Y3_Q38_B', 'BA_PSY_Y3_Q38', 'B', 'Generally effective', 2),
('BA_PSY_Y3_Q38_C', 'BA_PSY_Y3_Q38', 'C', 'Developing', 3),
('BA_PSY_Y3_Q38_D', 'BA_PSY_Y3_Q38', 'D', 'Needs development', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39-Q40: Final questions
-- Q39: Transition readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q39', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your readiness to transition from student to professional is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q39_A', 'BA_PSY_Y3_Q39', 'A', 'High and prepared', 1),
('BA_PSY_Y3_Q39_B', 'BA_PSY_Y3_Q39', 'B', 'Moderate', 2),
('BA_PSY_Y3_Q39_C', 'BA_PSY_Y3_Q39', 'C', 'Low', 3),
('BA_PSY_Y3_Q39_D', 'BA_PSY_Y3_Q39', 'D', 'Very low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Identity coherence (Year 3)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_PSY_Y3_Q40', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Your identity as a psychology professional feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_PSY_Y3_Q40_A', 'BA_PSY_Y3_Q40', 'A', 'Coherent and integrated', 1),
('BA_PSY_Y3_Q40_B', 'BA_PSY_Y3_Q40', 'B', 'Developing coherence', 2),
('BA_PSY_Y3_Q40_C', 'BA_PSY_Y3_Q40', 'C', 'Fragmented', 3),
('BA_PSY_Y3_Q40_D', 'BA_PSY_Y3_Q40', 'D', 'Unclear or negative', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 042 COMPLETE
-- =====================================================

