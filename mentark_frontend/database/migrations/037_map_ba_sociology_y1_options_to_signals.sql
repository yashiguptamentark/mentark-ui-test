-- =====================================================
-- MIGRATION 037: Map BA Sociology Year 1 Options to Signals
-- BA Sociology Year 1 - Option-to-Signal Mapping
-- =====================================================
-- 
-- This migration maps BA Sociology Year 1 options to academic and psychological signals.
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
-- YEAR 1: ACADEMIC QUESTIONS (Q1–Q20)
-- =====================================================

-- Q1: Agency vs. Structure evolution reflection
-- Signal: academic_conceptual_understanding
-- BA_SOC_Y1_Q1_A: High clarity - can articulate how thinking changed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q1_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q1_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q1_C: Low clarity - still sees as contradictory
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q1_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q1_D: Very low clarity - disconnected
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q1_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Srinivas's Sanskritization argument
-- Signal: academic_conceptual_understanding
-- BA_SOC_Y1_Q2_A: High clarity - recognizes nested argument about power/change
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q2_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q2_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q2_C: Low clarity - treats as descriptive only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q2_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q2_D: Very low clarity - descriptive only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q2_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Sociological approach to family structure disagreement
-- Signals: academic_abstraction_handling, academic_theory_application_gap
-- BA_SOC_Y1_Q3_A: High clarity - identifies different theoretical lenses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q3_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q3_C: Low clarity - defaults to personal opinion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q3_D: Very low clarity - personal opinion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q3_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Culture in hostel life application
-- Signal: academic_conceptual_understanding
-- BA_SOC_Y1_Q4_A: High clarity - identifies unwritten rules, shared meanings as culture
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q4_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q4_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q4_C: Low clarity - only sees "high culture" as culture
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q4_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q4_D: Very low clarity - only high culture
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q4_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Why sociology exists as discipline
-- Signal: academic_conceptual_understanding
-- BA_SOC_Y1_Q5_A: High clarity - explains unique sociological questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q5_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q5_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q5_C: Low clarity - sees as subset of other disciplines
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q5_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q5_D: Very low clarity - subset
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Common sense vs. sociology on poverty
-- Signal: academic_theory_application_gap
-- BA_SOC_Y1_Q6_A: High clarity - proposes structural questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q6_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q6_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q6_C: Low clarity - repeats common sense framed differently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q6_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q6_D: Very low clarity - common sense
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q6_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Observation vs. judgment in fieldwork
-- Signal: academic_abstraction_handling
-- BA_SOC_Y1_Q7_A: High clarity - recognizes difficulty; names specific biases
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q7_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q7_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q7_C: Low clarity - unaware of own inserting judgments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q7_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q7_D: Very low clarity - unaware
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q7_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Women enforcing restrictions (paradox explanation)
-- Signals: academic_conceptual_understanding, academic_revision_effectiveness
-- BA_SOC_Y1_Q8_A: High clarity - uses concepts (socialization, internalized norms, power)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q8_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q8_C: Low clarity - "irrational" or unexplained
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q8_D: Very low clarity - irrational
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q8_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Example contradicting common sense
-- Signal: academic_subject_persistence
-- BA_SOC_Y1_Q9_A: High clarity - multiple examples; can explain sociology's value
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q9_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q9_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q9_C: Low clarity - struggles to find example or minimize difference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q9_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q9_D: Very low clarity - struggles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q9_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Understanding vs. memorization distinction
-- Signal: academic_revision_effectiveness
-- BA_SOC_Y1_Q10_A: High clarity - articulates deep learning markers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q10_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q10_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q10_C: Low clarity - equates definition with understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q10_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q10_D: Very low clarity - equates
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q10_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Handling causal ambiguity (modernization vs. movements)
-- Signal: academic_abstraction_handling
-- BA_SOC_Y1_Q11_A: High clarity - sees multiple causes as normal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q11_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q11_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q11_C: Low clarity - paralyzed by ambiguity; needs one answer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q11_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q11_D: Very low clarity - needs one answer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q11_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Social institution boundary-drawing
-- Signal: academic_conceptual_understanding
-- BA_SOC_Y1_Q12_A: High clarity - acknowledges fuzziness; uses criteria
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q12_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q12_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q12_C: Low clarity - rigid categories or gives up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q12_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q12_D: Very low clarity - gives up
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q12_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Multiple perspectives (caste vs. class) as frameworks
-- Signals: academic_conceptual_understanding, academic_abstraction_handling
-- BA_SOC_Y1_Q13_A: High clarity - sees different lenses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q13_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q13_C: Low clarity - must choose one; sees contradiction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q13_D: Very low clarity - must choose one
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q13_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Disciplinary boundaries (sociology/anthropology)
-- Signal: academic_conceptual_understanding
-- BA_SOC_Y1_Q14_A: High clarity - understands boundaries as porous/constructed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q14_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q14_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q14_C: Low clarity - sees as fixed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q14_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q14_D: Very low clarity - fixed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q14_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_conceptual_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Concept fit to real situation
-- Signal: academic_theory_application_gap
-- BA_SOC_Y1_Q15_A: High clarity - recognizes misfit; adapts concept or acknowledges limitation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q15_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q15_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q15_C: Low clarity - forces fit or abandons
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q15_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q15_D: Very low clarity - forces fit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q15_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_theory_application_gap' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Synthesizing multiple readings on Indian society
-- Signal: academic_revision_effectiveness
-- BA_SOC_Y1_Q16_A: High clarity - integrates diverse sources; articulates synthesis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q16_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q16_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q16_C: Low clarity - lists separately or contradictions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q16_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q16_D: Very low clarity - contradictions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q16_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Personal experience vs. sociological understanding
-- Signal: academic_abstraction_handling
-- BA_SOC_Y1_Q17_A: High clarity - distinguishes example from universal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q17_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q17_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q17_C: Low clarity - generalizes from personal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q17_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q17_D: Very low clarity - generalizes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Knowledge production in sociology
-- Signal: academic_subject_persistence
-- BA_SOC_Y1_Q18_A: High clarity - sees knowledge as constructed, debated, revised
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q18_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q18_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q18_C: Low clarity - treats as fixed facts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q18_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q18_D: Very low clarity - fixed facts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q18_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Passive review vs. active retrieval
-- Signal: academic_revision_effectiveness
-- BA_SOC_Y1_Q19_A: High clarity - names active strategies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q19_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q19_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q19_C: Low clarity - relies on re-reading
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q19_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q19_D: Very low clarity - re-reading
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q19_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Managing complexity and multiple perspectives
-- Signals: academic_abstraction_handling, academic_revision_effectiveness
-- BA_SOC_Y1_Q20_A: High clarity - develops categories, meta-frames
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q20_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q20_C: Low clarity - overwhelmed, scattered
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q20_D: Very low clarity - overwhelmed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_abstraction_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q20_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_revision_effectiveness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- YEAR 1: PSYCHOLOGICAL QUESTIONS (Q21–Q40)
-- =====================================================

