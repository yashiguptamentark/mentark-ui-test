-- =====================================================
-- MIGRATION 059: Map B.Pharm Year 3 Options to Academic Signals
-- Signal Mapping Layer - B.Pharm Year 3
-- =====================================================
-- 
-- This migration maps all B.Pharm Year 3 options to academic signals.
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
-- SECTION 1: SUBJECT ENERGY & AFFINITY (Q1-Q5)
-- =====================================================

-- Q1: Which subjects give you the MOST mental energy? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q1_PHARMACOLOGY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q1_PHARMACEUTICS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_process_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q1_CHEMISTRY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_chemical_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q1_PHARMACOGNOSY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_natural_products_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q1_BIOCHEMISTRY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_biological_systems_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q1_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_fatigue' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: In Pharmacology, which topics did you enjoy? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q2_ANS_CNS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_neuro_clinical_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q2_CARDIO', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_systemic_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q2_ANTIBIOTICS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_therapeutic_logic' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q2_MOA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_analytical_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q2_ADRS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_patient_safety_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q2_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pharmacology_low_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: In Pharmaceutics, which chapters interested you? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q3_TABLETS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_manufacturing_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q3_DELIVERY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_advanced_formulation_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q3_INDUSTRIAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_production_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q3_STABILITY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_quality_focus' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q3_BIOAVAILABILITY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regulatory_science_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: In Pharmaceutical Chemistry, you liked: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q4_SYNTHESIS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_chemical_creation_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q4_SAR', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_analytical_depth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q4_MEDICINAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_drug_design_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q4_ANALYSIS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_qa_qc_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q4_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_chemistry_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: In Pharmacognosy, what appealed to you? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q5_NATURAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_natural_medicine_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q5_PHYTO', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_compound_isolation_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q5_HERBAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_alt_medicine_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q5_EXTRACTION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q5_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pharmacognosy_low_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: LAB, PRACTICAL & EXECUTION STYLE (Q6-Q10)
-- =====================================================

-- Q6: Overall, how do you feel about lab work? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q6_ENJOY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_lab_energy_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q6_OKAY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_lab_energy_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q6_TOLERATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_lab_energy_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q6_AVOID', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_lab_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: During practicals, you prefer: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q7_SOP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_compliance_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q7_UNDERSTAND', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_conceptual_execution' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q7_FAST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_speed_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q7_COMPLETE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_low_engagement_signal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Which practicals felt most satisfying? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q8_FORMULATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_formulation_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q8_ASSAYS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_qa_qc_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q8_ANIMAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_research_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q8_EXTRACTION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_natural_product_research' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q8_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_practical_disengagement' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: When an experiment fails, you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q9_TROUBLESHOOT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_problem_solving_resilience' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q9_HELP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_guided_execution' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q9_PANIC', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_stress_sensitivity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q9_LOSE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_low_lab_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: You prefer lab work that is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q10_REPETITIVE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_qa_process_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q10_EXPLORATORY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q10_OUTCOME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_production_mindset' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q10_MINIMAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_lab_avoidance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: THINKING, COMPREHENSION & CRITICAL SKILLS (Q11-Q15)
-- =====================================================

-- Q11: When studying a new drug, you focus on: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q11_MECHANISM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_conceptual_priority' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q11_DOSAGE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_application' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q11_STRUCTURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_chemical_analysis' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q11_SIDE_EFFECTS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_assessment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: You understand best by: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q12_TEXTBOOKS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_theoretical_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q12_VISUAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_visual_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q12_PRACTICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_applied_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q12_TEACHING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_explanatory_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Long theoretical content feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q13_INTERESTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_theory_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q13_MANAGEABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_theory_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q13_DRAINING', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_theory_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q13_AVOIDABLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_theory_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q14: You enjoy connecting: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q14_CHEM_BIO', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_interdisciplinary_thinking' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q14_LAB_INDUSTRY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_applied_bridge' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q14_RESEARCH_PATIENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_research_bridge' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q14_DONT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_silo_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Exams test you best when they are: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q15_CONCEPTUAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_conceptual_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q15_APPLICATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_applied_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q15_MEMORY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_recall_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q15_MIXED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_balanced_exam_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: CAREER IMAGINATION & FIELD VISUALIZATION (Q16-Q20)
-- =====================================================

-- Q16: Which work environment can you imagine daily? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q16_COMPANY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q16_HOSPITAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q16_LAB', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q16_OFFICE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regulatory_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q16_CLASSROOM', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q16_BUSINESS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commercial_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: In pharma industry, what attracts you most? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q17_MANUFACTURING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_production_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q17_QA_QC', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_quality_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q17_RD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q17_REGULATORY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regulatory_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q17_SALES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_sales_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q17_NOTHING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_disinterest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Can you imagine explaining medicines to doctors? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q18_YES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_medical_communication_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q18_MAYBE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_conditional_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q18_NO', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_sales_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Teaching juniors feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q19_NATURAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_teaching_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q19_POSSIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_latent_teaching_potential' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q19_STRESSFUL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_teaching_discomfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Research work feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q20_EXCITING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q20_INTERESTING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_drive_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q20_BORING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: FINANCIAL REALITY & LIFE CONSTRAINTS (Q21-Q26)
-- =====================================================

