-- =====================================================
-- MIGRATION 031: Insert BA Sociology Clarity Scan Questions and Options
-- BA Sociology Clarity Scan - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Sociology questions (Q1-Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Pure data insertion only - no scoring, no signal mapping
-- - Questions are UI vehicles, signals mapped later
-- - Text preserved exactly as provided
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: Ensure questions table has required columns
-- =====================================================

DO $$
BEGIN
  -- Add domain column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'domain') THEN
    ALTER TABLE questions ADD COLUMN domain VARCHAR(50);
  END IF;
  
  -- Add branch column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'branch') THEN
    ALTER TABLE questions ADD COLUMN branch VARCHAR(50);
  END IF;
  
  -- Add year column if missing (nullable for BA Sociology)
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'year') THEN
    ALTER TABLE questions ADD COLUMN year INTEGER;
  END IF;
END $$;

-- =====================================================
-- SECTION A — ACADEMIC SOCIOLOGY MAPPING (Q1–Q20)
-- =====================================================

-- =====================================================
-- A1. Sociological Theory & Interpretation (Q1–Q10)
-- =====================================================

-- Q1
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q1', 'academic', 'BA', 'Sociological Theory & Interpretation', 'During a lecture on social stratification, the professor explains multiple theories (Marx, Weber, functionalism). Later, when reading a newspaper article on inequality, what happens naturally?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q1_A', 'BA_SOC_Q1', 'A', 'You try mapping each theory to the situation', 1),
('BA_SOC_Q1_B', 'BA_SOC_Q1', 'B', 'One theory stands out and frames your thinking', 2),
('BA_SOC_Q1_C', 'BA_SOC_Q1', 'C', 'The article feels disconnected from theory', 3),
('BA_SOC_Q1_D', 'BA_SOC_Q1', 'D', 'You avoid theoretical interpretation altogether', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q2', 'academic', 'BA', 'Sociological Theory & Interpretation', 'While studying Durkheim''s concept of social facts, you encounter examples that feel abstract. What do you do next?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q2_A', 'BA_SOC_Q2', 'A', 'Look for everyday examples to ground the idea', 1),
('BA_SOC_Q2_B', 'BA_SOC_Q2', 'B', 'Re-read the definition until it feels clear', 2),
('BA_SOC_Q2_C', 'BA_SOC_Q2', 'C', 'Memorize the concept without deeper clarity', 3),
('BA_SOC_Q2_D', 'BA_SOC_Q2', 'D', 'Skip ahead hoping it becomes clearer later', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q3', 'academic', 'BA', 'Sociological Theory & Interpretation', 'In an exam answer requiring comparison between thinkers, what usually challenges you most?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q3_A', 'BA_SOC_Q3', 'A', 'Structuring the comparison logically', 1),
('BA_SOC_Q3_B', 'BA_SOC_Q3', 'B', 'Remembering accurate distinctions', 2),
('BA_SOC_Q3_C', 'BA_SOC_Q3', 'C', 'Applying theories to examples', 3),
('BA_SOC_Q3_D', 'BA_SOC_Q3', 'D', 'Managing time while explaining', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q4', 'academic', 'BA', 'Sociological Theory & Interpretation', 'When reading a dense sociological text (e.g., Bourdieu or Foucault), how does your understanding evolve?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q4_A', 'BA_SOC_Q4', 'A', 'Gradually deepens with re-reading', 1),
('BA_SOC_Q4_B', 'BA_SOC_Q4', 'B', 'Improves once discussed with others', 2),
('BA_SOC_Q4_C', 'BA_SOC_Q4', 'C', 'Stays surface-level', 3),
('BA_SOC_Q4_D', 'BA_SOC_Q4', 'D', 'Feels inaccessible', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q5', 'academic', 'BA', 'Sociological Theory & Interpretation', 'A professor asks: "How would this theory explain contemporary India?" What happens internally?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q5_A', 'BA_SOC_Q5', 'A', 'You actively connect theory to context', 1),
('BA_SOC_Q5_B', 'BA_SOC_Q5', 'B', 'You hesitate but attempt an answer', 2),
('BA_SOC_Q5_C', 'BA_SOC_Q5', 'C', 'You struggle to bridge theory and reality', 3),
('BA_SOC_Q5_D', 'BA_SOC_Q5', 'D', 'You stay silent', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q6', 'academic', 'BA', 'Sociological Theory & Interpretation', 'While studying research methods, especially qualitative methods, what feels most difficult?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q6_A', 'BA_SOC_Q6', 'A', 'Understanding methodological logic', 1),
('BA_SOC_Q6_B', 'BA_SOC_Q6', 'B', 'Translating methods into field situations', 2),
('BA_SOC_Q6_C', 'BA_SOC_Q6', 'C', 'Remembering terminology', 3),
('BA_SOC_Q6_D', 'BA_SOC_Q6', 'D', 'Seeing relevance to real research', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q7', 'academic', 'BA', 'Sociological Theory & Interpretation', 'In assignments involving case studies, your approach is usually to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q7_A', 'BA_SOC_Q7', 'A', 'Analyze deeply using concepts', 1),
('BA_SOC_Q7_B', 'BA_SOC_Q7', 'B', 'Describe the case clearly first', 2),
('BA_SOC_Q7_C', 'BA_SOC_Q7', 'C', 'Focus more on narrative than theory', 3),
('BA_SOC_Q7_D', 'BA_SOC_Q7', 'D', 'Feel unsure how to begin', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q8', 'academic', 'BA', 'Sociological Theory & Interpretation', 'When multiple sociological explanations exist for one phenomenon, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q8_A', 'BA_SOC_Q8', 'A', 'Compare and evaluate them', 1),
('BA_SOC_Q8_B', 'BA_SOC_Q8', 'B', 'Choose one and stick with it', 2),
('BA_SOC_Q8_C', 'BA_SOC_Q8', 'C', 'Feel confused by contradictions', 3),
('BA_SOC_Q8_D', 'BA_SOC_Q8', 'D', 'Avoid making strong claims', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q9', 'academic', 'BA', 'Sociological Theory & Interpretation', 'While preparing for exams, which part feels most demanding?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q9_A', 'BA_SOC_Q9', 'A', 'Conceptual clarity', 1),
('BA_SOC_Q9_B', 'BA_SOC_Q9', 'B', 'Writing structured answers', 2),
('BA_SOC_Q9_C', 'BA_SOC_Q9', 'C', 'Applying theory to examples', 3),
('BA_SOC_Q9_D', 'BA_SOC_Q9', 'D', 'Retaining large volumes of content', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q10', 'academic', 'BA', 'Sociological Theory & Interpretation', 'After finishing a sociology paper, you usually feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q10_A', 'BA_SOC_Q10', 'A', 'Conceptually satisfied', 1),
('BA_SOC_Q10_B', 'BA_SOC_Q10', 'B', 'Moderately confident', 2),
('BA_SOC_Q10_C', 'BA_SOC_Q10', 'C', 'Unsure if answers were strong', 3),
('BA_SOC_Q10_D', 'BA_SOC_Q10', 'D', 'Relieved but unclear', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- A2. Learning & Academic Execution (Q11–Q20)
-- =====================================================

-- Q11
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q11', 'academic', 'BA', 'Learning & Academic Execution', 'During semester readings, your engagement pattern is mostly:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q11_A', 'BA_SOC_Q11', 'A', 'Regular and structured', 1),
('BA_SOC_Q11_B', 'BA_SOC_Q11', 'B', 'Irregular but focused before exams', 2),
('BA_SOC_Q11_C', 'BA_SOC_Q11', 'C', 'Sporadic and reactive', 3),
('BA_SOC_Q11_D', 'BA_SOC_Q11', 'D', 'Minimal until deadlines', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q12', 'academic', 'BA', 'Learning & Academic Execution', 'When feedback is given on written work, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q12_A', 'BA_SOC_Q12', 'A', 'Actively revise based on it', 1),
('BA_SOC_Q12_B', 'BA_SOC_Q12', 'B', 'Read but rarely implement changes', 2),
('BA_SOC_Q12_C', 'BA_SOC_Q12', 'C', 'Feel discouraged', 3),
('BA_SOC_Q12_D', 'BA_SOC_Q12', 'D', 'Ignore feedback', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q13', 'academic', 'BA', 'Learning & Academic Execution', 'If you perform poorly in one internal assessment, your next response is to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q13_A', 'BA_SOC_Q13', 'A', 'Adjust study strategy', 1),
('BA_SOC_Q13_B', 'BA_SOC_Q13', 'B', 'Work harder without changing method', 2),
('BA_SOC_Q13_C', 'BA_SOC_Q13', 'C', 'Feel anxious and uncertain', 3),
('BA_SOC_Q13_D', 'BA_SOC_Q13', 'D', 'Accept it as fixed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q14', 'academic', 'BA', 'Learning & Academic Execution', 'When working on group discussions or seminars, you contribute by:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q14_A', 'BA_SOC_Q14', 'A', 'Framing sociological arguments', 1),
('BA_SOC_Q14_B', 'BA_SOC_Q14', 'B', 'Supporting others'' points', 2),
('BA_SOC_Q14_C', 'BA_SOC_Q14', 'C', 'Listening more than speaking', 3),
('BA_SOC_Q14_D', 'BA_SOC_Q14', 'D', 'Avoiding participation', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q15', 'academic', 'BA', 'Learning & Academic Execution', 'While revising for exams, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q15_A', 'BA_SOC_Q15', 'A', 'Create conceptual links', 1),
('BA_SOC_Q15_B', 'BA_SOC_Q15', 'B', 'Summarize notes', 2),
('BA_SOC_Q15_C', 'BA_SOC_Q15', 'C', 'Memorize key points', 3),
('BA_SOC_Q15_D', 'BA_SOC_Q15', 'D', 'Feel overwhelmed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q16', 'academic', 'BA', 'Learning & Academic Execution', 'If asked to design a small research topic, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q16_A', 'BA_SOC_Q16', 'A', 'Curious and engaged', 1),
('BA_SOC_Q16_B', 'BA_SOC_Q16', 'B', 'Interested but unsure', 2),
('BA_SOC_Q16_C', 'BA_SOC_Q16', 'C', 'Confused about expectations', 3),
('BA_SOC_Q16_D', 'BA_SOC_Q16', 'D', 'Anxious about execution', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q17', 'academic', 'BA', 'Learning & Academic Execution', 'Over semesters, your understanding of sociology feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q17_A', 'BA_SOC_Q17', 'A', 'Cumulatively deeper', 1),
('BA_SOC_Q17_B', 'BA_SOC_Q17', 'B', 'Uneven across topics', 2),
('BA_SOC_Q17_C', 'BA_SOC_Q17', 'C', 'Fragmented', 3),
('BA_SOC_Q17_D', 'BA_SOC_Q17', 'D', 'Largely unchanged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q18', 'academic', 'BA', 'Learning & Academic Execution', 'When academic pressure increases, your productivity usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q18_A', 'BA_SOC_Q18', 'A', 'Improves', 1),
('BA_SOC_Q18_B', 'BA_SOC_Q18', 'B', 'Stays stable', 2),
('BA_SOC_Q18_C', 'BA_SOC_Q18', 'C', 'Declines slightly', 3),
('BA_SOC_Q18_D', 'BA_SOC_Q18', 'D', 'Drops sharply', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q19', 'academic', 'BA', 'Learning & Academic Execution', 'During exam answers, your main concern is:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q19_A', 'BA_SOC_Q19', 'A', 'Conceptual accuracy', 1),
('BA_SOC_Q19_B', 'BA_SOC_Q19', 'B', 'Structure and flow', 2),
('BA_SOC_Q19_C', 'BA_SOC_Q19', 'C', 'Completing all questions', 3),
('BA_SOC_Q19_D', 'BA_SOC_Q19', 'D', 'Managing anxiety', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q20', 'academic', 'BA', 'Learning & Academic Execution', 'At this stage of your degree, sociology feels like:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q20_A', 'BA_SOC_Q20', 'A', 'A meaningful intellectual framework', 1),
('BA_SOC_Q20_B', 'BA_SOC_Q20', 'B', 'A subject I''m still figuring out', 2),
('BA_SOC_Q20_C', 'BA_SOC_Q20', 'C', 'An academic requirement', 3),
('BA_SOC_Q20_D', 'BA_SOC_Q20', 'D', 'A source of stress', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- SECTION B — PSYCHOLOGICAL MAPPING (Q21–Q40)
-- =====================================================

-- =====================================================
-- B1. Cognitive & Emotional Patterns (Q21–Q30)
-- =====================================================

-- Q21
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q21', NULL, 'BA', 'Cognitive & Emotional Patterns', 'When faced with uncertainty about the future, your mind tends to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q21_A', 'BA_SOC_Q21', 'A', 'Explore possibilities calmly', 1),
('BA_SOC_Q21_B', 'BA_SOC_Q21', 'B', 'Seek reassurance', 2),
('BA_SOC_Q21_C', 'BA_SOC_Q21', 'C', 'Loop through worries', 3),
('BA_SOC_Q21_D', 'BA_SOC_Q21', 'D', 'Avoid thinking about it', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q22', NULL, 'BA', 'Cognitive & Emotional Patterns', 'During long academic tasks, your mental energy usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q22_A', 'BA_SOC_Q22', 'A', 'Remains steady', 1),
('BA_SOC_Q22_B', 'BA_SOC_Q22', 'B', 'Peaks early then dips', 2),
('BA_SOC_Q22_C', 'BA_SOC_Q22', 'C', 'Works in short bursts', 3),
('BA_SOC_Q22_D', 'BA_SOC_Q22', 'D', 'Drains quickly', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q23', NULL, 'BA', 'Cognitive & Emotional Patterns', 'After receiving criticism, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q23_A', 'BA_SOC_Q23', 'A', 'Reflect and adjust', 1),
('BA_SOC_Q23_B', 'BA_SOC_Q23', 'B', 'Feel briefly unsettled', 2),
('BA_SOC_Q23_C', 'BA_SOC_Q23', 'C', 'Ruminate on it', 3),
('BA_SOC_Q23_D', 'BA_SOC_Q23', 'D', 'Withdraw emotionally', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q24', NULL, 'BA', 'Cognitive & Emotional Patterns', 'When comparing yourself to peers, you feel mostly:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q24_A', 'BA_SOC_Q24', 'A', 'Motivated', 1),
('BA_SOC_Q24_B', 'BA_SOC_Q24', 'B', 'Neutral', 2),
('BA_SOC_Q24_C', 'BA_SOC_Q24', 'C', 'Pressured', 3),
('BA_SOC_Q24_D', 'BA_SOC_Q24', 'D', 'Discouraged', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q25', NULL, 'BA', 'Cognitive & Emotional Patterns', 'When making important decisions, you rely most on:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q25_A', 'BA_SOC_Q25', 'A', 'Internal judgment', 1),
('BA_SOC_Q25_B', 'BA_SOC_Q25', 'B', 'Balanced input', 2),
('BA_SOC_Q25_C', 'BA_SOC_Q25', 'C', 'External opinions', 3),
('BA_SOC_Q25_D', 'BA_SOC_Q25', 'D', 'Circumstances deciding', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q26', NULL, 'BA', 'Cognitive & Emotional Patterns', 'Under stress, your thinking becomes:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q26_A', 'BA_SOC_Q26', 'A', 'Sharper', 1),
('BA_SOC_Q26_B', 'BA_SOC_Q26', 'B', 'Slightly disorganized', 2),
('BA_SOC_Q26_C', 'BA_SOC_Q26', 'C', 'Scattered', 3),
('BA_SOC_Q26_D', 'BA_SOC_Q26', 'D', 'Blocked', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q27', NULL, 'BA', 'Cognitive & Emotional Patterns', 'Your confidence about your academic abilities feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q27_A', 'BA_SOC_Q27', 'A', 'Stable', 1),
('BA_SOC_Q27_B', 'BA_SOC_Q27', 'B', 'Slightly shaky', 2),
('BA_SOC_Q27_C', 'BA_SOC_Q27', 'C', 'Fluctuating', 3),
('BA_SOC_Q27_D', 'BA_SOC_Q27', 'D', 'Low', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q28', NULL, 'BA', 'Cognitive & Emotional Patterns', 'When plans fail, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q28_A', 'BA_SOC_Q28', 'A', 'Re-plan quickly', 1),
('BA_SOC_Q28_B', 'BA_SOC_Q28', 'B', 'Pause and reflect', 2),
('BA_SOC_Q28_C', 'BA_SOC_Q28', 'C', 'Feel stuck', 3),
('BA_SOC_Q28_D', 'BA_SOC_Q28', 'D', 'Avoid re-engaging', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q29', NULL, 'BA', 'Cognitive & Emotional Patterns', 'Your motivation to study sociology comes mainly from:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q29_A', 'BA_SOC_Q29', 'A', 'Curiosity', 1),
('BA_SOC_Q29_B', 'BA_SOC_Q29', 'B', 'Long-term usefulness', 2),
('BA_SOC_Q29_C', 'BA_SOC_Q29', 'C', 'Academic expectations', 3),
('BA_SOC_Q29_D', 'BA_SOC_Q29', 'D', 'Fear of failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q30', NULL, 'BA', 'Cognitive & Emotional Patterns', 'When workload accumulates, you usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q30_A', 'BA_SOC_Q30', 'A', 'Prioritize and adapt', 1),
('BA_SOC_Q30_B', 'BA_SOC_Q30', 'B', 'Push through', 2),
('BA_SOC_Q30_C', 'BA_SOC_Q30', 'C', 'Feel overwhelmed', 3),
('BA_SOC_Q30_D', 'BA_SOC_Q30', 'D', 'Shut down', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- B2. Identity, Values & Decision Style (Q31–Q40)
-- =====================================================

-- Q31
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q31', NULL, 'BA', 'Identity, Values & Decision Style', 'When asked about your future plans, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q31_A', 'BA_SOC_Q31', 'A', 'Clear and grounded', 1),
('BA_SOC_Q31_B', 'BA_SOC_Q31', 'B', 'Exploring options', 2),
('BA_SOC_Q31_C', 'BA_SOC_Q31', 'C', 'Pressured to decide', 3),
('BA_SOC_Q31_D', 'BA_SOC_Q31', 'D', 'Avoidant', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q32', NULL, 'BA', 'Identity, Values & Decision Style', 'Work feels meaningful to you when it provides:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q32_A', 'BA_SOC_Q32', 'A', 'Social impact', 1),
('BA_SOC_Q32_B', 'BA_SOC_Q32', 'B', 'Intellectual growth', 2),
('BA_SOC_Q32_C', 'BA_SOC_Q32', 'C', 'Stability', 3),
('BA_SOC_Q32_D', 'BA_SOC_Q32', 'D', 'Recognition', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q33', NULL, 'BA', 'Identity, Values & Decision Style', 'You feel most comfortable in environments that are:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q33_A', 'BA_SOC_Q33', 'A', 'Flexible', 1),
('BA_SOC_Q33_B', 'BA_SOC_Q33', 'B', 'Moderately structured', 2),
('BA_SOC_Q33_C', 'BA_SOC_Q33', 'C', 'Highly structured', 3),
('BA_SOC_Q33_D', 'BA_SOC_Q33', 'D', 'Predictable', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q34', NULL, 'BA', 'Identity, Values & Decision Style', 'When choices involve risk, you tend to:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q34_A', 'BA_SOC_Q34', 'A', 'Engage cautiously', 1),
('BA_SOC_Q34_B', 'BA_SOC_Q34', 'B', 'Delay decisions', 2),
('BA_SOC_Q34_C', 'BA_SOC_Q34', 'C', 'Avoid risk', 3),
('BA_SOC_Q34_D', 'BA_SOC_Q34', 'D', 'Feel paralyzed', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q35', NULL, 'BA', 'Identity, Values & Decision Style', 'When learning something difficult, your self-talk is usually:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q35_A', 'BA_SOC_Q35', 'A', 'Encouraging', 1),
('BA_SOC_Q35_B', 'BA_SOC_Q35', 'B', 'Neutral', 2),
('BA_SOC_Q35_C', 'BA_SOC_Q35', 'C', 'Critical', 3),
('BA_SOC_Q35_D', 'BA_SOC_Q35', 'D', 'Defeated', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q36', NULL, 'BA', 'Identity, Values & Decision Style', 'You see confusion in your life right now as:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q36_A', 'BA_SOC_Q36', 'A', 'A normal phase', 1),
('BA_SOC_Q36_B', 'BA_SOC_Q36', 'B', 'Temporary discomfort', 2),
('BA_SOC_Q36_C', 'BA_SOC_Q36', 'C', 'A personal flaw', 3),
('BA_SOC_Q36_D', 'BA_SOC_Q36', 'D', 'A sign of failure', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q37', NULL, 'BA', 'Identity, Values & Decision Style', 'When commitments increase, you feel:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q37_A', 'BA_SOC_Q37', 'A', 'Energized', 1),
('BA_SOC_Q37_B', 'BA_SOC_Q37', 'B', 'Alert', 2),
('BA_SOC_Q37_C', 'BA_SOC_Q37', 'C', 'Stressed', 3),
('BA_SOC_Q37_D', 'BA_SOC_Q37', 'D', 'Drained', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q38', NULL, 'BA', 'Identity, Values & Decision Style', 'You recover from emotional setbacks:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q38_A', 'BA_SOC_Q38', 'A', 'Quickly', 1),
('BA_SOC_Q38_B', 'BA_SOC_Q38', 'B', 'Gradually', 2),
('BA_SOC_Q38_C', 'BA_SOC_Q38', 'C', 'Slowly', 3),
('BA_SOC_Q38_D', 'BA_SOC_Q38', 'D', 'With difficulty', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q39', NULL, 'BA', 'Identity, Values & Decision Style', 'Your sense of direction currently feels:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q39_A', 'BA_SOC_Q39', 'A', 'Strong', 1),
('BA_SOC_Q39_B', 'BA_SOC_Q39', 'B', 'Emerging', 2),
('BA_SOC_Q39_C', 'BA_SOC_Q39', 'C', 'Unclear', 3),
('BA_SOC_Q39_D', 'BA_SOC_Q39', 'D', 'Fragmented', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40
INSERT INTO questions (question_id, domain, branch, category, text, version) VALUES
('BA_SOC_Q40', NULL, 'BA', 'Identity, Values & Decision Style', 'Right now, you trust yourself to handle future challenges:', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Q40_A', 'BA_SOC_Q40', 'A', 'Strongly', 1),
('BA_SOC_Q40_B', 'BA_SOC_Q40', 'B', 'Moderately', 2),
('BA_SOC_Q40_C', 'BA_SOC_Q40', 'C', 'Slightly', 3),
('BA_SOC_Q40_D', 'BA_SOC_Q40', 'D', 'Very little', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 031 COMPLETE
-- =====================================================

