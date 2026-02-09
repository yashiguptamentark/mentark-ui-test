-- =====================================================
-- MIGRATION 038: Map BA Sociology Year 2 Options to Signals
-- BA Sociology Year 2 - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Sociology Year 2 options to academic and psychological signals.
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
-- YEAR 2: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Applying Marx to contemporary blurry class boundaries
-- Signals: academic_theory_application_gap, academic_abstraction_handling
-- BA_SOC_Y2_Q1_A: High clarity - adapts Marx; recognizes limitations; uses concepts flexibly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q1_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q1_C: Low clarity - Marx doesn't fit; gives up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q1_D: Very low clarity - gives up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Adjudicating Eurocentrism critique of Durkheim
-- Signals: academic_conceptual_understanding, decision_style
-- BA_SOC_Y2_Q2_A: High clarity - asks clarifying questions; weighs evidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q2_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q2_C: Low clarity - dismisses critique or accepts blindly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q2_D: Very low clarity - dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Translating concept into research design
-- Signal: academic_theory_application_gap
-- BA_SOC_Y2_Q3_A: High clarity - specific research operationalization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q3_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q3_C: Low clarity - vague or disconnected
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q3_D: Very low clarity - disconnected
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Objectivity vs. subjectivity in sociology
-- Signal: academic_abstraction_handling
-- BA_SOC_Y2_Q4_A: High clarity - acknowledges tension; nuanced position
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q4_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q4_C: Low clarity - black/white thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q4_D: Very low clarity - black/white
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Positionality in ethnographic knowledge
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
-- BA_SOC_Y2_Q5_A: High clarity - sees research as mediated; considers other possible interpretations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q5_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q5_C: Low clarity - treats ethnography as objective
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q5_D: Very low clarity - objective
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Comparing Marx vs. Weber framework utility
-- Signals: academic_theory_application_gap, academic_conceptual_understanding
-- BA_SOC_Y2_Q6_A: High clarity - identifies conditions for each
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q6_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q6_C: Low clarity - one universal answer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q6_D: Very low clarity - one answer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Synthesizing contradictory theorists
-- Signals: academic_revision_effectiveness, academic_abstraction_handling
-- BA_SOC_Y2_Q7_A: High clarity - explains different concerns; coherent synthesis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q7_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q7_C: Low clarity - dismisses conflict or fragmented
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q7_D: Very low clarity - fragmented
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Theory-reality mismatch in fieldwork
-- Signal: academic_theory_application_gap
-- BA_SOC_Y2_Q8_A: High clarity - reflective on mismatch; revises thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q8_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q8_C: Low clarity - ignores or dismisses observation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q8_D: Very low clarity - dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Reflexivity in own research design
-- Signal: academic_revision_effectiveness
-- BA_SOC_Y2_Q9_A: High clarity - identifies multiple influences; plans ongoing reflexivity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q9_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q9_C: Low clarity - one-time reflection or unaware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q9_D: Very low clarity - unaware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Evaluating adequacy of research explanation
-- Signals: academic_theory_application_gap, academic_exam_pressure_handling
-- BA_SOC_Y2_Q10_A: High clarity - proposes alternatives; checks evidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q10_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q10_C: Low clarity - accepts first explanation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q10_D: Very low clarity - accepts first
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Understanding research methodology constraints
-- Signals: academic_abstraction_handling, academic_revision_effectiveness
-- BA_SOC_Y2_Q11_A: High clarity - sees methodology as gating
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q11_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q11_C: Low clarity - questions reliability of sociology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q11_D: Very low clarity - questions reliability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Disentangling correlation/causation in survey data
-- Signals: academic_conceptual_understanding, academic_theory_application_gap
-- BA_SOC_Y2_Q12_A: High clarity - identifies confounds; proposes controls
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q12_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q12_C: Low clarity - assumes causation from correlation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q12_D: Very low clarity - assumes causation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Defending sociology's epistemic validity
-- Signals: academic_subject_persistence, academic_conceptual_understanding
-- BA_SOC_Y2_Q13_A: High clarity - articulates what makes sociology distinct
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q13_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q13_C: Low clarity - defensive or concedes relativity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q13_D: Very low clarity - concedes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Integrating research ethics into design
-- Signal: academic_exam_pressure_handling
-- BA_SOC_Y2_Q14_A: High clarity - identifies dilemmas; proposes mitigation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q14_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q14_C: Low clarity - overlooked ethics or paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q14_D: Very low clarity - paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Managing interpretive ambiguity in seminar
-- Signals: decision_style, academic_abstraction_handling
-- BA_SOC_Y2_Q15_A: High clarity - respectfully holds position; engages disagreement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q15_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q15_C: Low clarity - defers or defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q15_D: Very low clarity - defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Critical evaluation of research studies
-- Signals: academic_theory_application_gap, academic_revision_effectiveness
-- BA_SOC_Y2_Q16_A: High clarity - identifies overreach; checks evidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q16_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q16_C: Low clarity - accepts conclusions blindly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q16_D: Very low clarity - accepts blindly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Data-theory dialogue in qualitative analysis
-- Signals: academic_abstraction_handling, academic_theory_application_gap
-- BA_SOC_Y2_Q17_A: High clarity - lets data complicate theory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q17_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q17_C: Low clarity - forces data to fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q17_D: Very low clarity - forces fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Integrating social construction of gender perspective
-- Signals: academic_subject_persistence, stress_response
-- BA_SOC_Y2_Q18_A: High clarity - sees liberating potential
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q18_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q18_C: Low clarity - threatened by perspective shift
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q18_D: Very low clarity - threatened
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Understanding perspectivism in sociology
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
-- BA_SOC_Y2_Q19_A: High clarity - sees perspective as productive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q19_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q19_C: Low clarity - falls into relativism
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q19_D: Very low clarity - relativism
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Valuing theoretical pluralism
-- Signals: academic_subject_persistence, academic_conceptual_understanding
-- BA_SOC_Y2_Q20_A: High clarity - articulates value of pluralism
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q20_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q20_C: Low clarity - seeks single "right" theory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q20_D: Very low clarity - seeks single theory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- YEAR 2: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Contributing original ideas in seminars
-- Signals: self_trust, stress_response
-- BA_SOC_Y2_Q21_A: High clarity - feels ready; manages anxiety
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q21_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q21_C: Low clarity - paralyzed by fear of being wrong
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q21_D: Very low clarity - paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Managing autonomy and choice anxiety
-- Signals: decision_style, stress_response
-- BA_SOC_Y2_Q22_A: High clarity - commits despite uncertainty
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q22_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q22_C: Low clarity - paralyzed or needs external validation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q22_D: Very low clarity - paralyzed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Handling intellectual disagreement
-- Signals: self_trust, emotional_recovery
-- BA_SOC_Y2_Q23_A: High clarity - engages respectfully; learns
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q23_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q23_C: Low clarity - defensive or crushes confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q23_D: Very low clarity - defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Coping with increased cognitive load
-- Signals: stress_response, academic_exam_pressure_handling
-- BA_SOC_Y2_Q24_A: High clarity - developing strategies; seeking support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q24_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q24_C: Low clarity - overwhelmed; considering dropping
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q24_D: Very low clarity - overwhelmed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Processing worldview challenge
-- Signals: stress_response, identity_clarity
-- BA_SOC_Y2_Q25_A: High clarity - engages transformation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q25_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q25_C: Low clarity - defensive or threatened
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q25_D: Very low clarity - threatened
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Tolerating plurality in sociology
-- Signals: cognitive_processing_style, identity_clarity
-- BA_SOC_Y2_Q26_A: High clarity - finds alignment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q26_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q26_C: Low clarity - confused or lost
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q26_D: Very low clarity - lost
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Transition to researcher role
-- Signals: self_trust, stress_response
-- BA_SOC_Y2_Q27_A: High clarity - feels equipped; excited or appropriately anxious
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q27_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q27_C: Low clarity - feels lost or unequipped
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q27_D: Very low clarity - unequipped
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Learning resilience in struggle
-- Signals: emotional_recovery, decision_style
-- BA_SOC_Y2_Q28_A: High clarity - persists; seeks help when needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q28_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q28_C: Low clarity - gives up or avoids
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q28_D: Very low clarity - gives up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Confidence in own interpretation of theory
-- Signals: self_trust, cognitive_processing_style
-- BA_SOC_Y2_Q29_A: High clarity - forms own reading; trusts it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q29_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q29_C: Low clarity - defers to authority
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q29_D: Very low clarity - defers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Emerging specialization interests
-- Signals: motivation_driver, identity_clarity
-- BA_SOC_Y2_Q30_A: High clarity - aware of interests; pursuing further
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q30_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q30_C: Low clarity - just completing requirements
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q30_D: Very low clarity - just requirements
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Depth of engagement with sociology
-- Signals: motivation_driver, identity_clarity
-- BA_SOC_Y2_Q31_A: High clarity - deep intrinsic engagement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q31_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q31_C: Low clarity - instrumental completion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q31_D: Very low clarity - instrumental
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Managing epistemological ambiguity
-- Signals: stress_response, self_trust
-- BA_SOC_Y2_Q32_A: High clarity - liberating
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q32_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q32_C: Low clarity - unsettling; affects confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q32_D: Very low clarity - affects confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Integration of sociological perspective
-- Signals: identity_clarity, academic_subject_persistence
-- BA_SOC_Y2_Q33_A: High clarity - integrated into worldview
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q33_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q33_C: Low clarity - compartmentalized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q33_D: Very low clarity - compartmentalized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Managing discomfort of reflexivity
-- Signals: stress_response, self_trust
-- BA_SOC_Y2_Q34_A: High clarity - productive self-awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q34_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q34_C: Low clarity - feels like blame or paralysis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q34_D: Very low clarity - paralysis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Response to critical sociology stance
-- Signals: stress_response, motivation_driver
-- BA_SOC_Y2_Q35_A: High clarity - empowered and motivated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q35_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q35_C: Low clarity - feels pushed or alienated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q35_D: Very low clarity - alienated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Clarity about future direction
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y2_Q36_A: High clarity - clearer vision emerging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q36_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q36_C: Low clarity - still unclear or drifting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q36_D: Very low clarity - drifting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Awareness of sociology traditions
-- Signals: identity_clarity, cognitive_processing_style
-- BA_SOC_Y2_Q37_A: High clarity - knows traditions; finds fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q37_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q37_C: Low clarity - unaware or confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q37_D: Very low clarity - confused
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Managing emotional content in discussion
-- Signals: decision_style, stress_response
-- BA_SOC_Y2_Q38_A: High clarity - balanced; respectful
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q38_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q38_C: Low clarity - defensive or depoliticizes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q38_D: Very low clarity - defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Emerging confidence and expertise
-- Signals: self_trust, identity_clarity
-- BA_SOC_Y2_Q39_A: High clarity - recognizes expertise; confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q39_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q39_C: Low clarity - still feels like student
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q39_D: Very low clarity - feels like student
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Readiness for Year 3 demands
-- Signals: self_trust, stress_response
-- BA_SOC_Y2_Q40_A: High clarity - feels prepared; appropriately ambitious
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q40_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q40_C: Low clarity - anxious; unprepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y2_Q40_D: Very low clarity - unprepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y2_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 038 COMPLETE
-- =====================================================

