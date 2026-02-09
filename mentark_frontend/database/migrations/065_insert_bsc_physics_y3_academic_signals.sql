-- Migration: Insert B.Sc Physics Year 3 Academic Signals
-- Description: Creates all signal definitions for Year 3 analytics
-- Signal Groups: 8 Core + 4 Enhanced Analytics
-- Date: 2026-01-06

-- =============================================================================
-- SECTION 1: SUBJECT SPECIALIZATION CLARITY (S1)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_theoretical_depth_interest', 'Theoretical Depth Interest', 'specialization', 'Interest in deep theoretical physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_experimental_solid_state', 'Experimental Solid State', 'specialization', 'Interest in condensed matter experiments', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_theoretical_cosmology', 'Theoretical Cosmology', 'specialization', 'Interest in astrophysics and cosmology', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_experimental_nuclear', 'Experimental Nuclear', 'specialization', 'Interest in nuclear and particle physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_applied_optics', 'Applied Optics', 'specialization', 'Interest in optics and photonics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_computational_affinity', 'Computational Affinity', 'specialization', 'Interest in computational physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_theoretical_stat_mech', 'Theoretical Statistical Mechanics', 'specialization', 'Interest in statistical mechanics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_subject_fatigue', 'Subject Fatigue', 'engagement', 'Lack of interest in physics subjects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_drive_high', 'Research Drive High', 'career', 'Strong desire to do research', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_application_interest', 'Industry Application Interest', 'career', 'Interest in applying physics in industry', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_teaching_interest', 'Teaching Interest', 'career', 'Interest in teaching physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_curiosity_without_commitment', 'Curiosity Without Commitment', 'engagement', 'Curious but not committed', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_specialization_clarity_high', 'Specialization Clarity High', 'clarity', 'Very clear about specialization', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_specialization_clarity_medium', 'Specialization Clarity Medium', 'clarity', 'Somewhat clear about specialization', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_specialization_clarity_low', 'Specialization Clarity Low', 'clarity', 'Unclear about specialization', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_experimental_innovation', 'Experimental Innovation', 'lab', 'Enjoys designing new experiments', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_experimental_protocol_comfort', 'Experimental Protocol Comfort', 'lab', 'Comfortable following protocols', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_data_analysis_preference', 'Data Analysis Preference', 'analysis', 'Enjoys analyzing experimental data', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_lab_avoidance', 'Lab Avoidance', 'lab', 'Avoids lab work', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_theoretical_problem_solving', 'Theoretical Problem Solving', 'problem_solving', 'Enjoys theoretical derivations', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_computational_problem_solving', 'Computational Problem Solving', 'problem_solving', 'Enjoys computational solutions', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_experimental_problem_solving', 'Experimental Problem Solving', 'problem_solving', 'Enjoys experimental design', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_applied_problem_solving', 'Applied Problem Solving', 'problem_solving', 'Enjoys real-world applications', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_identity_strong', 'Physics Identity Strong', 'identity', 'Strong physics identity', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_identity_moderate', 'Physics Identity Moderate', 'identity', 'Moderate physics identity', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_identity_weak', 'Physics Identity Weak', 'identity', 'Weak physics identity', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 2: COMPETITIVE EXAM READINESS (S2)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_jam_prep_early', 'JAM Prep Early', 'exam', 'Started JAM prep 6+ months ago', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_medium', 'JAM Prep Medium', 'exam', 'Started JAM prep 3-6 months ago', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_late', 'JAM Prep Late', 'exam', 'Started JAM prep 1-3 months ago', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_not_started', 'JAM Prep Not Started', 'exam', 'Not started JAM prep yet', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_not_considering', 'JAM Not Considering', 'exam', 'Not planning to take JAM', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_prep_early', 'GATE Prep Early', 'exam', 'Started GATE prep 6+ months ago', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_prep_medium', 'GATE Prep Medium', 'exam', 'Started GATE prep 3-6 months ago', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_prep_late', 'GATE Prep Late', 'exam', 'Just started GATE prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_prep_not_started', 'GATE Prep Not Started', 'exam', 'Not started GATE prep yet', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_not_considering', 'GATE Not Considering', 'exam', 'Not planning to take GATE', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_confidence_top_tier', 'JAM Confidence Top Tier', 'confidence', 'Expects Top 100 JAM rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_confidence_high', 'JAM Confidence High', 'confidence', 'Expects Top 500 JAM rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_confidence_medium', 'JAM Confidence Medium', 'confidence', 'Expects Top 1000 JAM rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_confidence_low', 'JAM Confidence Low', 'confidence', 'Expects Top 2000+ JAM rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_uncertainty', 'JAM Uncertainty', 'confidence', 'Uncertain about JAM performance', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_confidence_top_tier', 'GATE Confidence Top Tier', 'confidence', 'Expects Top 500 GATE rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_confidence_high', 'GATE Confidence High', 'confidence', 'Expects Top 2000 GATE rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_confidence_medium', 'GATE Confidence Medium', 'confidence', 'Expects Top 5000 GATE rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_confidence_low', 'GATE Confidence Low', 'confidence', 'Expects Top 10000+ GATE rank', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_gate_uncertainty', 'GATE Uncertainty', 'confidence', 'Uncertain about GATE performance', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_prep_manageable', 'Exam Prep Manageable', 'pressure', 'Can handle exam prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_prep_challenging', 'Exam Prep Challenging', 'pressure', 'Challenging but doable', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_prep_overwhelming', 'Exam Prep Overwhelming', 'pressure', 'Overwhelmed by exam prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_prep_low_priority', 'Exam Prep Low Priority', 'priority', 'Exam prep not a priority', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_retry_willingness', 'Exam Retry Willingness', 'resilience', 'Willing to retry exam', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_flexibility', 'Exam Flexibility', 'flexibility', 'Flexible about exam outcomes', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_to_job_pivot', 'Exam To Job Pivot', 'pivot', 'Will pivot to job if exam fails', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_exam_alternative_openness', 'Exam Alternative Openness', 'openness', 'Open to alternatives if exam fails', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 3: FINANCIAL REALITY & CONSTRAINTS (S3)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_pg_support_high', 'PG Support High', 'financial', 'Family can support ₹50k-1L/year', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pg_support_medium', 'PG Support Medium', 'financial', 'Family can support ₹30-50k/year', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pg_support_low', 'PG Support Low', 'financial', 'Family can support ₹10-30k/year', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pg_support_none', 'PG Support None', 'financial', 'Family cannot support', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_loan_burden_none', 'Loan Burden None', 'financial', 'No education loans', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_loan_burden_low', 'Loan Burden Low', 'financial', 'Small loan (₹2-5L)', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_loan_burden_medium', 'Loan Burden Medium', 'financial', 'Medium loan (₹5-10L)', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_loan_burden_high', 'Loan Burden High', 'financial', 'High loan (₹10L+)', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_income_urgency_very_high', 'Income Urgency Very High', 'financial', 'Need income within 6 months', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_income_urgency_high', 'Income Urgency High', 'financial', 'Need income within 1-2 years', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_income_urgency_medium', 'Income Urgency Medium', 'financial', 'Can wait 2-3 years', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_income_urgency_low', 'Income Urgency Low', 'financial', 'Can wait 5+ years', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_family_pressure_low', 'Family Pressure Low', 'pressure', 'No family pressure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_family_pressure_medium', 'Family Pressure Medium', 'pressure', 'Some family expectations', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_family_pressure_high', 'Family Pressure High', 'pressure', 'High family expectations', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_family_pressure_very_high', 'Family Pressure Very High', 'pressure', 'Very high family pressure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_comparison_resilience_high', 'Comparison Resilience High', 'resilience', 'Not affected by comparison', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_comparison_anxiety_medium', 'Comparison Anxiety Medium', 'anxiety', 'Some comparison anxiety', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_comparison_anxiety_high', 'Comparison Anxiety High', 'anxiety', 'High comparison anxiety', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_comparison_regret', 'Comparison Regret', 'regret', 'Regrets not doing B.Tech', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_financial_risk_tolerance_high', 'Financial Risk Tolerance High', 'risk', 'High risk tolerance', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_financial_risk_tolerance_medium', 'Financial Risk Tolerance Medium', 'risk', 'Medium risk tolerance', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_financial_risk_tolerance_low', 'Financial Risk Tolerance Low', 'risk', 'Low risk tolerance', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 4: CAREER COMMITMENT & IDENTITY (S4)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_physics_commitment_very_high', 'Physics Commitment Very High', 'commitment', 'Fully committed to physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_commitment_high', 'Physics Commitment High', 'commitment', 'Committed to physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_commitment_conditional', 'Physics Commitment Conditional', 'commitment', 'Conditional commitment', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_commitment_low', 'Physics Commitment Low', 'commitment', 'Low commitment to physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pivot_data_science_openness', 'Pivot Data Science Openness', 'pivot', 'Open to data science pivot', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pivot_tech_openness', 'Pivot Tech Openness', 'pivot', 'Open to tech pivot', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pivot_finance_openness', 'Pivot Finance Openness', 'pivot', 'Open to finance pivot', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pivot_business_openness', 'Pivot Business Openness', 'pivot', 'Open to business pivot', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pivot_teaching_openness', 'Pivot Teaching Openness', 'pivot', 'Open to teaching pivot', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_pivot_resistance', 'Pivot Resistance', 'commitment', 'Not considering pivot', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_degree_alignment_high', 'Degree Alignment High', 'satisfaction', 'Degree is perfect fit', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_degree_alignment_medium', 'Degree Alignment Medium', 'satisfaction', 'Degree is good but incomplete', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_degree_alignment_low', 'Degree Alignment Low', 'satisfaction', 'Degree not what expected', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_degree_regret', 'Degree Regret', 'regret', 'Regrets doing physics', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_identity_pride_high', 'Physics Identity Pride High', 'identity', 'Very proud of physics degree', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_identity_pride_medium', 'Physics Identity Pride Medium', 'identity', 'Moderately proud', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_physics_identity_pride_low', 'Physics Identity Pride Low', 'identity', 'Not proud of degree', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_vision_research', 'Vision Research', 'vision', 'Sees self in research', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_vision_industry_rd', 'Vision Industry R&D', 'vision', 'Sees self in industry R&D', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_vision_tech', 'Vision Tech', 'vision', 'Sees self in tech', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_vision_teaching', 'Vision Teaching', 'vision', 'Sees self in teaching', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_vision_business', 'Vision Business', 'vision', 'Sees self in business', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_vision_unclear', 'Vision Unclear', 'vision', 'Unclear long-term vision', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_commitment_level_very_high', 'Commitment Level Very High', 'commitment', 'Fully committed', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_commitment_level_high', 'Commitment Level High', 'commitment', 'Committed but open', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_commitment_level_medium', 'Commitment Level Medium', 'commitment', 'Exploring, not fully committed', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_commitment_level_low', 'Commitment Level Low', 'commitment', 'Low commitment, considering exit', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 5: APPLICATION READINESS (S5)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_portfolio_strength_high', 'Portfolio Strength High', 'portfolio', 'Multiple projects (3+)', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_strength_medium', 'Portfolio Strength Medium', 'portfolio', 'Some projects (1-2)', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_strength_low', 'Portfolio Strength Low', 'portfolio', 'No projects yet', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_coding_proficiency_high', 'Coding Proficiency High', 'skills', 'Advanced coding skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_coding_proficiency_medium', 'Coding Proficiency Medium', 'skills', 'Intermediate coding skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_coding_proficiency_low', 'Coding Proficiency Low', 'skills', 'Beginner coding skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_coding_proficiency_none', 'Coding Proficiency None', 'skills', 'No coding skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_internship_experience_yes', 'Internship Experience Yes', 'experience', 'Done 1+ internships', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_internship_attempted', 'Internship Attempted', 'experience', 'Applied but didn''t get', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_internship_planned', 'Internship Planned', 'experience', 'Planning to apply', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_internship_not_considering', 'Internship Not Considering', 'experience', 'Not considering internships', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_experience_yes', 'Research Experience Yes', 'experience', 'Worked with professor', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_exposure_medium', 'Research Exposure Medium', 'experience', 'Some research exposure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_exposure_none', 'Research Exposure None', 'experience', 'No research exposure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_skill_coding', 'Skill Coding', 'skills', 'Has coding skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_skill_data_analysis', 'Skill Data Analysis', 'skills', 'Has data analysis skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_skill_scientific_writing', 'Skill Scientific Writing', 'skills', 'Has scientific writing skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_skill_teaching', 'Skill Teaching', 'skills', 'Has teaching skills', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_skill_building_low', 'Skill Building Low', 'skills', 'No significant skills built', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_application_readiness_high', 'Application Readiness High', 'readiness', 'Ready to apply', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_application_readiness_medium', 'Application Readiness Medium', 'readiness', 'Building readiness', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_application_readiness_low', 'Application Readiness Low', 'readiness', 'Not ready, need to build', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 6: RESEARCH VS INDUSTRY CLARITY (S6)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_research_interest_very_high', 'Research Interest Very High', 'interest', 'Very high research interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_interest_high', 'Research Interest High', 'interest', 'High research interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_interest_medium', 'Research Interest Medium', 'interest', 'Medium research interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_interest_low', 'Research Interest Low', 'interest', 'Low research interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_interest_very_high', 'Industry Interest Very High', 'interest', 'Very high industry interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_interest_high', 'Industry Interest High', 'interest', 'High industry interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_interest_medium', 'Industry Interest Medium', 'interest', 'Medium industry interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_interest_low', 'Industry Interest Low', 'interest', 'Low industry interest', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_phd_interest_very_high', 'PhD Interest Very High', 'interest', 'Definitely want PhD', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_phd_interest_conditional', 'PhD Interest Conditional', 'interest', 'Considering PhD if good institute', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_phd_interest_uncertain', 'PhD Interest Uncertain', 'interest', 'Not sure about PhD', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_phd_interest_low', 'PhD Interest Low', 'interest', 'Don''t want PhD', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_job_interest_high', 'Industry Job Interest High', 'interest', 'Want to start earning', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_job_interest_medium', 'Industry Job Interest Medium', 'interest', 'Considering industry job', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_industry_job_interest_low', 'Industry Job Interest Low', 'interest', 'Not interested in industry job', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_vs_industry_research', 'Research Vs Industry Research', 'preference', 'Strongly prefer research', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_vs_industry_research_leaning', 'Research Vs Industry Research Leaning', 'preference', 'Prefer research but open', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_vs_industry_industry_leaning', 'Research Vs Industry Industry Leaning', 'preference', 'Prefer industry but open', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_vs_industry_industry', 'Research Vs Industry Industry', 'preference', 'Strongly prefer industry', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_research_vs_industry_unclear', 'Research Vs Industry Unclear', 'preference', 'Don''t know preference', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_work_env_academic', 'Work Env Academic', 'preference', 'Prefers academic environment', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_work_env_industry_rd', 'Work Env Industry R&D', 'preference', 'Prefers industry R&D', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_work_env_tech', 'Work Env Tech', 'preference', 'Prefers tech companies', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_work_env_teaching', 'Work Env Teaching', 'preference', 'Prefers teaching', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_work_env_unclear', 'Work Env Unclear', 'preference', 'Unclear work environment preference', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 7: GEOGRAPHIC & MOBILITY (S7)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_mobility_very_high', 'Mobility Very High', 'mobility', 'Anywhere in India', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_mobility_high', 'Mobility High', 'mobility', 'Metros and major cities', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_mobility_medium', 'Mobility Medium', 'mobility', 'Specific regions only', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_mobility_low', 'Mobility Low', 'mobility', 'Same state/city', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_metro_necessity_high', 'Metro Necessity High', 'mobility', 'Must be in metro', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_metro_necessity_medium', 'Metro Necessity Medium', 'mobility', 'Prefer metro but flexible', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_metro_necessity_low', 'Metro Necessity Low', 'mobility', 'Not necessary', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_mumbai', 'City Preference Mumbai', 'location', 'Prefers Mumbai', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_delhi', 'City Preference Delhi', 'location', 'Prefers Delhi/NCR', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_bangalore', 'City Preference Bangalore', 'location', 'Prefers Bangalore', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_hyderabad', 'City Preference Hyderabad', 'location', 'Prefers Hyderabad', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_pune', 'City Preference Pune', 'location', 'Prefers Pune', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_chennai', 'City Preference Chennai', 'location', 'Prefers Chennai', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_kolkata', 'City Preference Kolkata', 'location', 'Prefers Kolkata', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_city_preference_flexible', 'City Preference Flexible', 'location', 'Flexible about cities', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_location_constraint_none', 'Location Constraint None', 'constraint', 'No location constraints', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_location_constraint_low', 'Location Constraint Low', 'constraint', 'Some constraints but manageable', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_location_constraint_high', 'Location Constraint High', 'constraint', 'Significant constraints', 'BSC_PHYSICS', 3);

