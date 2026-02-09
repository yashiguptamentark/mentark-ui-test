-- =====================================================
-- MIGRATION 088: Add B.Sc Biotechnology Year 3 Signals
-- B.Sc Biotechnology Year 3 - 50-60 Signals
-- Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
-- =====================================================
-- 
-- This migration defines Year 3-specific signals for B.Sc Biotechnology.
-- Signals are organized by section:
-- - S1: Specialization & Research Direction (12-15 signals)
-- - S2: Competitive Exam Readiness (10-12 signals)
-- - S3: Financial Reality & Constraints (8-10 signals)
-- - S4: Career Commitment & Identity (10-12 signals)
-- - S5: Application Readiness (8-10 signals)
-- - S6: Research vs Industry Clarity (8-10 signals)
-- - S7: Geographic & Mobility (6-8 signals)
-- - S8: Decision Anxiety & Pressure (8-10 signals)
-- =====================================================

-- =====================================================
-- SECTION 1: SPECIALIZATION & RESEARCH DIRECTION
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_specialization_clarity', 'specialization', 'Clarity of biotechnology specialization interest', 1, FALSE),
('bsc_bio_y3_molecular_biology_affinity', 'specialization', 'Affinity for molecular biology and genetics', 1, FALSE),
('bsc_bio_y3_biochemistry_affinity', 'specialization', 'Affinity for biochemistry and enzymology', 1, FALSE),
('bsc_bio_y3_microbiology_affinity', 'specialization', 'Affinity for microbiology and fermentation', 1, FALSE),
('bsc_bio_y3_applied_biotech_affinity', 'specialization', 'Affinity for applied biotechnology (pharma/agriculture)', 1, FALSE),
('bsc_bio_y3_bioinformatics_affinity', 'specialization', 'Affinity for bioinformatics and computational biology', 1, FALSE),
('bsc_bio_y3_environmental_biotech_affinity', 'specialization', 'Affinity for environmental biotechnology', 1, FALSE),
('bsc_bio_y3_research_vs_industry_clarity', 'career', 'Clarity of preference between research and industry', 1, FALSE),
('bsc_bio_y3_phd_interest_level', 'career', 'Level of interest in pursuing PhD', 1, FALSE),
('bsc_bio_y3_subject_fatigue', 'academic', 'Level of fatigue with biotechnology subjects', 1, FALSE),
('bsc_bio_y3_biotechnology_identity_strength', 'identity', 'Strength of biotechnology identity', 1, FALSE),
('bsc_bio_y3_research_project_experience', 'research', 'Depth of research project experience', 1, FALSE),
('bsc_bio_y3_industry_application_interest', 'career', 'Interest in industry applications', 1, FALSE);

-- =====================================================
-- SECTION 2: COMPETITIVE EXAM READINESS
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_gate_prep_status', 'exam', 'GATE Biotechnology preparation status', 1, FALSE),
('bsc_bio_y3_csir_net_prep_status', 'exam', 'CSIR-NET Life Sciences preparation status', 1, FALSE),
('bsc_bio_y3_exam_confidence_level', 'exam', 'Confidence level in competitive exams', 1, FALSE),
('bsc_bio_y3_mock_test_performance', 'exam', 'Performance in mock tests', 1, FALSE),
('bsc_bio_y3_exam_preparation_intensity', 'exam', 'Intensity of exam preparation', 1, FALSE),
('bsc_bio_y3_exam_retry_willingness', 'exam', 'Willingness to retry exams if needed', 1, FALSE),
('bsc_bio_y3_gate_early_prep', 'exam', 'Early GATE preparation indicator', 1, FALSE),
('bsc_bio_y3_gate_medium_prep', 'exam', 'Medium GATE preparation indicator', 1, FALSE),
('bsc_bio_y3_gate_late_prep', 'exam', 'Late GATE preparation indicator', 1, FALSE),
('bsc_bio_y3_csir_early_prep', 'exam', 'Early CSIR-NET preparation indicator', 1, FALSE),
('bsc_bio_y3_csir_medium_prep', 'exam', 'Medium CSIR-NET preparation indicator', 1, FALSE),
('bsc_bio_y3_top_tier_confidence', 'exam', 'Confidence in top-tier exam performance', 1, FALSE);

-- =====================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_pg_financial_support', 'financial', 'Level of financial support for postgraduate studies', 1, FALSE),
('bsc_bio_y3_loan_burden_comfort', 'financial', 'Comfort level with loan burden', 1, FALSE),
('bsc_bio_y3_income_urgency', 'financial', 'Urgency to start earning income', 1, FALSE),
('bsc_bio_y3_family_financial_pressure', 'financial', 'Financial pressure from family', 1, FALSE),
('bsc_bio_y3_financial_risk_tolerance', 'financial', 'Tolerance for financial risks', 1, FALSE),
('bsc_bio_y3_high_financial_support', 'financial', 'High financial support indicator', 1, FALSE),
('bsc_bio_y3_moderate_financial_support', 'financial', 'Moderate financial support indicator', 1, FALSE),
('bsc_bio_y3_low_financial_support', 'financial', 'Low financial support indicator', 1, FALSE),
('bsc_bio_y3_very_high_income_urgency', 'financial', 'Very high income urgency indicator', 1, FALSE);

