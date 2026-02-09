-- =====================================================
-- MIGRATION 129: Map B.Sc. Mathematics Year 1 Q21-Q40 Options to Signals
-- Maps all 80 options (20 questions × 4 options) to signals
-- =====================================================
--
-- This migration adds signal mappings for the new Q21-Q40 questions:
-- - Q21-Q30: Additional Academic / Subject Handling (10 questions, 40 options)
-- - Q31-Q37: Financial/Social/Cultural (7 questions, 28 options)
-- - Q38-Q40: Interests & Hobbies (3 questions, 12 options)
--
-- Total: 80 option-to-signal mappings
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- SECTION C: ADDITIONAL ACADEMIC / SUBJECT HANDLING (Q21–Q30)
-- =====================================================

-- Q21: Advanced calculus applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q21_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'method_recall_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q21_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Differential equations approach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q22_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q22_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q22_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exam_oriented_revision' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Number theory interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q23_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q23_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q23_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Geometry and topology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'structural_thinking_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q24_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stepwise_proof_processing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q24_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q24_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Mathematical modeling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q25_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q25_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q25_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Abstract algebra comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'structural_thinking_entry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q26_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q26_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q26_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Probability and statistics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'logic_first_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q27_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q27_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'formula_memory_strategy' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q27_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Mathematical software and computation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'alternative_path_seeking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q28_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'practice_driven_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q28_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'procedural_computation_focus' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Mathematical communication
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'conceptual_derivation_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q29_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'example_scaffold_dependence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q29_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'notation_overwhelm' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'avoidant_engagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Research interest in mathematics
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q30_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q30_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: FINANCIAL/SOCIAL/CULTURAL (Q31–Q37)
-- =====================================================

-- Q31: Family financial support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q31_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'family_support' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q31_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q31_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'family_support' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q31_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Income urgency
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q32_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q32_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q32_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure_load' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q32_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Family expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q33_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q33_B', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q33_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q33_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Social comparison
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q34_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q34_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q34_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q34_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_constraint_pressure' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Location flexibility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'geographic_flexibility' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q35_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'geographic_flexibility' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'geographic_flexibility' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q35_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'geographic_flexibility' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Career path awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q36_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q36_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Competitive exam interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q37_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q37_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q37_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'masters_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E: INTERESTS & HOBBIES (Q38–Q40)
-- =====================================================

-- Q38: Mathematical puzzles and games
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q38_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q38_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q38_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Reading mathematical content
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q39_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q39_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q39_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Teaching or tutoring interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q40_B', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q40_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_MATH_Y1_Q40_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 129 COMPLETE
-- =====================================================
-- B.Sc. Mathematics Year 1 - Q21-Q40 signal mappings added
-- Total: 80 option-to-signal mappings
-- =====================================================
