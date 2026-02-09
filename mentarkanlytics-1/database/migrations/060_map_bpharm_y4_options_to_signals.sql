-- =====================================================
-- MIGRATION 060: Map B.Pharm Year 4 Options to Academic Signals
-- Signal Mapping Layer - B.Pharm Year 4
-- =====================================================
-- 
-- This migration maps all B.Pharm Year 4 options to academic signals.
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
-- SECTION A: CURRENT CAPACITY & BANDWIDTH (Q1-Q4)
-- =====================================================

-- Q1: Right now, your mental energy for new commitments feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q1_STABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_capacity_bandwidth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q1_LIMITED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_capacity_bandwidth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q1_STRETCHED', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_capacity_bandwidth' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q1_EXHAUSTED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_burnout_risk' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: In the next 12 months, you realistically can handle: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q2_JOB', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q2_EXAM', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q2_PG', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q2_SKILLS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_learning_agility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q2_RECOVERY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_burnout_risk' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Compared to last year, your ability to take on new commitments is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q3_BETTER', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_momentum' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q3_SAME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_momentum' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q3_LOWER', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_momentum' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: When you think about the next 12-18 months, you feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q4_PUSH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q4_PLANNING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q4_LIMIT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION B: FINANCIAL REALITY & CONSTRAINTS (Q5-Q9)
-- =====================================================

-- Q5: How soon do you need to earn independently? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q5_IMMEDIATELY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_income_urgency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q5_ONE_YEAR', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_income_urgency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q5_TWO_THREE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_income_urgency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Family support for further study is: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q6_FULL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_family_support' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q6_LIMITED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_family_support' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q6_NONE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_family_support' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Debt or education loan makes you feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q7_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q7_UNCOMFORTABLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q7_ACCEPTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q8: Your preferred living location next year: (Single-select, weight = 1.0)
-- Note: Using mobility-related signals if available, otherwise using structure/risk signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q8_ANYWHERE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q8_CITIES', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q8_STATE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q8_HOME', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Your current financial position can be described as: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q9_DEPENDENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q9_SUPPORT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q9_AVAILABLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION C: EXECUTION HISTORY (Q10-Q13)
-- =====================================================

-- Q10: Over the last 2 years, you usually completed: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q10_MOST', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_reliability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q10_HALF', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_reliability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q10_FEW', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_reliability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Your exam preparation history is best described as: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q11_CONSISTENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q11_IRREGULAR', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q11_REACTIVE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: When motivation drops, you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q12_CONTINUE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adherence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q12_RESUME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adherence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q12_STOP', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_adherence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: Your project/completion pattern shows: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q13_HIGH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q13_MIXED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q13_DROPOFFS', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_consistency' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION D: WORK ENVIRONMENT TOLERANCE (Q14-Q18)
-- =====================================================

-- Q14: You are comfortable working with: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q14_SOPS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q14_DOCS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_documentation_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q14_REPETITIVE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_process_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q14_AMBIGUOUS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Note: Q14_PEOPLE mapped to communication_strength (related to people interaction)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q14_PEOPLE', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Factory / plant environment feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q15_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_plant_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q15_ACCEPTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_plant_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q15_UNCOMFORTABLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_plant_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: Clinical/hospital environment feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q16_ENGAGING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q16_ACCEPTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q16_STRESSFUL', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_fit' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Desk-based roles feel: (Single-select, weight = 1.0)
-- Note: Using documentation_comfort and structure_tolerance as proxies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q17_COMFORTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_documentation_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q17_ACCEPTABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_documentation_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q17_DRAINING', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_documentation_comfort' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: You work best: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q18_TEAM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_team_structure_preference' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Note: Guided and independent mapped to structure_need
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q18_GUIDED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structure_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q18_INDEPENDENT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structure_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION E: SUBJECT & DOMAIN ALIGNMENT (Q19-Q23)
-- =====================================================

-- Q19: Subjects you felt strongest in: (Multi-select, weight = 0.5)
-- Note: Using career path interest signals as proxies for subject strength
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q19_PHARMACOLOGY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q19_PHARMACEUTICS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q19_CHEMISTRY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_quality_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q19_PHARMACOGNOSY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q20: Topics you enjoyed the most: (Multi-select, weight = 0.5)
-- Note: Using related interest signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q20_MECHANISMS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q20_FORMULATION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q20_QA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_quality_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q20_REGULATORY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regulatory_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Lab work overall felt: (Single-select, weight = 1.0)
-- Note: Using process_orientation as proxy for lab affinity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q21_ENJOYABLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_process_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q21_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_process_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q21_AVOIDABLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_process_orientation' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: In Pharmacology, which areas felt most natural? (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q22_CNS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q22_CARDIO', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q22_CHEMO', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q22_INTERACTIONS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: In Pharmaceutics (advanced), you were most comfortable with: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q23_INDUSTRIAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q23_DELIVERY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q23_SCALEUP', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q23_STABILITY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_quality_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION F: CAREER IMAGINATION (Q24-Q27)
-- =====================================================

-- Q24: You can imagine yourself in: (Multi-select, weight = 0.5)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q24_MANUFACTURING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q24_QA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_quality_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q24_CLINICAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q24_REGULATORY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regulatory_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q24_TEACHING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q24_BUSINESS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commercial_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Explaining technical information to non-experts feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q25_NATURAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q25_POSSIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q25_STRESSFUL', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Research-oriented work feels: (Single-select, weight = 1.0)
-- Note: Using academic_path_interest as proxy for research interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q26_EXCITING', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q26_SLOW', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q26_NOT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: You can explain complex pharmacy concepts to non-experts: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q27_EASILY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_convertibility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q27_EFFORT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_convertibility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q27_NOT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_convertibility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION G: PSYCHOLOGICAL LOAD & PRESSURE (Q28-Q32)
-- =====================================================

