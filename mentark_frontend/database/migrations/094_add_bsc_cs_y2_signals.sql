-- =====================================================
-- MIGRATION 094: Add B.Sc. Computer Science Year 2 Signals
-- Adds comprehensive signal definitions for B.Sc. CS Year 2
-- =====================================================
-- 
-- This migration adds 53 signals for Year 2 Computer Science students
-- Signals cover: Specialization Discovery, Advanced Foundations, Research Readiness, Skill Building, Competitive Positioning
-- =====================================================

-- =====================================================
-- SECTION 1: SPECIALIZATION DISCOVERY SIGNALS (8 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_cs_y2_specialization_clarity', 'specialization', 'Clarity about computer science specialization area of interest', 1, FALSE),
('bsc_cs_y2_systems_software_affinity', 'specialization', 'Interest and affinity for systems software (OS, networks, distributed systems)', 1, FALSE),
('bsc_cs_y2_ai_ml_affinity', 'specialization', 'Interest and affinity for artificial intelligence and machine learning', 1, FALSE),
('bsc_cs_y2_data_science_affinity', 'specialization', 'Interest in data science and analytics', 1, FALSE),
('bsc_cs_y2_web_mobile_affinity', 'specialization', 'Interest in web and mobile development', 1, FALSE),
('bsc_cs_y2_security_cybersecurity_affinity', 'specialization', 'Interest in cybersecurity and security engineering', 1, FALSE),
('bsc_cs_y2_theory_research_affinity', 'specialization', 'Interest in theoretical computer science and research', 1, FALSE),
('bsc_cs_y2_applied_industry_affinity', 'specialization', 'Preference for industry-focused applied CS work', 1, FALSE),
('bsc_cs_y2_depth_vs_breadth_preference', 'learning_style', 'Preference for deep specialization vs broad knowledge', 1, FALSE),

-- =====================================================
-- SECTION 2: ADVANCED FOUNDATIONS SIGNALS (5 signals)
-- =====================================================

('bsc_cs_y2_advanced_algorithm_mastery', 'academic', 'Mastery level of advanced algorithms (dynamic programming, graph algorithms)', 1, FALSE),
('bsc_cs_y2_data_structure_depth', 'academic', 'Depth of understanding of advanced data structures (trees, graphs, hash tables, tries)', 1, FALSE),
('bsc_cs_y2_system_design_understanding', 'academic', 'Understanding of system design concepts (scalability, distributed systems)', 1, FALSE),
('bsc_cs_y2_mathematical_foundation_cs', 'academic', 'Mathematical foundations for CS (discrete math, linear algebra, probability)', 1, FALSE),
('bsc_cs_y2_database_design_mastery', 'academic', 'Understanding of database design and optimization principles', 1, FALSE),
('bsc_cs_y2_os_architecture_depth', 'academic', 'Depth of understanding of operating systems and computer architecture', 1, FALSE),

-- =====================================================
-- SECTION 3: RESEARCH & ACADEMIC PATH SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y2_research_project_experience', 'research', 'Level of experience with research projects in CS', 1, FALSE),
('bsc_cs_y2_open_source_contribution', 'research', 'Level of contribution to open-source projects', 1, FALSE),
('bsc_cs_y2_academic_paper_reading', 'research', 'Frequency and comfort with reading academic papers and technical articles', 1, FALSE),
('bsc_cs_y2_github_activity_level', 'research', 'Activity level on GitHub (commits, contributions, projects)', 1, FALSE),
('bsc_cs_y2_higher_studies_interest', 'career', 'Interest in pursuing M.Tech or PhD in Computer Science', 1, FALSE),
('bsc_cs_y2_technical_writing_comfort', 'research', 'Comfort level with technical writing (documentation, blogs, papers)', 1, FALSE),

-- =====================================================
-- SECTION 4: SKILL BUILDING MOMENTUM SIGNALS (9 signals)
-- =====================================================

('bsc_cs_y2_coding_proficiency', 'skills', 'Overall coding proficiency and skill level', 1, FALSE),
('bsc_cs_y2_framework_library_learning', 'skills', 'Activity level in learning new frameworks and libraries', 1, FALSE),
('bsc_cs_y2_competitive_programming_activity', 'skills', 'Participation level in competitive programming (LeetCode, CodeChef, etc.)', 1, FALSE),
('bsc_cs_y2_leetcode_hackerrank_activity', 'skills', 'Activity level on coding practice platforms (LeetCode, HackerRank)', 1, FALSE),
('bsc_cs_y2_portfolio_project_building', 'skills', 'Frequency of building personal projects for portfolio', 1, FALSE),
('bsc_cs_y2_internship_tech_company_pursuit', 'career', 'Activity level in pursuing tech company internships', 1, FALSE),
('bsc_cs_y2_skill_investment_level', 'skills', 'Level of investment (time, money, resources) in skill development', 1, FALSE),
('bsc_cs_y2_self_learning_activity', 'skills', 'Activity level in self-learning CS topics outside coursework', 1, FALSE),
('bsc_cs_y2_collaboration_tech_projects', 'skills', 'Frequency of collaboration on tech projects (team projects, hackathons)', 1, FALSE),

-- =====================================================
-- SECTION 5: TRAJECTORY & COMMITMENT SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y2_academic_performance_satisfaction', 'academic', 'Satisfaction level with academic performance this year', 1, FALSE),
('bsc_cs_y2_cs_commitment', 'career', 'Commitment level to computer science as a career path', 1, FALSE),
('bsc_cs_y2_pivot_consideration_cs', 'career', 'Level of consideration for pivoting to a different field', 1, FALSE),
('bsc_cs_y2_imposter_syndrome_impact', 'psychological', 'Impact of imposter syndrome on learning and confidence', 1, FALSE),
('bsc_cs_y2_career_uncertainty', 'career', 'Level of uncertainty about future career path in CS', 1, FALSE),
('bsc_cs_y2_academic_disengagement', 'academic', 'Level of academic disengagement or decreased interest', 1, FALSE),

-- =====================================================
-- SECTION 6: COMPETITIVE POSITIONING SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y2_gpa_competitive_standing', 'academic', 'GPA and competitive standing in the batch', 1, FALSE),
('bsc_cs_y2_competitive_programming_ranking', 'competitive', 'Ranking and performance in competitive programming contests', 1, FALSE),
('bsc_cs_y2_internship_placement_confidence', 'career', 'Confidence level about getting tech internships', 1, FALSE),
('bsc_cs_y2_coding_interview_readiness', 'career', 'Readiness level for coding interviews (data structures, algorithms)', 1, FALSE),
('bsc_cs_y2_top_tier_company_targeting', 'career', 'Targeting level for top-tier tech companies (FAANG, etc.)', 1, FALSE),
('bsc_cs_y2_strategic_planning', 'career', 'Presence and quality of strategic plan for placements/higher studies', 1, FALSE),
('bsc_cs_y2_stress_resilience_competitive', 'emotional', 'Ability to handle stress in competitive environments (contests, interviews)', 1, FALSE),

-- =====================================================
-- SECTION 7: FINANCIAL & TIME PRESSURE SIGNALS (6 signals)
-- =====================================================

('bsc_cs_y2_financial_pressure', 'financial', 'Level of financial pressure affecting career decisions', 1, FALSE),
('bsc_cs_y2_family_job_expectation', 'social', 'Family expectations regarding job vs higher studies', 1, FALSE),
('bsc_cs_y2_higher_studies_financial_feasibility', 'financial', 'Financial feasibility of pursuing M.Tech/PhD', 1, FALSE),
('bsc_cs_y2_loan_burden', 'financial', 'Education loan burden and repayment pressure', 1, FALSE),
('bsc_cs_y2_financial_independence_urgency', 'financial', 'Urgency level for financial independence', 1, FALSE),
('bsc_cs_y2_tech_salary_expectations', 'career', 'Realism of tech salary expectations', 1, FALSE),

-- =====================================================
-- SECTION 8: RESILIENCE & ADAPTATION SIGNALS (4 signals)
-- =====================================================

('bsc_cs_y2_peer_comparison_impact', 'psychological', 'Impact of peer comparison on confidence and learning', 1, FALSE),
('bsc_cs_y2_technology_change_adaptation', 'skills', 'Ability to adapt to rapidly changing technologies', 1, FALSE),
('bsc_cs_y2_long_term_patience', 'career', 'Patience level with long-term career development (5-10 year vision)', 1, FALSE),
('bsc_cs_y2_failure_recovery_coding', 'psychological', 'Ability to recover from coding failures and project setbacks', 1, FALSE)

ON CONFLICT (signal_name, domain) DO UPDATE SET definition = EXCLUDED.definition, version = EXCLUDED.version, deprecated = EXCLUDED.deprecated;

