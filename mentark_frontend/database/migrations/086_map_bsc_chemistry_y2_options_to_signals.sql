-- =====================================================
-- MIGRATION 086: Map Enhanced B.Sc. Chemistry Year 2 Options to Signals
-- Maps all options from enhanced 40 questions to signals
-- =====================================================
--
-- This migration maps the enhanced Chemistry Y2 questions (from migration 084)
-- to appropriate signals for analytics computation
--
-- Total: ~200+ option-to-signal mappings
-- Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING MAPPINGS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CHEM_Y2_Q%';

-- =====================================================
-- SECTION A: SPECIALIZATION DISCOVERY & YEAR 2 REFLECTION (Q1-Q10)
-- =====================================================

-- Q1: Specialization Clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q1_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q1_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q1_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q1_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q1_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q1_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Which Chemistry Branches Interest You? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q2_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q2_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q2_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q2_D', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q2_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q2_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Year 1 vs Year 2 Interest Change
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'academic_disengagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_D', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'academic_disengagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q3_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Year 1 vs Year 2 Performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q4_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'performance_satisfaction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q4_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'performance_satisfaction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q4_C', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'performance_satisfaction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q4_D', id, -1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'performance_satisfaction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q4_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'academic_disengagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Which Year 2 Courses Excite You? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q5_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q5_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q5_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q5_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q5_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'spectroscopic_interpretation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q5_F', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'academic_disengagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Career Clarity Change
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q6_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = -1;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q6_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = -1;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q6_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q6_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Lab vs Theory Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q7_D', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'academic_disengagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: What Influenced Specialization Interest?
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q8_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q8_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'performance_satisfaction' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q8_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_application_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q8_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Advanced Concepts Comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q9_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q9_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q9_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q9_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q9_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'academic_disengagement' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: Commitment Level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q10_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q10_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q10_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q10_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q10_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'chemistry_commitment' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q10_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'pivot_consideration' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B: CHEMISTRY SPECIALIZATION DEEP DIVE (Q11-Q26)
-- =====================================================

-- Q11: Organic Chemistry Specialization - Synthesis Planning (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'synthesis_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q11_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Organic Chemistry - Reaction Mechanism Understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q12_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q12_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q12_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q12_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q12_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Organic Chemistry - Multi-step Synthesis
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q13_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'synthesis_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q13_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'synthesis_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q13_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'synthesis_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q13_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'synthesis_planning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Inorganic Chemistry - Coordination Compounds
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q14_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q14_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q14_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q14_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Inorganic Chemistry - Materials Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q15_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q15_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q15_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q15_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Physical Chemistry - Quantum Chemistry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q16_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q16_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q16_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q16_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Physical Chemistry - Thermodynamics Comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q17_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q17_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q17_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q17_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q17_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'physical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Analytical Chemistry - Instrumentation Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q18_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q18_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q18_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q18_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Analytical Chemistry - Spectroscopic Interpretation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q19_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'spectroscopic_interpretation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q19_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q19_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'spectroscopic_interpretation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q19_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'spectroscopic_interpretation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q19_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'spectroscopic_interpretation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Which Advanced Topics Fascinate You? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q20_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q20_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q20_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'organic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q20_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q20_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'inorganic_chemistry_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q20_F', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Industrial Application Awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q21_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'industrial_application_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q21_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industrial_application_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q21_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'industrial_application_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q21_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'industrial_application_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Lab Technique Mastery
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q22_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q22_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q22_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q22_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Computational Chemistry Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q23_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q23_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'tech_pivot_readiness' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q23_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q23_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q23_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Research Paper Reading
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q24_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q24_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q24_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q24_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Scientific Writing Comfort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q25_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q25_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q25_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q25_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Professor Interaction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q26_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q26_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q26_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q26_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'professor_interaction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C: RESEARCH & SKILLS (Q27-Q30)
-- =====================================================

-- Q27: Research Experience Interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q27_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q27_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q27_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q27_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q27_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: Which Skills Do You Want to Develop? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q28_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q28_B', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q28_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'scientific_writing_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q28_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'skill_investment_level' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q28_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'skill_investment_level' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Problem-Solving Approach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q29_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q29_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q29_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q29_D', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'analytical_thinking_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Collaboration Preference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q30_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q30_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'self_learning_activity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q30_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q30_D', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'project_enthusiasm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: COMPETITIVE EXAMS & CAREER DECISION (Q31-Q35)
-- =====================================================

-- Q31: Competitive Exam Planning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q31_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q31_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q31_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q31_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Which Competitive Exams Interest You? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q32_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q32_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q32_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q32_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q32_E', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'exam_preparation_intensity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Exam Preparation Confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q33_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q33_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'top_tier_confidence' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q33_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q33_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q33_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Post-Graduation Plans
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q34_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q34_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'industrial_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q34_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q34_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q34_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Career Path Clarity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q35_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = -1;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q35_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = -1;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q35_C', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q35_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E: FINANCIAL & PRACTICAL (Q36-Q40)
-- =====================================================

-- Q36: Financial Support for Higher Education
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q36_A', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q36_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q36_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'loan_burden' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q36_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Which Financial Factors Concern You? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q37_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q37_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q37_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'financial_independence_urgency' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q37_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'stipend_acceptance' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q37_E', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Geographic Flexibility
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q38_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'long_term_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q38_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'long_term_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q38_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'long_term_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q38_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'long_term_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Scholarship Awareness
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q39_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'strategic_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q39_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'strategic_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q39_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'strategic_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q39_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'strategic_planning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: What Practical Concerns Do You Have? (Multi-select, up to 2)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q40_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q40_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'financial_pressure' AND domain = 'financial'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q40_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'long_term_patience' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q40_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q40_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CHEM_Y2_Q40_F', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_uncertainty' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- END OF MIGRATION 086
-- =====================================================

