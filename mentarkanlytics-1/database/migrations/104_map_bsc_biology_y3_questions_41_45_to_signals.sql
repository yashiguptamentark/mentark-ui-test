-- =====================================================
-- MIGRATION 104: Map B.Sc Biology Year 3 Questions Q41-Q45 to Signals
-- Maps new questions' options to Year 3 signals
-- =====================================================
-- 
-- This migration creates option-to-signal mappings for Q41-Q45.
-- Each option maps to 1-3 signals with appropriate delta and weight values.
-- Q41 is multi-select (up to 3), so weight = 0.5 for multi-select options
-- =====================================================

-- =====================================================
-- Q41: Career Path Interests (Multi-select, up to 3)
-- =====================================================

-- Option A: Research Scientist (PhD path)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_interest_very_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'phd_interest_very_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_A', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_research'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Industry R&D (Pharma/Biotech)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_very_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'vision_pharma'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_industry'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Bioinformatics/Data Science
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'pivot_data_science_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'coding_proficiency_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'bioinformatics_tool_proficiency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Teaching/Academia
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'vision_teaching'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'pivot_teaching_openness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Clinical Research/Regulatory Affairs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'vision_pharma'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Entrepreneurship/Biotech Startup
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'financial_risk_tolerance_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'industry_interest_very_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option G: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_G', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q41_G', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_unclear'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- Q42: Competitive Exam Preparation Status
-- =====================================================

-- Option A: Started early, consistent preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'gate_life_sciences_prep_early'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_early'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'competitive_readiness_score'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Started recently, building momentum
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'gate_life_sciences_prep_medium'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_medium'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Planning to start soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'gate_life_sciences_prep_late'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'csir_net_prep_late'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not considering competitive exams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'gate_life_sciences_not_considering'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q42_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'csir_net_not_considering'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- Q43: Financial Support for Postgraduate Studies
-- =====================================================

-- Option A: Family can fully support M.Sc/M.Tech
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pg_support_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'financial_feasibility_score'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Partial support, need scholarships
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pg_support_medium'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Need to earn income soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pg_support_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Financial constraints are significant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'pg_support_none'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q43_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'income_urgency_very_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- Q44: Application Portfolio Strength
-- =====================================================

-- Option A: Strong portfolio with research/internship experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_experience_yes'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'internship_experience_yes'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate portfolio, some projects/internships
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_medium'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_medium'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Limited portfolio, need to build more
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very minimal portfolio
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'portfolio_strength_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_exposure_none'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q44_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'application_readiness_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- Q45: Decision Confidence Level
-- =====================================================

-- Option A: Very confident, clear about next steps
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_confidence_score'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat confident, but have questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_medium'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain, exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_unclear'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very uncertain, need guidance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_high'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'specialization_clarity_low'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q45_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'research_vs_industry_unclear'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 104 COMPLETE
-- =====================================================
-- Signal mappings created for Q41-Q45
-- Q41: Multi-select (weight = 0.5)
-- Q42-Q45: Single-select (weight = 1.0)
-- =====================================================






