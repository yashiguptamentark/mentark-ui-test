-- Migration: Insert B.Sc Mathematics Year 3 Academic Signals
-- Description: Creates all signal definitions for Year 3 analytics
-- Signal Groups: 8 Core + 4 Enhanced Analytics
-- Date: 2026-01-06

-- =============================================================================
-- SECTION 1: MATHEMATICAL SPECIALIZATION CLARITY (S1)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_pure_math_interest', 'Pure Math Interest', 'specialization', 'Interest in pure mathematics (Algebra, Topology, Number Theory)', 'MATH', 3),
  ('bsc_math_y3_applied_math_interest', 'Applied Math Interest', 'specialization', 'Interest in applied mathematics', 'MATH', 3),
  ('bsc_math_y3_statistics_interest', 'Statistics Interest', 'specialization', 'Interest in statistics and probability', 'MATH', 3),
  ('bsc_math_y3_computational_math_interest', 'Computational Math Interest', 'specialization', 'Interest in computational mathematics', 'MATH', 3),
  ('bsc_math_y3_finance_math_interest', 'Finance Math Interest', 'specialization', 'Interest in mathematical finance', 'MATH', 3),
  ('bsc_math_y3_mathematical_physics_interest', 'Mathematical Physics Interest', 'specialization', 'Interest in mathematical physics', 'MATH', 3),
  ('bsc_math_y3_discrete_math_interest', 'Discrete Math Interest', 'specialization', 'Interest in discrete mathematics', 'MATH', 3),
  ('bsc_math_y3_differential_geometry_interest', 'Differential Geometry Interest', 'specialization', 'Interest in differential geometry', 'MATH', 3),
  ('bsc_math_y3_subject_fatigue', 'Subject Fatigue', 'engagement', 'Lack of interest in math subjects', 'MATH', 3),
  ('bsc_math_y3_research_drive_high', 'Research Drive High', 'career', 'Strong desire to do research', 'MATH', 3),
  ('bsc_math_y3_industry_application_interest', 'Industry Application Interest', 'career', 'Interest in applying math in industry', 'MATH', 3),
  ('bsc_math_y3_teaching_interest_y3', 'Teaching Interest Y3', 'career', 'Interest in teaching mathematics', 'MATH', 3),
  ('bsc_math_y3_curiosity_without_commitment', 'Curiosity Without Commitment', 'engagement', 'Curious but not committed', 'MATH', 3),
  ('bsc_math_y3_specialization_clarity_high', 'Specialization Clarity High', 'clarity', 'Very clear about specialization', 'MATH', 3),
  ('bsc_math_y3_specialization_clarity_medium', 'Specialization Clarity Medium', 'clarity', 'Somewhat clear about specialization', 'MATH', 3),
  ('bsc_math_y3_specialization_clarity_low', 'Specialization Clarity Low', 'clarity', 'Unclear about specialization', 'MATH', 3),
  ('bsc_math_y3_theoretical_proof_preference', 'Theoretical Proof Preference', 'work_style', 'Enjoys theoretical proofs', 'MATH', 3),
  ('bsc_math_y3_computational_preference', 'Computational Preference', 'work_style', 'Enjoys computational work', 'MATH', 3),
  ('bsc_math_y3_applied_modeling_preference', 'Applied Modeling Preference', 'work_style', 'Enjoys applied modeling', 'MATH', 3),
  ('bsc_math_y3_statistical_analysis_preference', 'Statistical Analysis Preference', 'work_style', 'Enjoys statistical analysis', 'MATH', 3),
  ('bsc_math_y3_math_identity_strong', 'Math Identity Strong', 'identity', 'Strong mathematics identity', 'MATH', 3),
  ('bsc_math_y3_math_identity_moderate', 'Math Identity Moderate', 'identity', 'Moderate mathematics identity', 'MATH', 3),
  ('bsc_math_y3_math_identity_weak', 'Math Identity Weak', 'identity', 'Weak mathematics identity', 'MATH', 3);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (S2)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_jam_prep_early', 'JAM Prep Early', 'exam', 'Started JAM prep 6+ months ago', 'MATH', 3),
  ('bsc_math_y3_jam_prep_medium', 'JAM Prep Medium', 'exam', 'Started JAM prep 3-6 months ago', 'MATH', 3),
  ('bsc_math_y3_jam_prep_late', 'JAM Prep Late', 'exam', 'Started JAM prep 1-3 months ago', 'MATH', 3),
  ('bsc_math_y3_jam_prep_not_started', 'JAM Prep Not Started', 'exam', 'Not started JAM prep yet', 'MATH', 3),
  ('bsc_math_y3_jam_not_considering', 'JAM Not Considering', 'exam', 'Not planning to take JAM', 'MATH', 3),
  ('bsc_math_y3_net_prep_early', 'NET Prep Early', 'exam', 'Started NET prep 6+ months ago', 'MATH', 3),
  ('bsc_math_y3_net_prep_medium', 'NET Prep Medium', 'exam', 'Started NET prep 3-6 months ago', 'MATH', 3),
  ('bsc_math_y3_net_prep_late', 'NET Prep Late', 'exam', 'Just started NET prep', 'MATH', 3),
  ('bsc_math_y3_net_prep_not_started', 'NET Prep Not Started', 'exam', 'Not started NET prep yet', 'MATH', 3),
  ('bsc_math_y3_net_not_considering', 'NET Not Considering', 'exam', 'Not planning to take NET', 'MATH', 3),
  ('bsc_math_y3_jam_confidence_top_tier', 'JAM Confidence Top Tier', 'confidence', 'Expects Top 100 JAM rank', 'MATH', 3),
  ('bsc_math_y3_jam_confidence_high', 'JAM Confidence High', 'confidence', 'Expects Top 500 JAM rank', 'MATH', 3),
  ('bsc_math_y3_jam_confidence_medium', 'JAM Confidence Medium', 'confidence', 'Expects Top 1000 JAM rank', 'MATH', 3),
  ('bsc_math_y3_jam_confidence_low', 'JAM Confidence Low', 'confidence', 'Expects Top 2000+ JAM rank', 'MATH', 3),
  ('bsc_math_y3_jam_uncertainty', 'JAM Uncertainty', 'confidence', 'Uncertain about JAM performance', 'MATH', 3),
  ('bsc_math_y3_net_confidence_top_tier', 'NET Confidence Top Tier', 'confidence', 'Expects Top 100 NET rank', 'MATH', 3),
  ('bsc_math_y3_net_confidence_high', 'NET Confidence High', 'confidence', 'Expects Top 500 NET rank', 'MATH', 3),
  ('bsc_math_y3_net_confidence_medium', 'NET Confidence Medium', 'confidence', 'Expects Top 1000 NET rank', 'MATH', 3),
  ('bsc_math_y3_net_confidence_low', 'NET Confidence Low', 'confidence', 'Expects Top 2000+ NET rank', 'MATH', 3),
  ('bsc_math_y3_net_uncertainty', 'NET Uncertainty', 'confidence', 'Uncertain about NET performance', 'MATH', 3),
  ('bsc_math_y3_exam_prep_manageable', 'Exam Prep Manageable', 'pressure', 'Can handle exam prep', 'MATH', 3),
  ('bsc_math_y3_exam_prep_challenging', 'Exam Prep Challenging', 'pressure', 'Challenging but doable', 'MATH', 3),
  ('bsc_math_y3_exam_prep_overwhelming', 'Exam Prep Overwhelming', 'pressure', 'Overwhelmed by exam prep', 'MATH', 3),
  ('bsc_math_y3_exam_prep_low_priority', 'Exam Prep Low Priority', 'priority', 'Exam prep not a priority', 'MATH', 3),
  ('bsc_math_y3_exam_retry_willingness', 'Exam Retry Willingness', 'resilience', 'Willing to retry exam', 'MATH', 3),
  ('bsc_math_y3_exam_flexibility', 'Exam Flexibility', 'flexibility', 'Flexible about exam outcomes', 'MATH', 3),
  ('bsc_math_y3_exam_to_job_pivot', 'Exam To Job Pivot', 'pivot', 'Will pivot to job if exam fails', 'MATH', 3),
  ('bsc_math_y3_exam_alternative_openness', 'Exam Alternative Openness', 'openness', 'Open to alternatives if exam fails', 'MATH', 3);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (S3)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_pg_support_high', 'PG Support High', 'financial', 'Family can support ₹50k-1L/year', 'MATH', 3),
  ('bsc_math_y3_pg_support_medium', 'PG Support Medium', 'financial', 'Family can support ₹30-50k/year', 'MATH', 3),
  ('bsc_math_y3_pg_support_low', 'PG Support Low', 'financial', 'Family can support ₹10-30k/year', 'MATH', 3),
  ('bsc_math_y3_pg_support_none', 'PG Support None', 'financial', 'Family cannot support', 'MATH', 3),
  ('bsc_math_y3_loan_burden_none', 'Loan Burden None', 'financial', 'No education loans', 'MATH', 3),
  ('bsc_math_y3_loan_burden_low', 'Loan Burden Low', 'financial', 'Small loan (₹2-5L)', 'MATH', 3),
  ('bsc_math_y3_loan_burden_medium', 'Loan Burden Medium', 'financial', 'Medium loan (₹5-10L)', 'MATH', 3),
  ('bsc_math_y3_loan_burden_high', 'Loan Burden High', 'financial', 'High loan (₹10L+)', 'MATH', 3),
  ('bsc_math_y3_income_urgency_very_high', 'Income Urgency Very High', 'financial', 'Need income within 6 months', 'MATH', 3),
  ('bsc_math_y3_income_urgency_high', 'Income Urgency High', 'financial', 'Need income within 1-2 years', 'MATH', 3),
  ('bsc_math_y3_income_urgency_medium', 'Income Urgency Medium', 'financial', 'Can wait 2-3 years', 'MATH', 3),
  ('bsc_math_y3_income_urgency_low', 'Income Urgency Low', 'financial', 'Can wait 5+ years', 'MATH', 3),
  ('bsc_math_y3_family_pressure_low', 'Family Pressure Low', 'pressure', 'No family pressure', 'MATH', 3),
  ('bsc_math_y3_family_pressure_medium', 'Family Pressure Medium', 'pressure', 'Some family expectations', 'MATH', 3),
  ('bsc_math_y3_family_pressure_high', 'Family Pressure High', 'pressure', 'High family expectations', 'MATH', 3),
  ('bsc_math_y3_family_pressure_very_high', 'Family Pressure Very High', 'pressure', 'Very high family pressure', 'MATH', 3),
  ('bsc_math_y3_comparison_resilience_high', 'Comparison Resilience High', 'resilience', 'Not affected by comparison', 'MATH', 3),
  ('bsc_math_y3_comparison_anxiety_medium', 'Comparison Anxiety Medium', 'anxiety', 'Some comparison anxiety', 'MATH', 3),
  ('bsc_math_y3_comparison_anxiety_high', 'Comparison Anxiety High', 'anxiety', 'High comparison anxiety', 'MATH', 3),
  ('bsc_math_y3_comparison_regret', 'Comparison Regret', 'regret', 'Regrets not doing B.Tech', 'MATH', 3),
  ('bsc_math_y3_financial_risk_tolerance_high', 'Financial Risk Tolerance High', 'risk', 'High risk tolerance', 'MATH', 3),
  ('bsc_math_y3_financial_risk_tolerance_medium', 'Financial Risk Tolerance Medium', 'risk', 'Medium risk tolerance', 'MATH', 3),
  ('bsc_math_y3_financial_risk_tolerance_low', 'Financial Risk Tolerance Low', 'risk', 'Low risk tolerance', 'MATH', 3);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (S4)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_math_commitment_very_high', 'Math Commitment Very High', 'commitment', 'Fully committed to mathematics', 'MATH', 3),
  ('bsc_math_y3_math_commitment_high', 'Math Commitment High', 'commitment', 'Committed to mathematics', 'MATH', 3),
  ('bsc_math_y3_math_commitment_conditional', 'Math Commitment Conditional', 'commitment', 'Conditional commitment', 'MATH', 3),
  ('bsc_math_y3_math_commitment_low', 'Math Commitment Low', 'commitment', 'Low commitment to mathematics', 'MATH', 3),
  ('bsc_math_y3_pivot_data_science_openness', 'Pivot Data Science Openness', 'pivot', 'Open to data science pivot', 'MATH', 3),
  ('bsc_math_y3_pivot_tech_openness', 'Pivot Tech Openness', 'pivot', 'Open to tech pivot', 'MATH', 3),
  ('bsc_math_y3_pivot_finance_openness', 'Pivot Finance Openness', 'pivot', 'Open to finance pivot', 'MATH', 3),
  ('bsc_math_y3_pivot_teaching_openness', 'Pivot Teaching Openness', 'pivot', 'Open to teaching pivot', 'MATH', 3),
  ('bsc_math_y3_pivot_resistance', 'Pivot Resistance', 'commitment', 'Not considering pivot', 'MATH', 3),
  ('bsc_math_y3_degree_alignment_high', 'Degree Alignment High', 'satisfaction', 'Degree is perfect fit', 'MATH', 3),
  ('bsc_math_y3_degree_alignment_medium', 'Degree Alignment Medium', 'satisfaction', 'Degree is good but incomplete', 'MATH', 3),
  ('bsc_math_y3_degree_alignment_low', 'Degree Alignment Low', 'satisfaction', 'Degree not what expected', 'MATH', 3),
  ('bsc_math_y3_degree_regret', 'Degree Regret', 'regret', 'Regrets doing mathematics', 'MATH', 3),
  ('bsc_math_y3_math_identity_pride_high', 'Math Identity Pride High', 'identity', 'Very proud of mathematics degree', 'MATH', 3),
  ('bsc_math_y3_math_identity_pride_medium', 'Math Identity Pride Medium', 'identity', 'Moderately proud', 'MATH', 3),
  ('bsc_math_y3_math_identity_pride_low', 'Math Identity Pride Low', 'identity', 'Not proud of degree', 'MATH', 3),
  ('bsc_math_y3_vision_research', 'Vision Research', 'vision', 'Sees self in research', 'MATH', 3),
  ('bsc_math_y3_vision_industry', 'Vision Industry', 'vision', 'Sees self in industry', 'MATH', 3),
  ('bsc_math_y3_vision_teaching', 'Vision Teaching', 'vision', 'Sees self in teaching', 'MATH', 3),
  ('bsc_math_y3_vision_tech', 'Vision Tech', 'vision', 'Sees self in tech', 'MATH', 3),
  ('bsc_math_y3_vision_unclear', 'Vision Unclear', 'vision', 'Unclear long-term vision', 'MATH', 3),
  ('bsc_math_y3_commitment_level_very_high', 'Commitment Level Very High', 'commitment', 'Fully committed', 'MATH', 3),
  ('bsc_math_y3_commitment_level_high', 'Commitment Level High', 'commitment', 'Committed but open', 'MATH', 3),
  ('bsc_math_y3_commitment_level_medium', 'Commitment Level Medium', 'commitment', 'Exploring, not fully committed', 'MATH', 3),
  ('bsc_math_y3_commitment_level_low', 'Commitment Level Low', 'commitment', 'Low commitment, considering exit', 'MATH', 3);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (S5)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_portfolio_strength_high', 'Portfolio Strength High', 'portfolio', 'Multiple projects (3+)', 'MATH', 3),
  ('bsc_math_y3_portfolio_strength_medium', 'Portfolio Strength Medium', 'portfolio', 'Some projects (1-2)', 'MATH', 3),
  ('bsc_math_y3_portfolio_strength_low', 'Portfolio Strength Low', 'portfolio', 'No projects yet', 'MATH', 3),
  ('bsc_math_y3_coding_proficiency_high', 'Coding Proficiency High', 'skills', 'Advanced coding skills (Python/R/MATLAB)', 'MATH', 3),
  ('bsc_math_y3_coding_proficiency_medium', 'Coding Proficiency Medium', 'skills', 'Intermediate coding skills', 'MATH', 3),
  ('bsc_math_y3_coding_proficiency_low', 'Coding Proficiency Low', 'skills', 'Beginner coding skills', 'MATH', 3),
  ('bsc_math_y3_coding_proficiency_none', 'Coding Proficiency None', 'skills', 'No coding skills', 'MATH', 3),
  ('bsc_math_y3_research_experience_yes', 'Research Experience Yes', 'experience', 'Worked with professor', 'MATH', 3),
  ('bsc_math_y3_internship_attempted', 'Internship Attempted', 'experience', 'Applied but didn''t get', 'MATH', 3),
  ('bsc_math_y3_internship_planned', 'Internship Planned', 'experience', 'Planning to apply', 'MATH', 3),
  ('bsc_math_y3_internship_not_considering', 'Internship Not Considering', 'experience', 'Not considering internships', 'MATH', 3),
  ('bsc_math_y3_skill_coding', 'Skill Coding', 'skills', 'Has coding skills', 'MATH', 3),
  ('bsc_math_y3_skill_data_analysis', 'Skill Data Analysis', 'skills', 'Has data analysis skills', 'MATH', 3),
  ('bsc_math_y3_skill_latex', 'Skill LaTeX', 'skills', 'Has LaTeX skills', 'MATH', 3),
  ('bsc_math_y3_skill_teaching', 'Skill Teaching', 'skills', 'Has teaching skills', 'MATH', 3),
  ('bsc_math_y3_skill_mathematical_software', 'Skill Mathematical Software', 'skills', 'Has mathematical software skills', 'MATH', 3),
  ('bsc_math_y3_skill_machine_learning', 'Skill Machine Learning', 'skills', 'Has ML basics', 'MATH', 3),
  ('bsc_math_y3_skill_competitive_programming', 'Skill Competitive Programming', 'skills', 'Has competitive programming skills', 'MATH', 3),
  ('bsc_math_y3_skill_building_low', 'Skill Building Low', 'skills', 'No significant skills built', 'MATH', 3),
  ('bsc_math_y3_application_readiness_high', 'Application Readiness High', 'readiness', 'Ready to apply', 'MATH', 3),
  ('bsc_math_y3_application_readiness_medium', 'Application Readiness Medium', 'readiness', 'Building readiness', 'MATH', 3),
  ('bsc_math_y3_application_readiness_low', 'Application Readiness Low', 'readiness', 'Not ready, need to build', 'MATH', 3),
  ('bsc_math_y3_application_materials_ready', 'Application Materials Ready', 'readiness', 'SOP/LOR/transcripts ready', 'MATH', 3),
  ('bsc_math_y3_application_materials_partial', 'Application Materials Partial', 'readiness', 'Working on application materials', 'MATH', 3),
  ('bsc_math_y3_application_materials_not_started', 'Application Materials Not Started', 'readiness', 'Not started application materials', 'MATH', 3),
  ('bsc_math_y3_skill_building_momentum_high', 'Skill Building Momentum High', 'momentum', 'Very active skill building', 'MATH', 3),
  ('bsc_math_y3_skill_building_momentum_medium', 'Skill Building Momentum Medium', 'momentum', 'Moderate skill building', 'MATH', 3),
  ('bsc_math_y3_skill_building_momentum_low', 'Skill Building Momentum Low', 'momentum', 'Low skill building activity', 'MATH', 3),
  ('bsc_math_y3_portfolio_github', 'Portfolio GitHub', 'portfolio', 'Has GitHub with projects', 'MATH', 3),
  ('bsc_math_y3_portfolio_research', 'Portfolio Research', 'portfolio', 'Has research projects', 'MATH', 3),
  ('bsc_math_y3_portfolio_competitive', 'Portfolio Competitive', 'portfolio', 'Has competitive programming profiles', 'MATH', 3),
  ('bsc_math_y3_portfolio_modeling', 'Portfolio Modeling', 'portfolio', 'Has modeling projects', 'MATH', 3),
  ('bsc_math_y3_portfolio_publications', 'Portfolio Publications', 'portfolio', 'Has publications/papers', 'MATH', 3);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (S6)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_research_interest_very_high', 'Research Interest Very High', 'interest', 'Very high research interest', 'MATH', 3),
  ('bsc_math_y3_research_interest_high', 'Research Interest High', 'interest', 'High research interest', 'MATH', 3),
  ('bsc_math_y3_research_interest_medium', 'Research Interest Medium', 'interest', 'Medium research interest', 'MATH', 3),
  ('bsc_math_y3_research_interest_low', 'Research Interest Low', 'interest', 'Low research interest', 'MATH', 3),
  ('bsc_math_y3_industry_interest_very_high', 'Industry Interest Very High', 'interest', 'Very high industry interest', 'MATH', 3),
  ('bsc_math_y3_industry_interest_high', 'Industry Interest High', 'interest', 'High industry interest', 'MATH', 3),
  ('bsc_math_y3_industry_interest_medium', 'Industry Interest Medium', 'interest', 'Medium industry interest', 'MATH', 3),
  ('bsc_math_y3_industry_interest_low', 'Industry Interest Low', 'interest', 'Low industry interest', 'MATH', 3),
  ('bsc_math_y3_phd_interest_very_high', 'PhD Interest Very High', 'interest', 'Definitely want PhD', 'MATH', 3),
  ('bsc_math_y3_phd_interest_conditional', 'PhD Interest Conditional', 'interest', 'Considering PhD if good institute', 'MATH', 3),
  ('bsc_math_y3_phd_interest_uncertain', 'PhD Interest Uncertain', 'interest', 'Not sure about PhD', 'MATH', 3),
  ('bsc_math_y3_phd_interest_low', 'PhD Interest Low', 'interest', 'Don''t want PhD', 'MATH', 3),
  ('bsc_math_y3_industry_job_interest_high', 'Industry Job Interest High', 'interest', 'Want to start earning', 'MATH', 3),
  ('bsc_math_y3_industry_job_interest_medium', 'Industry Job Interest Medium', 'interest', 'Considering industry job', 'MATH', 3),
  ('bsc_math_y3_industry_job_interest_low', 'Industry Job Interest Low', 'interest', 'Not interested in industry job', 'MATH', 3),
  ('bsc_math_y3_research_vs_industry_research', 'Research Vs Industry Research', 'preference', 'Strongly prefer research', 'MATH', 3),
  ('bsc_math_y3_research_vs_industry_research_leaning', 'Research Vs Industry Research Leaning', 'preference', 'Prefer research but open', 'MATH', 3),
  ('bsc_math_y3_research_vs_industry_industry_leaning', 'Research Vs Industry Industry Leaning', 'preference', 'Prefer industry but open', 'MATH', 3),
  ('bsc_math_y3_research_vs_industry_industry', 'Research Vs Industry Industry', 'preference', 'Strongly prefer industry', 'MATH', 3),
  ('bsc_math_y3_research_vs_industry_unclear', 'Research Vs Industry Unclear', 'preference', 'Don''t know preference', 'MATH', 3),
  ('bsc_math_y3_work_env_academic', 'Work Env Academic', 'preference', 'Prefers academic environment', 'MATH', 3),
  ('bsc_math_y3_work_env_industry_rd', 'Work Env Industry R&D', 'preference', 'Prefers industry R&D', 'MATH', 3),
  ('bsc_math_y3_work_env_tech', 'Work Env Tech', 'preference', 'Prefers tech companies', 'MATH', 3),
  ('bsc_math_y3_work_env_teaching', 'Work Env Teaching', 'preference', 'Prefers teaching', 'MATH', 3),
  ('bsc_math_y3_work_env_unclear', 'Work Env Unclear', 'preference', 'Unclear work environment preference', 'MATH', 3);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (S7)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_mobility_very_high', 'Mobility Very High', 'mobility', 'Anywhere in India', 'MATH', 3),
  ('bsc_math_y3_mobility_high', 'Mobility High', 'mobility', 'Metros and major cities', 'MATH', 3),
  ('bsc_math_y3_mobility_medium', 'Mobility Medium', 'mobility', 'Somewhat flexible', 'MATH', 3),
  ('bsc_math_y3_mobility_low', 'Mobility Low', 'mobility', 'Low flexibility', 'MATH', 3),
  ('bsc_math_y3_metro_necessity_high', 'Metro Necessity High', 'mobility', 'Must be in metro', 'MATH', 3),
  ('bsc_math_y3_metro_necessity_medium', 'Metro Necessity Medium', 'mobility', 'Prefer metro but not necessary', 'MATH', 3),
  ('bsc_math_y3_metro_necessity_low', 'Metro Necessity Low', 'mobility', 'No metro requirement', 'MATH', 3),
  ('bsc_math_y3_city_preference_mumbai', 'City Preference Mumbai', 'mobility', 'Prefers Mumbai', 'MATH', 3),
  ('bsc_math_y3_city_preference_delhi', 'City Preference Delhi', 'mobility', 'Prefers Delhi/NCR', 'MATH', 3),
  ('bsc_math_y3_city_preference_bangalore', 'City Preference Bangalore', 'mobility', 'Prefers Bangalore', 'MATH', 3),
  ('bsc_math_y3_city_preference_hyderabad', 'City Preference Hyderabad', 'mobility', 'Prefers Hyderabad', 'MATH', 3),
  ('bsc_math_y3_city_preference_pune', 'City Preference Pune', 'mobility', 'Prefers Pune', 'MATH', 3),
  ('bsc_math_y3_city_preference_chennai', 'City Preference Chennai', 'mobility', 'Prefers Chennai', 'MATH', 3),
  ('bsc_math_y3_city_preference_kolkata', 'City Preference Kolkata', 'mobility', 'Prefers Kolkata', 'MATH', 3),
  ('bsc_math_y3_city_preference_flexible', 'City Preference Flexible', 'mobility', 'Flexible about city', 'MATH', 3),
  ('bsc_math_y3_location_constraint_none', 'Location Constraint None', 'mobility', 'No location constraints', 'MATH', 3),
  ('bsc_math_y3_location_constraint_low', 'Location Constraint Low', 'mobility', 'Some location preferences', 'MATH', 3),
  ('bsc_math_y3_location_constraint_high', 'Location Constraint High', 'mobility', 'High location constraints', 'MATH', 3);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (S8)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_decision_clarity_high', 'Decision Clarity High', 'clarity', 'Very clear about decisions', 'MATH', 3),
  ('bsc_math_y3_decision_clarity_medium', 'Decision Clarity Medium', 'clarity', 'Somewhat clear about decisions', 'MATH', 3),
  ('bsc_math_y3_decision_clarity_low', 'Decision Clarity Low', 'clarity', 'Not clear about decisions', 'MATH', 3),
  ('bsc_math_y3_worry_financial', 'Worry Financial', 'anxiety', 'Worried about financial future', 'MATH', 3),
  ('bsc_math_y3_worry_career', 'Worry Career', 'anxiety', 'Worried about career path', 'MATH', 3),
  ('bsc_math_y3_worry_family', 'Worry Family', 'anxiety', 'Worried about meeting family expectations', 'MATH', 3),
  ('bsc_math_y3_worry_competitiveness', 'Worry Competitiveness', 'anxiety', 'Worried about getting into good institutes', 'MATH', 3),
  ('bsc_math_y3_worry_time', 'Worry Time', 'anxiety', 'Worried about being too late', 'MATH', 3),
  ('bsc_math_y3_time_pressure_very_high', 'Time Pressure Very High', 'pressure', 'Need to decide immediately', 'MATH', 3),
  ('bsc_math_y3_time_pressure_high', 'Time Pressure High', 'pressure', 'Decisions coming soon', 'MATH', 3),
  ('bsc_math_y3_time_pressure_medium', 'Time Pressure Medium', 'pressure', 'Have some time', 'MATH', 3),
  ('bsc_math_y3_time_pressure_low', 'Time Pressure Low', 'pressure', 'Can take time to decide', 'MATH', 3),
  ('bsc_math_y3_decision_paralysis_high', 'Decision Paralysis High', 'anxiety', 'Paralyzed by too many options', 'MATH', 3),
  ('bsc_math_y3_decision_paralysis_medium', 'Decision Paralysis Medium', 'anxiety', 'Somewhat paralyzed', 'MATH', 3),
  ('bsc_math_y3_decision_paralysis_low', 'Decision Paralysis Low', 'anxiety', 'Can make decisions', 'MATH', 3),
  ('bsc_math_y3_support_system_strong', 'Support System Strong', 'support', 'Strong support system', 'MATH', 3),
  ('bsc_math_y3_support_system_medium', 'Support System Medium', 'support', 'Moderate support system', 'MATH', 3),
  ('bsc_math_y3_support_system_weak', 'Support System Weak', 'support', 'Weak support system', 'MATH', 3);

