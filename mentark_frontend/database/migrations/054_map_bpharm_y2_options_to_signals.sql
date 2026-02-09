-- =====================================================
-- MIGRATION 054: Map B.Pharm Year 2 Options to Academic Signals
-- Signal Mapping Layer - B.Pharm Year 2
-- =====================================================
-- 
-- This migration maps all B.Pharm Year 2 options to academic signals.
-- Pure deterministic logic - no AI, no inference, no interpretation.
--
-- IMPORTANT:
-- - 1-3 signals per option (max 3)
-- - Delta = +1 or -1 only
-- - Weight = 1.0 (single-select) or 0.5 (multi-select)
-- - Version = 1
-- - Multi-select questions: Each selected option contributes to signals
-- =====================================================

-- =====================================================
-- SECTION 1: SUBJECT & ACADEMIC INTEREST (Q1-Q8)
-- =====================================================

-- Q1: Which subjects currently interest you the most? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q1_PHARMACOLOGY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_subject_affinity_pharmacology' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q1_PHARMACEUTICS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_subject_affinity_pharmaceutics' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q1_CHEMISTRY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_subject_affinity_chemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q1_PHARMACOGNOSY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_subject_affinity_pharmacognosy' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q1_BIOCHEMISTRY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_subject_affinity_biochemistry' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: In Pharmacology, what do you enjoy more? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q2_MOA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_conceptual_priority_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q2_THERAPEUTIC', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_clinical_application_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q2_SAFETY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_patient_safety_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q2_INTERACTIONS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_therapeutic_logic_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q2_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pharmacology_low_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: In Pharmaceutics, which topics feel engaging? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q3_DOSAGE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_manufacturing_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q3_DELIVERY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_advanced_formulation_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q3_INDUSTRIAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_industry_formulation_signal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q3_STABILITY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_quality_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q3_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pharmaceutics_low_engagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: In Pharmaceutical Chemistry, you prefer: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q4_SYNTHESIS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_chemical_creation_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q4_SAR', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_analytical_depth_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q4_QUALITY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_qa_qc_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q4_HEAVY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_chemistry_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: In Pharmacognosy, what attracts you? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q5_NATURAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_natural_medicine_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q5_EXTRACTION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_compound_isolation_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q5_HERBAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_alt_medicine_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q5_MICROSCOPY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q5_NOT', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pharmacognosy_low_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Overall, theory-heavy subjects feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q6_ENJOYABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_theory_tolerance_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q6_MANAGEABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_theory_tolerance_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q6_DRAINING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_theory_fatigue' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q6_AVOIDABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_theory_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Exams test you best when they are: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q7_CONCEPT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_conceptual_exam_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q7_APPLICATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_applied_exam_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q7_MEMORY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_recall_exam_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q7_MIXED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_balanced_exam_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Teaching a concept to others feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q8_NATURAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_teaching_signal_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q8_POSSIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_teaching_signal_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q8_STRESSFUL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_teaching_discomfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: PRACTICALS, LAB & EXECUTION STYLE (Q9-Q14)
-- =====================================================

-- Q9: How do you feel about lab work? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q9_ENJOY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lab_orientation_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q9_OKAY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lab_orientation_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q9_TOLERATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lab_orientation_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q9_AVOID', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lab_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: During practicals, you prefer: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q10_SOP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_compliance_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q10_UNDERSTAND', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_conceptual_execution' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q10_FAST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_speed_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q10_COMPLETE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_low_engagement_signal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: When an experiment fails, you usually: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q11_TROUBLESHOOT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_resilience_signal_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q11_HELP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_guided_execution' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q11_FRUSTRATED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_stress_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q11_LOSE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_low_lab_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Which practicals felt most satisfying? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q12_FORMULATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_industry_formulation_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q12_ASSAYS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_qa_qc_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q12_EXTRACTION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_natural_product_research' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q12_SIMULATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_clinical_research_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q12_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_practical_disengagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Repetitive precision work feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q13_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_qa_qc_fit_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q13_OKAY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_qa_qc_fit_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q13_TIRING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_qa_qc_fit_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: You prefer work that is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q14_STRUCTURED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_structure_preference_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q14_EXPLORATORY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q14_FAST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_speed_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q14_LOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_low_engagement_signal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: PSYCHOLOGY & BEHAVIOR (Q15-Q22)
-- =====================================================

-- Q15: Competition generally makes you feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q15_MOTIVATED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_competitive_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q15_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_competitive_drive_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q15_ANXIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_competitive_anxiety' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: When you think about the future, you mostly feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q16_CURIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_future_emotional_state_curious' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q16_CAUTIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_future_emotional_state_cautious' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q16_STRESSED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_future_emotional_state_stressed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q16_AVOIDANT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_future_emotional_state_avoidant' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Decision-making for you is usually: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q17_LOGICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_decision_style_analytical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q17_ADVICE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_decision_style_guided' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q17_INSTINCT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_decision_style_intuitive' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q17_DELAYED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_decision_style_avoidant' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: If plans don't work out, you usually: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q18_ADAPT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_adaptability_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q18_TIME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_adaptability_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q18_STUCK', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_adaptability_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Daily routine for you is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q19_STRUCTURED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_routine_stability_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q19_SEMI', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_routine_stability_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q19_CHAOTIC', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_routine_instability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Studying under pressure: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q20_HELPS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pressure_positive' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q20_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pressure_neutral' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q20_DRAINS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pressure_negative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Comparing yourself to peers makes you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q21_PUSH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_comparison_sensitivity_positive' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q21_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_comparison_sensitivity_neutral' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q21_BEHIND', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_comparison_sensitivity_negative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Motivation mostly comes from: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q22_INTEREST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_motivation_source_intrinsic' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q22_STABILITY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_motivation_source_security' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q22_EXTERNAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_motivation_source_extrinsic' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: INTERESTS, HOBBIES & IDENTITY (Q23-Q28)
-- =====================================================

