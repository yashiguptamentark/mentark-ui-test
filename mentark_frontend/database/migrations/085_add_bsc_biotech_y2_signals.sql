-- =====================================================
-- MIGRATION 085: Add B.Sc. Biotechnology Year 2 Signals
-- Adds comprehensive signal definitions for B.Sc. Biotechnology Year 2
-- =====================================================
-- 
-- This migration adds 45+ signals for Year 2 Biotechnology students
-- Signals cover: Specialization, Research Readiness, Advanced Foundations, Skill Building, Competitive Positioning
-- =====================================================

-- =====================================================
-- SECTION 1: SPECIALIZATION DISCOVERY SIGNALS
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_bio_y2_specialization_clarity', 'specialization', 'Clarity about biotechnology specialization area of interest', 1, FALSE),
('bsc_bio_y2_molecular_biology_affinity', 'specialization', 'Interest and affinity for molecular biology and genetics', 1, FALSE),
('bsc_bio_y2_biochemistry_affinity', 'specialization', 'Interest and affinity for biochemistry and enzymology', 1, FALSE),
('bsc_bio_y2_microbiology_affinity', 'specialization', 'Interest and affinity for microbiology and fermentation', 1, FALSE),
('bsc_bio_y2_applied_biotech_affinity', 'specialization', 'Interest in applied biotechnology (pharma, agriculture)', 1, FALSE),
('bsc_bio_y2_bioinformatics_affinity', 'specialization', 'Interest in bioinformatics and computational biology', 1, FALSE),
('bsc_bio_y2_theoretical_orientation', 'specialization', 'Preference for theoretical understanding of mechanisms', 1, FALSE),
('bsc_bio_y2_applied_orientation', 'specialization', 'Preference for practical applications and problem-solving', 1, FALSE),
('bsc_bio_y2_computational_orientation', 'specialization', 'Preference for computational tools and modeling', 1, FALSE),
('bsc_bio_y2_depth_vs_breadth_preference', 'learning_style', 'Preference for deep specialization vs broad knowledge', 1, FALSE),
('bsc_bio_y2_interdisciplinary_interest', 'specialization', 'Interest in interdisciplinary biotechnology fields', 1, FALSE),
('bsc_bio_y2_career_path_orientation', 'career', 'Orientation toward research, industry, or applied biotechnology', 1, FALSE),

-- =====================================================
-- SECTION 2: RESEARCH READINESS SIGNALS
-- =====================================================

('bsc_bio_y2_research_project_experience', 'research', 'Level of experience with research projects or independent lab work', 1, FALSE),
('bsc_bio_y2_professor_mentor_interaction', 'research', 'Frequency and quality of interaction with professors/mentors', 1, FALSE),
('bsc_bio_y2_scientific_literature_reading', 'research', 'Frequency and comfort with reading scientific papers', 1, FALSE),
('bsc_bio_y2_research_question_formulation', 'research', 'Ability to formulate research questions from observations', 1, FALSE),
('bsc_bio_y2_academic_path_commitment', 'career', 'Commitment level to pursuing higher studies (M.Sc, PhD)', 1, FALSE),
('bsc_bio_y2_scientific_writing_comfort', 'research', 'Comfort and experience with scientific writing', 1, FALSE),
('bsc_bio_y2_research_enthusiasm', 'research', 'Level of excitement and motivation about research', 1, FALSE),
('bsc_bio_y2_research_engagement_level', 'research', 'Overall engagement level with research activities', 1, FALSE),

-- =====================================================
-- SECTION 3: ADVANCED FOUNDATIONS SIGNALS
-- =====================================================

('bsc_bio_y2_advanced_lab_techniques_comfort', 'lab_skills', 'Comfort level with advanced lab techniques (PCR, electrophoresis, etc.)', 1, FALSE),
('bsc_bio_y2_biochemistry_molecular_bio_depth', 'academic', 'Depth of understanding in advanced biochemistry and molecular biology', 1, FALSE),
('bsc_bio_y2_data_analysis_statistics_comfort', 'skills', 'Comfort level with experimental data analysis and statistics', 1, FALSE),
('bsc_bio_y2_bioinformatics_tools_familiarity', 'skills', 'Familiarity with bioinformatics tools and databases', 1, FALSE),
('bsc_bio_y2_foundation_strength_self_assessment', 'academic', 'Self-assessed strength of biotechnology foundation', 1, FALSE),