-- =============================================================================
-- SECTION 9: ENHANCED ANALYTICS SIGNALS (S9-S12)
-- =============================================================================

-- M.Sc Application Readiness
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_msc_readiness_very_high', 'MSc Readiness Very High', 'readiness', 'Very ready for M.Sc applications', 'MATH', 3),
  ('bsc_math_y3_msc_readiness_high', 'MSc Readiness High', 'readiness', 'Ready for M.Sc applications', 'MATH', 3),
  ('bsc_math_y3_msc_readiness_medium', 'MSc Readiness Medium', 'readiness', 'Partially ready for M.Sc', 'MATH', 3),
  ('bsc_math_y3_msc_readiness_low', 'MSc Readiness Low', 'readiness', 'Not ready for M.Sc', 'MATH', 3),
  ('bsc_math_y3_msc_targeting_top', 'MSc Targeting Top', 'readiness', 'Targeting IIT/IISER/ISI', 'MATH', 3),
  ('bsc_math_y3_msc_not_planning', 'MSc Not Planning', 'readiness', 'Not planning M.Sc', 'MATH', 3);

-- PhD Application Readiness
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_phd_readiness_very_high', 'PhD Readiness Very High', 'readiness', 'Very ready for PhD applications', 'MATH', 3),
  ('bsc_math_y3_phd_readiness_high', 'PhD Readiness High', 'readiness', 'Ready for PhD applications', 'MATH', 3),
  ('bsc_math_y3_phd_readiness_low', 'PhD Readiness Low', 'readiness', 'Not ready for PhD', 'MATH', 3),
  ('bsc_math_y3_phd_not_planning', 'PhD Not Planning', 'readiness', 'Not planning PhD', 'MATH', 3);

