-- Migration: Insert B.Sc Mathematics Year 3 Academic Signals
-- Description: Creates all signal definitions for Year 3 analytics
-- Signal Groups: 8 Core + 4 Enhanced Analytics
-- Date: 2026-01-06

-- =============================================================================
-- SECTION 1: MATHEMATICAL SPECIALIZATION CLARITY (S1)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_pure_math_interest', 'academic', 'Interest in pure mathematics (Algebra, Topology, Number Theory)', 1, FALSE),
  ('bsc_math_y3_applied_math_interest', 'academic', 'Interest in applied mathematics', 1, FALSE),
  ('bsc_math_y3_statistics_interest', 'academic', 'Interest in statistics and probability', 1, FALSE),
  ('bsc_math_y3_computational_math_interest', 'academic', 'Interest in computational mathematics', 1, FALSE),
  ('bsc_math_y3_finance_math_interest', 'academic', 'Interest in mathematical finance', 1, FALSE),
  ('bsc_math_y3_mathematical_physics_interest', 'academic', 'Interest in mathematical physics', 1, FALSE),
  ('bsc_math_y3_discrete_math_interest', 'academic', 'Interest in discrete mathematics', 1, FALSE),
  ('bsc_math_y3_differential_geometry_interest', 'academic', 'Interest in differential geometry', 1, FALSE),
  ('bsc_math_y3_subject_fatigue', 'psychological', 'Lack of interest in math subjects', 1, FALSE),
  ('bsc_math_y3_research_drive_high', 'academic', 'Strong desire to do research', 1, FALSE),
  ('bsc_math_y3_industry_application_interest', 'academic', 'Interest in applying math in industry', 1, FALSE),
  ('bsc_math_y3_teaching_interest_y3', 'academic', 'Interest in teaching mathematics', 1, FALSE),
  ('bsc_math_y3_curiosity_without_commitment', 'psychological', 'Curious but not committed', 1, FALSE),
  ('bsc_math_y3_specialization_clarity_high', 'academic', 'Very clear about specialization', 1, FALSE),
  ('bsc_math_y3_specialization_clarity_medium', 'academic', 'Somewhat clear about specialization', 1, FALSE),
  ('bsc_math_y3_specialization_clarity_low', 'academic', 'Unclear about specialization', 1, FALSE),
  ('bsc_math_y3_theoretical_proof_preference', 'academic', 'Enjoys theoretical proofs', 1, FALSE),
  ('bsc_math_y3_computational_preference', 'academic', 'Enjoys computational work', 1, FALSE),
  ('bsc_math_y3_applied_modeling_preference', 'academic', 'Enjoys applied modeling', 1, FALSE),
  ('bsc_math_y3_statistical_analysis_preference', 'academic', 'Enjoys statistical analysis', 1, FALSE),
  ('bsc_math_y3_math_identity_strong', 'psychological', 'Strong mathematics identity', 1, FALSE),
  ('bsc_math_y3_math_identity_moderate', 'psychological', 'Moderate mathematics identity', 1, FALSE),
  ('bsc_math_y3_math_identity_weak', 'psychological', 'Weak mathematics identity', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (S2)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_jam_prep_early', 'academic', 'Started JAM prep 6+ months ago', 1, FALSE),
  ('bsc_math_y3_jam_prep_medium', 'academic', 'Started JAM prep 3-6 months ago', 1, FALSE),
  ('bsc_math_y3_jam_prep_late', 'academic', 'Started JAM prep 1-3 months ago', 1, FALSE),
  ('bsc_math_y3_jam_prep_not_started', 'academic', 'Not started JAM prep yet', 1, FALSE),
  ('bsc_math_y3_jam_not_considering', 'academic', 'Not planning to take JAM', 1, FALSE),
  ('bsc_math_y3_net_prep_early', 'academic', 'Started NET prep 6+ months ago', 1, FALSE),
  ('bsc_math_y3_net_prep_medium', 'academic', 'Started NET prep 3-6 months ago', 1, FALSE),
  ('bsc_math_y3_net_prep_late', 'academic', 'Just started NET prep', 1, FALSE),
  ('bsc_math_y3_net_prep_not_started', 'academic', 'Not started NET prep yet', 1, FALSE),
  ('bsc_math_y3_net_not_considering', 'academic', 'Not planning to take NET', 1, FALSE),
  ('bsc_math_y3_jam_confidence_top_tier', 'psychological', 'Expects Top 100 JAM rank', 1, FALSE),
  ('bsc_math_y3_jam_confidence_high', 'psychological', 'Expects Top 500 JAM rank', 1, FALSE),
  ('bsc_math_y3_jam_confidence_medium', 'psychological', 'Expects Top 1000 JAM rank', 1, FALSE),
  ('bsc_math_y3_jam_confidence_low', 'psychological', 'Expects Top 2000+ JAM rank', 1, FALSE),
  ('bsc_math_y3_jam_uncertainty', 'psychological', 'Uncertain about JAM performance', 1, FALSE),
  ('bsc_math_y3_net_confidence_top_tier', 'psychological', 'Expects Top 100 NET rank', 1, FALSE),
  ('bsc_math_y3_net_confidence_high', 'psychological', 'Expects Top 500 NET rank', 1, FALSE),
  ('bsc_math_y3_net_confidence_medium', 'psychological', 'Expects Top 1000 NET rank', 1, FALSE),
  ('bsc_math_y3_net_confidence_low', 'psychological', 'Expects Top 2000+ NET rank', 1, FALSE),
  ('bsc_math_y3_net_uncertainty', 'psychological', 'Uncertain about NET performance', 1, FALSE),
  ('bsc_math_y3_exam_prep_manageable', 'psychological', 'Can handle exam prep', 1, FALSE),
  ('bsc_math_y3_exam_prep_challenging', 'psychological', 'Challenging but doable', 1, FALSE),
  ('bsc_math_y3_exam_prep_overwhelming', 'psychological', 'Overwhelmed by exam prep', 1, FALSE),
  ('bsc_math_y3_exam_prep_low_priority', 'academic', 'Exam prep not a priority', 1, FALSE),
  ('bsc_math_y3_exam_retry_willingness', 'psychological', 'Willing to retry exam', 1, FALSE),
  ('bsc_math_y3_exam_flexibility', 'psychological', 'Flexible about exam outcomes', 1, FALSE),
  ('bsc_math_y3_exam_to_job_pivot', 'academic', 'Will pivot to job if exam fails', 1, FALSE),
  ('bsc_math_y3_exam_alternative_openness', 'psychological', 'Open to alternatives if exam fails', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (S3)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_pg_support_high', 'psychological', 'Family can support ₹50k-1L/year', 1, FALSE),
  ('bsc_math_y3_pg_support_medium', 'psychological', 'Family can support ₹30-50k/year', 1, FALSE),
  ('bsc_math_y3_pg_support_low', 'psychological', 'Family can support ₹10-30k/year', 1, FALSE),
  ('bsc_math_y3_pg_support_none', 'psychological', 'Family cannot support', 1, FALSE),
  ('bsc_math_y3_loan_burden_none', 'psychological', 'No education loans', 1, FALSE),
  ('bsc_math_y3_loan_burden_low', 'psychological', 'Small loan (₹2-5L)', 1, FALSE),
  ('bsc_math_y3_loan_burden_medium', 'psychological', 'Medium loan (₹5-10L)', 1, FALSE),
  ('bsc_math_y3_loan_burden_high', 'psychological', 'High loan (₹10L+)', 1, FALSE),
  ('bsc_math_y3_income_urgency_very_high', 'psychological', 'Need income within 6 months', 1, FALSE),
  ('bsc_math_y3_income_urgency_high', 'psychological', 'Need income within 1-2 years', 1, FALSE),
  ('bsc_math_y3_income_urgency_medium', 'psychological', 'Can wait 2-3 years', 1, FALSE),
  ('bsc_math_y3_income_urgency_low', 'psychological', 'Can wait 5+ years', 1, FALSE),
  ('bsc_math_y3_family_pressure_low', 'psychological', 'No family pressure', 1, FALSE),
  ('bsc_math_y3_family_pressure_medium', 'psychological', 'Some family expectations', 1, FALSE),
  ('bsc_math_y3_family_pressure_high', 'psychological', 'High family expectations', 1, FALSE),
  ('bsc_math_y3_family_pressure_very_high', 'psychological', 'Very high family pressure', 1, FALSE),
  ('bsc_math_y3_comparison_resilience_high', 'psychological', 'Not affected by comparison', 1, FALSE),
  ('bsc_math_y3_comparison_anxiety_medium', 'psychological', 'Some comparison anxiety', 1, FALSE),
  ('bsc_math_y3_comparison_anxiety_high', 'psychological', 'High comparison anxiety', 1, FALSE),
  ('bsc_math_y3_comparison_regret', 'psychological', 'Regrets not doing B.Tech', 1, FALSE),
  ('bsc_math_y3_financial_risk_tolerance_high', 'psychological', 'High risk tolerance', 1, FALSE),
  ('bsc_math_y3_financial_risk_tolerance_medium', 'psychological', 'Medium risk tolerance', 1, FALSE),
  ('bsc_math_y3_financial_risk_tolerance_low', 'psychological', 'Low risk tolerance', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (S4)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_math_commitment_very_high', 'academic', 'Fully committed to mathematics', 1, FALSE),
  ('bsc_math_y3_math_commitment_high', 'academic', 'Committed to mathematics', 1, FALSE),
  ('bsc_math_y3_math_commitment_conditional', 'academic', 'Conditional commitment', 1, FALSE),
  ('bsc_math_y3_math_commitment_low', 'academic', 'Low commitment to mathematics', 1, FALSE),
  ('bsc_math_y3_pivot_data_science_openness', 'academic', 'Open to data science pivot', 1, FALSE),
  ('bsc_math_y3_pivot_tech_openness', 'academic', 'Open to tech pivot', 1, FALSE),
  ('bsc_math_y3_pivot_finance_openness', 'academic', 'Open to finance pivot', 1, FALSE),
  ('bsc_math_y3_pivot_teaching_openness', 'academic', 'Open to teaching pivot', 1, FALSE),
  ('bsc_math_y3_pivot_resistance', 'academic', 'Not considering pivot', 1, FALSE),
  ('bsc_math_y3_degree_alignment_high', 'psychological', 'Degree is perfect fit', 1, FALSE),
  ('bsc_math_y3_degree_alignment_medium', 'psychological', 'Degree is good but incomplete', 1, FALSE),
  ('bsc_math_y3_degree_alignment_low', 'psychological', 'Degree not what expected', 1, FALSE),
  ('bsc_math_y3_degree_regret', 'psychological', 'Regrets doing mathematics', 1, FALSE),
  ('bsc_math_y3_math_identity_pride_high', 'psychological', 'Very proud of mathematics degree', 1, FALSE),
  ('bsc_math_y3_math_identity_pride_medium', 'psychological', 'Moderately proud', 1, FALSE),
  ('bsc_math_y3_math_identity_pride_low', 'psychological', 'Not proud of degree', 1, FALSE),
  ('bsc_math_y3_vision_research', 'academic', 'Sees self in research', 1, FALSE),
  ('bsc_math_y3_vision_industry', 'academic', 'Sees self in industry', 1, FALSE),
  ('bsc_math_y3_vision_teaching', 'academic', 'Sees self in teaching', 1, FALSE),
  ('bsc_math_y3_vision_tech', 'academic', 'Sees self in tech', 1, FALSE),
  ('bsc_math_y3_vision_unclear', 'academic', 'Unclear long-term vision', 1, FALSE),
  ('bsc_math_y3_commitment_level_very_high', 'academic', 'Fully committed', 1, FALSE),
  ('bsc_math_y3_commitment_level_high', 'academic', 'Committed but open', 1, FALSE),
  ('bsc_math_y3_commitment_level_medium', 'academic', 'Exploring, not fully committed', 1, FALSE),
  ('bsc_math_y3_commitment_level_low', 'academic', 'Low commitment, considering exit', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (S5)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_portfolio_strength_high', 'academic', 'Multiple projects (3+)', 1, FALSE),
  ('bsc_math_y3_portfolio_strength_medium', 'academic', 'Some projects (1-2)', 1, FALSE),
  ('bsc_math_y3_portfolio_strength_low', 'academic', 'No projects yet', 1, FALSE),
  ('bsc_math_y3_coding_proficiency_high', 'academic', 'Advanced coding skills (Python/R/MATLAB)', 1, FALSE),
  ('bsc_math_y3_coding_proficiency_medium', 'academic', 'Intermediate coding skills', 1, FALSE),
  ('bsc_math_y3_coding_proficiency_low', 'academic', 'Beginner coding skills', 1, FALSE),
  ('bsc_math_y3_coding_proficiency_none', 'academic', 'No coding skills', 1, FALSE),
  ('bsc_math_y3_research_experience_yes', 'academic', 'Worked with professor', 1, FALSE),
  ('bsc_math_y3_internship_attempted', 'academic', 'Applied but didn''t get', 1, FALSE),
  ('bsc_math_y3_internship_planned', 'academic', 'Planning to apply', 1, FALSE),
  ('bsc_math_y3_internship_not_considering', 'academic', 'Not considering internships', 1, FALSE),
  ('bsc_math_y3_skill_coding', 'academic', 'Has coding skills', 1, FALSE),
  ('bsc_math_y3_skill_data_analysis', 'academic', 'Has data analysis skills', 1, FALSE),
  ('bsc_math_y3_skill_latex', 'academic', 'Has LaTeX skills', 1, FALSE),
  ('bsc_math_y3_skill_teaching', 'academic', 'Has teaching skills', 1, FALSE),
  ('bsc_math_y3_skill_mathematical_software', 'academic', 'Has mathematical software skills', 1, FALSE),
  ('bsc_math_y3_skill_machine_learning', 'academic', 'Has ML basics', 1, FALSE),
  ('bsc_math_y3_skill_competitive_programming', 'academic', 'Has competitive programming skills', 1, FALSE),
  ('bsc_math_y3_skill_building_low', 'academic', 'No significant skills built', 1, FALSE),
  ('bsc_math_y3_application_readiness_high', 'academic', 'Ready to apply', 1, FALSE),
  ('bsc_math_y3_application_readiness_medium', 'academic', 'Building readiness', 1, FALSE),
  ('bsc_math_y3_application_readiness_low', 'academic', 'Not ready, need to build', 1, FALSE),
  ('bsc_math_y3_application_materials_ready', 'academic', 'SOP/LOR/transcripts ready', 1, FALSE),
  ('bsc_math_y3_application_materials_partial', 'academic', 'Working on application materials', 1, FALSE),
  ('bsc_math_y3_application_materials_not_started', 'academic', 'Not started application materials', 1, FALSE),
  ('bsc_math_y3_skill_building_momentum_high', 'academic', 'Very active skill building', 1, FALSE),
  ('bsc_math_y3_skill_building_momentum_medium', 'academic', 'Moderate skill building', 1, FALSE),
  ('bsc_math_y3_skill_building_momentum_low', 'academic', 'Low skill building activity', 1, FALSE),
  ('bsc_math_y3_portfolio_github', 'academic', 'Has GitHub with projects', 1, FALSE),
  ('bsc_math_y3_portfolio_research', 'academic', 'Has research projects', 1, FALSE),
  ('bsc_math_y3_portfolio_competitive', 'academic', 'Has competitive programming profiles', 1, FALSE),
  ('bsc_math_y3_portfolio_modeling', 'academic', 'Has modeling projects', 1, FALSE),
  ('bsc_math_y3_portfolio_publications', 'academic', 'Has publications/papers', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (S6)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_research_interest_very_high', 'academic', 'Very high research interest', 1, FALSE),
  ('bsc_math_y3_research_interest_high', 'academic', 'High research interest', 1, FALSE),
  ('bsc_math_y3_research_interest_medium', 'academic', 'Medium research interest', 1, FALSE),
  ('bsc_math_y3_research_interest_low', 'academic', 'Low research interest', 1, FALSE),
  ('bsc_math_y3_industry_interest_very_high', 'academic', 'Very high industry interest', 1, FALSE),
  ('bsc_math_y3_industry_interest_high', 'academic', 'High industry interest', 1, FALSE),
  ('bsc_math_y3_industry_interest_medium', 'academic', 'Medium industry interest', 1, FALSE),
  ('bsc_math_y3_industry_interest_low', 'academic', 'Low industry interest', 1, FALSE),
  ('bsc_math_y3_phd_interest_very_high', 'academic', 'Definitely want PhD', 1, FALSE),
  ('bsc_math_y3_phd_interest_conditional', 'academic', 'Considering PhD if good institute', 1, FALSE),
  ('bsc_math_y3_phd_interest_uncertain', 'academic', 'Not sure about PhD', 1, FALSE),
  ('bsc_math_y3_phd_interest_low', 'academic', 'Don''t want PhD', 1, FALSE),
  ('bsc_math_y3_industry_job_interest_high', 'academic', 'Want to start earning', 1, FALSE),
  ('bsc_math_y3_industry_job_interest_medium', 'academic', 'Considering industry job', 1, FALSE),
  ('bsc_math_y3_industry_job_interest_low', 'academic', 'Not interested in industry job', 1, FALSE),
  ('bsc_math_y3_research_vs_industry_research', 'academic', 'Strongly prefer research', 1, FALSE),
  ('bsc_math_y3_research_vs_industry_research_leaning', 'academic', 'Prefer research but open', 1, FALSE),
  ('bsc_math_y3_research_vs_industry_industry_leaning', 'academic', 'Prefer industry but open', 1, FALSE),
  ('bsc_math_y3_research_vs_industry_industry', 'academic', 'Strongly prefer industry', 1, FALSE),
  ('bsc_math_y3_research_vs_industry_unclear', 'academic', 'Don''t know preference', 1, FALSE),
  ('bsc_math_y3_work_env_academic', 'academic', 'Prefers academic environment', 1, FALSE),
  ('bsc_math_y3_work_env_industry_rd', 'academic', 'Prefers industry R&D', 1, FALSE),
  ('bsc_math_y3_work_env_tech', 'academic', 'Prefers tech companies', 1, FALSE),
  ('bsc_math_y3_work_env_teaching', 'academic', 'Prefers teaching', 1, FALSE),
  ('bsc_math_y3_work_env_unclear', 'academic', 'Unclear work environment preference', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (S7)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_mobility_very_high', 'psychological', 'Anywhere in India', 1, FALSE),
  ('bsc_math_y3_mobility_high', 'psychological', 'Metros and major cities', 1, FALSE),
  ('bsc_math_y3_mobility_medium', 'psychological', 'Somewhat flexible', 1, FALSE),
  ('bsc_math_y3_mobility_low', 'psychological', 'Low flexibility', 1, FALSE),
  ('bsc_math_y3_metro_necessity_high', 'psychological', 'Must be in metro', 1, FALSE),
  ('bsc_math_y3_metro_necessity_medium', 'psychological', 'Prefer metro but not necessary', 1, FALSE),
  ('bsc_math_y3_metro_necessity_low', 'psychological', 'No metro requirement', 1, FALSE),
  ('bsc_math_y3_city_preference_mumbai', 'psychological', 'Prefers Mumbai', 1, FALSE),
  ('bsc_math_y3_city_preference_delhi', 'psychological', 'Prefers Delhi/NCR', 1, FALSE),
  ('bsc_math_y3_city_preference_bangalore', 'psychological', 'Prefers Bangalore', 1, FALSE),
  ('bsc_math_y3_city_preference_hyderabad', 'psychological', 'Prefers Hyderabad', 1, FALSE),
  ('bsc_math_y3_city_preference_pune', 'psychological', 'Prefers Pune', 1, FALSE),
  ('bsc_math_y3_city_preference_chennai', 'psychological', 'Prefers Chennai', 1, FALSE),
  ('bsc_math_y3_city_preference_kolkata', 'psychological', 'Prefers Kolkata', 1, FALSE),
  ('bsc_math_y3_city_preference_flexible', 'psychological', 'Flexible about city', 1, FALSE),
  ('bsc_math_y3_location_constraint_none', 'psychological', 'No location constraints', 1, FALSE),
  ('bsc_math_y3_location_constraint_low', 'psychological', 'Some location preferences', 1, FALSE),
  ('bsc_math_y3_location_constraint_high', 'psychological', 'High location constraints', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (S8)
-- =============================================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_decision_clarity_high', 'academic', 'Very clear about decisions', 1, FALSE),
  ('bsc_math_y3_decision_clarity_medium', 'academic', 'Somewhat clear about decisions', 1, FALSE),
  ('bsc_math_y3_decision_clarity_low', 'academic', 'Not clear about decisions', 1, FALSE),
  ('bsc_math_y3_worry_financial', 'psychological', 'Worried about financial future', 1, FALSE),
  ('bsc_math_y3_worry_career', 'psychological', 'Worried about career path', 1, FALSE),
  ('bsc_math_y3_worry_family', 'psychological', 'Worried about meeting family expectations', 1, FALSE),
  ('bsc_math_y3_worry_competitiveness', 'psychological', 'Worried about getting into good institutes', 1, FALSE),
  ('bsc_math_y3_worry_time', 'psychological', 'Worried about being too late', 1, FALSE),
  ('bsc_math_y3_time_pressure_very_high', 'psychological', 'Need to decide immediately', 1, FALSE),
  ('bsc_math_y3_time_pressure_high', 'psychological', 'Decisions coming soon', 1, FALSE),
  ('bsc_math_y3_time_pressure_medium', 'psychological', 'Have some time', 1, FALSE),
  ('bsc_math_y3_time_pressure_low', 'psychological', 'Can take time to decide', 1, FALSE),
  ('bsc_math_y3_decision_paralysis_high', 'psychological', 'Paralyzed by too many options', 1, FALSE),
  ('bsc_math_y3_decision_paralysis_medium', 'psychological', 'Somewhat paralyzed', 1, FALSE),
  ('bsc_math_y3_decision_paralysis_low', 'psychological', 'Can make decisions', 1, FALSE),
  ('bsc_math_y3_support_system_strong', 'academic', 'Strong support system', 1, FALSE),
  ('bsc_math_y3_support_system_medium', 'academic', 'Moderate support system', 1, FALSE),
  ('bsc_math_y3_support_system_weak', 'academic', 'Weak support system', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS SIGNALS (S9-S12)
-- =============================================================================

-- M.Sc Application Readiness
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_msc_readiness_very_high', 'academic', 'Very ready for M.Sc applications', 1, FALSE),
  ('bsc_math_y3_msc_readiness_high', 'academic', 'Ready for M.Sc applications', 1, FALSE),
  ('bsc_math_y3_msc_readiness_medium', 'academic', 'Partially ready for M.Sc', 1, FALSE),
  ('bsc_math_y3_msc_readiness_low', 'academic', 'Not ready for M.Sc', 1, FALSE),
  ('bsc_math_y3_msc_targeting_top', 'academic', 'Targeting IIT/IISER/ISI', 1, FALSE),
  ('bsc_math_y3_msc_not_planning', 'academic', 'Not planning M.Sc', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- PhD Application Readiness
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_phd_readiness_very_high', 'academic', 'Very ready for PhD applications', 1, FALSE),
  ('bsc_math_y3_phd_readiness_high', 'academic', 'Ready for PhD applications', 1, FALSE),
  ('bsc_math_y3_phd_readiness_low', 'academic', 'Not ready for PhD', 1, FALSE),
  ('bsc_math_y3_phd_not_planning', 'academic', 'Not planning PhD', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Industry Application Readiness
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_industry_readiness_very_high', 'academic', 'Very ready for industry applications', 1, FALSE),
  ('bsc_math_y3_industry_readiness_high', 'academic', 'Ready for industry applications', 1, FALSE),
  ('bsc_math_y3_industry_readiness_medium', 'academic', 'Partially ready for industry', 1, FALSE),
  ('bsc_math_y3_industry_readiness_low', 'academic', 'Not ready for industry', 1, FALSE),
  ('bsc_math_y3_industry_not_planning', 'academic', 'Not planning industry jobs', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Teaching Career Readiness
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_teaching_readiness_very_high', 'academic', 'Very ready for teaching career', 1, FALSE),
  ('bsc_math_y3_teaching_readiness_high', 'academic', 'Ready for teaching career', 1, FALSE),
  ('bsc_math_y3_teaching_readiness_low', 'academic', 'Not ready for teaching', 1, FALSE),
  ('bsc_math_y3_teaching_not_interested', 'academic', 'Not interested in teaching', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Overall Transition Readiness
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
  ('bsc_math_y3_transition_readiness_very_high', 'academic', 'Very ready for transition', 1, FALSE),
  ('bsc_math_y3_transition_readiness_high', 'academic', 'Ready for transition', 1, FALSE),
  ('bsc_math_y3_transition_readiness_medium', 'academic', 'Somewhat ready', 1, FALSE),
  ('bsc_math_y3_transition_readiness_low', 'academic', 'Not ready for transition', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;



