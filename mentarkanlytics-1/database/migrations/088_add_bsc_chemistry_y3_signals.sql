-- =====================================================
-- MIGRATION 088: Add B.Sc Chemistry Year 3 Specific Signals
-- =====================================================
-- 
-- This migration adds 80+ Year 3-specific signals for B.Sc Chemistry
-- Organized into 8 signal groups matching the analytics architecture
--
-- IMPORTANT:
-- - All signals are domain = 'academic' for chemistry-specific signals
-- - Generic signals (financial, psychological) use appropriate domains
-- - Version = 1, deprecated = FALSE
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- S1: SPECIALIZATION CLARITY (15 signals)
-- =====================================================

-- Specialization Interests
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('organic_specialization_interest', 'academic', 'Interest in organic chemistry specialization for M.Sc/PhD', 1, FALSE),
('inorganic_specialization_interest', 'academic', 'Interest in inorganic chemistry specialization for M.Sc/PhD', 1, FALSE),
('physical_specialization_interest', 'academic', 'Interest in physical chemistry specialization for M.Sc/PhD', 1, FALSE),
('analytical_specialization_interest', 'academic', 'Interest in analytical chemistry specialization for M.Sc/PhD', 1, FALSE),
('industrial_chemistry_interest', 'academic', 'Interest in industrial/applied chemistry specialization', 1, FALSE),
('computational_chemistry_interest', 'academic', 'Interest in computational chemistry specialization', 1, FALSE),
('green_chemistry_interest', 'academic', 'Interest in green chemistry and sustainability specialization', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Specialization Clarity Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('specialization_clarity_high', 'academic', 'High clarity about chemistry specialization choice', 1, FALSE),
('specialization_clarity_medium', 'academic', 'Medium clarity about chemistry specialization choice', 1, FALSE),
('specialization_clarity_low', 'academic', 'Low clarity about chemistry specialization choice', 1, FALSE),
('subject_fatigue_chemistry', 'academic', 'Fatigue or disengagement with chemistry subjects', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Chemistry Commitment Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('chemistry_commitment_very_high', 'academic', 'Very high commitment to continuing in chemistry', 1, FALSE),
('chemistry_commitment_high', 'academic', 'High commitment to continuing in chemistry', 1, FALSE),
('chemistry_commitment_medium', 'academic', 'Medium commitment to continuing in chemistry', 1, FALSE),
('chemistry_commitment_low', 'academic', 'Low commitment to continuing in chemistry', 1, FALSE),
('chemistry_identity_strong', 'academic', 'Strong chemistry identity and pride', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S2: COMPETITIVE EXAM READINESS (20 signals)
-- =====================================================

-- GATE Chemistry Preparation Status
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('gate_chemistry_prep_early', 'academic', 'Started GATE Chemistry preparation 6+ months ago', 1, FALSE),
('gate_chemistry_prep_medium', 'academic', 'Started GATE Chemistry preparation 3-6 months ago', 1, FALSE),
('gate_chemistry_prep_late', 'academic', 'Started GATE Chemistry preparation 1-3 months ago', 1, FALSE),
('gate_chemistry_prep_not_started', 'academic', 'Not started GATE Chemistry preparation yet', 1, FALSE),
('gate_chemistry_not_considering', 'academic', 'Not planning to take GATE Chemistry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- GATE Chemistry Confidence Tiers
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('gate_chemistry_confidence_top_tier', 'academic', 'Confidence in GATE Chemistry top 100 rank', 1, FALSE),
('gate_chemistry_confidence_high', 'academic', 'Confidence in GATE Chemistry top 500 rank', 1, FALSE),
('gate_chemistry_confidence_medium', 'academic', 'Confidence in GATE Chemistry top 1000 rank', 1, FALSE),
('gate_chemistry_confidence_low', 'academic', 'Low confidence in GATE Chemistry performance', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- CSIR-NET Preparation Status
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('csir_net_prep_early', 'academic', 'Started CSIR-NET preparation 6+ months ago', 1, FALSE),
('csir_net_prep_medium', 'academic', 'Started CSIR-NET preparation 3-6 months ago', 1, FALSE),
('csir_net_prep_late', 'academic', 'Started CSIR-NET preparation 1-3 months ago', 1, FALSE),
('csir_net_prep_not_started', 'academic', 'Not started CSIR-NET preparation yet', 1, FALSE),
('csir_net_not_considering', 'academic', 'Not planning to take CSIR-NET', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- CSIR-NET Confidence Tiers
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('csir_net_confidence_top_tier', 'academic', 'Confidence in CSIR-NET top 500 rank', 1, FALSE),
('csir_net_confidence_high', 'academic', 'Confidence in CSIR-NET top 2000 rank', 1, FALSE),
('csir_net_confidence_medium', 'academic', 'Confidence in CSIR-NET top 5000 rank', 1, FALSE),
('csir_net_confidence_low', 'academic', 'Low confidence in CSIR-NET performance', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Exam Preparation Pressure
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('exam_prep_manageable', 'academic', 'Exam preparation is manageable', 1, FALSE),
('exam_prep_challenging', 'academic', 'Exam preparation is challenging but doable', 1, FALSE),
('exam_prep_overwhelming', 'academic', 'Exam preparation is overwhelming', 1, FALSE),
('exam_retry_willingness', 'academic', 'Willingness to retry exams if needed', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S3: FINANCIAL REALITY & CONSTRAINTS (15 signals)
-- =====================================================

-- Postgraduate Support Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('pg_support_high', NULL, 'High family support for postgraduate studies (₹50k-1L/year)', 1, FALSE),
('pg_support_medium', NULL, 'Medium family support for postgraduate studies (₹30-50k/year)', 1, FALSE),
('pg_support_low', NULL, 'Low family support for postgraduate studies (₹10-30k/year)', 1, FALSE),
('pg_support_none', NULL, 'No family support for postgraduate studies', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Loan Burden Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('loan_burden_none', NULL, 'No education loans', 1, FALSE),
('loan_burden_low', NULL, 'Small education loan (₹2-5 lakhs)', 1, FALSE),
('loan_burden_medium', NULL, 'Medium education loan (₹5-10 lakhs)', 1, FALSE),
('loan_burden_high', NULL, 'High education loan (₹10+ lakhs)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Income Urgency Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('income_urgency_very_high', NULL, 'Very urgent need for income (within 6 months)', 1, FALSE),
('income_urgency_high', NULL, 'Urgent need for income (within 1-2 years)', 1, FALSE),
('income_urgency_medium', NULL, 'Medium urgency for income (can wait 2-3 years)', 1, FALSE),
('income_urgency_low', NULL, 'Low urgency for income (can wait 5+ years)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Family Pressure & Comparison
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('family_pressure_low', NULL, 'Low family pressure regarding career choices', 1, FALSE),
('family_pressure_medium', NULL, 'Medium family pressure regarding career choices', 1, FALSE),
('family_pressure_high', NULL, 'High family pressure regarding career choices', 1, FALSE),
('comparison_anxiety_chemistry', NULL, 'Anxiety from comparing with engineering/other peers', 1, FALSE),
('financial_risk_tolerance_high', NULL, 'High financial risk tolerance', 1, FALSE),
('financial_risk_tolerance_medium', NULL, 'Medium financial risk tolerance', 1, FALSE),
('financial_risk_tolerance_low', NULL, 'Low financial risk tolerance', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S4: CAREER COMMITMENT & IDENTITY (20 signals)
-- =====================================================

-- Chemistry Commitment Levels (already added in S1, but adding variants)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('chemistry_commitment_conditional', 'academic', 'Conditional commitment to chemistry (depends on opportunities)', 1, FALSE),
('pivot_data_science_openness', 'academic', 'Openness to pivot to data science', 1, FALSE),
('pivot_tech_openness', 'academic', 'Openness to pivot to tech/software', 1, FALSE),
('pivot_pharma_industry_openness', 'academic', 'Openness to pivot to pharma industry (non-research)', 1, FALSE),
('pivot_teaching_openness', 'academic', 'Openness to pivot to teaching', 1, FALSE),
('pivot_mba_openness', 'academic', 'Openness to pivot to MBA/business', 1, FALSE),
('pivot_resistance', 'academic', 'Resistance to pivoting away from chemistry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Chemistry Identity & Pride
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('chemistry_identity_pride_high', 'academic', 'High pride in chemistry identity', 1, FALSE),
('chemistry_identity_pride_medium', 'academic', 'Medium pride in chemistry identity', 1, FALSE),
('chemistry_identity_pride_low', 'academic', 'Low pride in chemistry identity', 1, FALSE),
('degree_alignment_high', 'academic', 'High alignment with B.Sc Chemistry degree', 1, FALSE),
('degree_alignment_medium', 'academic', 'Medium alignment with B.Sc Chemistry degree', 1, FALSE),
('degree_alignment_low', 'academic', 'Low alignment with B.Sc Chemistry degree', 1, FALSE),
('degree_regret_chemistry', 'academic', 'Regret about choosing B.Sc Chemistry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Career Vision
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('vision_research', 'academic', 'Career vision: Research and PhD', 1, FALSE),
('vision_industry_rd', 'academic', 'Career vision: Industry R&D', 1, FALSE),
('vision_pharma', 'academic', 'Career vision: Pharmaceutical industry', 1, FALSE),
('vision_teaching', 'academic', 'Career vision: Teaching career', 1, FALSE),
('vision_unclear', 'academic', 'Unclear career vision', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S5: APPLICATION READINESS (15 signals)
-- =====================================================

-- Portfolio Strength
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('portfolio_strength_high', 'academic', 'Strong application portfolio with multiple projects', 1, FALSE),
('portfolio_strength_medium', 'academic', 'Moderate application portfolio with some projects', 1, FALSE),
('portfolio_strength_low', 'academic', 'Weak application portfolio needing development', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Coding Proficiency
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('coding_proficiency_high', 'academic', 'High coding proficiency (can code independently)', 1, FALSE),
('coding_proficiency_medium', 'academic', 'Medium coding proficiency (can code with help)', 1, FALSE),
('coding_proficiency_low', 'academic', 'Low coding proficiency (basic skills)', 1, FALSE),
('coding_proficiency_none', 'academic', 'No coding proficiency', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Internship Experience
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('internship_experience_yes', 'academic', 'Has completed internships', 1, FALSE),
('internship_attempted', 'academic', 'Attempted internships but didn''t get', 1, FALSE),
('internship_planned', 'academic', 'Planned internships but not started', 1, FALSE),
('internship_not_considering', 'academic', 'Not considering internships', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Research Experience
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('research_experience_yes', 'academic', 'Has research project experience', 1, FALSE),
('research_exposure_medium', 'academic', 'Some research exposure (assisted in research)', 1, FALSE),
('research_exposure_none', 'academic', 'No research experience', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Skills
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('skill_coding', 'academic', 'Has coding skills (Python, R, etc.)', 1, FALSE),
('skill_data_analysis', 'academic', 'Has data analysis skills', 1, FALSE),
('skill_scientific_writing', 'academic', 'Has scientific writing skills', 1, FALSE),
('skill_lab_techniques', 'academic', 'Has advanced lab techniques', 1, FALSE),
('skill_teaching', 'academic', 'Has teaching/tutoring experience', 1, FALSE),
('application_readiness_high', 'academic', 'High application readiness', 1, FALSE),
('application_readiness_medium', 'academic', 'Medium application readiness', 1, FALSE),
('application_readiness_low', 'academic', 'Low application readiness', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S6: RESEARCH VS INDUSTRY CLARITY (12 signals)
-- =====================================================

-- Research Interest Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('research_interest_very_high', 'academic', 'Very high interest in research', 1, FALSE),
('research_interest_high', 'academic', 'High interest in research', 1, FALSE),
('research_interest_medium', 'academic', 'Medium interest in research', 1, FALSE),
('research_interest_low', 'academic', 'Low interest in research', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Industry Interest Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('industry_interest_very_high', 'academic', 'Very high interest in industry', 1, FALSE),
('industry_interest_high', 'academic', 'High interest in industry', 1, FALSE),
('industry_interest_medium', 'academic', 'Medium interest in industry', 1, FALSE),
('industry_interest_low', 'academic', 'Low interest in industry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- PhD Interest
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('phd_interest_very_high', 'academic', 'Very high interest in PhD', 1, FALSE),
('phd_interest_conditional', 'academic', 'Conditional interest in PhD (if good institute)', 1, FALSE),
('phd_interest_uncertain', 'academic', 'Uncertain about PhD interest', 1, FALSE),
('phd_interest_low', 'academic', 'Low interest in PhD', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Industry Job Interest
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('industry_job_interest_high', 'academic', 'High interest in industry jobs', 1, FALSE),
('industry_job_interest_medium', 'academic', 'Medium interest in industry jobs', 1, FALSE),
('industry_job_interest_low', 'academic', 'Low interest in industry jobs', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Research vs Industry Clarity
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('research_vs_industry_research', 'academic', 'Strongly research-oriented', 1, FALSE),
('research_vs_industry_research_leaning', 'academic', 'Leaning towards research', 1, FALSE),
('research_vs_industry_industry_leaning', 'academic', 'Leaning towards industry', 1, FALSE),
('research_vs_industry_industry', 'academic', 'Strongly industry-oriented', 1, FALSE),
('research_vs_industry_unclear', 'academic', 'Unclear about research vs industry preference', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Work Environment Preference
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('work_env_academic', 'academic', 'Preferred work environment: Academic/university', 1, FALSE),
('work_env_industry_rd', 'academic', 'Preferred work environment: Industry R&D', 1, FALSE),
('work_env_pharma', 'academic', 'Preferred work environment: Pharmaceutical company', 1, FALSE),
('work_env_teaching', 'academic', 'Preferred work environment: Teaching', 1, FALSE),
('work_env_unclear', 'academic', 'Unclear work environment preference', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S7: GEOGRAPHIC & MOBILITY (10 signals)
-- =====================================================

-- Mobility Levels
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('mobility_very_high', NULL, 'Very high geographic mobility (can move anywhere)', 1, FALSE),
('mobility_high', NULL, 'High geographic mobility (open to major cities)', 1, FALSE),
('mobility_medium', NULL, 'Medium geographic mobility (prefer certain regions)', 1, FALSE),
('mobility_low', NULL, 'Low geographic mobility (must stay in current city)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Metro Necessity
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('metro_necessity_high', NULL, 'Must be in metro city', 1, FALSE),
('metro_necessity_medium', NULL, 'Prefer metro but flexible', 1, FALSE),
('metro_necessity_low', NULL, 'Not necessary to be in metro', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- City Preferences
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('city_preference_mumbai', NULL, 'City preference: Mumbai', 1, FALSE),
('city_preference_delhi', NULL, 'City preference: Delhi', 1, FALSE),
('city_preference_bangalore', NULL, 'City preference: Bangalore', 1, FALSE),
('city_preference_hyderabad', NULL, 'City preference: Hyderabad', 1, FALSE),
('city_preference_pune', NULL, 'City preference: Pune', 1, FALSE),
('city_preference_chennai', NULL, 'City preference: Chennai', 1, FALSE),
('city_preference_kolkata', NULL, 'City preference: Kolkata', 1, FALSE),
('city_preference_flexible', NULL, 'Flexible about city location', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Location Constraints
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('location_constraint_none', NULL, 'No location constraints', 1, FALSE),
('location_constraint_low', NULL, 'Low location constraints (some preferences)', 1, FALSE),
('location_constraint_high', NULL, 'High location constraints (must stay in specific city/region)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- =====================================================
-- S8: DECISION ANXIETY & PRESSURE (12 signals)
-- =====================================================

-- Decision Clarity
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('decision_clarity_high', NULL, 'High clarity about next steps', 1, FALSE),
('decision_clarity_medium', NULL, 'Medium clarity about next steps', 1, FALSE),
('decision_clarity_low', NULL, 'Low clarity about next steps', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Primary Worries
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('worry_exam_failure', NULL, 'Worry: Exam failure', 1, FALSE),
('worry_financial', NULL, 'Worry: Financial constraints', 1, FALSE),
('worry_wrong_choice', NULL, 'Worry: Wrong career choice', 1, FALSE),
('worry_time_waste', NULL, 'Worry: Wasting time', 1, FALSE),
('worry_family', NULL, 'Worry: Family pressure', 1, FALSE),
('worry_comparison', NULL, 'Worry: Comparison with peers', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Time Pressure
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('time_pressure_low', NULL, 'Low time pressure for decisions', 1, FALSE),
('time_pressure_medium', NULL, 'Medium time pressure for decisions', 1, FALSE),
('time_pressure_high', NULL, 'High time pressure for decisions', 1, FALSE),
('time_pressure_very_high', NULL, 'Very high time pressure for decisions', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Decision Paralysis
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('decision_paralysis_low', NULL, 'Low decision paralysis (can make decisions easily)', 1, FALSE),
('decision_paralysis_medium', NULL, 'Medium decision paralysis (sometimes struggle)', 1, FALSE),
('decision_paralysis_high', NULL, 'High decision paralysis (often paralyzed by choices)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;

-- Support System
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('support_system_strong', NULL, 'Strong support system (family/friends)', 1, FALSE),
('support_system_medium', NULL, 'Medium support system (some support available)', 1, FALSE),
('support_system_weak', NULL, 'Weak support system (limited support)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET definition = EXCLUDED.definition, deprecated = FALSE;




