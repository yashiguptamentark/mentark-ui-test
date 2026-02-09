-- =====================================================
-- MIGRATION 036: Insert BA Sociology Year 3 Questions and Options
-- BA Sociology Year 3 - 40 Questions (Q1-Q40)
-- =====================================================
-- 
-- This migration inserts:
-- - 40 BA Sociology Year 3 questions (BA_SOC_Y3_Q1 to BA_SOC_Y3_Q40)
-- - 160 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Questions converted from prose to multiple-choice format
-- - Options reflect different clarity levels for signal mapping
-- - Year = 3 for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- YEAR 3: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Defining own research question
-- Signals: motivation_driver, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q1', 'academic', 'BA', 3, 'Academic Sociology', 'You''re selecting electives for Year 3 and designing an independent research project. Rather than being handed a research question, you must define your own. What social phenomenon or question genuinely interests you? How would you frame it as a sociological research question (not just curiosity, but theoretically informed inquiry)?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q1_A', 'BA_SOC_Y3_Q1', 'A', 'I have a genuine interest in a specific social phenomenon and can frame it as a theoretically informed research question. I can connect my curiosity to sociological concepts and identify how to study it systematically.', 1),
('BA_SOC_Y3_Q1_B', 'BA_SOC_Y3_Q1', 'B', 'I have some interests, though I might struggle to frame them as theoretically informed questions. I can identify phenomena I care about, though I need help connecting them to sociological frameworks.', 2),
('BA_SOC_Y3_Q1_C', 'BA_SOC_Y3_Q1', 'C', 'I don''t have clear interests or I''m choosing based on what seems easiest or required. I struggle to frame questions theoretically and might be extrinsically motivated rather than genuinely curious.', 3),
('BA_SOC_Y3_Q1_D', 'BA_SOC_Y3_Q1', 'D', 'I have no genuine interest and am just completing requirements. I can''t identify what genuinely interests me or frame questions theoretically. I''m purely extrinsically motivated.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q2: Intentional framework assembly
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q2', 'academic', 'BA', 3, 'Academic Sociology', 'Over three years, you''ve been exposed to multiple sociological traditions and perspectives—Marx and Durkheim, Indian sociology and Western canon, quantitative and qualitative methods, functionalism and critical theory. As you develop your own research, you''re not adopting one "correct" approach but rather assembling a framework suited to your question. Describe how you would intentionally choose and combine theoretical and methodological tools.', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q2_A', 'BA_SOC_Y3_Q2', 'A', 'I make deliberate choices based on my research question, with reasoned justification. I can explain why I choose specific theories and methods, how they complement each other, and how they suit my question. I systematically assemble a coherent framework.', 1),
('BA_SOC_Y3_Q2_B', 'BA_SOC_Y3_Q2', 'B', 'I try to make intentional choices, though I might not have complete clarity on all the reasoning. I can combine theories and methods, though my framework assembly might be somewhat unsystematic.', 2),
('BA_SOC_Y3_Q2_C', 'BA_SOC_Y3_Q2', 'C', 'I find it difficult to intentionally assemble frameworks. I might choose approaches passively or unsystematically, without clear justification. I struggle to combine theories and methods coherently.', 3),
('BA_SOC_Y3_Q2_D', 'BA_SOC_Y3_Q2', 'D', 'I don''t intentionally assemble frameworks. I adopt approaches passively or randomly, without systematic reasoning. I can''t explain why I choose specific theories or methods.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q3: Productive misfit between theory and data
-- Signals: academic_theory_application_gap, academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q3', 'academic', 'BA', 3, 'Academic Sociology', 'You''re conducting your own research project. You''ve collected data (or are analyzing a case). You discover something unexpected—a pattern that contradicts your theoretical expectations, or complicates your hypothesis. Rather than dismissing the surprise, you realize it''s valuable. How do you think about this unexpected finding?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q3_A', 'BA_SOC_Y3_Q3', 'A', 'I see the unexpected finding as valuable and productive. It teaches me about the relationship between theory and empirical reality. I revise my thinking based on the surprise and see it as an opportunity to refine my understanding.', 1),
('BA_SOC_Y3_Q3_B', 'BA_SOC_Y3_Q3', 'B', 'I recognize the finding is unexpected and try to understand it. I can see it might be valuable, though I might struggle with how to revise my thinking. I''m working through the surprise.', 2),
('BA_SOC_Y3_Q3_C', 'BA_SOC_Y3_Q3', 'C', 'I find the unexpected finding frustrating. It contradicts my expectations and I''m not sure how to handle it. I might dismiss it or feel confused about what it means.', 3),
('BA_SOC_Y3_Q3_D', 'BA_SOC_Y3_Q3', 'D', 'I dismiss the unexpected finding or see it as a problem. If it contradicts theory, then either the data is wrong or I''m interpreting it incorrectly. I can''t see value in surprises that contradict expectations.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q4: Understanding knowledge production
-- Signals: academic_subject_persistence, academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q4', 'academic', 'BA', 3, 'Academic Sociology', 'Reflect on what you''ve learned about how sociological knowledge is produced. Sociology is not a collection of facts, but an ongoing conversation among scholars, conducted through research, debate, critique, revision. You''re now entering this conversation—through your research project, perhaps through internships or graduate study. How do you understand your role in knowledge production?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q4_A', 'BA_SOC_Y3_Q4', 'A', 'I see my role as an active participant in knowledge production. I understand my responsibility to the discipline and to the people I study. I''m entering the conversation, not just consuming knowledge passively.', 1),
('BA_SOC_Y3_Q4_B', 'BA_SOC_Y3_Q4', 'B', 'I understand that I''m entering a conversation, though I might still feel more like a consumer than a producer. I''m working on understanding my role and responsibilities.', 2),
('BA_SOC_Y3_Q4_C', 'BA_SOC_Y3_Q4', 'C', 'I still see myself primarily as a consumer of knowledge. I don''t fully understand my role in knowledge production or feel responsible for contributing to the conversation.', 3),
('BA_SOC_Y3_Q4_D', 'BA_SOC_Y3_Q4', 'D', 'I see myself only as a passive consumer. I don''t see myself as entering a conversation or having a role in knowledge production. I just consume what others produce.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q5: Synthetic theory application
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q5', 'academic', 'BA', 3, 'Academic Sociology', 'You''ve studied sociological theory extensively. You can explain Marx''s class theory, Durkheim''s solidarity, Weber''s authority types, feminist critiques, postcolonial perspectives. But beyond reproducing these theories, can you use them to see something new? Can you take a contemporary social phenomenon (e.g., gig economy labor, online community formation, caste activism) and use multiple theories to illuminate different aspects?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q5_A', 'BA_SOC_Y3_Q5', 'A', 'I can apply multiple theories to illuminate different aspects of a phenomenon. I can see how Marx, Weber, feminist theory, etc., each reveal different dimensions. I use theories synthetically to see something new, not just reproduce them.', 1),
('BA_SOC_Y3_Q5_B', 'BA_SOC_Y3_Q5', 'B', 'I can apply theories to phenomena, though I might use one theory at a time rather than multiple synthetically. I can see how theories illuminate aspects, though I might not fully integrate multiple perspectives.', 2),
('BA_SOC_Y3_Q5_C', 'BA_SOC_Y3_Q5', 'C', 'I can apply theories but mainly reproduce them. I struggle to use multiple theories synthetically or to see something new. My application is surface-level rather than deep.', 3),
('BA_SOC_Y3_Q5_D', 'BA_SOC_Y3_Q5', 'D', 'I can only reproduce theories, not apply them to see new things. I can''t use theories to illuminate phenomena or apply multiple theories synthetically. I''m stuck at reproduction.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q6: Moving from student to specialist
-- Signals: identity_clarity, academic_subject_persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q6', 'academic', 'BA', 3, 'Academic Sociology', 'By Year 3, you''ve engaged with specialized subfields—perhaps gender, stratification, development, religion. These subfields have their own literatures, debates, and orientations. You''re developing expertise in your area(s) of interest. How does it feel to be moving from student to someone with specialized knowledge?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q6_A', 'BA_SOC_Y3_Q6', 'A', 'I recognize my emerging expertise and feel a sense of responsibility that comes with it. I can see gaps in others'' understanding that I now understand, and I feel accountable for using my knowledge thoughtfully.', 1),
('BA_SOC_Y3_Q6_B', 'BA_SOC_Y3_Q6', 'B', 'I feel I''m developing some expertise, though I might still feel like a student in many ways. I can see some gaps in understanding, though I might not fully feel the responsibility yet.', 2),
('BA_SOC_Y3_Q6_C', 'BA_SOC_Y3_Q6', 'C', 'I still feel primarily like a student. I don''t feel I have specialized knowledge or expertise. I can''t recognize gaps in others'' understanding that I understand.', 3),
('BA_SOC_Y3_Q6_D', 'BA_SOC_Y3_Q6', 'D', 'I still have a student mindset and don''t see myself as having expertise. I don''t feel any responsibility that comes with knowledge. I''m just learning, not developing specialized knowledge.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q7: Engaging with cutting-edge scholarship
-- Signals: academic_conceptual_understanding, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q7', 'academic', 'BA', 3, 'Academic Sociology', 'You''re reading cutting-edge research in your field of interest. You notice that scholars at the forefront are not just applying established theory, but revising it, proposing new concepts, challenging each other. You realize the field is alive—evolving, contested, dynamic. How does this knowledge shape how you approach your research?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q7_A', 'BA_SOC_Y3_Q7', 'A', 'I feel energized by the debate and see it as exciting. I understand scholarship as a living conversation and feel I can contribute ideas. This shapes my research approach positively.', 1),
('BA_SOC_Y3_Q7_B', 'BA_SOC_Y3_Q7', 'B', 'I find it somewhat exciting but also somewhat daunting. I can see the field is dynamic, though I might feel uncertain about how to engage with cutting-edge debates. I''m working on it.', 2),
('BA_SOC_Y3_Q7_C', 'BA_SOC_Y3_Q7', 'C', 'I find it intimidating. The evolving, contested nature of the field makes me feel uncertain and passive. I might avoid engaging with cutting-edge scholarship.', 3),
('BA_SOC_Y3_Q7_D', 'BA_SOC_Y3_Q7', 'D', 'I find it very intimidating and overwhelming. I feel passive and unable to engage. The dynamic nature of the field makes me feel like I can''t keep up or contribute.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q8: Real-world research dilemmas
-- Signals: academic_abstraction_handling, decision_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q8', 'academic', 'BA', 3, 'Academic Sociology', 'You''ve learned from your methods coursework about research design, sampling, validity, reflexivity. As you conduct your own research, you confront ethical and practical dilemmas—e.g., tension between rigorous methodology and pragmatic constraints, between protecting participant confidentiality and providing rich context, between your research question and what participants actually want to tell you. How do you navigate these real-world complexities?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q8_A', 'BA_SOC_Y3_Q8', 'A', 'I navigate these tensions by making principled choices. I can balance competing demands, exercise judgment in the absence of clear rules, and make decisions that honor both methodological rigor and practical/ethical considerations.', 1),
('BA_SOC_Y3_Q8_B', 'BA_SOC_Y3_Q8', 'B', 'I try to navigate the tensions, though I might struggle with some dilemmas. I can make some principled choices, though I might need guidance on complex situations.', 2),
('BA_SOC_Y3_Q8_C', 'BA_SOC_Y3_Q8', 'C', 'I find these dilemmas difficult and might feel paralyzed. I prefer clear rules and struggle to exercise judgment when rules don''t provide clear answers. I might be rule-bound.', 3),
('BA_SOC_Y3_Q8_D', 'BA_SOC_Y3_Q8', 'D', 'I feel completely paralyzed by these dilemmas. I can''t navigate tensions or make principled choices. I need clear rules and can''t exercise judgment in their absence.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q9: Judgment under uncertainty in research
-- Signals: decision_style, self_trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q9', 'academic', 'BA', 3, 'Academic Sociology', 'Reflect on a moment in your research when you had to make a judgment call—about how to code data, which interpretation of ambiguous results to pursue, whether a participant''s account was representative. You couldn''t look up "the right answer." You had to exercise judgment. How did you make that decision?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q9_A', 'BA_SOC_Y3_Q9', 'A', 'I made the decision with confidence, using my analytical judgment. I can justify my choice based on evidence, theoretical considerations, and methodological principles. I trust my judgment.', 1),
('BA_SOC_Y3_Q9_B', 'BA_SOC_Y3_Q9', 'B', 'I made a decision, though I might have felt somewhat uncertain. I can justify my choice, though I might have second-guessed myself or sought validation.', 2),
('BA_SOC_Y3_Q9_C', 'BA_SOC_Y3_Q9', 'C', 'I felt uncertain and might have second-guessed my decision. I struggled to exercise judgment and might have deferred to others or avoided making the call.', 3),
('BA_SOC_Y3_Q9_D', 'BA_SOC_Y3_Q9', 'D', 'I felt very uncertain and couldn''t make the decision confidently. I second-guessed myself constantly and couldn''t trust my judgment. I avoided or deferred the decision.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q10: Researcher responsibility in presenting findings
-- Signals: academic_revision_effectiveness, decision_style
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q10', 'academic', 'BA', 3, 'Academic Sociology', 'You''re writing about your research findings. You realize you can present them in different ways—emphasizing individual agency vs. structural constraint, focusing on continuity vs. change, highlighting success stories vs. struggles. Each framing is defensible, but each tells a somewhat different story. How do you think about your responsibility as a researcher in how you present findings?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q10_A', 'BA_SOC_Y3_Q10', 'A', 'I consider my responsibility carefully and make thoughtful framing choices. I''m aware of how different framings tell different stories, and I choose based on what best represents the data and serves the research purpose.', 1),
('BA_SOC_Y3_Q10_B', 'BA_SOC_Y3_Q10', 'B', 'I try to consider my responsibility, though I might not always be fully aware of framing choices. I make some thoughtful decisions, though I might need more reflection on presentation choices.', 2),
('BA_SOC_Y3_Q10_C', 'BA_SOC_Y3_Q10', 'C', 'I''m not very aware of how framing choices affect the story. I might present findings without much reflection on responsibility or the implications of different framings.', 3),
('BA_SOC_Y3_Q10_D', 'BA_SOC_Y3_Q10', 'D', 'I''m unaware of framing choices or my responsibility in presenting findings. I present findings without considering how different framings tell different stories.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q11: Managing critical consciousness
-- Signals: stress_response, academic_subject_persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q11', 'academic', 'BA', 3, 'Academic Sociology', 'Over three years, you''ve been sociologically educated to notice power—class power, gender power, caste power, racial power, etc. This critical consciousness is valuable, but it can also be overwhelming. You see injustice everywhere. How do you carry this consciousness without despair?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q11_A', 'BA_SOC_Y3_Q11', 'A', 'I maintain intellectual rigor and empathy without falling into cynicism. I can engage with injustice without despair, staying committed to understanding and addressing it. I balance critical awareness with hope and action.', 1),
('BA_SOC_Y3_Q11_B', 'BA_SOC_Y3_Q11', 'B', 'I try to maintain balance, though I might sometimes feel overwhelmed. I can engage with injustice, though I might struggle with despair or cynicism at times. I''m working on maintaining commitment.', 2),
('BA_SOC_Y3_Q11_C', 'BA_SOC_Y3_Q11', 'C', 'I find it difficult to carry this consciousness without despair. I might fall into cynicism or feel overwhelmed by injustice. I struggle to maintain intellectual commitment amid the awareness of injustice.', 3),
('BA_SOC_Y3_Q11_D', 'BA_SOC_Y3_Q11', 'D', 'I feel overwhelmed and either cynical or avoidant. I can''t carry critical consciousness without despair. I either shut down or avoid engaging with injustice to protect myself.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q12: Translation of knowledge to lay audience
-- Signals: academic_revision_effectiveness, self_trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q12', 'academic', 'BA', 3, 'Academic Sociology', 'You''re in conversation with someone (family, peer, colleague) who doesn''t have sociological training. They''re not familiar with your research area or theoretical frameworks. How do you translate sociological knowledge into language they can understand?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q12_A', 'BA_SOC_Y3_Q12', 'A', 'I can translate clearly and confidently. I can convey the significance of my research without jargon, using accessible language while maintaining accuracy. I''m confident in my understanding as the basis for translation.', 1),
('BA_SOC_Y3_Q12_B', 'BA_SOC_Y3_Q12', 'B', 'I can translate, though I might struggle with some concepts. I can simplify most ideas, though I might need to work on making everything accessible. I''m somewhat confident.', 2),
('BA_SOC_Y3_Q12_C', 'BA_SOC_Y3_Q12', 'C', 'I find it difficult to translate. I can''t simplify concepts well or I feel insecure about my understanding. I might rely on jargon or struggle to explain clearly.', 3),
('BA_SOC_Y3_Q12_D', 'BA_SOC_Y3_Q12', 'D', 'I can''t translate sociological knowledge. I can''t simplify concepts or I''m too insecure about my understanding to explain. I avoid explaining or rely entirely on jargon.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q13: Critical reading without relativism
-- Signals: cognitive_processing_style, academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q13', 'academic', 'BA', 3, 'Academic Sociology', 'You''ve read extensively in sociology. You''ve noticed that different scholars—even those studying similar phenomena—sometimes come to different conclusions. These differences aren''t just about data quality or methodology; they reflect different theoretical commitments, different politics, different life experiences. How do you read scholarship critically without falling into relativism (all perspectives equally valid) or dogmatism (one perspective is right)?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q13_A', 'BA_SOC_Y3_Q13', 'A', 'I evaluate scholarship critically, distinguishing quality while recognizing perspectival differences. I can assess evidence, methodology, and argumentation without falling into relativism or dogmatism. I see nuance.', 1),
('BA_SOC_Y3_Q13_B', 'BA_SOC_Y3_Q13', 'B', 'I try to read critically, though I might struggle with evaluation. I can see perspectival differences, though I might not always distinguish quality effectively. I''m working on critical evaluation.', 2),
('BA_SOC_Y3_Q13_C', 'BA_SOC_Y3_Q13', 'C', 'I might fall into relativism (all perspectives equally valid) or dogmatism (one perspective is right). I struggle to evaluate critically and navigate scholarly pluralism without these extremes.', 3),
('BA_SOC_Y3_Q13_D', 'BA_SOC_Y3_Q13', 'D', 'I fall into relativism or dogmatism. I either see all perspectives as equally valid or insist one is right. I can''t evaluate critically or navigate pluralism.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q14: Engaging Indian sociology tradition
-- Signals: identity_clarity, academic_conceptual_understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q14', 'academic', 'BA', 3, 'Academic Sociology', 'Think about the Indian sociological tradition—scholars like M.N. Srinivas, Louis Dumont, André Béteille, Veena Das. Their work is grounded in Indian context and engaged with Indian sociological questions. How do you think about the relationship between Western/global sociology and Indian sociology?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q14_A', 'BA_SOC_Y3_Q14', 'A', 'I engage with both traditions and integrate them. I see value in both Western/global and Indian sociology, and I can navigate them without dismissing one or subsuming one under the other. Neither is more authoritative.', 1),
('BA_SOC_Y3_Q14_B', 'BA_SOC_Y3_Q14', 'B', 'I can see value in both traditions, though I might prefer one. I''m working on integrating them and navigating the relationship between Western and Indian sociology.', 2),
('BA_SOC_Y3_Q14_C', 'BA_SOC_Y3_Q14', 'C', 'I might dismiss one tradition or see one as more authoritative. I struggle to engage with both traditions equally or to integrate them without subsuming one under the other.', 3),
('BA_SOC_Y3_Q14_D', 'BA_SOC_Y3_Q14', 'D', 'I dismiss one tradition or see one as definitively more authoritative. I can''t engage with both or integrate them. I see one as correct and the other as subordinate or wrong.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q15: Envisioning sociology beyond academia
-- Signals: identity_clarity, academic_subject_persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q15', 'academic', 'BA', 3, 'Academic Sociology', 'You''re considering what comes after Year 3: postgraduate study, research positions, policy work, development organizations, social movement work, or something else. You''re realizing that sociology is not just an academic discipline, but also a set of skills, perspectives, and commitments that can be mobilized in various fields. Describe how you see your sociological training being useful beyond academia.', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q15_A', 'BA_SOC_Y3_Q15', 'A', 'I see multiple applications of sociological training beyond academia. I''m excited about particular career paths and can articulate how sociological skills, perspectives, and commitments are useful in various fields.', 1),
('BA_SOC_Y3_Q15_B', 'BA_SOC_Y3_Q15', 'B', 'I can see some applications beyond academia, though I might primarily see academia or be uncertain about other paths. I''m working on envisioning sociology in broader contexts.', 2),
('BA_SOC_Y3_Q15_C', 'BA_SOC_Y3_Q15', 'C', 'I only see academia as the path, or I dismiss sociology''s value beyond academia. I can''t envision how sociological training is useful in other fields.', 3),
('BA_SOC_Y3_Q15_D', 'BA_SOC_Y3_Q15', 'D', 'I only see academia or I dismiss sociology entirely. I can''t see how sociological training is useful beyond academic research, or I don''t see value in sociology at all.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q16: Navigating advocacy-analysis tension
-- Signals: stress_response, academic_abstraction_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q16', 'academic', 'BA', 3, 'Academic Sociology', 'You''ve been researching a topic that connects to real social struggles or injustices (e.g., gender violence, caste discrimination, labor exploitation). You''re aware that your research has stakes—it could inform policy, advocacy, or social change. But you''re also trained to maintain analytical distance and intellectual rigor. How do you navigate the tension between advocacy and analysis?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q16_A', 'BA_SOC_Y3_Q16', 'A', 'I can be both committed and critical. I navigate the tension by maintaining intellectual rigor while being committed to social change. I see this as a "both/and" rather than a false choice.', 1),
('BA_SOC_Y3_Q16_B', 'BA_SOC_Y3_Q16', 'B', 'I try to balance commitment and critical analysis, though I might struggle with the tension. I can see both are important, though I might waver between them.', 2),
('BA_SOC_Y3_Q16_C', 'BA_SOC_Y3_Q16', 'C', 'I find the tension difficult and might see it as a false choice. I might waver between being purely analytical or purely advocacy-oriented, struggling to integrate both.', 3),
('BA_SOC_Y3_Q16_D', 'BA_SOC_Y3_Q16', 'D', 'I see it as a false choice and can''t navigate the tension. I either abandon analytical rigor for advocacy or abandon commitment for analysis. I can''t do both.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q17: Reflexivity about positionality
-- Signal: academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q17', 'academic', 'BA', 3, 'Academic Sociology', 'Reflect on your own positionality—your social location in terms of caste, class, gender, religion, region, etc. How has your positionality shaped what questions you ask, which communities you study, how people respond to you as a researcher? Can you turn this awareness into reflexivity that strengthens your research?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q17_A', 'BA_SOC_Y3_Q17', 'A', 'I can turn awareness of positionality into reflexivity that strengthens my research. I understand how my social location shapes my research and use this understanding to improve my work rather than being paralyzed by it.', 1),
('BA_SOC_Y3_Q17_B', 'BA_SOC_Y3_Q17', 'B', 'I have some awareness of positionality, though I might struggle to turn it into productive reflexivity. I can see how it might affect my research, though I might need help using it to strengthen my work.', 2),
('BA_SOC_Y3_Q17_C', 'BA_SOC_Y3_Q17', 'C', 'I have awareness but it might paralyze me. I understand positionality affects research, but I struggle to use this awareness productively. I might feel stuck or uncertain.', 3),
('BA_SOC_Y3_Q17_D', 'BA_SOC_Y3_Q17', 'D', 'I''m paralyzed by awareness of positionality. I can''t turn it into productive reflexivity and feel stuck. The awareness undermines rather than strengthens my research.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q18: Living with sociological consciousness
-- Signals: identity_clarity, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q18', 'academic', 'BA', 3, 'Academic Sociology', 'By Year 3, you''ve developed a way of thinking sociologically—noticing social patterns, questioning taken-for-granted assumptions, seeing connections between individual experiences and social structures. This has become part of how you see the world. Do you find this liberating? Alienating? Both? How do you live in a world where most people don''t think sociologically?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q18_A', 'BA_SOC_Y3_Q18', 'A', 'I find it liberating and integrated into my worldview. I can live with sociological consciousness in a world where most don''t think this way. I see it as a valuable perspective that enhances rather than alienates.', 1),
('BA_SOC_Y3_Q18_B', 'BA_SOC_Y3_Q18', 'B', 'I find it somewhat liberating but also somewhat alienating. I can integrate it, though it might create some tension with others who don''t think sociologically. I''m working on living with this consciousness.', 2),
('BA_SOC_Y3_Q18_C', 'BA_SOC_Y3_Q18', 'C', 'I find it alienating or I compartmentalize it. I might keep sociological thinking separate from my life, or I find it difficult to live with this consciousness in a world where most don''t share it.', 3),
('BA_SOC_Y3_Q18_D', 'BA_SOC_Y3_Q18', 'D', 'I find it very alienating. I can''t integrate sociological consciousness into my life, or I feel isolated and disconnected from others who don''t think this way.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q19: Willingness to revise thinking
-- Signals: emotional_recovery, academic_revision_effectiveness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q19', 'academic', 'BA', 3, 'Academic Sociology', 'You''re reading a recent study in your field that challenges something you thought you understood. You feel defensive initially, but as you engage more carefully, you realize the study has a point and requires you to revise your thinking. You''re not devastated by this; you see it as normal. What changed from earlier in your degree, when finding yourself "wrong" felt more threatening?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q19_A', 'BA_SOC_Y3_Q19', 'A', 'I can revise my thinking readily and see it as growth. I''ve developed intellectual humility and resilience. Revising my thinking doesn''t feel threatening; it feels like learning and development.', 1),
('BA_SOC_Y3_Q19_B', 'BA_SOC_Y3_Q19', 'B', 'I can revise my thinking, though I might still feel some discomfort. I''ve developed some resilience, though revising might still feel somewhat challenging. I''m working on seeing it as growth.', 2),
('BA_SOC_Y3_Q19_C', 'BA_SOC_Y3_Q19', 'C', 'I still feel defensive when challenged. Revising my thinking feels threatening, and I might resist or avoid engaging with challenges to my understanding.', 3),
('BA_SOC_Y3_Q19_D', 'BA_SOC_Y3_Q19', 'D', 'I feel devastated when I need to revise my thinking. I''m very defensive and can''t handle challenges to my understanding. Finding myself "wrong" is deeply threatening.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q20: Synthesis of learning and transformation
-- Signals: academic_subject_persistence, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q20', 'academic', 'BA', 3, 'Academic Sociology', 'Looking back on three years of sociological education, what''s the most important thing you''ve learned? Not a fact, not a theory, but something about how to think, how to engage with the world, how to approach problems. How has sociology changed you?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q20_A', 'BA_SOC_Y3_Q20', 'A', 'I can articulate how sociology has transformed how I think, engage with the world, and approach problems. I''ve internalized sociology as a way of seeing and being, not just content. I recognize the transformative impact.', 1),
('BA_SOC_Y3_Q20_B', 'BA_SOC_Y3_Q20', 'B', 'I can see some transformation, though I might still see sociology primarily as content. I''m working on articulating how it has changed my thinking and approach to problems.', 2),
('BA_SOC_Y3_Q20_C', 'BA_SOC_Y3_Q20', 'C', 'I see sociology primarily as content—facts and theories I''ve learned. I don''t see much transformation in how I think or approach problems. It''s knowledge, not a way of being.', 3),
('BA_SOC_Y3_Q20_D', 'BA_SOC_Y3_Q20', 'D', 'I see sociology only as content. I haven''t internalized it as a way of thinking or being. It hasn''t transformed how I engage with the world or approach problems.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- YEAR 3: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Clarity about future direction
-- Signals: identity_clarity, motivation_driver
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q21', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re at a point where you need to make significant decisions about your future—career direction, whether to pursue further study, what kind of work environment suits you. How clear is your sense of direction?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q21_A', 'BA_SOC_Y3_Q21', 'A', 'I have clear direction and feel I''ve had good opportunities to explore different possibilities. I can make informed choices about my future path.', 1),
('BA_SOC_Y3_Q21_B', 'BA_SOC_Y3_Q21', 'B', 'I have some clarity, though I might still be exploring. I''ve had some opportunities to explore, though I might need more to make fully informed choices.', 2),
('BA_SOC_Y3_Q21_C', 'BA_SOC_Y3_Q21', 'C', 'I''m uncertain about my direction. I haven''t had enough opportunities to explore, or I''m still drifting. I need more clarity to make informed choices.', 3),
('BA_SOC_Y3_Q21_D', 'BA_SOC_Y3_Q21', 'D', 'I''m very uncertain and drifting. I haven''t had opportunities to explore, and I can''t make informed choices about my future. I feel lost.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q22: Developing intellectual perspective
-- Signals: self_trust, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q22', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Think about your intellectual development over three years. Can you articulate a perspective or viewpoint that''s recognizably yours—not just what professors or textbooks say, but how you see and interpret sociological questions?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q22_A', 'BA_SOC_Y3_Q22', 'A', 'I can articulate my own perspective confidently. I have a recognizably mine way of seeing and interpreting sociological questions. I would defend it in debate with peers or established scholars.', 1),
('BA_SOC_Y3_Q22_B', 'BA_SOC_Y3_Q22', 'B', 'I''m developing my own perspective, though I might still rely somewhat on what professors or textbooks say. I can articulate some of my views, though I might lack full confidence.', 2),
('BA_SOC_Y3_Q22_C', 'BA_SOC_Y3_Q22', 'C', 'I mainly reproduce what professors or textbooks say. I don''t have a recognizably mine perspective yet. I struggle to articulate my own way of seeing sociological questions.', 3),
('BA_SOC_Y3_Q22_D', 'BA_SOC_Y3_Q22', 'D', 'I only reproduce others'' perspectives. I can''t articulate my own viewpoint or way of interpreting sociological questions. I just repeat what I''ve been taught.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q23: Integration of critical consciousness
-- Signals: identity_clarity, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q23', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re aware that your training in critical sociology—noticing injustice, questioning power, imagining alternatives—gives you a lens for engagement with the world. But you''re also aware this can create tension with family, community, friends who don''t share this perspective. How do you navigate this?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q23_A', 'BA_SOC_Y3_Q23', 'A', 'I can navigate the tension and feel connected to others with similar awareness. I''ve integrated critical consciousness into my worldview while managing social tensions productively.', 1),
('BA_SOC_Y3_Q23_B', 'BA_SOC_Y3_Q23', 'B', 'I try to navigate the tension, though it can be challenging. I might feel somewhat isolated at times, but I can manage the social tensions and find connection with others who share similar awareness.', 2),
('BA_SOC_Y3_Q23_C', 'BA_SOC_Y3_Q23', 'C', 'I find the tension difficult and might feel isolated or compartmentalize my critical consciousness. I struggle to integrate it while managing social tensions with family, community, or friends.', 3),
('BA_SOC_Y3_Q23_D', 'BA_SOC_Y3_Q23', 'D', 'I feel very isolated or I compartmentalize completely. I can''t navigate the tension and either feel disconnected from others or keep critical consciousness separate from my relationships.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q24: Growth in intellectual capabilities
-- Signals: self_trust, emotional_recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q24', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Consider your growth over three years: from struggling with abstraction (Year 1), to managing theory-practice gaps (Year 2), to synthesizing complex knowledge (Year 3). How do you feel about your intellectual capabilities now?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q24_A', 'BA_SOC_Y3_Q24', 'A', 'I recognize my growth and feel confident in my intellectual capabilities. I can take on complex problems and work through them. I have a growth narrative and see how I''ve developed.', 1),
('BA_SOC_Y3_Q24_B', 'BA_SOC_Y3_Q24', 'B', 'I recognize some growth, though I might still have some imposter syndrome. I can handle complex problems, though I might lack full confidence. I''m working on recognizing my capabilities.', 2),
('BA_SOC_Y3_Q24_C', 'BA_SOC_Y3_Q24', 'C', 'I still feel like I have imposter syndrome. I don''t fully recognize my growth or feel confident in my intellectual capabilities. I struggle to see how I''ve developed.', 3),
('BA_SOC_Y3_Q24_D', 'BA_SOC_Y3_Q24', 'D', 'I still have strong imposter syndrome. I don''t recognize growth or feel confident at all. I can''t take on complex problems or see my intellectual development.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q25: Degree satisfaction and alignment
-- Signals: motivation_driver, self_trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q25', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''ve invested three years in sociology—time, effort, intellectual energy. Has this investment felt worthwhile?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q25_A', 'BA_SOC_Y3_Q25', 'A', 'The investment has felt worthwhile. I''ve gotten what I hoped from this degree, and my expectations have been met or exceeded. I''m satisfied with the experience.', 1),
('BA_SOC_Y3_Q25_B', 'BA_SOC_Y3_Q25', 'B', 'The investment has mostly felt worthwhile, though there might be some aspects that disappointed me. Overall, I''ve gotten what I hoped, though not everything was perfect.', 2),
('BA_SOC_Y3_Q25_C', 'BA_SOC_Y3_Q25', 'C', 'I feel somewhat disappointed. The investment hasn''t fully met my expectations, and there are aspects I wish I''d experienced differently. I''m not fully satisfied.', 3),
('BA_SOC_Y3_Q25_D', 'BA_SOC_Y3_Q25', 'D', 'I feel the investment was wasted time. I''m disappointed and haven''t gotten what I hoped. The degree hasn''t met my expectations at all.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q26: Integration into post-university life
-- Signals: identity_clarity, academic_subject_persistence
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q26', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'As you move toward completion of your degree, are you carrying forward sociology''s perspectives into your life beyond university?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q26_A', 'BA_SOC_Y3_Q26', 'A', 'I''m carrying forward sociology''s perspectives and integrating them into my life. Sociological thinking is present when I''m with family, consuming media, observing social situations. This integration is something I want.', 1),
('BA_SOC_Y3_Q26_B', 'BA_SOC_Y3_Q26', 'B', 'I''m somewhat carrying forward sociology''s perspectives, though I might compartmentalize them. Sociological thinking might be present sometimes, but not consistently integrated. I''m working on integration.', 2),
('BA_SOC_Y3_Q26_C', 'BA_SOC_Y3_Q26', 'C', 'I compartmentalize sociology''s perspectives or I''m abandoning them. Sociological thinking isn''t present in my life beyond university, or I want to keep it separate from my personal life.', 3),
('BA_SOC_Y3_Q26_D', 'BA_SOC_Y3_Q26', 'D', 'I''m abandoning sociology''s perspectives or keeping them completely compartmentalized. I don''t want sociological thinking in my life beyond university, or I''m leaving it behind.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q27: Making peace with limitations
-- Signals: stress_response, emotional_recovery
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q27', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re aware of your own power and limitations as a researcher or practitioner. You can do certain things well, other things less well. You understand the limits of what one person or one study can accomplish. Does this limitation feel acceptable?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q27_A', 'BA_SOC_Y3_Q27', 'A', 'I accept limitations realistically. I can make peace with not being able to address all injustice or solve all problems. I have realistic agency and understand what I can and cannot do.', 1),
('BA_SOC_Y3_Q27_B', 'BA_SOC_Y3_Q27', 'B', 'I mostly accept limitations, though I might sometimes feel frustrated. I can generally make peace with limitations, though I might struggle with accepting what I cannot do.', 2),
('BA_SOC_Y3_Q27_C', 'BA_SOC_Y3_Q27', 'C', 'I find limitations frustrating. I struggle to make peace with not being able to address all injustice or solve all problems. I might feel omnipotent or very frustrated.', 3),
('BA_SOC_Y3_Q27_D', 'BA_SOC_Y3_Q27', 'D', 'I''m very frustrated by limitations or I feel omnipotent. I can''t make peace with limitations and either feel I should be able to do everything or I''m completely overwhelmed by what I cannot do.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q28: Authentic relationship to discipline
-- Signals: identity_clarity, motivation_driver
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q28', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Think about your relationship to sociology as a discipline. Are you a committed scholar planning academic research? A practitioner thinking about how to apply sociological knowledge? Someone who''s learned a lot and may move on to other interests?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q28_A', 'BA_SOC_Y3_Q28', 'A', 'I have an authentic relationship to the discipline. I can honestly articulate my relationship—whether as committed scholar, practitioner, or someone moving on. I''m clear and authentic about it.', 1),
('BA_SOC_Y3_Q28_B', 'BA_SOC_Y3_Q28', 'B', 'I have some clarity about my relationship, though I might still be figuring it out. I can articulate it somewhat, though I might feel uncertain or confused about what it should be.', 2),
('BA_SOC_Y3_Q28_C', 'BA_SOC_Y3_Q28', 'C', 'I''m confused about my relationship or I feel I "should" have a particular relationship. I can''t authentically articulate my relationship to the discipline.', 3),
('BA_SOC_Y3_Q28_D', 'BA_SOC_Y3_Q28', 'D', 'I''m very confused or I feel pressured to have a particular relationship. I can''t be honest about my relationship to the discipline or I don''t know what it is.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q29: Learning through mentorship
-- Signals: self_trust, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q29', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Over three years, you''ve encountered scholars, peers, and mentors who''ve shaped your thinking. Are there particular people (teachers, authors, peers) who''ve been significant influences?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q29_A', 'BA_SOC_Y3_Q29', 'A', 'I can identify significant influences and articulate what they taught me—not just content, but ways of thinking or being. I''m grateful for their influence and recognize how they shaped my intellectual formation.', 1),
('BA_SOC_Y3_Q29_B', 'BA_SOC_Y3_Q29', 'B', 'I can identify some influences, though I might not fully articulate what they taught me. I recognize some people who shaped my thinking, though I might not be fully aware of their impact.', 2),
('BA_SOC_Y3_Q29_C', 'BA_SOC_Y3_Q29', 'C', 'I''m somewhat aware of influences, though I might not fully recognize them. I might struggle to articulate what people taught me beyond content.', 3),
('BA_SOC_Y3_Q29_D', 'BA_SOC_Y3_Q29', 'D', 'I''m unaware of significant influences or I can''t identify people who shaped my thinking. I don''t recognize how mentors, teachers, or peers influenced my intellectual formation.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q30: Disciplinary orientation alignment
-- Signals: identity_clarity, motivation_driver
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q30', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re aware that sociology can be used for different purposes—some scholars are more critical/activist oriented, others more establishment oriented, others more focused on knowledge production for its own sake. Where do you locate yourself?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q30_A', 'BA_SOC_Y3_Q30', 'A', 'I can locate myself and I''m comfortable with my orientation. My personal values align with my sociological approach, and I feel authentic in my orientation.', 1),
('BA_SOC_Y3_Q30_B', 'BA_SOC_Y3_Q30', 'B', 'I can locate myself, though I might still be figuring it out. I''m somewhat comfortable, though I might feel some uncertainty about my orientation or alignment with values.', 2),
('BA_SOC_Y3_Q30_C', 'BA_SOC_Y3_Q30', 'C', 'I''m misaligned or conflicted. My personal values don''t align with my sociological approach, or I''m uncomfortable with my orientation. I''m still figuring it out.', 3),
('BA_SOC_Y3_Q30_D', 'BA_SOC_Y3_Q30', 'D', 'I''m very misaligned or conflicted. I can''t locate myself or I''m uncomfortable with all orientations. My values and sociological approach don''t align, and I feel conflicted.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q31: Change and intellectual flexibility
-- Signals: emotional_recovery, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q31', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Think about a time recently when you changed your mind about something important—perhaps a social issue, a theoretical question, a personal belief. What caused the change?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q31_A', 'BA_SOC_Y3_Q31', 'A', 'I can identify what caused the change and credit sociology, peers, or research. I see changing my mind as growth and feel positive about being a person who changes their mind. I have intellectual flexibility.', 1),
('BA_SOC_Y3_Q31_B', 'BA_SOC_Y3_Q31', 'B', 'I can identify some causes of change, though I might not fully credit sociology or peers. I can see some growth in changing my mind, though I might feel somewhat uncomfortable with it.', 2),
('BA_SOC_Y3_Q31_C', 'BA_SOC_Y3_Q31', 'C', 'I find changing my mind difficult or I''m rigid. I might feel threatened by change or I resist changing my mind even when presented with new evidence or perspectives.', 3),
('BA_SOC_Y3_Q31_D', 'BA_SOC_Y3_Q31', 'D', 'I''m very rigid and threatened by change. I can''t change my mind or I feel very uncomfortable when I do. I resist intellectual flexibility and prefer to stay fixed in my views.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q32: Professional identity development
-- Signals: identity_clarity, self_trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q32', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re developing a professional or research identity—how you''ll present yourself to the world, what you''ll focus on, what you stand for. Are you intentionally developing this identity?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q32_A', 'BA_SOC_Y3_Q32', 'A', 'I''m intentionally developing my professional identity. I know what role I want sociology to play in my professional self, and I''m authentic and deliberate about my identity development.', 1),
('BA_SOC_Y3_Q32_B', 'BA_SOC_Y3_Q32', 'B', 'I''m somewhat intentional, though it might feel like it''s emerging organically. I have some sense of what role sociology plays, though I might not be fully deliberate about identity development.', 2),
('BA_SOC_Y3_Q32_C', 'BA_SOC_Y3_Q32', 'C', 'I''m drifting or it feels inauthentic. My professional identity is emerging organically without much intention, or I feel uncertain about what role sociology plays in my professional self.', 3),
('BA_SOC_Y3_Q32_D', 'BA_SOC_Y3_Q32', 'D', 'I''m drifting completely or my identity feels inauthentic. I can''t intentionally develop my professional identity or I don''t know what role sociology plays. I feel lost or inauthentic.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q33: Realistic self-assessment
-- Signals: self_trust, academic_exam_pressure_handling
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q33', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Reflect on your confidence as you complete your degree. Do you feel equipped to do research, engage with policy questions, contribute to your communities?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q33_A', 'BA_SOC_Y3_Q33', 'A', 'I have realistic self-assessment. I can identify my strengths and gaps, and I know what skills I want to develop further. I feel equipped in some areas and aware of growth areas.', 1),
('BA_SOC_Y3_Q33_B', 'BA_SOC_Y3_Q33', 'B', 'I have somewhat realistic assessment, though I might be inflated or diminished in some areas. I can identify some strengths and gaps, though I might not have complete clarity.', 2),
('BA_SOC_Y3_Q33_C', 'BA_SOC_Y3_Q33', 'C', 'I have inflated or diminished self-assessment. I might overestimate or underestimate my capabilities, and I can''t realistically identify strengths and gaps.', 3),
('BA_SOC_Y3_Q33_D', 'BA_SOC_Y3_Q33', 'D', 'I have very inflated or diminished assessment. I can''t realistically assess my capabilities at all, and I don''t know my strengths, gaps, or what skills to develop.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q34: Sense of disciplinary belonging
-- Signals: identity_clarity, self_trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q34', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re in conversation with sociologists (professors, visiting scholars, authors) who are established in the discipline. Do you feel like a peer?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q34_A', 'BA_SOC_Y3_Q34', 'A', 'I feel like a peer or a junior member who belongs. I have legitimate knowledge and perspective, and I feel I''m part of the community, even as a junior member.', 1),
('BA_SOC_Y3_Q34_B', 'BA_SOC_Y3_Q34', 'B', 'I feel somewhat like I belong, though I might feel more like a junior member than a peer. I''m learning but belonging, and I have some sense of being part of the community.', 2),
('BA_SOC_Y3_Q34_C', 'BA_SOC_Y3_Q34', 'C', 'I feel like an outsider. I don''t feel I have legitimate knowledge or perspective, and I don''t feel I belong in the disciplinary community.', 3),
('BA_SOC_Y3_Q34_D', 'BA_SOC_Y3_Q34', 'D', 'I feel very much like an outsider and excluded. I can''t see myself as having legitimate knowledge or belonging to the disciplinary community at all.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q35: Resilience through challenge
-- Signals: emotional_recovery, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q35', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Consider your resilience. You''ve encountered challenging ideas, critiques of your work, perspectives that contradict your worldview, failures or setbacks. How have these challenges affected you?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q35_A', 'BA_SOC_Y3_Q35', 'A', 'These challenges have strengthened my thinking. I''ve developed intellectual fortitude and resilience. Challenges have made me stronger rather than more fragile.', 1),
('BA_SOC_Y3_Q35_B', 'BA_SOC_Y3_Q35', 'B', 'These challenges have somewhat strengthened me, though I might still feel fragile at times. I''ve developed some resilience, though I might need more support to develop greater fortitude.', 2),
('BA_SOC_Y3_Q35_C', 'BA_SOC_Y3_Q35', 'C', 'These challenges have left me more fragile. I feel weakened by critiques, contradictions, and setbacks. I haven''t developed strong resilience or intellectual fortitude.', 3),
('BA_SOC_Y3_Q35_D', 'BA_SOC_Y3_Q35', 'D', 'These challenges have left me very fragile and withdrawn. I can''t handle critiques, contradictions, or setbacks. I''m very fragile and haven''t developed resilience at all.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q36: Attraction to academic pathways
-- Signals: motivation_driver, identity_clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q36', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re at a juncture where you might pursue postgraduate study (Masters, PhD). How appealing is this prospect?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q36_A', 'BA_SOC_Y3_Q36', 'A', 'I feel called to further academic work and I''m excited about continuing academic training. I have clear attraction to academic pathways, and it feels authentic.', 1),
('BA_SOC_Y3_Q36_B', 'BA_SOC_Y3_Q36', 'B', 'I''m somewhat interested, though I might be ready to move on or uncertain. I have some attraction to academic pathways, though it might not be fully clear or authentic.', 2),
('BA_SOC_Y3_Q36_C', 'BA_SOC_Y3_Q36', 'C', 'I''m ready to move on or I''m drifting. I don''t feel called to further academic work, or I''m uncertain about academic pathways. I might be inauthentic in my choice.', 3),
('BA_SOC_Y3_Q36_D', 'BA_SOC_Y3_Q36', 'D', 'I''m ready to move on completely or I''m drifting. I don''t feel called to academic work at all, or I''m very uncertain. I can''t make an authentic choice about academic pathways.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q37: Navigation of gender/diversity dynamics
-- Signals: identity_clarity, stress_response
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q37', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Reflect on how you''ve navigated the masculine-dominated aspects of sociology (perhaps the canon is dominated by male thinkers, or leadership in your program reflects gender imbalances). How do these dynamics affect your sense of belonging?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q37_A', 'BA_SOC_Y3_Q37', 'A', 'I feel welcomed and integrated. If I''m a woman, I''ve felt welcomed despite gender imbalances. If I''m a man, I''ve engaged with feminist sociology authentically. These dynamics don''t significantly affect my belonging.', 1),
('BA_SOC_Y3_Q37_B', 'BA_SOC_Y3_Q37', 'B', 'I feel somewhat welcomed, though gender dynamics might create some challenges. I can navigate these dynamics, though they might affect my sense of belonging somewhat.', 2),
('BA_SOC_Y3_Q37_C', 'BA_SOC_Y3_Q37', 'C', 'I feel marginalized or excluded by gender dynamics. These dynamics significantly affect my sense of belonging, and I struggle to navigate them.', 3),
('BA_SOC_Y3_Q37_D', 'BA_SOC_Y3_Q37', 'D', 'I feel very marginalized and excluded. Gender dynamics make me feel I don''t belong, and I can''t navigate these dynamics effectively.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q38: Engagement with social urgency
-- Signals: stress_response, motivation_driver
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q38', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'You''re completing a degree while the world is changing—economically, politically, environmentally, socially. How has your sociology training made you more aware of these changes?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q38_A', 'BA_SOC_Y3_Q38', 'A', 'I feel more capable of engaging with contemporary issues. I''m energized and have confident capacity to understand and address social changes. I feel equipped to engage.', 1),
('BA_SOC_Y3_Q38_B', 'BA_SOC_Y3_Q38', 'B', 'I feel somewhat more capable, though I might also feel more anxious. I can engage with contemporary issues, though I might lack full confidence in my capacity.', 2),
('BA_SOC_Y3_Q38_C', 'BA_SOC_Y3_Q38', 'C', 'I feel more anxious and helpless. Sociology training has made me more aware but also more overwhelmed. I don''t feel capable of engaging with contemporary issues.', 3),
('BA_SOC_Y3_Q38_D', 'BA_SOC_Y3_Q38', 'D', 'I feel very anxious and helpless. I''m overwhelmed by social changes and don''t feel I have any capacity to understand or address them. I feel completely helpless.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q39: Integration into life vision
-- Signals: identity_clarity, motivation_driver
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q39', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'Think about what you want from your life after university—meaningful work, intellectual engagement, contribution to society, financial security, balance, creativity, impact. How does your understanding of your post-university self intersect with your sociological education?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q39_A', 'BA_SOC_Y3_Q39', 'A', 'My sociological identity is integrated into my broader life vision. I see myself as a sociologist who does X, and my sociological education is coherently part of my life vision.', 1),
('BA_SOC_Y3_Q39_B', 'BA_SOC_Y3_Q39', 'B', 'My sociological education intersects somewhat with my life vision, though it might not be fully integrated. I''m working on making it coherent with my broader vision.', 2),
('BA_SOC_Y3_Q39_C', 'BA_SOC_Y3_Q39', 'C', 'My sociological identity is fragmented or compartmentalized. I see myself as someone who does X and happens to have studied sociology, but it''s not integrated into my life vision.', 3),
('BA_SOC_Y3_Q39_D', 'BA_SOC_Y3_Q39', 'D', 'My sociological identity is completely fragmented. I can''t integrate it into my life vision, and sociology feels disconnected from what I want from my post-university life.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- Q40: Consolidation of disciplinary identity
-- Signals: identity_clarity, self_trust
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BA_SOC_Y3_Q40', NULL, 'BA', 3, 'Identity, Values & Decision Style', 'As you approach the end of your degree, what''s your honest assessment: Are you leaving university as a sociologist (with internalized disciplinary identity), or someone who has learned sociology?', 1)
ON CONFLICT (question_id) DO NOTHING;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BA_SOC_Y3_Q40_A', 'BA_SOC_Y3_Q40', 'A', 'I''m leaving as a sociologist with internalized disciplinary identity. I feel ready for post-university life and I''ve truly become part of the discipline, not just someone who learned sociology.', 1),
('BA_SOC_Y3_Q40_B', 'BA_SOC_Y3_Q40', 'B', 'I''m somewhere between—developing disciplinary identity but still feeling like someone who learned sociology. I''m working on internalizing sociology as part of my identity.', 2),
('BA_SOC_Y3_Q40_C', 'BA_SOC_Y3_Q40', 'C', 'I''m still a student or I''m departing. I haven''t internalized disciplinary identity, and I still feel like a student or someone who''s leaving sociology behind.', 3),
('BA_SOC_Y3_Q40_D', 'BA_SOC_Y3_Q40', 'D', 'I''m departing or still very much a student. I haven''t internalized sociology as part of my identity at all, and I don''t feel ready or part of the discipline.', 4)
ON CONFLICT (option_id) DO NOTHING;

-- =====================================================
-- MIGRATION 036 COMPLETE
-- =====================================================