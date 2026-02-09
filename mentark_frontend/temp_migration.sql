-- =====================================================
-- MIGRATION 083: Map B.Sc. Biology Year 1 Options to Signals
-- Maps all 160 options (40 questions Ã— 4 options) to signals
-- =====================================================
--
-- This migration inserts option-to-signal mappings for:
-- - Year 1: 160 options (Q1-Q40, 4 options each)
--
-- Total: 160 option-to-signal mappings
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING MAPPINGS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y1_Q%';

-- =====================================================
-- STEP 2: INSERT ALL OPTION-TO-SIGNAL MAPPINGS
-- =====================================================

-- =====================================================
-- SECTION A: PSYCHOLOGICAL QUESTIONS (Q1-Q10)
-- =====================================================

-- Q1: New abstract concept
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Proof/explanation not immediately understood
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_self_doubt' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Dense notation/terminology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'symbolic_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_example_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_symbol_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Abstraction anxiety
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'analogy_based_understanding' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Effort sustainment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intellectual_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidance_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Uncertainty tolerance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Confidence calibration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structuring' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Recovery from difficulty
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'effort_sustainability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidance_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'task_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Decision-making under ambiguity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'comfort_based_choice' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_delay_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Focus maintenance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intellectual_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drop_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B: ACADEMIC QUESTIONS (Q11-Q30)
-- =====================================================

-- Q11: Cell structure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cell_structure_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'organelle_function_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q11_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Organelle function
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'organelle_function_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'analogy_based_understanding' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q12_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procrastination_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Biomolecules
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'biomolecule_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Metabolic pathways
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'metabolic_pathway_basics' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Taxonomy
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'taxonomic_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Diversity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Microscopy
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'microscopy_skills' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Observation skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'observation_accuracy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procrastination_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Photosynthesis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'photosynthesis_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Respiration
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'respiration_process_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Cell division
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cell_structure_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Enzymes
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'biomolecule_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'analogy_based_understanding' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q22_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Plant anatomy
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Animal physiology basics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'metabolic_pathway_basics' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Genetics basics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'taxonomic_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'trial_error_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Ecology basics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q26_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Lab safety
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'microscopy_skills' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'observation_accuracy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_resilience_low' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q27_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Dissection basics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'observation_accuracy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'self_doubt_activation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Biological classification
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'taxonomic_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_learning_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Basic biochemistry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'biomolecule_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_dependent_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_overload_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C: FINANCIAL/SOCIAL/CULTURAL (Q31-Q37)
-- =====================================================

-- Q31: Family financial support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Family career expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q32_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Social support network
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'social_isolation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'social_isolation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'social_isolation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q33_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'social_isolation' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Cultural exposure opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'low_cultural_opportunities' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'low_cultural_opportunities' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'low_cultural_opportunities' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q34_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exposure_constraint' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Financial constraints on choices
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_barrier_medium' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_barrier_medium' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_barrier_medium' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q35_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'severe_financial_limit' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Part-time work/scholarship need
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'high_work_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'high_work_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'high_work_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q36_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'scholarship_urgent' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Family expectations vs passion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'expectation_conflict' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'expectation_conflict' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'expectation_conflict' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q37_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'severe_expectation_clash' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: INTERESTS & HOBBIES (Q38-Q40)
-- =====================================================

-- Q38: Non-academic topics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'curiosity_academic_aligned' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'hobby_energy_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'passive_consumption' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q38_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'low_curiosity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: How you recharge
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'active_recovery_academic' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'social_energy_source' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'passive_avoidant_recovery' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q39_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'low_energy_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Extracurricular engagement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'high_extracurricular_academic' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'balanced_hobbies' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'low_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q40_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'overloaded_no_hobbies' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 083 COMPLETE
-- =====================================================
-- B.Sc. Biology Year 1 - 160 option-to-signal mappings inserted
-- =====================================================


