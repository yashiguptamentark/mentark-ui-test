-- =====================================================
-- MIGRATION 035: Insert BA Sociology Year 2 Questions and Options
-- BA Sociology Year 2 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Sociology Year 2 questions (BA_SOC_Y2_Q1 to BA_SOC_Y2_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions follow same structure as Year 1 and Year 3
-- - Options reflect different clarity levels for signal mapping
-- - Year = 2 for all questions
-- - Domain: 'academic' for Q1-Q20, NULL for Q21-Q40 (psychological)
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 2: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Applying Marx to contemporary blurry class boundaries
-- Signals: academic_theory_application_gap, academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q1', 'academic', 'BA', 2, 'Academic Sociology', 'You''re studying Marx''s class theory in a contemporary context. Class boundaries today are blurrier—gig workers, service sector employees, middle-class professionals. When asked to apply Marx''s framework to these contemporary categories, what happens?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q1_A', 'BA_SOC_Y2_Q1', 'A', 'I adapt Marx''s framework flexibly, recognizing its limitations while using its core insights. I can see how contemporary categories relate to Marx''s concepts, even if they don''t map perfectly.', 1),
('BA_SOC_Y2_Q1_B', 'BA_SOC_Y2_Q1', 'B', 'I try to apply Marx but find it challenging. The contemporary categories don''t fit neatly, though I can see some connections.', 2),
('BA_SOC_Y2_Q1_C', 'BA_SOC_Y2_Q1', 'C', 'I find Marx doesn''t fit contemporary reality and give up. The theory seems outdated and inapplicable.', 3),
('BA_SOC_Y2_Q1_D', 'BA_SOC_Y2_Q1', 'D', 'I dismiss the exercise entirely. Marx''s framework is irrelevant to contemporary class structures.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: Engaging with critique of dominant theories
-- Signals: academic_conceptual_understanding, decision_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q2', 'academic', 'BA', 2, 'Academic Sociology', 'You encounter a critique of a theory you''ve been studying (e.g., functionalism or modernization theory). The critique points out limitations, blind spots, or problematic assumptions. How do you engage with this critique?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q2_A', 'BA_SOC_Y2_Q2', 'A', 'I ask clarifying questions and weigh the evidence. I can see both the theory''s value and its limitations. I engage thoughtfully with the critique.', 1),
('BA_SOC_Y2_Q2_B', 'BA_SOC_Y2_Q2', 'B', 'I consider the critique but might not fully engage with it. I can see there are limitations, though I might not deeply analyze them.', 2),
('BA_SOC_Y2_Q2_C', 'BA_SOC_Y2_Q2', 'C', 'I either dismiss the critique or accept it blindly. I struggle to engage with critiques thoughtfully.', 3),
('BA_SOC_Y2_Q2_D', 'BA_SOC_Y2_Q2', 'D', 'I dismiss critiques entirely. If a theory is taught, it must be correct.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Operationalizing abstract concepts for research
-- Signals: academic_theory_application_gap
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q3', 'academic', 'BA', 2, 'Academic Sociology', 'You''re designing a research project. You need to operationalize an abstract concept (e.g., "social capital" or "cultural capital") into measurable indicators. How do you approach this?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q3_A', 'BA_SOC_Y2_Q3', 'A', 'I can identify specific, concrete indicators that capture the concept. I can explain how my operationalization connects to the theoretical concept and justify my choices.', 1),
('BA_SOC_Y2_Q3_B', 'BA_SOC_Y2_Q3', 'B', 'I can identify some indicators, though I might struggle with full operationalization. I can see connections but might not fully justify choices.', 2),
('BA_SOC_Y2_Q3_C', 'BA_SOC_Y2_Q3', 'C', 'I find operationalization vague or disconnected. I struggle to translate abstract concepts into concrete measures.', 3),
('BA_SOC_Y2_Q3_D', 'BA_SOC_Y2_Q3', 'D', 'I can''t operationalize concepts. The abstract and concrete feel completely disconnected.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: Handling theoretical tensions and contradictions
-- Signals: academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q4', 'academic', 'BA', 2, 'Academic Sociology', 'You encounter a theoretical tension: two perspectives seem to contradict each other (e.g., structure vs agency, macro vs micro, quantitative vs qualitative). How do you handle this tension?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q4_A', 'BA_SOC_Y2_Q4', 'A', 'I acknowledge the tension and develop a nuanced position. I can see how both perspectives have value and can coexist, even if they seem contradictory.', 1),
('BA_SOC_Y2_Q4_B', 'BA_SOC_Y2_Q4', 'B', 'I recognize there''s a tension but might not fully resolve it. I can see both perspectives have merit.', 2),
('BA_SOC_Y2_Q4_C', 'BA_SOC_Y2_Q4', 'C', 'I find the tension confusing and choose one side. I see it as black/white—one must be right.', 3),
('BA_SOC_Y2_Q4_D', 'BA_SOC_Y2_Q4', 'D', 'I dismiss the tension entirely. One perspective must be correct, the other wrong.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Understanding research as mediated knowledge
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q5', 'academic', 'BA', 2, 'Academic Sociology', 'You read an ethnographic study. The researcher spent months in a community, building relationships, observing, interviewing. The final account is their interpretation of what they observed. How do you understand this research?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q5_A', 'BA_SOC_Y2_Q5', 'A', 'I see research as mediated—the ethnographer''s perspective shapes what they see and how they interpret it. I consider other possible interpretations and understand the researcher''s positionality matters.', 1),
('BA_SOC_Y2_Q5_B', 'BA_SOC_Y2_Q5', 'B', 'I understand research involves interpretation, though I might not fully consider alternative interpretations or the researcher''s positionality.', 2),
('BA_SOC_Y2_Q5_C', 'BA_SOC_Y2_Q5', 'C', 'I treat ethnography as objective truth. The researcher was there, so their account is accurate.', 3),
('BA_SOC_Y2_Q5_D', 'BA_SOC_Y2_Q5', 'D', 'I see research as purely objective. The researcher simply reports what they saw.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Contextualizing theoretical claims
-- Signals: academic_theory_application_gap, academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q6', 'academic', 'BA', 2, 'Academic Sociology', 'A theory claims universal applicability (e.g., modernization theory or certain functionalist claims). You study contexts where it doesn''t seem to fit. How do you respond?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q6_A', 'BA_SOC_Y2_Q6', 'A', 'I identify the conditions under which the theory applies and when it doesn''t. I can contextualize theoretical claims and see their limitations.', 1),
('BA_SOC_Y2_Q6_B', 'BA_SOC_Y2_Q6', 'B', 'I recognize the theory doesn''t fit everywhere, though I might not fully identify the conditions for its applicability.', 2),
('BA_SOC_Y2_Q6_C', 'BA_SOC_Y2_Q6', 'C', 'I assume the theory should apply universally. If it doesn''t fit, there''s something wrong with the context, not the theory.', 3),
('BA_SOC_Y2_Q6_D', 'BA_SOC_Y2_Q6', 'D', 'I accept the theory as universal truth. It must apply everywhere.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Synthesizing conflicting perspectives
-- Signals: academic_revision_effectiveness, academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q7', 'academic', 'BA', 2, 'Academic Sociology', 'You study a topic where different theorists have conflicting views (e.g., on the role of the state, on social change, on inequality). How do you synthesize these perspectives?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q7_A', 'BA_SOC_Y2_Q7', 'A', 'I explain the different concerns each perspective addresses and develop a coherent synthesis. I can see how conflicting views illuminate different aspects.', 1),
('BA_SOC_Y2_Q7_B', 'BA_SOC_Y2_Q7', 'B', 'I can see different perspectives but might struggle to synthesize them coherently. I can identify the differences.', 2),
('BA_SOC_Y2_Q7_C', 'BA_SOC_Y2_Q7', 'C', 'I either dismiss the conflict or see perspectives as fragmented. I struggle to synthesize conflicting views.', 3),
('BA_SOC_Y2_Q7_D', 'BA_SOC_Y2_Q7', 'D', 'I see perspectives as completely fragmented and unrelated. I can''t synthesize them.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Revising thinking based on observations
-- Signals: academic_theory_application_gap
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q8', 'academic', 'BA', 2, 'Academic Sociology', 'You conduct fieldwork or analyze data. Your observations don''t match your theoretical expectations. What do you do?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q8_A', 'BA_SOC_Y2_Q8', 'A', 'I reflect on the mismatch and revise my thinking. I see the observation as valuable information that challenges my expectations.', 1),
('BA_SOC_Y2_Q8_B', 'BA_SOC_Y2_Q8', 'B', 'I notice the mismatch but might not fully revise my thinking. I can see there''s a discrepancy.', 2),
('BA_SOC_Y2_Q8_C', 'BA_SOC_Y2_Q8', 'C', 'I ignore the observation or dismiss it. If it doesn''t match theory, the observation must be wrong.', 3),
('BA_SOC_Y2_Q8_D', 'BA_SOC_Y2_Q8', 'D', 'I dismiss observations that contradict theory entirely. Theory is more important than observations.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Reflexivity in research
-- Signals: academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q9', 'academic', 'BA', 2, 'Academic Sociology', 'You''re conducting research. You realize your own background, assumptions, or positionality might influence what you observe and how you interpret it. How do you handle this?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q9_A', 'BA_SOC_Y2_Q9', 'A', 'I identify multiple influences and plan ongoing reflexivity. I can see how my positionality shapes my research and actively work to understand and account for it.', 1),
('BA_SOC_Y2_Q9_B', 'BA_SOC_Y2_Q9', 'B', 'I recognize my positionality matters but might not fully plan for reflexivity. I can see some influences.', 2),
('BA_SOC_Y2_Q9_C', 'BA_SOC_Y2_Q9', 'C', 'I don''t think much about positionality. I assume I can be objective and neutral.', 3),
('BA_SOC_Y2_Q9_D', 'BA_SOC_Y2_Q9', 'D', 'I dismiss concerns about positionality. Research should be objective, not influenced by the researcher.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: Methodological choices and justification
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q10', 'academic', 'BA', 2, 'Academic Sociology', 'You''re choosing research methods for a project. How do you decide between quantitative and qualitative approaches, or between different methods within each tradition?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q10_A', 'BA_SOC_Y2_Q10', 'A', 'I choose methods based on my research question and what I want to understand. I can justify my methodological choices with clear reasoning.', 1),
('BA_SOC_Y2_Q10_B', 'BA_SOC_Y2_Q10', 'B', 'I choose methods but might not fully justify them. I can see some connection to my question.', 2),
('BA_SOC_Y2_Q10_C', 'BA_SOC_Y2_Q10', 'C', 'I choose methods based on familiarity or ease, not research question. I struggle to justify methodological choices.', 3),
('BA_SOC_Y2_Q10_D', 'BA_SOC_Y2_Q10', 'D', 'I choose methods randomly or based on what others do. I can''t justify my choices.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11-Q20: Continue with remaining academic questions following same pattern
-- Q11: Engaging with postcolonial critiques
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q11', 'academic', 'BA', 2, 'Academic Sociology', 'You study postcolonial critiques of Western sociology. These critiques argue that many theories are Eurocentric and don''t apply to non-Western contexts. How do you engage with these critiques?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q11_A', 'BA_SOC_Y2_Q11', 'A', 'I see the value of postcolonial critiques and can identify Eurocentric assumptions. I can use critiques to refine my understanding of theory.', 1),
('BA_SOC_Y2_Q11_B', 'BA_SOC_Y2_Q11', 'B', 'I understand critiques but might not fully engage with them. I can see some value.', 2),
('BA_SOC_Y2_Q11_C', 'BA_SOC_Y2_Q11', 'C', 'I dismiss critiques or see them as attacks. I don''t see value in questioning established theories.', 3),
('BA_SOC_Y2_Q11_D', 'BA_SOC_Y2_Q11', 'D', 'I ignore critiques entirely. Established theories are correct regardless of context.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Understanding social construction
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q12', 'academic', 'BA', 2, 'Academic Sociology', 'You study how social categories (e.g., gender, race, caste) are socially constructed rather than natural. How do you understand this idea?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q12_A', 'BA_SOC_Y2_Q12', 'A', 'I understand social construction deeply. I can see how categories are created, maintained, and have real effects even though they''re constructed.', 1),
('BA_SOC_Y2_Q12_B', 'BA_SOC_Y2_Q12', 'B', 'I understand the idea but might not fully grasp its implications. I can see categories are constructed.', 2),
('BA_SOC_Y2_Q12_C', 'BA_SOC_Y2_Q12', 'C', 'I find the idea confusing. If categories are constructed, how can they be real?', 3),
('BA_SOC_Y2_Q12_D', 'BA_SOC_Y2_Q12', 'D', 'I reject the idea. Categories are natural and fixed, not constructed.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Analyzing power relations
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q13', 'academic', 'BA', 2, 'Academic Sociology', 'You study power relations in society. Power can be visible (coercion) or invisible (hegemony, normalization). How do you analyze power?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q13_A', 'BA_SOC_Y2_Q13', 'A', 'I can analyze both visible and invisible forms of power. I can see how power operates through multiple mechanisms.', 1),
('BA_SOC_Y2_Q13_B', 'BA_SOC_Y2_Q13', 'B', 'I can analyze visible power but might struggle with invisible forms. I can see some power mechanisms.', 2),
('BA_SOC_Y2_Q13_C', 'BA_SOC_Y2_Q13', 'C', 'I only see visible power. Invisible power seems abstract and unclear.', 3),
('BA_SOC_Y2_Q13_D', 'BA_SOC_Y2_Q13', 'D', 'I don''t see power relations at all. I see society as neutral and fair.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: Connecting micro and macro levels
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q14', 'academic', 'BA', 2, 'Academic Sociology', 'You study both micro-level interactions (face-to-face) and macro-level structures (institutions, systems). How do you connect these levels?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q14_A', 'BA_SOC_Y2_Q14', 'A', 'I can connect micro and macro levels. I see how individual interactions relate to larger structures and vice versa.', 1),
('BA_SOC_Y2_Q14_B', 'BA_SOC_Y2_Q14', 'B', 'I can see connections but might not fully integrate levels. I understand both separately.', 2),
('BA_SOC_Y2_Q14_C', 'BA_SOC_Y2_Q14', 'C', 'I see micro and macro as separate. I struggle to connect individual and structural levels.', 3),
('BA_SOC_Y2_Q14_D', 'BA_SOC_Y2_Q14', 'D', 'I only focus on one level. I can''t see connections between micro and macro.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Understanding intersectionality
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q15', 'academic', 'BA', 2, 'Academic Sociology', 'You study intersectionality—how multiple social categories (e.g., caste, gender, class) intersect to shape experiences. How do you understand this concept?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q15_A', 'BA_SOC_Y2_Q15', 'A', 'I understand intersectionality deeply. I can see how categories interact and create unique experiences that can''t be understood by looking at categories separately.', 1),
('BA_SOC_Y2_Q15_B', 'BA_SOC_Y2_Q15', 'B', 'I understand the idea but might not fully grasp its complexity. I can see categories interact.', 2),
('BA_SOC_Y2_Q15_C', 'BA_SOC_Y2_Q15', 'C', 'I find intersectionality confusing. I prefer to study categories separately.', 3),
('BA_SOC_Y2_Q15_D', 'BA_SOC_Y2_Q15', 'D', 'I reject intersectionality. Categories should be studied independently.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: Engaging with feminist sociology
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q16', 'academic', 'BA', 2, 'Academic Sociology', 'You study feminist sociology, which critiques traditional sociology for ignoring gender. How do you engage with these critiques?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q16_A', 'BA_SOC_Y2_Q16', 'A', 'I see the value of feminist critiques and can identify gender-blind assumptions. I can use critiques to refine my understanding.', 1),
('BA_SOC_Y2_Q16_B', 'BA_SOC_Y2_Q16', 'B', 'I understand critiques but might not fully engage. I can see some value.', 2),
('BA_SOC_Y2_Q16_C', 'BA_SOC_Y2_Q16', 'C', 'I dismiss critiques. Gender is not important to sociology.', 3),
('BA_SOC_Y2_Q16_D', 'BA_SOC_Y2_Q16', 'D', 'I ignore feminist sociology entirely. Traditional sociology is sufficient.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: Understanding social change
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q17', 'academic', 'BA', 2, 'Academic Sociology', 'You study theories of social change. Some emphasize structure (systems change), others emphasize agency (people create change). How do you understand social change?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q17_A', 'BA_SOC_Y2_Q17', 'A', 'I can see how both structure and agency contribute to social change. I can synthesize different perspectives on change.', 1),
('BA_SOC_Y2_Q17_B', 'BA_SOC_Y2_Q17', 'B', 'I understand different perspectives but might not fully synthesize them. I can see both matter.', 2),
('BA_SOC_Y2_Q17_C', 'BA_SOC_Y2_Q17', 'C', 'I see change as either structural or agentic, not both. I choose one perspective.', 3),
('BA_SOC_Y2_Q17_D', 'BA_SOC_Y2_Q17', 'D', 'I don''t understand how social change happens. It seems random.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Analyzing inequality
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q18', 'academic', 'BA', 2, 'Academic Sociology', 'You study inequality from multiple perspectives (class, caste, gender, region). How do you analyze inequality?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q18_A', 'BA_SOC_Y2_Q18', 'A', 'I can analyze inequality from multiple perspectives and see how they intersect. I can use different theoretical frameworks to understand inequality.', 1),
('BA_SOC_Y2_Q18_B', 'BA_SOC_Y2_Q18', 'B', 'I can analyze inequality but might focus on one perspective. I can see multiple dimensions.', 2),
('BA_SOC_Y2_Q18_C', 'BA_SOC_Y2_Q18', 'C', 'I analyze inequality from only one perspective. I can''t see multiple dimensions.', 3),
('BA_SOC_Y2_Q18_D', 'BA_SOC_Y2_Q18', 'D', 'I don''t see inequality as a sociological issue. It''s natural or individual.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Understanding research ethics
-- Signals: academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q19', 'academic', 'BA', 2, 'Academic Sociology', 'You study research ethics in sociology. Researchers must balance knowledge production with respect for research participants. How do you understand this balance?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q19_A', 'BA_SOC_Y2_Q19', 'A', 'I understand the ethical complexities deeply. I can see how researchers must balance multiple responsibilities and make thoughtful ethical decisions.', 1),
('BA_SOC_Y2_Q19_B', 'BA_SOC_Y2_Q19', 'B', 'I understand ethics matter but might not fully grasp complexities. I can see some ethical considerations.', 2),
('BA_SOC_Y2_Q19_C', 'BA_SOC_Y2_Q19', 'C', 'I see ethics as simple rules to follow. I don''t see ethical complexity.', 3),
('BA_SOC_Y2_Q19_D', 'BA_SOC_Y2_Q19', 'D', 'I don''t think much about ethics. Research is about getting data.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Synthesizing learning across semesters
-- Signals: academic_subject_persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q20', 'academic', 'BA', 2, 'Academic Sociology', 'By Year 2, you''ve studied multiple topics, theories, and methods. How does your understanding of sociology feel?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q20_A', 'BA_SOC_Y2_Q20', 'A', 'I can see connections across topics and theories. My understanding feels increasingly integrated and coherent.', 1),
('BA_SOC_Y2_Q20_B', 'BA_SOC_Y2_Q20', 'B', 'I can see some connections but my understanding feels somewhat fragmented. I''m still working on integration.', 2),
('BA_SOC_Y2_Q20_C', 'BA_SOC_Y2_Q20', 'C', 'My understanding feels fragmented. Topics seem disconnected from each other.', 3),
('BA_SOC_Y2_Q20_D', 'BA_SOC_Y2_Q20', 'D', 'My understanding feels completely fragmented. I can''t see connections between topics.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 2: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Handling increased academic expectations
-- Signals: stress_response, cognitive_processing_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q21', NULL, 'BA', 2, 'Psychological Mapping', 'In Year 2, academic expectations increase. Assignments require more independent thinking, readings are denser, and you''re expected to engage critically with theory. How do you handle this increase?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q21_A', 'BA_SOC_Y2_Q21', 'A', 'I adjust my study strategies and develop new approaches. I can adapt to increased expectations systematically.', 1),
('BA_SOC_Y2_Q21_B', 'BA_SOC_Y2_Q21', 'B', 'I work harder but might not change my approach. I can handle the increase but feel stretched.', 2),
('BA_SOC_Y2_Q21_C', 'BA_SOC_Y2_Q21', 'C', 'I feel overwhelmed by the increase. The expectations feel too demanding.', 3),
('BA_SOC_Y2_Q21_D', 'BA_SOC_Y2_Q21', 'D', 'I struggle to meet increased expectations. I feel unable to adapt.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Managing multiple theoretical perspectives
-- Signals: cognitive_processing_style, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q22', NULL, 'BA', 2, 'Psychological Mapping', 'You''re exposed to multiple theoretical perspectives that sometimes conflict. How does this feel mentally?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q22_A', 'BA_SOC_Y2_Q22', 'A', 'I find the diversity engaging. I can hold multiple perspectives and see value in different approaches.', 1),
('BA_SOC_Y2_Q22_B', 'BA_SOC_Y2_Q22', 'B', 'I find it interesting but sometimes confusing. I can manage multiple perspectives with effort.', 2),
('BA_SOC_Y2_Q22_C', 'BA_SOC_Y2_Q22', 'C', 'I find it mentally taxing. Multiple perspectives feel overwhelming.', 3),
('BA_SOC_Y2_Q22_D', 'BA_SOC_Y2_Q22', 'D', 'I find it stressful and confusing. I prefer one clear perspective.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Confidence in academic judgment
-- Signals: self_trust, decision_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q23', NULL, 'BA', 2, 'Psychological Mapping', 'You develop your own interpretation of a text or theory, different from what''s commonly accepted. How confident are you in your interpretation?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q23_A', 'BA_SOC_Y2_Q23', 'A', 'I can defend my interpretation with reasoning. I trust my academic judgment even if it differs from others.', 1),
('BA_SOC_Y2_Q23_B', 'BA_SOC_Y2_Q23', 'B', 'I have some confidence but might seek validation. I can develop interpretations but might doubt myself.', 2),
('BA_SOC_Y2_Q23_C', 'BA_SOC_Y2_Q23', 'C', 'I doubt my interpretation if it differs. I assume others are more correct.', 3),
('BA_SOC_Y2_Q23_D', 'BA_SOC_Y2_Q23', 'D', 'I abandon interpretations that differ. I can''t trust my own judgment.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Handling academic criticism
-- Signals: emotional_recovery, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q24', NULL, 'BA', 2, 'Psychological Mapping', 'You receive critical feedback on your work. The feedback points out weaknesses or gaps. How do you respond emotionally?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q24_A', 'BA_SOC_Y2_Q24', 'A', 'I reflect on the feedback and use it to improve. I can handle criticism constructively.', 1),
('BA_SOC_Y2_Q24_B', 'BA_SOC_Y2_Q24', 'B', 'I feel briefly unsettled but can process the feedback. I can use it with some effort.', 2),
('BA_SOC_Y2_Q24_C', 'BA_SOC_Y2_Q24', 'C', 'I feel discouraged and defensive. Criticism feels personal and difficult to handle.', 3),
('BA_SOC_Y2_Q24_D', 'BA_SOC_Y2_Q24', 'D', 'I withdraw and avoid engaging with feedback. Criticism feels too difficult to process.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Motivation for continued study
-- Signals: motivation_driver, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q25', NULL, 'BA', 2, 'Psychological Mapping', 'By Year 2, the novelty of sociology has worn off. What keeps you motivated to continue studying?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q25_A', 'BA_SOC_Y2_Q25', 'A', 'Genuine curiosity and intellectual engagement. I find sociology meaningful and want to understand society better.', 1),
('BA_SOC_Y2_Q25_B', 'BA_SOC_Y2_Q25', 'B', 'A mix of interest and external expectations. I find some aspects interesting but also feel pressure to continue.', 2),
('BA_SOC_Y2_Q25_C', 'BA_SOC_Y2_Q25', 'C', 'Mainly external expectations. I continue because I''m supposed to, not because I''m genuinely engaged.', 3),
('BA_SOC_Y2_Q25_D', 'BA_SOC_Y2_Q25', 'D', 'Fear of failure or lack of alternatives. I continue because I don''t see other options.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26-Q40: Continue with remaining psychological questions following same pattern
-- Q26: Managing academic workload
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q26', NULL, 'BA', 2, 'Psychological Mapping', 'Your academic workload increases in Year 2. How do you manage multiple assignments, readings, and deadlines?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q26_A', 'BA_SOC_Y2_Q26', 'A', 'I prioritize and plan systematically. I can manage workload effectively.', 1),
('BA_SOC_Y2_Q26_B', 'BA_SOC_Y2_Q26', 'B', 'I work hard but might feel stretched. I can manage but it''s challenging.', 2),
('BA_SOC_Y2_Q26_C', 'BA_SOC_Y2_Q26', 'C', 'I feel overwhelmed. The workload feels unmanageable.', 3),
('BA_SOC_Y2_Q26_D', 'BA_SOC_Y2_Q26', 'D', 'I struggle to manage workload. I fall behind and feel unable to catch up.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: Engaging with difficult texts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q27', NULL, 'BA', 2, 'Psychological Mapping', 'You encounter dense, difficult sociological texts. How do you approach them?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q27_A', 'BA_SOC_Y2_Q27', 'A', 'I read patiently and break down complex ideas. I can engage with difficult texts systematically.', 1),
('BA_SOC_Y2_Q27_B', 'BA_SOC_Y2_Q27', 'B', 'I read but might struggle. I can engage with effort and time.', 2),
('BA_SOC_Y2_Q27_C', 'BA_SOC_Y2_Q27', 'C', 'I find difficult texts frustrating. I struggle to engage with dense material.', 3),
('BA_SOC_Y2_Q27_D', 'BA_SOC_Y2_Q27', 'D', 'I avoid difficult texts. I skip them or read superficially.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: Handling uncertainty in research
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q28', NULL, 'BA', 2, 'Psychological Mapping', 'You conduct research where outcomes are uncertain. You don''t know what you''ll find. How comfortable are you with this uncertainty?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q28_A', 'BA_SOC_Y2_Q28', 'A', 'I''m comfortable with uncertainty. I see it as part of the research process.', 1),
('BA_SOC_Y2_Q28_B', 'BA_SOC_Y2_Q28', 'B', 'I can handle uncertainty but prefer some structure. I can work with it but might feel uneasy.', 2),
('BA_SOC_Y2_Q28_C', 'BA_SOC_Y2_Q28', 'C', 'I find uncertainty stressful. I prefer clear expectations and outcomes.', 3),
('BA_SOC_Y2_Q28_D', 'BA_SOC_Y2_Q28', 'D', 'I avoid uncertain situations. I need clear structure and predictable outcomes.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Comparing with peers
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q29', NULL, 'BA', 2, 'Psychological Mapping', 'You compare your academic performance and understanding with peers. How does this affect you?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q29_A', 'BA_SOC_Y2_Q29', 'A', 'I use comparison to learn and improve. I can see differences without feeling threatened.', 1),
('BA_SOC_Y2_Q29_B', 'BA_SOC_Y2_Q29', 'B', 'I notice differences but try not to let them affect me. I can manage comparison.', 2),
('BA_SOC_Y2_Q29_C', 'BA_SOC_Y2_Q29', 'C', 'I feel pressured by comparison. I worry about how I measure up.', 3),
('BA_SOC_Y2_Q29_D', 'BA_SOC_Y2_Q29', 'D', 'I feel discouraged by comparison. I see myself as falling behind.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Recovering from academic setbacks
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q30', NULL, 'BA', 2, 'Psychological Mapping', 'You perform poorly on an assignment or exam. How quickly do you recover and adjust?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q30_A', 'BA_SOC_Y2_Q30', 'A', 'I recover quickly and adjust my approach. I can learn from setbacks.', 1),
('BA_SOC_Y2_Q30_B', 'BA_SOC_Y2_Q30', 'B', 'I recover gradually. I can learn from setbacks but might need time.', 2),
('BA_SOC_Y2_Q30_C', 'BA_SOC_Y2_Q30', 'C', 'I recover slowly. Setbacks affect me significantly.', 3),
('BA_SOC_Y2_Q30_D', 'BA_SOC_Y2_Q30', 'D', 'I struggle to recover. Setbacks feel devastating and I can''t adjust.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: Future direction clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q31', NULL, 'BA', 2, 'Psychological Mapping', 'By Year 2, how clear are you about your future direction (further study, career, etc.)?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q31_A', 'BA_SOC_Y2_Q31', 'A', 'I have clear direction and goals. I know what I want to pursue.', 1),
('BA_SOC_Y2_Q31_B', 'BA_SOC_Y2_Q31', 'B', 'I have some direction but am still exploring. I have ideas but not fully decided.', 2),
('BA_SOC_Y2_Q31_C', 'BA_SOC_Y2_Q31', 'C', 'I feel uncertain about direction. I''m exploring but unclear.', 3),
('BA_SOC_Y2_Q31_D', 'BA_SOC_Y2_Q31', 'D', 'I have no clear direction. I feel lost about the future.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Trust in academic abilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q32', NULL, 'BA', 2, 'Psychological Mapping', 'How much do you trust your academic abilities and judgment?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q32_A', 'BA_SOC_Y2_Q32', 'A', 'I trust my abilities strongly. I have confidence in my academic judgment.', 1),
('BA_SOC_Y2_Q32_B', 'BA_SOC_Y2_Q32', 'B', 'I trust my abilities moderately. I have some confidence but might doubt myself.', 2),
('BA_SOC_Y2_Q32_C', 'BA_SOC_Y2_Q32', 'C', 'I trust my abilities slightly. I often doubt my judgment.', 3),
('BA_SOC_Y2_Q32_D', 'BA_SOC_Y2_Q32', 'D', 'I rarely trust my abilities. I have little confidence in my academic judgment.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: Handling academic pressure
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q33', NULL, 'BA', 2, 'Psychological Mapping', 'When academic pressure increases (exams, deadlines, expectations), how does your performance change?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q33_A', 'BA_SOC_Y2_Q33', 'A', 'I perform better under pressure. Pressure helps me focus.', 1),
('BA_SOC_Y2_Q33_B', 'BA_SOC_Y2_Q33', 'B', 'My performance stays stable. Pressure doesn''t significantly affect me.', 2),
('BA_SOC_Y2_Q33_C', 'BA_SOC_Y2_Q33', 'C', 'My performance declines slightly. Pressure affects me but I can manage.', 3),
('BA_SOC_Y2_Q33_D', 'BA_SOC_Y2_Q33', 'D', 'My performance declines significantly. Pressure overwhelms me.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: Decision-making in academic contexts
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q34', NULL, 'BA', 2, 'Psychological Mapping', 'When making academic decisions (choosing topics, methods, interpretations), how do you approach them?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q34_A', 'BA_SOC_Y2_Q34', 'A', 'I make decisions confidently based on reasoning. I can justify my choices.', 1),
('BA_SOC_Y2_Q34_B', 'BA_SOC_Y2_Q34', 'B', 'I make decisions but might seek input. I can decide but might doubt myself.', 2),
('BA_SOC_Y2_Q34_C', 'BA_SOC_Y2_Q34', 'C', 'I struggle with decisions. I often feel uncertain and seek reassurance.', 3),
('BA_SOC_Y2_Q34_D', 'BA_SOC_Y2_Q34', 'D', 'I avoid making decisions. I prefer others to decide for me.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: Sustaining effort over time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q35', NULL, 'BA', 2, 'Psychological Mapping', 'How well do you sustain academic effort across the semester?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q35_A', 'BA_SOC_Y2_Q35', 'A', 'I maintain consistent effort throughout. I can sustain engagement over time.', 1),
('BA_SOC_Y2_Q35_B', 'BA_SOC_Y2_Q35', 'B', 'My effort fluctuates but generally stays consistent. I can sustain with some variation.', 2),
('BA_SOC_Y2_Q35_C', 'BA_SOC_Y2_Q35', 'C', 'My effort comes in bursts. I struggle to maintain consistency.', 3),
('BA_SOC_Y2_Q35_D', 'BA_SOC_Y2_Q35', 'D', 'My effort drops significantly over time. I can''t sustain engagement.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Handling ambiguity in academic work
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q36', NULL, 'BA', 2, 'Psychological Mapping', 'Sociology often involves ambiguous concepts and multiple valid interpretations. How comfortable are you with this ambiguity?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q36_A', 'BA_SOC_Y2_Q36', 'A', 'I''m comfortable with ambiguity. I can work with multiple interpretations.', 1),
('BA_SOC_Y2_Q36_B', 'BA_SOC_Y2_Q36', 'B', 'I can handle ambiguity but prefer clarity. I can work with it but might feel uneasy.', 2),
('BA_SOC_Y2_Q36_C', 'BA_SOC_Y2_Q36', 'C', 'I find ambiguity stressful. I prefer clear, definitive answers.', 3),
('BA_SOC_Y2_Q36_D', 'BA_SOC_Y2_Q36', 'D', 'I avoid ambiguous situations. I need clear, unambiguous answers.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: Identity alignment with sociology
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q37', NULL, 'BA', 2, 'Psychological Mapping', 'How well does sociology align with your personal identity and values?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q37_A', 'BA_SOC_Y2_Q37', 'A', 'Sociology strongly aligns with my identity and values. I feel a strong connection.', 1),
('BA_SOC_Y2_Q37_B', 'BA_SOC_Y2_Q37', 'B', 'Sociology somewhat aligns. I feel some connection but might have questions.', 2),
('BA_SOC_Y2_Q37_C', 'BA_SOC_Y2_Q37', 'C', 'Sociology doesn''t align well. I feel disconnected from the field.', 3),
('BA_SOC_Y2_Q37_D', 'BA_SOC_Y2_Q37', 'D', 'Sociology conflicts with my identity. I feel misaligned.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Energy management during study
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q38', NULL, 'BA', 2, 'Psychological Mapping', 'During long study sessions, how does your mental energy change?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q38_A', 'BA_SOC_Y2_Q38', 'A', 'My energy remains stable. I can maintain focus throughout.', 1),
('BA_SOC_Y2_Q38_B', 'BA_SOC_Y2_Q38', 'B', 'My energy fluctuates but generally stays adequate. I can maintain with breaks.', 2),
('BA_SOC_Y2_Q38_C', 'BA_SOC_Y2_Q38', 'C', 'My energy drops significantly. I struggle to maintain focus.', 3),
('BA_SOC_Y2_Q38_D', 'BA_SOC_Y2_Q38', 'D', 'My energy drains quickly. I can''t sustain focus.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: Adaptability to new academic challenges
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q39', NULL, 'BA', 2, 'Psychological Mapping', 'When faced with new academic challenges (new topics, methods, expectations), how do you adapt?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q39_A', 'BA_SOC_Y2_Q39', 'A', 'I adapt quickly and effectively. I can adjust to new challenges systematically.', 1),
('BA_SOC_Y2_Q39_B', 'BA_SOC_Y2_Q39', 'B', 'I adapt but might need time. I can adjust but might feel uncertain initially.', 2),
('BA_SOC_Y2_Q39_C', 'BA_SOC_Y2_Q39', 'C', 'I struggle to adapt. New challenges feel difficult to handle.', 3),
('BA_SOC_Y2_Q39_D', 'BA_SOC_Y2_Q39', 'D', 'I resist adaptation. I prefer familiar approaches and avoid new challenges.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Overall academic confidence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y2_Q40', NULL, 'BA', 2, 'Psychological Mapping', 'Overall, how confident do you feel about your academic abilities in sociology?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y2_Q40_A', 'BA_SOC_Y2_Q40', 'A', 'I feel strongly confident. I trust my abilities and judgment.', 1),
('BA_SOC_Y2_Q40_B', 'BA_SOC_Y2_Q40', 'B', 'I feel moderately confident. I have some trust in my abilities.', 2),
('BA_SOC_Y2_Q40_C', 'BA_SOC_Y2_Q40', 'C', 'I feel slightly confident. I often doubt my abilities.', 3),
('BA_SOC_Y2_Q40_D', 'BA_SOC_Y2_Q40', 'D', 'I feel very little confidence. I doubt my abilities significantly.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 035 COMPLETE
-- =====================================================
-- BA Sociology Year 2 - 40 questions (Q1-Q40) inserted
-- Signal mappings exist in Migration 038
-- =====================================================

