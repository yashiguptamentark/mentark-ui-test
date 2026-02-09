-- =====================================================
-- MIGRATION 082: Map Enhanced B.Sc. Chemistry Year 1 Options to Signals
-- Maps all options from enhanced 40 questions to signals
-- =====================================================
--
-- This migration maps the enhanced Chemistry Y1 questions (from migration 081)
-- to appropriate signals for analytics computation
--
-- Total: ~200+ option-to-signal mappings
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING MAPPINGS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CHEM_Y1_Q%';

-- =====================================================
-- SECTION A: IDENTITY & CHOICE (Q1-Q8)
-- =====================================================

-- Q1: Choice Clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q1_D', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Alternative Streams Considered
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q2_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q2_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q2_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q2_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: What Excites You About Chemistry? (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'theoretical_chemistry_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'quantitative_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_B', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'theoretical_chemistry_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_F', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q3_F', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Career Awareness at Entry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q4_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q4_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q4_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q4_D', id, 1, 0.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Who/What Influenced Your Decision? (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q5_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q5_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q5_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q5_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'family_support_career' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q5_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q5_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Current Feelings About Chemistry Choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q6_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q6_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q6_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Ideal Work Environment (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q7_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q7_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q7_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q7_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q7_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q7_F', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: High School Chemistry Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q8_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q8_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q8_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q8_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q8_E', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B: CHEMISTRY TRIANGLE (Q9-Q16)
-- =====================================================

-- Q9: Theoretical vs Quantitative vs Experimental Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'theoretical_chemistry_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'quantitative_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'theoretical_chemistry_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'quantitative_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q9_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Reaction Mechanisms Understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q10_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q10_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q10_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q10_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Stoichiometry Comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q11_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q11_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q11_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q11_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Lab Work Feelings
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q12_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q12_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q12_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q12_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: When Lab Experiment Fails
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q13_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q13_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q13_C', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'failure_resilience' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q13_D', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Instrument Handling Confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q14_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q14_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q14_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q14_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Data Analysis Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q15_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q15_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q15_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q15_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Ideal Chemistry Activity (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q16_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'theoretical_chemistry_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q16_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q16_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q16_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q16_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'green_chemistry_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q16_F', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C: CHEMICAL FOUNDATION (Q17-Q24)
-- =====================================================

-- Q17: Chemical Bonding Understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q17_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q17_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q17_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q17_D', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Periodic Trends Application
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q18_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q18_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q18_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q18_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Organic Chemistry Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q19_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q19_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q19_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q19_D', id, -1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Physical Chemistry Comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q20_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q20_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q20_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q20_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Inorganic Chemistry Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q21_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q21_B', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q21_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q21_D', id, -1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Analytical Chemistry Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q22_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q22_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q22_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q22_D', id, -1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Lab Safety Awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q23_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'lab_safety_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q23_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'lab_safety_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q23_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'lab_safety_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q23_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'lab_safety_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Which Chemistry Areas Fascinate You? (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q24_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q24_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'stoichiometric_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q24_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'chemical_concept_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q24_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q24_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'reaction_mechanism_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q24_F', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'green_chemistry_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: LEARNING & PERSISTENCE (Q25-Q30)
-- =====================================================

-- Q25: When You Don't Understand a Concept
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q25_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q25_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q25_C', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q25_D', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Problem Persistence Duration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q26_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q26_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q26_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q26_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'problem_persistence' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Bouncing Back from Poor Performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q27_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'failure_resilience' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q27_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'failure_resilience' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q27_C', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'failure_resilience' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q27_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'failure_resilience' AND domain = 'resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Learning Patience Acceptance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q28_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'learning_patience' AND domain = 'mindset'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q28_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'learning_patience' AND domain = 'mindset'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q28_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'learning_patience' AND domain = 'mindset'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q28_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'learning_patience' AND domain = 'mindset'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Preferred Study Methods (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q29_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q29_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q29_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q29_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'derivation_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q29_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'social_energy_source' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q29_F', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Resources Beyond Textbook (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q30_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q30_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'visual_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q30_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q30_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q30_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'social_energy_source' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q30_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'conceptual_learning' AND domain = 'learning_style'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E: CAREER VISION (Q31-Q36)
-- =====================================================

-- Q31: Research vs Industry Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q31_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q31_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q31_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q31_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q31_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Teaching Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q32_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q32_B', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q32_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q32_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: M.Sc Planning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q33_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'career_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q33_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'career_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q33_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'career_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q33_D', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'career_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Tech/Data Science Transition Consideration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q34_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q34_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q34_C', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q34_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Which Chemistry Career Paths Interest You? (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q35_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q35_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q35_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q35_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q35_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q35_F', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Competitive Exam Awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q36_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q36_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q36_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q36_D', id, 1, 0.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F: FINANCIAL & PRACTICAL (Q37-Q40)
-- =====================================================

-- Q37: Income Urgency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q37_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'no_work_need' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q37_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'low_work_need' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q37_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'high_work_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q37_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'scholarship_urgent' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Family Support Level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q38_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'family_support_career' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q38_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'moderate_expectations' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q38_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'moderate_expectations' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q38_D', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Backup Career Plan
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q39_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q39_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q39_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q39_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: 10-Year Vision (multi-select)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q40_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q40_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q40_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q40_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q40_E', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y1_Q40_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 082 COMPLETE
-- =====================================================
-- Enhanced B.Sc. Chemistry Year 1 - Signal Mappings Complete
-- All 40 questions mapped to appropriate signals
-- =====================================================