-- Q21: Seminar participation hesitation
-- Signals: stress_response, cognitive_processing_style
-- BA_SOC_Y1_Q21_A: High clarity - articulates specific barriers; knows what helps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q21_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q21_C: Low clarity - vague or dismisses participation need
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q21_D: Very low clarity - dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q21_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Approaching dense journal article
-- Signals: cognitive_processing_style, stress_response
-- BA_SOC_Y1_Q22_A: High clarity - deliberate strategy matched to goal
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q22_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q22_C: Low clarity - reactive or avoidant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q22_D: Very low clarity - avoidant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q22_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Responding to intellectual disagreement
-- Signals: stress_response, decision_style
-- BA_SOC_Y1_Q23_A: High clarity - engages respectfully; learns from disagreement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q23_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q23_C: Low clarity - shuts down or dismisses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q23_D: Very low clarity - shuts down
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q23_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Responding to essay feedback
-- Signals: emotional_recovery, motivation_driver
-- BA_SOC_Y1_Q24_A: High clarity - seeks clarification; understands feedback; uses it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q24_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q24_C: Low clarity - discouraged; defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q24_D: Very low clarity - defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q24_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Genuine curiosity in sociology
-- Signals: motivation_driver, identity_clarity
-- BA_SOC_Y1_Q25_A: High clarity - identifies genuine interest; compares to other courses
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q25_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q25_C: Low clarity - no curiosity or forced interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q25_D: Very low clarity - no curiosity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q25_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Group work role
-- Signals: decision_style, cognitive_processing_style
-- BA_SOC_Y1_Q26_A: High clarity - self-aware about role; flexibility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q26_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q26_C: Low clarity - inflexible or unaware of role
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q26_D: Very low clarity - inflexible
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q26_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Exam preparation and stress
-- Signals: stress_response, academic_exam_pressure_handling
-- BA_SOC_Y1_Q27_A: High clarity - manages stress; accesses learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q27_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q27_C: Low clarity - stress blocks recall
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q27_D: Very low clarity - stress blocks
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_exam_pressure_handling' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Sense of what sociology is (Y1 reflective)
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y1_Q28_A: High clarity - has developed sense of sociology; positive shift
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q28_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q28_C: Low clarity - confused or resistant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q28_D: Very low clarity - resistant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Approaching new concepts (certainty vs. ambiguity)
-- Signal: cognitive_processing_style
-- BA_SOC_Y1_Q29_A: High clarity - sits with ambiguity; reasons through
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q29_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q29_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q29_C: Low clarity - needs immediate definition
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q29_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q29_D: Very low clarity - needs definition
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q29_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_processing_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Emotional response to questioning familiar things
-- Signals: stress_response, emotional_recovery
-- BA_SOC_Y1_Q30_A: High clarity - acknowledges discomfort; processes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q30_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q30_C: Low clarity - defensive or avoidant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q30_D: Very low clarity - defensive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q30_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Help-seeking from professor
-- Signals: decision_style, self_trust
-- BA_SOC_Y1_Q31_A: High clarity - would ask; trusts professor
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q31_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q31_C: Low clarity - would not ask; fear of judgment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q31_D: Very low clarity - fear of judgment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q31_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Optional reading engagement
-- Signals: motivation_driver, self_trust
-- BA_SOC_Y1_Q32_A: High clarity - chooses based on interest; self-directed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q32_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q32_C: Low clarity - only does required
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q32_D: Very low clarity - only required
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Comparing self to cohort pace
-- Signals: identity_clarity, stress_response
-- BA_SOC_Y1_Q33_A: High clarity - realistic self-assessment; belongs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q33_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q33_C: Low clarity - anxious comparison; questions belonging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q33_D: Very low clarity - questions belonging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q33_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Help-seeking patterns
-- Signals: decision_style, self_trust
-- BA_SOC_Y1_Q34_A: High clarity - strategic help-seeking; knows when
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q34_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q34_C: Low clarity - avoids or depends entirely
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q34_D: Very low clarity - avoids
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q34_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Responding to worldview challenge
-- Signals: stress_response, emotional_recovery
-- BA_SOC_Y1_Q35_A: High clarity - engages; processes discomfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q35_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q35_C: Low clarity - resistant; shuts down
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q35_D: Very low clarity - shuts down
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'emotional_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Self-assessment of disciplinary skills
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y1_Q36_A: High clarity - recognizes strengths/gaps; motivated to grow
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q36_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q36_C: Low clarity - no awareness or no motivation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q36_D: Very low clarity - no awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Alignment of expectations with experience
-- Signals: identity_clarity, motivation_driver
-- BA_SOC_Y1_Q37_A: High clarity - expectations met/exceeded; committed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q37_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q37_C: Low clarity - disappointed; reconsidering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q37_D: Very low clarity - disappointed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Instrumental vs. intrinsic engagement
-- Signals: motivation_driver, self_trust
-- BA_SOC_Y1_Q38_A: High clarity - self-aware about motivation; authentic choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q38_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q38_C: Low clarity - follows peers; unclear motivation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q38_D: Very low clarity - unclear motivation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_driver' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_trust' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Stress and workload management
-- Signals: stress_response, decision_style
-- BA_SOC_Y1_Q39_A: High clarity - proactive planning; in control
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q39_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q39_C: Low clarity - reactive; overwhelmed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q39_D: Very low clarity - overwhelmed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_style' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: End-of-Y1 clarity assessment
-- Signals: identity_clarity, academic_subject_persistence
-- BA_SOC_Y1_Q40_A: High clarity - clear on discipline; finding rhythm; belongs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q40_B: Moderate clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q40_C: Low clarity - still questioning; struggling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- BA_SOC_Y1_Q40_D: Very low clarity - struggling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'identity_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BA_SOC_Y1_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'academic_subject_persistence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 037 COMPLETE
-- =====================================================

