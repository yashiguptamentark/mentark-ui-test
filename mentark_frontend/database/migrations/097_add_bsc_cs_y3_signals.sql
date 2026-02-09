-- =====================================================
-- MIGRATION 097: Add B.Sc. Computer Science Year 3 Signals
-- Adds comprehensive signal definitions for B.Sc. CS Year 3
-- =====================================================
-- 
-- This migration adds 58 signals for Year 3 Computer Science students
-- Signals cover: Placement Readiness, Job Search Strategy, Interview Performance, Offer Evaluation, Financial Decisions, Career Commitment, Specialization Finalization, Decision Anxiety
-- =====================================================

-- =====================================================
-- SECTION 1: PLACEMENT READINESS SIGNALS (8 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_cs_y3_leetcode_activity_level', 'skills', 'Activity level on LeetCode/HackerRank coding platforms', 1, FALSE),
('bsc_cs_y3_coding_problems_solved', 'skills', 'Number of coding problems solved on practice platforms', 1, FALSE),
('bsc_cs_y3_system_design_readiness', 'skills', 'Readiness level for system design interview questions', 1, FALSE),
('bsc_cs_y3_coding_interview_readiness', 'career', 'Overall readiness for coding interviews', 1, FALSE),
('bsc_cs_y3_interview_prep_activities', 'skills', 'Diversity and intensity of interview preparation activities', 1, FALSE),
('bsc_cs_y3_mock_interview_count', 'skills', 'Number of mock interviews completed', 1, FALSE),
('bsc_cs_y3_portfolio_strength', 'skills', 'Strength of project portfolio and GitHub profile', 1, FALSE),
('bsc_cs_y3_interview_concerns', 'psychological', 'Level and type of concerns about placement interviews', 1, FALSE),

-- =====================================================
-- SECTION 2: JOB SEARCH STRATEGY SIGNALS (7 signals)
-- =====================================================

('bsc_cs_y3_company_targeting_tier', 'career', 'Tier of companies being targeted (FAANG, product, mid-tier, etc.)', 1, FALSE),
('bsc_cs_y3_application_volume', 'career', 'Number of job applications submitted', 1, FALSE),
('bsc_cs_y3_networking_activity', 'career', 'Activity level in networking for placements (LinkedIn, referrals)', 1, FALSE),
('bsc_cs_y3_resume_quality', 'career', 'Quality of resume for tech placements', 1, FALSE),
('bsc_cs_y3_job_search_strategy', 'career', 'Primary job search strategy (campus, off-campus, referrals, etc.)', 1, FALSE),
('bsc_cs_y3_placement_confidence', 'career', 'Confidence level about getting job offers', 1, FALSE),
('bsc_cs_y3_off_campus_vs_campus', 'career', 'Preference for off-campus vs campus placement strategy', 1, FALSE),

-- =====================================================
-- SECTION 3: INTERVIEW PERFORMANCE SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y3_coding_round_performance', 'skills', 'Performance in coding interview rounds', 1, FALSE),
('bsc_cs_y3_behavioral_interview_comfort', 'skills', 'Comfort level with behavioral/HR interview rounds', 1, FALSE),
('bsc_cs_y3_interview_weaknesses', 'skills', 'Identified weaknesses in interview performance', 1, FALSE),
('bsc_cs_y3_interview_rounds_cleared', 'career', 'Number of complete interview processes cleared', 1, FALSE),
('bsc_cs_y3_rejection_resilience', 'psychological', 'Ability to handle rejection from companies', 1, FALSE),
('bsc_cs_y3_overall_interview_performance', 'skills', 'Overall self-assessed interview performance', 1, FALSE),

-- =====================================================
-- SECTION 4: OFFER EVALUATION SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y3_salary_expectation_minimum', 'financial', 'Minimum acceptable salary expectation', 1, FALSE),
('bsc_cs_y3_offer_factors_priority', 'career', 'Priority of factors in job offer evaluation', 1, FALSE),
('bsc_cs_y3_salary_negotiation_comfort', 'career', 'Comfort level with salary negotiation', 1, FALSE),
('bsc_cs_y3_job_offers_received', 'career', 'Number of job offers received', 1, FALSE),
('bsc_cs_y3_offer_decision_process', 'career', 'Process for evaluating and deciding on offers', 1, FALSE),
('bsc_cs_y3_location_importance', 'career', 'Importance of company location in job decisions', 1, FALSE),

-- =====================================================
-- SECTION 5: FINANCIAL DECISIONS SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y3_financial_pressure_placement', 'financial', 'Financial pressure to get a job and start earning', 1, FALSE),
('bsc_cs_y3_education_loan_burden', 'financial', 'Education loan burden and repayment pressure', 1, FALSE),
('bsc_cs_y3_family_job_expectations', 'social', 'Family expectations regarding job and career', 1, FALSE),
('bsc_cs_y3_financial_independence_urgency', 'financial', 'Urgency level for financial independence', 1, FALSE),
('bsc_cs_y3_salary_expectation_realism', 'financial', 'Realism of salary expectations for B.Sc CS graduate', 1, FALSE),
('bsc_cs_y3_salary_vs_brand_tradeoff', 'career', 'Willingness to trade salary for company brand/role', 1, FALSE),

-- =====================================================
-- SECTION 6: CAREER COMMITMENT SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y3_tech_career_commitment', 'career', 'Commitment level to software engineering/tech career', 1, FALSE),
('bsc_cs_y3_mtech_consideration', 'career', 'Consideration of M.Tech/PhD instead of job', 1, FALSE),
('bsc_cs_y3_specialization_clarity_final', 'career', 'Clarity about final specialization choice', 1, FALSE),
('bsc_cs_y3_pivot_consideration', 'career', 'Consideration of pivoting to non-tech fields', 1, FALSE),
('bsc_cs_y3_bsc_cs_satisfaction', 'career', 'Satisfaction with B.Sc CS journey', 1, FALSE),
('bsc_cs_y3_long_term_career_vision', 'career', 'Clarity of long-term career vision', 1, FALSE),

-- =====================================================
-- SECTION 7: SPECIALIZATION FINALIZATION SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y3_specialization_choice_final', 'specialization', 'Final specialization area choice (Systems, AI/ML, Web, etc.)', 1, FALSE),
('bsc_cs_y3_specialization_confidence', 'specialization', 'Confidence in specialization choice', 1, FALSE),
('bsc_cs_y3_specialization_choice_factors', 'specialization', 'Factors influencing specialization choice', 1, FALSE),
('bsc_cs_y3_skills_specialization_alignment', 'skills', 'Alignment between current skills and specialization choice', 1, FALSE),
('bsc_cs_y3_specialization_flexibility', 'career', 'Openness to changing specialization after starting work', 1, FALSE),
('bsc_cs_y3_specialization_job_alignment_importance', 'career', 'Importance of specialization alignment in job search', 1, FALSE),

-- =====================================================
-- SECTION 8: DECISION ANXIETY SIGNALS (7 signals)
-- =====================================================

('bsc_cs_y3_placement_anxiety', 'psychological', 'Anxiety level about placement season', 1, FALSE),
('bsc_cs_y3_peer_comparison_impact', 'psychological', 'Impact of peer comparison during placements', 1, FALSE),
('bsc_cs_y3_placement_time_pressure', 'psychological', 'Time pressure felt for placements', 1, FALSE),
('bsc_cs_y3_placement_worries', 'psychological', 'Primary worries about placements', 1, FALSE),
('bsc_cs_y3_support_system_strength', 'social', 'Strength of support system during placements', 1, FALSE),
('bsc_cs_y3_placement_goals_clarity', 'career', 'Clarity of placement goals (companies, salary, role)', 1, FALSE),
('bsc_cs_y3_decision_paralysis_handling', 'psychological', 'Ability to handle decision paralysis when choosing offers', 1, FALSE)

ON CONFLICT (signal_name, version) DO UPDATE SET definition = EXCLUDED.definition, deprecated = EXCLUDED.deprecated;






