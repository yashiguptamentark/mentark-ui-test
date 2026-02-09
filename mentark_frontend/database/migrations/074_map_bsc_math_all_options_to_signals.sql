-- =====================================================
-- MIGRATION 074: Map B.Sc. Mathematics All Options to Signals
-- Maps all 240 options (20 questions × 3 years × 4 options) to signals
-- =====================================================
--
-- This migration inserts option-to-signal mappings for:
-- - Year 1: 80 options (Q1-Q20, 4 options each)
-- - Year 2: 80 options (Q1-Q20, 4 options each)
-- - Year 3: 80 options (Q1-Q20, 4 options each)
--
-- Total: 240 option-to-signal mappings
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING MAPPINGS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y%';

-- =====================================================
-- STEP 2: INSERT ALL OPTION-TO-SIGNAL MAPPINGS
-- =====================================================

-- Year 1 Mappings

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_reliance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_management_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drop_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q11_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'structural_thinking_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q12_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'model_following_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'symbolic_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_symbol_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'symbolic_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_example_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_symbol_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_self_doubt' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'symbolic_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_example_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'surface_symbol_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'symbolic_decomposition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drop_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_self_doubt' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_self_doubt' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drop_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Year 2 Mappings

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drop_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_tolerance_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_drift' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'axiomatic_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q11_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'revision_based_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_tolerance_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_load_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_stress_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q12_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_drift' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'structural_thinking_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_tolerance_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'axiomatic_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'axiomatic_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'structural_thinking_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_tolerance_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_load_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_stress_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_drift' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'motivation_drop_pattern' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'axiomatic_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_dependency' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'revision_based_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'structural_thinking_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'axiomatic_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_load_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'revision_based_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_stress_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y2_Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_drift' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Year 3 Mappings

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'single_domain_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'synthesis_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q10_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_abstraction_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_management_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_fatigue' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q11_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'final_year_burnout_signal' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'single_domain_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q12_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'synthesis_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_self_doubt' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q13_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'synthesis_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q14_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q15_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q16_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_fatigue' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q17_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'single_domain_preference' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q18_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'synthesis_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'time_stress_sensitivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q19_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'final_year_burnout_signal' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_abstraction_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_management_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_fatigue' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q2_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'final_year_burnout_signal' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_abstraction_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'abstraction_tolerance_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q20_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'final_year_burnout_signal' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q3_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_fatigue' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_fatigue' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'final_year_burnout_signal' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q5_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'complexity_navigation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'integration_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q6_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'synthesis_avoidance' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'advanced_abstraction_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_endurance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'attention_fatigue' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q7_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_fatigue_response' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'axiomatic_reasoning_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_supported_abstraction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_management_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q8_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'definition_load_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'mathematical_synthesis_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'proof_self_doubt' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y3_Q9_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'delayed_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