-- Q21: Your priority after graduation is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q21_IMMEDIATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_early_income_priority' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q21_BALANCED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_balanced_growth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q21_LONG_TERM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_delayed_reward_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Family can support higher studies? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q22_YES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pg_support_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q22_PLANNING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pg_support_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q22_NO', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pg_constraint' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Are you open to relocation? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q23_ANYWHERE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_high_mobility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q23_METROS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_selective_mobility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q23_SAME_STATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regional_constraint' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q23_NEAR_HOME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_low_mobility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Financial risk tolerance: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q24_HIGH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q24_MEDIUM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q24_LOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_averse' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Lifestyle preference: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q25_PREDICTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_stability_preference' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q25_FLEXIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_flexibility_preference' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q25_HIGH_PRESSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: When you think about career growth, what matters more right now? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q26_QUICKLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_speed_expectation_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q26_STEADY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_patience_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q26_DONT_KNOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_expectation_unclear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: PSYCHOLOGY, PRESSURE & SELF-MANAGEMENT (Q27-Q32)
-- =====================================================

-- Q27: Competition makes you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q27_SHARPER', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_competitive_drive_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q27_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_competitive_drive_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q27_ANXIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_competitive_anxiety' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: When plans fail, you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q28_ADAPT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adaptability_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q28_TIME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adaptability_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q28_STUCK', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adaptability_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Daily routine is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q29_STRUCTURED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_routine_stability_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q29_SEMI', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_routine_stability_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q29_CHAOTIC', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_routine_instability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Studying under pressure: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q30_MOTIVATES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_positive' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q30_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_neutral' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q30_DRAINS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_negative' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Which statement feels closer to your mindset? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q31_BUILDING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_long_horizon_acceptance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q31_ANXIOUS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_immediacy_anxiety' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q31_HAVENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_temporal_uncertainty' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Biggest current worries? (Select up to 2) (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q32_FINANCIAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_finance_anxiety' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q32_WRONG_PATH', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_anxiety' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q32_FAMILY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_family_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q32_LOSING_TIME', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_time_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q32_COMPARISON', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_comparison_stress' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: FUTURE DIRECTION & COMMITMENT (Q33-Q38)
-- =====================================================

-- Q33: Are you considering higher studies? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q33_MPHARM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_mpharm_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q33_MBA', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_management_transition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q33_CLINICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_cro_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q33_GOVT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_govt_exam_path' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q33_UNSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_low_clarity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: GPAT preparation feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q34_REALISTIC', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_readiness_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q34_POSSIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_readiness_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q34_UNLIKELY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_readiness_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: If pharma exams disappeared, you would: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q35_STAY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_intrinsic_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q35_SHIFT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adjacent_transition' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q35_BUSINESS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commercial_pivot' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Skills you WANT to build? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q36_REGULATORY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regulatory_skill' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q36_DATA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_data_skill' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q36_COMMUNICATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_skill' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q36_RESEARCH', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q36_LEADERSHIP', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_leadership_signal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: You prefer learning via: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q37_STRUCTURED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structured_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q37_SELF', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_self_learning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q37_MENTORSHIP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_mentor_dependence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Outside your syllabus, what have you already tried or felt curious about? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q38_WRITING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_writing_exposure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q38_DATA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_data_exposure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q38_COMMUNICATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_exposure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q38_REGULATORY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_documentation_exposure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q38_NONE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_exposure_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 8: FINAL DEGREE ALIGNMENT CHECK (Q39-Q44)
-- =====================================================

-- Q39: Your B.Pharm degree feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q39_STRONG', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q39_USEFUL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_partial_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q39_NOT_RIGHT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_misalignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q39_UNSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_identity_uncertainty' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: You feel proud saying "I'm a pharmacy graduate": (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q40_YES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_professional_identity_strong' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q40_SOMETIMES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_professional_identity_mixed' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q40_NO', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_professional_identity_weak' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: You see yourself in pharma after 5 years: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q41_CLEARLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_long_term_pharma_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q41_MAYBE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_conditional_commitment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q41_UNLIKELY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exit_intent' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Time pressure right now feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q42_MANAGEABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_time_control' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q42_HEAVY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_time_stress' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q42_OVERWHELMING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_burnout_risk' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: Your motivation mostly comes from: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q43_INTEREST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_intrinsic_motivation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q43_STABILITY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_security_motivation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q43_PRESSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_extrinsic_motivation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: Which skills feel useful even outside pharmacy? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q44_WRITING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_transferable_writing' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q44_DATA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_transferable_data' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q44_COMMUNICATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_transferable_communication' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q44_COMPLIANCE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_transferable_compliance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 9: REALITY CHECK & DECISION READINESS (Q45-Q50)
-- =====================================================

-- Q45: If you had to choose TODAY, you'd lean towards: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q45_INDUSTRY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q45_CLINICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q45_RESEARCH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_research_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q45_TEACHING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q45_BUSINESS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commercial_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q45_EXPLORING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exploration_mode' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q46: How confident are you about next steps? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q46_VERY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clarity_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q46_SOMEWHAT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clarity_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q46_NOT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clarity_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q47: Decision-making style: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q47_DATA', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_analytical_decision_style' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q47_ADVICE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_guided_decision_style' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q47_INSTINCT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_intuitive_decision_style' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q48: You prefer paths that are: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q48_STABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_stability_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q48_GROWTH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_growth_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q48_FLEXIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_flexibility_bias' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q49: How do you feel about learning skills alongside work or studies? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q49_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_ready' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q49_MAYBE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_conditional' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q49_OVERWHELMED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_resistance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q50: Final instinct: "This degree can still lead me to a good life." (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q50_STRONGLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_optimism_high' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q50_AGREE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_optimism_medium' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q50_UNSURE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_optimism_low' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y3_Q50_DISAGREE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_regret_signal' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- END OF MIGRATION
-- =====================================================
-- Summary:
-- - All 50 questions mapped (BPHARM_Y3_Q1 to BPHARM_Y3_Q50)
-- - Options mapped to academic signals with bpharm_ prefix
-- - Multi-select questions use weight = 0.5, single-select use weight = 1.0
-- - Delta = +1 for all mappings (Year 3 uses positive signals)
-- - Version = 1
-- - Ready for analytics computation
-- =====================================================