-- =============================================================================
-- SECTION 8: PRESSURE & DECISION ANXIETY (S8)
-- =============================================================================

INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_decision_clarity_high', 'Decision Clarity High', 'clarity', 'Very clear about next step', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_decision_clarity_medium', 'Decision Clarity Medium', 'clarity', 'Somewhat clear', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_decision_clarity_low', 'Decision Clarity Low', 'clarity', 'Very unclear', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_worry_exam_failure', 'Worry Exam Failure', 'worry', 'Worried about exam failure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_worry_financial', 'Worry Financial', 'worry', 'Worried about finances', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_worry_wrong_choice', 'Worry Wrong Choice', 'worry', 'Worried about wrong choice', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_worry_time_waste', 'Worry Time Waste', 'worry', 'Worried about wasting time', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_worry_family', 'Worry Family', 'worry', 'Worried about family expectations', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_worry_comparison', 'Worry Comparison', 'worry', 'Worried about social comparison', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_time_pressure_low', 'Time Pressure Low', 'pressure', 'Manageable time pressure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_time_pressure_medium', 'Time Pressure Medium', 'pressure', 'Moderate time pressure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_time_pressure_high', 'Time Pressure High', 'pressure', 'High time pressure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_time_pressure_very_high', 'Time Pressure Very High', 'pressure', 'Overwhelming time pressure', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_decision_paralysis_low', 'Decision Paralysis Low', 'paralysis', 'Can decide easily', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_decision_paralysis_medium', 'Decision Paralysis Medium', 'paralysis', 'Takes time but can decide', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_decision_paralysis_high', 'Decision Paralysis High', 'paralysis', 'Stuck, can''t decide', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_support_system_strong', 'Support System Strong', 'support', 'Has mentors/professors', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_support_system_medium', 'Support System Medium', 'support', 'Some guidance', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_support_system_weak', 'Support System Weak', 'support', 'No guidance, figuring alone', 'BSC_PHYSICS', 3);

