-- =====================================================
-- MIGRATION 057: Map B.Pharm Year 1 Options to Academic Signals
-- Signal Mapping Layer - B.Pharm Year 1
-- =====================================================
-- 
-- This migration maps all B.Pharm Year 1 options to academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 only (Year 1 is additive, not subtractive)
-- - Weight = 1.0 (single-select) or 0.5 (multi-select)
-- - Version = 1
-- - Multi-select questions: Each selected option contributes to signals
-- =====================================================

-- =====================================================
-- SECTION 1: SETTLING INTO COLLEGE LIFE (Q1-Q3)
-- =====================================================

-- Q1: How did your first few months of college feel? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q1_EXCITING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_adjustment_comfort_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q1_CONFUSING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_adjustment_comfort_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q1_OVERWHELMING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_emotional_load_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q1_ROUTINE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_routine_stability_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q1_FITTING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_social_comfort_college_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: In college, you usually feel most comfortable when you are: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q2_CLEAR_INSTRUCTIONS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_structure_need_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q2_EXPLORE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_structure_need_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q2_FRIENDS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_social_comfort_college_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q2_ALONE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_people_vs_systems_systems' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q2_OBSERVING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_social_comfort_college_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Compared to school, college feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q3_INTERESTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_transition_adaptability_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q3_DEMANDING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_emotional_load_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q3_RELAXED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_adjustment_comfort_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q3_LESS_GUIDED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_transition_adaptability_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q3_ADJUSTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_transition_adaptability_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: SUBJECT INTEREST & CURIOSITY (Q4-Q6)
-- =====================================================

-- Q4: Which subjects feel most interesting so far? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q4_ANATOMY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_subject_interest_anatomy_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q4_ANALYSIS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_subject_interest_analysis_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q4_PHARMACEUTICS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_subject_interest_pharmaceutics_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q4_CHEMISTRY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_subject_interest_chemistry_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q4_PHARMACOGNOSY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_subject_interest_pharmacognosy_early' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q4_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_subject_exploration_open' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: When a new topic is taught, you enjoy it more if it involves: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q5_REAL_LIFE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_cognitive_preference_applied' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q5_VISUAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_learning_style_visual' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q5_LAB', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_learning_style_practical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q5_WHY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_cognitive_preference_conceptual' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q5_NOTES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_learning_style_theoretical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Right now, studying feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q6_CURIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_academic_energy_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q6_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_academic_energy_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q6_HEAVY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_theory_tolerance_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q6_DRAINING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_academic_energy_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: LABS & PRACTICAL EXPOSURE (Q7-Q9)
-- =====================================================

-- Q7: How do you feel during lab sessions? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q7_INTERESTED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_lab_comfort_level_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q7_NERVOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_lab_comfort_level_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q7_CONFUSED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_lab_comfort_level_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q7_COMPLETING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_lab_engagement_minimal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: During practicals, you enjoy: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q8_FORMULATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_execution_style_formulation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q8_MEASURING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_execution_style_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q8_PROCEDURES', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_execution_style_procedures' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q8_UNDERSTANDING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_execution_style_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q8_FINISHING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_execution_style_speed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: When something goes wrong in a practical, you usually: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q9_CALM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_pressure_response_lab_calm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q9_CLASSMATES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_pressure_response_lab_ask_classmates' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q9_FACULTY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_pressure_response_lab_ask_faculty' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q9_STRESSED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_pressure_response_lab_stress' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q9_MOVE_ON', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_pressure_response_lab_move_on' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: THINKING & UNDERSTANDING STYLE (Q10-Q12)
-- =====================================================

-- Q10: You understand concepts best when you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q10_READ', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comprehension_style_read' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q10_EXAMPLES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comprehension_style_example' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q10_PRACTICALLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comprehension_style_practical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q10_EXPLAIN', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comprehension_style_explain' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Long theory chapters feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q11_INTERESTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_theory_tolerance_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q11_OKAY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_theory_tolerance_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q11_HARD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_theory_tolerance_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q11_OVERWHELMING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_theory_tolerance_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: You enjoy subjects more when they are: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q12_REAL_WORLD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_cognitive_preference_applied' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q12_DEEP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_cognitive_preference_conceptual' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q12_STRUCTURED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_cognitive_preference_structured' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q12_LIGHT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_cognitive_preference_light' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: INTERESTS, HOBBIES & PASSIONS (Q13-Q15)
-- =====================================================

