-- =====================================================
-- MIGRATION 039: Map BA Sociology Year 3 Options to Signals
-- BA Sociology Year 3 - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Sociology Year 3 options to academic and psychological signals.
-- Based on the Signal-Response Index Table from the BA Sociology Clarity Scan.
--
-- IMPORTANT:
-- - Academic questions (Q1-Q20) map to academic signals
-- - Psychological questions (Q21-Q40) map to psychological signals
-- - Delta = +1 (positive signal), -1 (negative signal), or 0 (neutral)
-- - Weight = 1.0 (standard weight)
-- - Version = 1
-- =====================================================

-- =====================================================
-- YEAR 3: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Defining own research question
-- Signals: motivation_driver, identity_clarity
-- BA_SOC_Y3_Q1_A: High clarity - genuine interest; theoretically framed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q1_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q1_C: Low clarity - no interest; extrinsically motivated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q1_D: Very low clarity - extrinsically motivated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Intentional framework assembly
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
-- BA_SOC_Y3_Q2_A: High clarity - deliberate choices; reasoned justification
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q2_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q2_C: Low clarity - unsystematic or passive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q2_D: Very low clarity - passive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Productive misfit between theory and data
-- Signals: academic_theory_application_gap, academic_abstraction_handling
-- BA_SOC_Y3_Q3_A: High clarity - sees value in surprise; revises thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q3_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q3_C: Low clarity - frustration or dismissal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q3_D: Very low clarity - dismissal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Understanding knowledge production
-- Signals: academic_subject_persistence, academic_conceptual_understanding
-- BA_SOC_Y3_Q4_A: High clarity - sees own role in knowledge production
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q4_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q4_C: Low clarity - passive consumer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q4_D: Very low clarity - passive consumer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Synthetic theory application
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
-- BA_SOC_Y3_Q5_A: High clarity - applies multiple theories; sees different angles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q5_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q5_C: Low clarity - applies one or surface application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q5_D: Very low clarity - surface application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Moving from student to specialist
-- Signals: identity_clarity, academic_subject_persistence
-- BA_SOC_Y3_Q6_A: High clarity - recognizes expertise; feels responsibility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q6_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q6_C: Low clarity - still student mindset
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q6_D: Very low clarity - student mindset
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Engaging with cutting-edge scholarship
-- Signals: academic_conceptual_understanding, stress_response
-- BA_SOC_Y3_Q7_A: High clarity - energized by debate; contributes ideas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q7_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q7_C: Low clarity - intimidated or passive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q7_D: Very low clarity - passive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Real-world research dilemmas
-- Signals: academic_abstraction_handling, decision_style
-- BA_SOC_Y3_Q8_A: High clarity - navigates tensions; makes principled choices
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q8_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q8_C: Low clarity - paralyzed or rule-bound
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q8_D: Very low clarity - rule-bound
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Judgment under uncertainty in research
-- Signals: decision_style, self_trust
-- BA_SOC_Y3_Q9_A: High clarity - confident in judgment; can justify
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q9_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q9_C: Low clarity - uncertain or second-guesses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q9_D: Very low clarity - second-guesses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Researcher responsibility in presenting findings
-- Signals: academic_revision_effectiveness, decision_style
-- BA_SOC_Y3_Q10_A: High clarity - considers responsibility; thoughtful framing choices
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q10_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q10_C: Low clarity - unaware of framing choices
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q10_D: Very low clarity - unaware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Managing critical consciousness
-- Signals: stress_response, academic_subject_persistence
-- BA_SOC_Y3_Q11_A: High clarity - engaged without despair; committed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q11_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q11_C: Low clarity - cynical or avoidant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q11_D: Very low clarity - avoidant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Translation of knowledge to lay audience
-- Signals: academic_revision_effectiveness, self_trust
-- BA_SOC_Y3_Q12_A: High clarity - can translate clearly; confident in knowledge
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q12_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q12_C: Low clarity - can't simplify or insecure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q12_D: Very low clarity - insecure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Critical reading without relativism
-- Signals: cognitive_processing_style, academic_conceptual_understanding
-- BA_SOC_Y3_Q13_A: High clarity - evaluates critically; distinguishes quality
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q13_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q13_C: Low clarity - all equal or dogmatic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q13_D: Very low clarity - dogmatic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Engaging Indian sociology tradition
-- Signals: identity_clarity, academic_conceptual_understanding
-- BA_SOC_Y3_Q14_A: High clarity - engages both traditions; integrates
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q14_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q14_C: Low clarity - dismisses or subsumes one
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q14_D: Very low clarity - dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Envisioning sociology beyond academia
-- Signals: identity_clarity, academic_subject_persistence
-- BA_SOC_Y3_Q15_A: High clarity - sees multiple applications; excited about path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q15_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q15_C: Low clarity - only sees academia or dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q15_D: Very low clarity - dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Navigating advocacy-analysis tension
-- Signals: stress_response, academic_abstraction_handling
-- BA_SOC_Y3_Q16_A: High clarity - both/and; committed and critical
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q16_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q16_C: Low clarity - false choice or wavering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q16_D: Very low clarity - false choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Reflexivity about positionality
-- Signal: academic_revision_effectiveness
-- BA_SOC_Y3_Q17_A: High clarity - turns reflexivity into strength
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q17_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q17_C: Low clarity - paralyzed by awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q17_D: Very low clarity - paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Living with sociological consciousness
-- Signals: identity_clarity, stress_response
-- BA_SOC_Y3_Q18_A: High clarity - integrated; liberating
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q18_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q18_C: Low clarity - alienating or compartmentalized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q18_D: Very low clarity - alienating
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Willingness to revise thinking
-- Signals: emotional_recovery, academic_revision_effectiveness
-- BA_SOC_Y3_Q19_A: High clarity - revises readily; sees growth
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q19_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q19_C: Low clarity - defensive or devastated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q19_D: Very low clarity - devastated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Synthesis of learning and transformation
-- Signals: academic_subject_persistence, identity_clarity
-- BA_SOC_Y3_Q20_A: High clarity - articulates transformation; internalized sociology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q20_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q20_C: Low clarity - sees as content only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q20_D: Very low clarity - content only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- YEAR 3: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Clarity about future direction
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y3_Q21_A: High clarity - clear direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q21_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q21_C: Low clarity - uncertain; drifting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q21_D: Very low clarity - drifting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Developing intellectual perspective
-- Signals: self_trust, identity_clarity
-- BA_SOC_Y3_Q22_A: High clarity - articulate own perspective; confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q22_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q22_C: Low clarity - just reproduces others
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q22_D: Very low clarity - reproduces
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Integration of critical consciousness
-- Signals: identity_clarity, stress_response
-- BA_SOC_Y3_Q23_A: High clarity - integrated; connected to others
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q23_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q23_C: Low clarity - isolated or compartmentalized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q23_D: Very low clarity - isolated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Growth in intellectual capabilities
-- Signals: self_trust, emotional_recovery
-- BA_SOC_Y3_Q24_A: High clarity - recognizes growth; confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q24_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q24_C: Low clarity - still imposter syndrome
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q24_D: Very low clarity - imposter syndrome
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Degree satisfaction and alignment
-- Signals: motivation_driver, self_trust
-- BA_SOC_Y3_Q25_A: High clarity - satisfied; worthwhile
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q25_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q25_C: Low clarity - disappointed; wasted time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q25_D: Very low clarity - wasted time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Integration into post-university life
-- Signals: identity_clarity, academic_subject_persistence
-- BA_SOC_Y3_Q26_A: High clarity - carries forward; integrated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q26_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q26_C: Low clarity - compartmentalized; abandoning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q26_D: Very low clarity - abandoning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Making peace with limitations
-- Signals: stress_response, emotional_recovery
-- BA_SOC_Y3_Q27_A: High clarity - accepts limitations; realistic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q27_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q27_C: Low clarity - frustrated or omnipotent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q27_D: Very low clarity - omnipotent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Authentic relationship to discipline
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y3_Q28_A: High clarity - honest about relationship; authentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q28_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q28_C: Low clarity - should or confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q28_D: Very low clarity - confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Learning through mentorship
-- Signals: self_trust, identity_clarity
-- BA_SOC_Y3_Q29_A: High clarity - identifies influences; grateful; learned ways of thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q29_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q29_C: Low clarity - unaware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q29_D: Very low clarity - unaware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Disciplinary orientation alignment
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y3_Q30_A: High clarity - aligned; comfortable
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q30_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q30_C: Low clarity - misaligned; conflicted
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q30_D: Very low clarity - conflicted
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Change and intellectual flexibility
-- Signals: emotional_recovery, stress_response
-- BA_SOC_Y3_Q31_A: High clarity - changes mind; sees growth
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q31_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q31_C: Low clarity - rigid or threatened by change
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q31_D: Very low clarity - threatened
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Professional identity development
-- Signals: identity_clarity, self_trust
-- BA_SOC_Y3_Q32_A: High clarity - intentional; authentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q32_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q32_C: Low clarity - drifting; inauthentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q32_D: Very low clarity - inauthentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Realistic self-assessment
-- Signals: self_trust, academic_exam_pressure_handling
-- BA_SOC_Y3_Q33_A: High clarity - realistic; identifies growth areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q33_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q33_C: Low clarity - inflated or diminished
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q33_D: Very low clarity - diminished
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Sense of disciplinary belonging
-- Signals: identity_clarity, self_trust
-- BA_SOC_Y3_Q34_A: High clarity - peer/member; belongs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q34_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q34_C: Low clarity - outsider; excluded
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q34_D: Very low clarity - excluded
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Resilience through challenge
-- Signals: emotional_recovery, stress_response
-- BA_SOC_Y3_Q35_A: High clarity - strengthened by challenges
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q35_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q35_C: Low clarity - fragile or withdrawn
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q35_D: Very low clarity - withdrawn
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Attraction to academic pathways
-- Signals: motivation_driver, identity_clarity
-- BA_SOC_Y3_Q36_A: High clarity - clear attraction; authentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q36_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q36_C: Low clarity - drifting; inauthentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q36_D: Very low clarity - inauthentic
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Navigation of gender/diversity dynamics
-- Signals: identity_clarity, stress_response
-- BA_SOC_Y3_Q37_A: High clarity - welcomed; integrated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q37_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q37_C: Low clarity - marginalized; excluded
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q37_D: Very low clarity - excluded
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Engagement with social urgency
-- Signals: stress_response, motivation_driver
-- BA_SOC_Y3_Q38_A: High clarity - energized; confident capacity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q38_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q38_C: Low clarity - anxious; helpless
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q38_D: Very low clarity - helpless
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Integration into life vision
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y3_Q39_A: High clarity - integrated; coherent
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q39_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q39_C: Low clarity - fragmented; compartmentalized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q39_D: Very low clarity - fragmented
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Consolidation of disciplinary identity
-- Signals: identity_clarity, self_trust
-- BA_SOC_Y3_Q40_A: High clarity - internalized as sociologist; ready
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q40_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q40_C: Low clarity - still student or departing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y3_Q40_D: Very low clarity - departing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y3_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 039 COMPLETE
-- =====================================================