-- Industry Application Readiness
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_industry_readiness_very_high', 'Industry Readiness Very High', 'readiness', 'Very ready for industry applications', 'MATH', 3),
  ('bsc_math_y3_industry_readiness_high', 'Industry Readiness High', 'readiness', 'Ready for industry applications', 'MATH', 3),
  ('bsc_math_y3_industry_readiness_medium', 'Industry Readiness Medium', 'readiness', 'Partially ready for industry', 'MATH', 3),
  ('bsc_math_y3_industry_readiness_low', 'Industry Readiness Low', 'readiness', 'Not ready for industry', 'MATH', 3),
  ('bsc_math_y3_industry_not_planning', 'Industry Not Planning', 'readiness', 'Not planning industry jobs', 'MATH', 3);

-- Teaching Career Readiness
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_teaching_readiness_very_high', 'Teaching Readiness Very High', 'readiness', 'Very ready for teaching career', 'MATH', 3),
  ('bsc_math_y3_teaching_readiness_high', 'Teaching Readiness High', 'readiness', 'Ready for teaching career', 'MATH', 3),
  ('bsc_math_y3_teaching_readiness_low', 'Teaching Readiness Low', 'readiness', 'Not ready for teaching', 'MATH', 3),
  ('bsc_math_y3_teaching_not_interested', 'Teaching Not Interested', 'readiness', 'Not interested in teaching', 'MATH', 3);

-- Overall Transition Readiness
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_math_y3_transition_readiness_very_high', 'Transition Readiness Very High', 'readiness', 'Very ready for transition', 'MATH', 3),
  ('bsc_math_y3_transition_readiness_high', 'Transition Readiness High', 'readiness', 'Ready for transition', 'MATH', 3),
  ('bsc_math_y3_transition_readiness_medium', 'Transition Readiness Medium', 'readiness', 'Somewhat ready', 'MATH', 3),
  ('bsc_math_y3_transition_readiness_low', 'Transition Readiness Low', 'readiness', 'Not ready for transition', 'MATH', 3);