-- Q28: Your biggest pressure source right now: (Select up to 2) (Multi-select, weight = 0.5)
-- Note: These map to various pressure/anxiety signals - using available signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q28_FINANCIAL', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_financial_pressure' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q28_FAMILY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_family_support' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q28_TIME', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regret_time_fear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q28_DECISION', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_validation_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q28_COMPARISON', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: When under pressure, you: (Single-select, weight = 1.0)
-- Note: Using pressure_tolerance as proxy
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q29_BETTER', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q29_SAME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q29_WORSE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_pressure_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Decision-making style: (Single-select, weight = 1.0)
-- Note: Using decision confidence signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q30_DATA', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q30_ADVICE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_validation_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q30_INSTINCT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_ownership' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: You trust this decision style because: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q31_WORKS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q31_VALIDATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_validation_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q31_FAMILIAR', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_validation_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: When you make a career decision, you prefer: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q32_OWN', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_ownership' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q32_VALIDATE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_validation_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q32_WAIT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION H: STRUCTURE vs FLEXIBILITY (Q33-Q36)
-- =====================================================

-- Q33: You work best when: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q33_CLEAR', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structure_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q33_FLEXIBLE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structure_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q33_OWN', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_structure_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Ambiguity makes you feel: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q34_ENERGIZED', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q34_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q34_ANXIOUS', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Right now, what matters more? (Single-select, weight = 1.0)
-- Note: Using risk_tolerance and loss_aversion as proxies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q35_STABILITY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_loss_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q35_GROWTH', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q35_FLEXIBILITY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: What feels worse to you? (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q36_TIME', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regret_time_fear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q36_OPPORTUNITY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_regret_opportunity_fear' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q36_STUCK', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION I: DEGREE IDENTITY & CLOSURE (Q37-Q40)
-- =====================================================

-- Q37: Your B.Pharm degree feels like: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q37_FOUNDATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q37_INCOMPLETE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q37_MISMATCH', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_degree_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Saying "I'm a pharmacy graduate" feels: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q38_PROUD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_professional_identity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q38_NEUTRAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_professional_identity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q38_UNCOMFORTABLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_professional_identity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: In 5 years, you see yourself: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q39_PHARMA', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_long_term_pharma_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q39_ADJACENT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_long_term_pharma_alignment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q39_OUTSIDE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exit_intent' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: You feel ready to: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q40_FORWARD', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_closure_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q40_CREDENTIALS', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_closure_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q40_PIVOT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_closure_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION J: FUTURE COMMITMENT & OPTIONALITY (Q41-Q44)
-- =====================================================

-- Q41: You are currently considering: (Multi-select, weight = 0.5)
-- Note: Using path interest signals and related signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q41_JOB', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q41_MPHARM', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q41_MBA', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commercial_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Note: Govt exams and skill-first path using execution and learning signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q41_GOVT', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_execution_reliability' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q41_SKILLS', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_learning_agility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Competitive exam prep now feels: (Single-select, weight = 1.0)
-- Note: Using exam_discipline and execution signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q42_REALISTIC', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q42_RISKY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q42_NOT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_exam_discipline' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: If first plan fails, you prefer: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q43_BACKUP', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_optionality_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q43_ADAPT', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_optionality_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q43_COMMIT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_optionality_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q44: You feel ready to commit to a path for 2-3 years when: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q44_SOLID', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q44_CONFIRM', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_decision_validation_need' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q44_EXHAUSTED', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION K: SKILL CONVERTIBILITY & LEARNING (Q45-Q47)
-- =====================================================

-- Q45: When learning a new skill, you: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q45_QUICKLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_learning_agility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q45_GUIDANCE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_learning_agility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q45_STRUGGLE', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_learning_agility' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q46: Your knowledge becomes more effective when paired with: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q46_COMMUNICATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q46_DOCUMENTATION', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q46_TECHNICAL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q46_ALL', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_skill_overlay_awareness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q47: You would rather: (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q47_SAFE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_loss_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q47_RISK', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_risk_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q47_AVOID', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_confidence' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION L: HOBBIES, PASSIONS & NON-ACADEMIC (Q48-Q50)
-- =====================================================

-- Q48: Outside academics, what activities energize you? (Multi-select, weight = 0.5)
-- Note: Using communication and learning signals as proxies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q48_WRITING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q48_TEACHING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q48_READING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q48_SPEAKING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q48_ORGANIZING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q48_CONTENT', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_communication_strength' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q49: Which type of work gives you a sense of meaning? (Multi-select, weight = 0.5)
-- Note: Using path interest and communication signals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q49_HELPING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_clinical_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q49_CREATING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_industry_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q49_UNDERSTANDING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q49_TEACHING', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_academic_path_interest' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q49_STABILITY', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bpharm_loss_aversion' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q50: Final self-assessment: "I am willing to commit to a path for 2-3 years if it gives me clarity." (Single-select, weight = 1.0)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q50_STRONGLY', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q50_AGREE', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y4_Q50_NOT', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bpharm_commitment_readiness' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- END OF MIGRATION
-- =====================================================
-- Summary:
-- - All 50 questions mapped (BPHARM_Y4_Q1 to BPHARM_Y4_Q50)
-- - Options mapped to academic signals with bpharm_ prefix
-- - Multi-select questions use weight = 0.5, single-select use weight = 1.0
-- - Delta = +1 or -1 based on signal direction
-- - Version = 1
-- - Ready for analytics computation
-- =====================================================