-- Q23: Outside academics, what do you enjoy? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q23_WRITING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_expression_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q23_SPEAKING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_expression_speaking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q23_TEACHING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_expression_teaching' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q23_LEADERSHIP', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_expression_leadership' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q23_CREATIVE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_expression_creative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q23_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_expression_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: People usually come to you for: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q24_EXPLANATIONS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_social_role_explainer' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q24_ADVICE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_social_role_advisor' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q24_ORGANIZATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_social_role_organizer' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q24_NOTES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_social_role_resource' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: You feel more drawn to: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q25_PEOPLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_orientation_type_people' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q25_SYSTEMS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_orientation_type_systems' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q25_CONCEPTS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_orientation_type_concepts' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: You imagine yourself working mostly: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q26_INDEPENDENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_work_environment_independent' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q26_TEAMS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_work_environment_teams' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q26_PEOPLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_work_environment_people' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Being seen as a "pharmacy professional" feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q27_PROUD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_professional_identity_strong' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q27_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_professional_identity_neutral' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q27_UNCERTAIN', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_professional_identity_weak' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: You see this degree as: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q28_FOUNDATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_degree_alignment_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q28_INCOMPLETE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_degree_alignment_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q28_MOVE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_degree_alignment_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: FINANCIAL & GEOGRAPHICAL REALITY (Q29-Q34)
-- =====================================================

-- Q29: After graduation, income priority is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q29_IMMEDIATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_financial_urgency_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q29_BALANCED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_financial_urgency_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q29_LATER', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_financial_urgency_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Family support for higher studies is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q30_STRONG', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_financial_support_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q30_LIMITED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_financial_support_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q30_MINIMAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_financial_support_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: You are open to relocating: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q31_ANYWHERE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_mobility_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q31_CITIES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_mobility_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q31_STATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_mobility_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q31_HOME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_mobility_very_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Financial risk tolerance is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q32_HIGH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_risk_appetite_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q32_MEDIUM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_risk_appetite_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q32_LOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_risk_appetite_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Lifestyle preference: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q33_PREDICTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lifestyle_bias_stability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q33_FLEXIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lifestyle_bias_flexibility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q33_PRESSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_lifestyle_bias_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: What concerns you most? (Select up to 2) (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q34_FINANCE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_concern_finance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q34_DECISION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_concern_decision' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q34_FAMILY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_concern_family' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q34_TIME', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_concern_time' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q34_COMPARISON', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_concern_comparison' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: CAREER AWARENESS & DIRECTION (Q35-Q40)
-- =====================================================

-- Q35: Pharma areas you're curious about? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q35_MANUFACTURING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_career_curiosity_manufacturing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q35_QAQC', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_career_curiosity_qa_qc' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q35_CLINICAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_career_curiosity_clinical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q35_REGULATORY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_career_curiosity_regulatory' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q35_SALES', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_career_curiosity_commercial' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q35_ACADEMIA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_career_curiosity_academic' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Explaining medicines to doctors feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q36_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_medical_comm_signal_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q36_POSSIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_medical_comm_signal_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q36_UNCOMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_medical_comm_signal_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Skills you'd like to build (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q37_REGULATORY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_skill_interest_regulatory_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q37_DATA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_skill_interest_data' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q37_COMMUNICATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_skill_interest_communication' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q37_RESEARCH', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_skill_interest_research_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q37_BUSINESS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_skill_interest_business' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Higher studies you're curious about: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q38_MPHARM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pg_direction_mpharm' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q38_MBA', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pg_direction_mba' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q38_CLINICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pg_direction_clinical' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q38_GOVT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pg_direction_govt' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q38_UNSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_pg_direction_unsure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: Right now, your future clarity feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q39_CLEAR', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_clarity_band_clear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q39_EXPLORATORY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_clarity_band_exploratory' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q39_CONFUSED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_clarity_band_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Final instinct: "This is a good phase to explore deliberately."
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q40_STRONGLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_readiness_for_exploration_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q40_AGREE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_readiness_for_exploration_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q40_UNSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_readiness_for_exploration_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y2_Q40_DISAGREE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_y2_readiness_for_exploration_very_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Summary:
-- - All 40 B.Pharm Year 2 questions mapped to signals
-- - Multi-select questions use weight = 0.5
-- - Single-select questions use weight = 1.0
-- - All mappings use delta = +1 (positive signals)
-- - Ready for analytics computation
-- =====================================================