-- =============================================================================
-- ENHANCED ANALYTICS SIGNALS
-- =============================================================================

-- JAM/GATE Readiness
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_jam_prep_intensity_very_high', 'JAM Prep Intensity Very High', 'exam', '40+ hours/week JAM prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_intensity_high', 'JAM Prep Intensity High', 'exam', '20-40 hours/week JAM prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_intensity_medium', 'JAM Prep Intensity Medium', 'exam', '10-20 hours/week JAM prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_intensity_low', 'JAM Prep Intensity Low', 'exam', '<10 hours/week JAM prep', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_prep_intensity_none', 'JAM Prep Intensity None', 'exam', 'Not preparing for JAM', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_mock_performance_top', 'JAM Mock Performance Top', 'exam', 'Consistently Top 500 in mocks', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_mock_performance_high', 'JAM Mock Performance High', 'exam', 'Top 500-1000 in mocks', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_mock_performance_medium', 'JAM Mock Performance Medium', 'exam', 'Top 1000-2000 in mocks', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_mock_performance_low', 'JAM Mock Performance Low', 'exam', 'Below 2000 in mocks', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_jam_mock_performance_unknown', 'JAM Mock Performance Unknown', 'exam', 'Not taking mocks', 'BSC_PHYSICS', 3);

-- Application Portfolio
INSERT INTO academic_signals (signal_id, signal_name, domain, description, branch, year) VALUES
  ('bsc_physics_y3_portfolio_computational', 'Portfolio Computational', 'portfolio', 'Has computational projects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_experimental', 'Portfolio Experimental', 'portfolio', 'Has experimental projects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_theoretical', 'Portfolio Theoretical', 'portfolio', 'Has theoretical projects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_data_analysis', 'Portfolio Data Analysis', 'portfolio', 'Has data analysis projects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_none', 'Portfolio None', 'portfolio', 'No significant projects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_github_active', 'Portfolio GitHub Active', 'portfolio', 'Active GitHub with projects', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_github_some', 'Portfolio GitHub Some', 'portfolio', 'Some projects on GitHub', 'BSC_PHYSICS', 3),
  ('bsc_physics_y3_portfolio_github_none', 'Portfolio GitHub None', 'portfolio', 'No GitHub/portfolio', 'BSC_PHYSICS', 3);

