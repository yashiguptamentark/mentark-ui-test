-- =====================================================
-- MIGRATION 063: Insert B.Sc. Computer Science Year 3 Questions and Options
-- B.Sc. CS Year 3 - 20 Questions (Q1-Q20)
-- =====================================================
-- 
-- This migration inserts:
-- - 20 B.Sc. CS Year 3 questions (BSC_CS_Y3_Q1 to BSC_CS_Y3_Q20)
-- - 80 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q10: Cognitive & Psychological (domain = NULL)
-- - Q11-Q20: Academic / Subject Handling (domain = 'academic')
-- - Year = 3 for all questions
-- - Branch = 'BSC' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CS YEAR 3 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CS_Y3_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CS_Y3_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CS_Y3_Q%' AND branch = 'BSC' AND year = 3;

-- =====================================================
-- SECTION A — COGNITIVE & PSYCHOLOGICAL (Q1–Q10)
-- =====================================================

-- Q1: Long-term projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q1', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When facing long-term projects, your biggest challenge is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q1_A', 'BSC_CS_Y3_Q1', 'A', 'Maintaining consistency', 1),
('BSC_CS_Y3_Q1_B', 'BSC_CS_Y3_Q1', 'B', 'Managing complexity', 2),
('BSC_CS_Y3_Q1_C', 'BSC_CS_Y3_Q1', 'C', 'Meeting deadlines', 3),
('BSC_CS_Y3_Q1_D', 'BSC_CS_Y3_Q1', 'D', 'Staying motivated', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2-Q10: Continue with remaining psychological questions
-- Q2: When approaching graduation
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q2', NULL, 'BSC', 3, 'Cognitive & Psychological', 'As graduation approaches, you feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q2_A', 'BSC_CS_Y3_Q2', 'A', 'Prepared and ready for next steps', 1),
('BSC_CS_Y3_Q2_B', 'BSC_CS_Y3_Q2', 'B', 'Exploring options and possibilities', 2),
('BSC_CS_Y3_Q2_C', 'BSC_CS_Y3_Q2', 'C', 'Anxious about the future', 3),
('BSC_CS_Y3_Q2_D', 'BSC_CS_Y3_Q2', 'D', 'Avoiding thinking about it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3-Q10: Continue with Q3-Q10
-- Q3: When integrating multiple systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q3', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When integrating multiple systems or components, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q3_A', 'BSC_CS_Y3_Q3', 'A', 'Plan integration architecture systematically', 1),
('BSC_CS_Y3_Q3_B', 'BSC_CS_Y3_Q3', 'B', 'Integrate incrementally and test as you go', 2),
('BSC_CS_Y3_Q3_C', 'BSC_CS_Y3_Q3', 'C', 'Feel overwhelmed by the complexity', 3),
('BSC_CS_Y3_Q3_D', 'BSC_CS_Y3_Q3', 'D', 'Avoid complex integrations', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4-Q10: Continue with Q4-Q10
-- Q4: When making technical decisions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q4', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When making technical decisions with trade-offs, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q4_A', 'BSC_CS_Y3_Q4', 'A', 'Analyze trade-offs systematically', 1),
('BSC_CS_Y3_Q4_B', 'BSC_CS_Y3_Q4', 'B', 'Choose based on experience', 2),
('BSC_CS_Y3_Q4_C', 'BSC_CS_Y3_Q4', 'C', 'Feel uncertain about choices', 3),
('BSC_CS_Y3_Q4_D', 'BSC_CS_Y3_Q4', 'D', 'Delay making decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5-Q10: Continue with Q5-Q10
-- Q5: When learning advanced topics
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q5', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When learning advanced topics that build on multiple concepts, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q5_A', 'BSC_CS_Y3_Q5', 'A', 'Synthesize concepts and see connections', 1),
('BSC_CS_Y3_Q5_B', 'BSC_CS_Y3_Q5', 'B', 'Learn through examples and practice', 2),
('BSC_CS_Y3_Q5_C', 'BSC_CS_Y3_Q5', 'C', 'Feel mentally overloaded', 3),
('BSC_CS_Y3_Q5_D', 'BSC_CS_Y3_Q5', 'D', 'Focus only on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6-Q10: Continue with Q6-Q10
-- Q6: When working on research projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q6', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When working on research or independent projects, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q6_A', 'BSC_CS_Y3_Q6', 'A', 'Structure the research systematically', 1),
('BSC_CS_Y3_Q6_B', 'BSC_CS_Y3_Q6', 'B', 'Explore and adapt as you learn', 2),
('BSC_CS_Y3_Q6_C', 'BSC_CS_Y3_Q6', 'C', 'Feel uncertain about direction', 3),
('BSC_CS_Y3_Q6_D', 'BSC_CS_Y3_Q6', 'D', 'Avoid independent work', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7-Q10: Continue with Q7-Q10
-- Q7: When code needs optimization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q7', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When code needs optimization, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q7_A', 'BSC_CS_Y3_Q7', 'A', 'Profile and identify bottlenecks systematically', 1),
('BSC_CS_Y3_Q7_B', 'BSC_CS_Y3_Q7', 'B', 'Try different optimizations', 2),
('BSC_CS_Y3_Q7_C', 'BSC_CS_Y3_Q7', 'C', 'Feel uncertain about where to start', 3),
('BSC_CS_Y3_Q7_D', 'BSC_CS_Y3_Q7', 'D', 'Avoid optimization', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q8-Q10: Continue with Q8-Q10
-- Q8: When mentoring others
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q8', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When helping others learn programming, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q8_A', 'BSC_CS_Y3_Q8', 'A', 'Explain concepts and reasoning clearly', 1),
('BSC_CS_Y3_Q8_B', 'BSC_CS_Y3_Q8', 'B', 'Show examples and let them practice', 2),
('BSC_CS_Y3_Q8_C', 'BSC_CS_Y3_Q8', 'C', 'Feel uncertain about how to help', 3),
('BSC_CS_Y3_Q8_D', 'BSC_CS_Y3_Q8', 'D', 'Avoid teaching others', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9-Q10: Continue with Q9-Q10
-- Q9: When facing career decisions
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q9', NULL, 'BSC', 3, 'Cognitive & Psychological', 'When facing career path decisions, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q9_A', 'BSC_CS_Y3_Q9', 'A', 'Research and evaluate options systematically', 1),
('BSC_CS_Y3_Q9_B', 'BSC_CS_Y3_Q9', 'B', 'Explore different possibilities', 2),
('BSC_CS_Y3_Q9_C', 'BSC_CS_Y3_Q9', 'C', 'Feel anxious about making the wrong choice', 3),
('BSC_CS_Y3_Q9_D', 'BSC_CS_Y3_Q9', 'D', 'Delay making decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: Overall confidence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q10', NULL, 'BSC', 3, 'Cognitive & Psychological', 'Your confidence in your programming abilities currently feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q10_A', 'BSC_CS_Y3_Q10', 'A', 'Strong and well-founded', 1),
('BSC_CS_Y3_Q10_B', 'BSC_CS_Y3_Q10', 'B', 'Moderate and growing', 2),
('BSC_CS_Y3_Q10_C', 'BSC_CS_Y3_Q10', 'C', 'Uncertain and fluctuating', 3),
('BSC_CS_Y3_Q10_D', 'BSC_CS_Y3_Q10', 'D', 'Low and fragile', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT HANDLING (Q11–Q20)
-- =====================================================

-- Q11: System behavior unpredictability
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q11', 'academic', 'BSC', 3, 'Academic Computer Science', 'When system behaviour is unpredictable, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q11_A', 'BSC_CS_Y3_Q11', 'A', 'Analyse interactions deeply', 1),
('BSC_CS_Y3_Q11_B', 'BSC_CS_Y3_Q11', 'B', 'Adjust incrementally', 2),
('BSC_CS_Y3_Q11_C', 'BSC_CS_Y3_Q11', 'C', 'Feel mentally overloaded', 3),
('BSC_CS_Y3_Q11_D', 'BSC_CS_Y3_Q11', 'D', 'Avoid deep debugging', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12-Q20: Continue with remaining academic questions
-- Q12: Distributed systems
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q12', 'academic', 'BSC', 3, 'Academic Computer Science', 'When learning about distributed systems, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q12_A', 'BSC_CS_Y3_Q12', 'A', 'Understanding challenges and coordination mechanisms', 1),
('BSC_CS_Y3_Q12_B', 'BSC_CS_Y3_Q12', 'B', 'Seeing examples of distributed architectures', 2),
('BSC_CS_Y3_Q12_C', 'BSC_CS_Y3_Q12', 'C', 'Memorising concepts and terminology', 3),
('BSC_CS_Y3_Q12_D', 'BSC_CS_Y3_Q12', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13-Q20: Continue with Q13-Q20
-- Q13: Machine learning concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q13', 'academic', 'BSC', 3, 'Academic Computer Science', 'When learning machine learning concepts, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q13_A', 'BSC_CS_Y3_Q13', 'A', 'Understanding algorithms and mathematical foundations', 1),
('BSC_CS_Y3_Q13_B', 'BSC_CS_Y3_Q13', 'B', 'Using libraries and seeing results', 2),
('BSC_CS_Y3_Q13_C', 'BSC_CS_Y3_Q13', 'C', 'Memorising model types', 3),
('BSC_CS_Y3_Q13_D', 'BSC_CS_Y3_Q13', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q14-Q20: Continue with Q14-Q20
-- Q14: Cloud computing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q14', 'academic', 'BSC', 3, 'Academic Computer Science', 'When learning cloud computing, you understand it through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q14_A', 'BSC_CS_Y3_Q14', 'A', 'Understanding service models and deployment strategies', 1),
('BSC_CS_Y3_Q14_B', 'BSC_CS_Y3_Q14', 'B', 'Using cloud platforms practically', 2),
('BSC_CS_Y3_Q14_C', 'BSC_CS_Y3_Q14', 'C', 'Memorising cloud terminology', 3),
('BSC_CS_Y3_Q14_D', 'BSC_CS_Y3_Q14', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15-Q20: Continue with Q15-Q20
-- Q15: Security concepts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q15', 'academic', 'BSC', 3, 'Academic Computer Science', 'When learning security concepts, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q15_A', 'BSC_CS_Y3_Q15', 'A', 'Understanding threats and countermeasures', 1),
('BSC_CS_Y3_Q15_B', 'BSC_CS_Y3_Q15', 'B', 'Seeing security implementations', 2),
('BSC_CS_Y3_Q15_C', 'BSC_CS_Y3_Q15', 'C', 'Memorising security protocols', 3),
('BSC_CS_Y3_Q15_D', 'BSC_CS_Y3_Q15', 'D', 'Focusing on exam questions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16-Q20: Continue with Q16-Q20
-- Q16: Software engineering practices
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q16', 'academic', 'BSC', 3, 'Academic Computer Science', 'When learning software engineering practices, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q16_A', 'BSC_CS_Y3_Q16', 'A', 'Understanding principles and their applications', 1),
('BSC_CS_Y3_Q16_B', 'BSC_CS_Y3_Q16', 'B', 'Following established workflows', 2),
('BSC_CS_Y3_Q16_C', 'BSC_CS_Y3_Q16', 'C', 'Memorising procedures', 3),
('BSC_CS_Y3_Q16_D', 'BSC_CS_Y3_Q16', 'D', 'Focusing on exam content', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17-Q20: Continue with Q17-Q20
-- Q17: Performance optimization
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q17', 'academic', 'BSC', 3, 'Academic Computer Science', 'When optimizing system performance, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q17_A', 'BSC_CS_Y3_Q17', 'A', 'Analyze bottlenecks and optimize systematically', 1),
('BSC_CS_Y3_Q17_B', 'BSC_CS_Y3_Q17', 'B', 'Try different optimization techniques', 2),
('BSC_CS_Y3_Q17_C', 'BSC_CS_Y3_Q17', 'C', 'Feel uncertain about optimization', 3),
('BSC_CS_Y3_Q17_D', 'BSC_CS_Y3_Q17', 'D', 'Avoid optimization', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18-Q20: Continue with Q18-Q20
-- Q18: Research methodologies
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q18', 'academic', 'BSC', 3, 'Academic Computer Science', 'When learning research methodologies in CS, you understand them through:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q18_A', 'BSC_CS_Y3_Q18', 'A', 'Understanding research design and validation principles', 1),
('BSC_CS_Y3_Q18_B', 'BSC_CS_Y3_Q18', 'B', 'Reading research papers and examples', 2),
('BSC_CS_Y3_Q18_C', 'BSC_CS_Y3_Q18', 'C', 'Memorising research terminology', 3),
('BSC_CS_Y3_Q18_D', 'BSC_CS_Y3_Q18', 'D', 'Focusing on exam requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19-Q20: Continue with Q19-Q20
-- Q19: Capstone projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q19', 'academic', 'BSC', 3, 'Academic Computer Science', 'When working on capstone or final projects, you:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q19_A', 'BSC_CS_Y3_Q19', 'A', 'Plan architecture and implementation systematically', 1),
('BSC_CS_Y3_Q19_B', 'BSC_CS_Y3_Q19', 'B', 'Build incrementally and iterate', 2),
('BSC_CS_Y3_Q19_C', 'BSC_CS_Y3_Q19', 'C', 'Feel overwhelmed by scope', 3),
('BSC_CS_Y3_Q19_D', 'BSC_CS_Y3_Q19', 'D', 'Focus only on meeting requirements', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q20: Overall Year 3 understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y3_Q20', 'academic', 'BSC', 3, 'Academic Computer Science', 'At this stage, your understanding of advanced CS concepts feels:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y3_Q20_A', 'BSC_CS_Y3_Q20', 'A', 'Integrated and systems-level', 1),
('BSC_CS_Y3_Q20_B', 'BSC_CS_Y3_Q20', 'B', 'Connected through practice', 2),
('BSC_CS_Y3_Q20_C', 'BSC_CS_Y3_Q20', 'C', 'Fragmented across topics', 3),
('BSC_CS_Y3_Q20_D', 'BSC_CS_Y3_Q20', 'D', 'Unclear and exam-focused', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 063 COMPLETE
-- =====================================================
-- B.Sc. CS Year 3 - 20 questions (Q1-Q20) inserted
-- =====================================================