-- =====================================================
-- SECTION 4: SKILL BUILDING MOMENTUM SIGNALS
-- =====================================================

('bsc_bio_y2_self_learning_activity', 'skills', 'Frequency and intensity of self-directed learning outside coursework', 1, FALSE),
('bsc_bio_y2_coding_programming_skills', 'skills', 'Proficiency in programming languages (Python, R, MATLAB)', 1, FALSE),
('bsc_bio_y2_internship_industry_exposure', 'career', 'Pursuit and experience with internships or industry exposure', 1, FALSE),
('bsc_bio_y2_skill_investment_level', 'skills', 'Level of investment in developing new skills', 1, FALSE),
('bsc_bio_y2_portfolio_project_building', 'skills', 'Activity in building portfolio of projects or work samples', 1, FALSE),
('bsc_bio_y2_skill_building_momentum', 'skills', 'Overall momentum in skill development and learning', 1, FALSE),

-- =====================================================
-- SECTION 5: COMPETITIVE POSITIONING SIGNALS
-- =====================================================

('bsc_bio_y2_exam_preparation_intensity', 'competitive', 'Intensity of preparation for competitive exams (GATE, CSIR-NET)', 1, FALSE),
('bsc_bio_y2_mock_test_performance', 'competitive', 'Performance level in mock tests or practice exams', 1, FALSE),
('bsc_bio_y2_top_tier_confidence', 'competitive', 'Confidence level about getting into top-tier programs', 1, FALSE),
('bsc_bio_y2_strategic_planning', 'competitive', 'Presence and quality of strategic plan for exam preparation', 1, FALSE),
('bsc_bio_y2_stress_resilience_exams', 'emotional', 'Ability to handle stress during competitive exam preparation', 1, FALSE),
('bsc_bio_y2_competitive_readiness', 'competitive', 'Overall readiness for competitive exams and programs', 1, FALSE),

-- =====================================================
-- SECTION 6: FINANCIAL & CAREER PLANNING SIGNALS
-- =====================================================

('bsc_bio_y2_financial_pressure_level', 'financial', 'Level of financial pressure regarding higher education costs', 1, FALSE),
('bsc_bio_y2_family_support_higher_studies', 'social', 'Level of family support for pursuing higher studies', 1, FALSE),
('bsc_bio_y2_stipend_acceptance', 'financial', 'Willingness to accept PhD program with modest stipend', 1, FALSE),
('bsc_bio_y2_career_timeline_patience', 'career', 'Patience with longer career timeline (M.Sc + PhD)', 1, FALSE),
('bsc_bio_y2_masters_vs_job_decision_factors', 'career', 'Factors influencing decision between M.Sc and job', 1, FALSE),
('bsc_bio_y2_job_market_awareness', 'career', 'Awareness of biotechnology job market opportunities', 1, FALSE),

-- =====================================================
-- SECTION 7: TRAJECTORY & RESILIENCE SIGNALS
-- =====================================================

('bsc_bio_y2_academic_performance_satisfaction', 'academic', 'Satisfaction level with academic performance so far', 1, FALSE),
('bsc_bio_y2_biotechnology_commitment', 'career', 'Commitment level to continuing in biotechnology field', 1, FALSE),
('bsc_bio_y2_pivot_consideration', 'career', 'Level of consideration for pivoting to different field', 1, FALSE),
('bsc_bio_y2_long_term_career_vision_clarity', 'career', 'Clarity of long-term career vision and path', 1, FALSE),
('bsc_bio_y2_trajectory_health', 'academic', 'Overall health of academic and career trajectory', 1, FALSE)
ON CONFLICT (signal_name, domain) DO UPDATE SET definition = EXCLUDED.definition, version = EXCLUDED.version, deprecated = EXCLUDED.deprecated;