-- Q13: Outside academics, what do you naturally spend time on? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q13_SPORTS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_physical_energy_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q13_SOCIAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_social_energy_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q13_READING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_intellectual_curiosity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q13_CREATIVE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_creative_energy_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q13_HELPING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_helping_orientation_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q13_GAMING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_social_energy_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: Which activities make you lose track of time? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q14_TALKING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_intrinsic_motivation_talking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q14_CREATING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_intrinsic_motivation_creating' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q14_SOLVING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_intrinsic_motivation_solving' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q14_ORGANIZING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_intrinsic_motivation_organizing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q14_ACTIVE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_intrinsic_motivation_physical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: You feel most confident when: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q15_APPRECIATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_confidence_source_appreciation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q15_COMPLETION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_confidence_source_completion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q15_HELPING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_confidence_source_helping' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q15_PHYSICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_confidence_source_physical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q15_BACKGROUND', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_confidence_source_background' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: EXTRA-CURRICULAR & COLLEGE PARTICIPATION (Q16-Q18)
-- =====================================================

-- Q16: Are you involved in any college activities? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q16_SPORTS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_campus_engagement_sports' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q16_CULTURAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_campus_engagement_cultural' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q16_NSS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_campus_engagement_nss' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q16_COMMITTEES', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_campus_engagement_committees' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q16_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_campus_engagement_none' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: If yes, you participate because: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q17_ENJOY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_participation_motivation_enjoy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q17_CONFIDENCE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_participation_motivation_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q17_FRIENDS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_participation_motivation_friends' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q17_FUTURE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_participation_motivation_future' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q17_EXPLORING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_participation_motivation_exploring' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: If not involved yet, the reason is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q18_TIME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_inhibition_time_management' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q18_CONFIDENCE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_inhibition_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q18_UNCERTAIN', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_inhibition_uncertainty' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q18_INTEREST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_inhibition_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q18_LATER', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_inhibition_later' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: SOCIAL & PEOPLE ORIENTATION (Q19-Q21)
-- =====================================================

-- Q19: Group work usually feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q19_ENERGIZING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_teamwork_orientation_energizing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q19_FINE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_teamwork_orientation_fine' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q19_STRESSFUL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_teamwork_orientation_stressful' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q19_DRAINING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_teamwork_orientation_draining' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: You prefer working with: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q20_PEOPLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_people_vs_systems_people' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q20_SYSTEMS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_people_vs_systems_systems' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q20_DATA', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_people_vs_systems_data' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q20_IDEAS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_people_vs_systems_concepts' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: When explaining something to others: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q21_ENJOY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_communication_comfort_enjoy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q21_CAN_DO', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_communication_comfort_conditional' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q21_AVOID', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_communication_comfort_avoid' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 8: PSYCHOLOGICAL STATE (Q22-Q24)
-- =====================================================

-- Q22: Right now, you feel about your future: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q22_CURIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_future_emotion_curious' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q22_ANXIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_future_emotion_anxious' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q22_HOPEFUL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_future_emotion_hopeful' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q22_NOT_THINKING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_future_emotion_not_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: When you feel confused, you usually: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q23_FRIENDS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_coping_style_social' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q23_ALONE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_coping_style_independent' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q23_FAMILY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_coping_style_family' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q23_AVOID', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_coping_style_avoidant' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Comparison with others makes you feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q24_MOTIVATED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comparison_sensitivity_positive' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q24_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comparison_sensitivity_neutral' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q24_ANXIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comparison_sensitivity_negative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q24_DISCOURAGED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_comparison_sensitivity_negative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 9: FINANCIAL AWARENESS (LIGHT) (Q25-Q26)
-- =====================================================

-- Q25: When you think about money right now: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q25_NOT_CONCERN', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_financial_awareness_not_concern' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q25_AWARE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_financial_awareness_aware_not_stressed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q25_WORRY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_financial_awareness_worry_sometimes' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q25_FAMILY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_financial_awareness_family_reminds' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: For now, your main focus is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q26_LEARNING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_stage_priority_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q26_ADJUSTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_stage_priority_adjusting' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q26_CONFIDENCE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_stage_priority_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q26_EXPLORING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_stage_priority_exploring' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 10: DEGREE RELATIONSHIP & IDENTITY (Q27-Q29)
-- =====================================================

-- Q27: Being in B.Pharm currently feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q27_INTERESTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_degree_relationship_interesting' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q27_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_degree_relationship_neutral' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q27_CONFUSING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_degree_relationship_confusing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q27_DIFFERENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_degree_relationship_different' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: When someone asks "What are you studying?", you feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q28_PROUD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_identity_comfort_proud' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q28_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_identity_comfort_comfortable' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q28_UNSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_identity_comfort_unsure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q28_DEFENSIVE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_identity_comfort_defensive' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Right now, you believe: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q29_LATER', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_self_expectation_belief_later' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q29_TIME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_self_expectation_belief_time' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q29_SHOULD_KNOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_self_expectation_belief_should_know' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q29_OKAY_SLOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_self_expectation_belief_okay_slow' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 11: CLOSING REFLECTION (Q30)
-- =====================================================

-- Q30: Which statement feels closest? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q30_DISCOVERING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_clarity_stage_discovering' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q30_DIRECTION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_clarity_stage_finding_direction' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q30_EXPOSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_clarity_stage_needs_exposure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y1_Q30_OKAY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y1_clarity_stage_okay_not_knowing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