-- =====================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_biotechnology_commitment', 'career', 'Commitment level to biotechnology career', 1, FALSE),
('bsc_bio_y3_pivot_openness', 'career', 'Openness to pivoting to other fields', 1, FALSE),
('bsc_bio_y3_degree_alignment_satisfaction', 'career', 'Satisfaction with degree alignment to goals', 1, FALSE),
('bsc_bio_y3_biotechnology_identity_pride', 'identity', 'Pride in biotechnology identity', 1, FALSE),
('bsc_bio_y3_long_term_vision_clarity', 'career', 'Clarity of long-term career vision', 1, FALSE),
('bsc_bio_y3_overall_commitment_level', 'career', 'Overall commitment to biotechnology path', 1, FALSE),
('bsc_bio_y3_very_committed', 'career', 'Very committed indicator', 1, FALSE),
('bsc_bio_y3_committed_flexible', 'career', 'Committed but flexible indicator', 1, FALSE),
('bsc_bio_y3_conditional_commitment', 'career', 'Conditional commitment indicator', 1, FALSE),
('bsc_bio_y3_low_commitment', 'career', 'Low commitment indicator', 1, FALSE),
('bsc_bio_y3_very_clear_vision', 'career', 'Very clear vision indicator', 1, FALSE);

-- =====================================================
-- SECTION 5: APPLICATION READINESS
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_portfolio_strength', 'application', 'Strength of portfolio/projects', 1, FALSE),
('bsc_bio_y3_research_portfolio', 'application', 'Research projects in portfolio', 1, FALSE),
('bsc_bio_y3_lab_experimental_portfolio', 'application', 'Lab/experimental projects in portfolio', 1, FALSE),
('bsc_bio_y3_bioinformatics_portfolio', 'application', 'Bioinformatics projects in portfolio', 1, FALSE),
('bsc_bio_y3_industry_portfolio', 'application', 'Industry/internship projects in portfolio', 1, FALSE),
('bsc_bio_y3_coding_proficiency', 'application', 'Coding/programming proficiency level', 1, FALSE),
('bsc_bio_y3_internship_experience', 'application', 'Internship experience level', 1, FALSE),
('bsc_bio_y3_research_experience_depth', 'application', 'Depth of research experience', 1, FALSE),
('bsc_bio_y3_skill_building_activity', 'application', 'Engagement in skill-building activities', 1, FALSE),
('bsc_bio_y3_application_readiness', 'application', 'Self-assessed application readiness', 1, FALSE);

-- =====================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_research_interest_intensity', 'career', 'Intensity of research interest', 1, FALSE),
('bsc_bio_y3_industry_job_interest', 'career', 'Interest level in industry jobs', 1, FALSE),
('bsc_bio_y3_phd_interest_clarity', 'career', 'Clarity about PhD interest', 1, FALSE),
('bsc_bio_y3_industry_job_interest_strength', 'career', 'Strength of industry job interest', 1, FALSE),
('bsc_bio_y3_research_vs_industry_preference', 'career', 'Preference clarity between research and industry', 1, FALSE),
('bsc_bio_y3_work_env_academic', 'career', 'Preference for academic work environment', 1, FALSE),
('bsc_bio_y3_work_env_industry_rd', 'career', 'Preference for industry R&D environment', 1, FALSE),
('bsc_bio_y3_work_env_startup', 'career', 'Preference for startup environment', 1, FALSE),
('bsc_bio_y3_work_env_teaching', 'career', 'Preference for teaching environment', 1, FALSE),
('bsc_bio_y3_very_high_research_interest', 'career', 'Very high research interest indicator', 1, FALSE);

-- =====================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_geographic_mobility', 'mobility', 'Willingness to relocate for opportunities', 1, FALSE),
('bsc_bio_y3_metro_necessity', 'mobility', 'Necessity of being in metro city', 1, FALSE),
('bsc_bio_y3_city_preference', 'mobility', 'City preference for work/study', 1, FALSE),
('bsc_bio_y3_location_constraints', 'mobility', 'Level of location constraints', 1, FALSE),
('bsc_bio_y3_very_high_mobility', 'mobility', 'Very high mobility indicator', 1, FALSE),
('bsc_bio_y3_high_mobility', 'mobility', 'High mobility indicator', 1, FALSE),
('bsc_bio_y3_moderate_mobility', 'mobility', 'Moderate mobility indicator', 1, FALSE),
('bsc_bio_y3_low_mobility', 'mobility', 'Low mobility indicator', 1, FALSE);

-- =====================================================
-- SECTION 8: DECISION ANXIETY & PRESSURE
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y3_decision_clarity', 'psychological', 'Clarity about post-graduation decisions', 1, FALSE),
('bsc_bio_y3_exam_failure_worry', 'psychological', 'Worry about exam failure', 1, FALSE),
('bsc_bio_y3_financial_worry', 'psychological', 'Worry about financial constraints', 1, FALSE),
('bsc_bio_y3_wrong_choice_worry', 'psychological', 'Worry about making wrong career choice', 1, FALSE),
('bsc_bio_y3_time_waste_worry', 'psychological', 'Worry about wasting time', 1, FALSE),
('bsc_bio_y3_comparison_anxiety', 'psychological', 'Anxiety about comparison with peers', 1, FALSE),
('bsc_bio_y3_time_pressure', 'psychological', 'Level of time pressure', 1, FALSE),
('bsc_bio_y3_decision_paralysis', 'psychological', 'Level of decision paralysis', 1, FALSE),
('bsc_bio_y3_support_system_strength', 'psychological', 'Strength of support system', 1, FALSE),
('bsc_bio_y3_family_pressure_worry', 'psychological', 'Worry about family pressure', 1, FALSE),
('bsc_bio_y3_very_high_time_pressure', 'psychological', 'Very high time pressure indicator', 1, FALSE),
('bsc_bio_y3_high_decision_paralysis', 'psychological', 'High decision paralysis indicator', 1, FALSE);








