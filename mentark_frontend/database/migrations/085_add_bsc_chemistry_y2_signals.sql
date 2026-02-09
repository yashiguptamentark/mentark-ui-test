-- =====================================================
-- MIGRATION 085: Add B.Sc Chemistry Year 2 Specific Signals
-- Adds signals required for B.Sc Chemistry Y2 enhanced questions and analytics
-- =====================================================
--
-- This migration adds Chemistry Y2-specific signals organized by signal groups:
-- S1: Specialization Discovery (6 signals)
-- S2: Advanced Chemical Skills (4 signals)
-- S3: Research Maturity (5 signals) - some may already exist
-- S4: Skill Building Momentum (6 signals) - some may already exist
-- S5: Trajectory Calibration (5 signals)
-- S6: Competitive Positioning (5 signals)
-- S7: Financial & Time Pressure (5 signals) - some may already exist
-- S8: Resilience & Adaptation (3 signals)
--
-- Total: 39 signals
-- All signals are idempotent (ON CONFLICT DO UPDATE)
-- =====================================================

-- =====================================================
-- S1: SPECIALIZATION DISCOVERY (Chemistry-specific)
-- =====================================================

-- organic_chemistry_affinity: Interest and affinity for organic chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('organic_chemistry_affinity', 'academic', 'Interest and affinity for organic chemistry, including synthesis, mechanisms, and reaction planning', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- inorganic_chemistry_affinity: Interest and affinity for inorganic chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('inorganic_chemistry_affinity', 'academic', 'Interest and affinity for inorganic chemistry, including coordination compounds, materials, and crystal field theory', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- physical_chemistry_affinity: Interest and affinity for physical chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('physical_chemistry_affinity', 'academic', 'Interest and affinity for physical chemistry, including thermodynamics, quantum chemistry, and kinetics', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- analytical_chemistry_affinity: Interest and affinity for analytical chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('analytical_chemistry_affinity', 'academic', 'Interest and affinity for analytical chemistry, including instrumentation, spectroscopy, and quality control', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- industrial_orientation: Interest in industrial and applied chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('industrial_orientation', 'academic', 'Orientation toward industrial chemistry, applied chemistry, and real-world chemical applications', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- specialization_clarity: Clarity about chemistry specialization preference
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('specialization_clarity', 'psychological', 'Clarity and certainty about preferred chemistry specialization (organic, inorganic, physical, analytical)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S2: ADVANCED CHEMICAL SKILLS (Year 2 academic signals)
-- =====================================================

-- analytical_thinking_chemistry: Ability to think analytically about chemical problems
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('analytical_thinking_chemistry', 'academic', 'Ability to think analytically about chemical problems, break down complex reactions, and reason through mechanisms', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- synthesis_planning: Ability to plan multi-step organic syntheses
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('synthesis_planning', 'academic', 'Ability to plan multi-step organic syntheses, perform retrosynthetic analysis, and design synthetic routes', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- spectroscopic_interpretation: Ability to interpret IR, NMR, Mass spectra
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('spectroscopic_interpretation', 'academic', 'Ability to interpret spectroscopic data (IR, NMR, Mass spec) for structure elucidation and compound identification', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- industrial_application_awareness: Awareness of industrial applications of chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('industrial_application_awareness', 'academic', 'Awareness and knowledge of industrial applications of chemistry, pharmaceutical industry, and chemical manufacturing', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S3: RESEARCH MATURITY (some may already exist)
-- =====================================================

-- research_engagement: Level of engagement with research activities
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('research_engagement', 'academic', 'Level of engagement with research activities, reading papers, and research projects', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- project_enthusiasm: Enthusiasm for research projects and independent work
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('project_enthusiasm', 'academic', 'Enthusiasm and interest in research projects, independent work, and scientific investigation', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- professor_interaction: Frequency and quality of interaction with professors
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('professor_interaction', 'academic', 'Frequency and quality of interaction with professors beyond regular classes, including discussions and mentorship', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- question_formulation: Ability to formulate research questions
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('question_formulation', 'academic', 'Ability to formulate research questions, identify gaps in knowledge, and think critically about chemistry problems', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- scientific_writing_affinity: Comfort and interest in scientific writing
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('scientific_writing_affinity', 'academic', 'Comfort and interest in scientific writing, including lab reports, research summaries, and technical documentation', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S4: SKILL BUILDING MOMENTUM (some may already exist)
-- =====================================================

-- coding_proficiency: Proficiency and interest in programming
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('coding_proficiency', 'academic', 'Proficiency and interest in programming, computational chemistry, and software tools for chemistry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- self_learning_activity: Level of self-directed learning activity
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('self_learning_activity', 'academic', 'Level of self-directed learning activity, including online courses, tutorials, and independent skill building', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- portfolio_building: Engagement in building a portfolio of work
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('portfolio_building', 'academic', 'Engagement in building a portfolio of work, projects, and achievements for career advancement', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- internship_pursuit: Interest and activity in pursuing internships
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('internship_pursuit', 'academic', 'Interest and activity in pursuing internships, industrial training, and practical work experience', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- skill_investment_level: Level of investment in skill development
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('skill_investment_level', 'academic', 'Level of investment in skill development, including time, effort, and resources dedicated to learning new skills', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- tech_pivot_readiness: Readiness to pivot to technology/data science careers
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('tech_pivot_readiness', 'psychological', 'Readiness and openness to pivot to technology, data science, or computational chemistry careers', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S5: TRAJECTORY CALIBRATION
-- =====================================================

-- academic_disengagement: Level of disengagement from academic work
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('academic_disengagement', 'psychological', 'Level of disengagement from academic work, lack of motivation, and reduced interest in coursework', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- pivot_consideration: Consideration of pivoting away from chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('pivot_consideration', 'psychological', 'Consideration of pivoting away from chemistry to other fields or career paths', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- career_uncertainty: Uncertainty about career path and direction
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('career_uncertainty', 'psychological', 'Uncertainty about career path, direction, and future plans in chemistry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- chemistry_commitment: Commitment level to pursuing chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('chemistry_commitment', 'psychological', 'Commitment level to pursuing chemistry as a career and field of study', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- performance_satisfaction: Satisfaction with academic performance
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('performance_satisfaction', 'psychological', 'Satisfaction with academic performance and progress in chemistry studies', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S6: COMPETITIVE POSITIONING
-- =====================================================

-- exam_preparation_intensity: Intensity of competitive exam preparation
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('exam_preparation_intensity', 'academic', 'Intensity and seriousness of competitive exam preparation (GATE, CSIR-NET, IIT-JAM, etc.)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- competitive_readiness: Readiness for competitive exams and top-tier programs
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('competitive_readiness', 'academic', 'Readiness for competitive exams and admission to top-tier M.Sc/M.Tech/PhD programs', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- top_tier_confidence: Confidence in ability to get into top-tier programs
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('top_tier_confidence', 'psychological', 'Confidence in ability to get into top-tier programs, competitive exams, and prestigious institutions', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- strategic_planning: Level of strategic planning for career and education
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('strategic_planning', 'psychological', 'Level of strategic planning for career and education, including exam preparation, skill building, and goal setting', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- stress_resilience: Resilience to stress and pressure
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('stress_resilience', 'psychological', 'Resilience to stress, pressure, and challenges in academic and competitive environments', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S7: FINANCIAL & TIME PRESSURE (some may already exist)
-- =====================================================

-- financial_pressure: Level of financial pressure and constraints
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('financial_pressure', 'financial', 'Level of financial pressure and constraints affecting educational and career decisions', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- family_job_expectation: Family expectation to get a job quickly
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('family_job_expectation', 'financial', 'Family expectation to get a job quickly after graduation, rather than pursuing higher education', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- stipend_acceptance: Willingness to accept PhD stipend for higher education
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('stipend_acceptance', 'financial', 'Willingness to accept PhD stipend or fellowship for higher education, rather than requiring full financial support', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- loan_burden: Concern about taking education loans
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('loan_burden', 'financial', 'Concern and burden associated with taking education loans for higher education', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- financial_independence_urgency: Urgency to achieve financial independence
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('financial_independence_urgency', 'financial', 'Urgency to achieve financial independence and start earning, affecting career and education decisions', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- S8: RESILIENCE & ADAPTATION
-- =====================================================

-- comparison_anxiety: Anxiety from comparing oneself to peers
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('comparison_anxiety', 'psychological', 'Anxiety and stress from comparing oneself to peers, classmates, and others in the field', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- pivot_openness: Openness to pivoting and changing direction
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('pivot_openness', 'psychological', 'Openness to pivoting, changing direction, and exploring alternative career paths', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- long_term_patience: Patience for long-term goals and delayed gratification
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('long_term_patience', 'psychological', 'Patience for long-term goals, delayed gratification, and extended educational paths (PhD, research careers)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT signal_name, domain FROM signal_definitions 
-- WHERE signal_name IN (
--   'organic_chemistry_affinity', 'inorganic_chemistry_affinity', 'physical_chemistry_affinity',
--   'analytical_chemistry_affinity', 'industrial_orientation', 'specialization_clarity',
--   'analytical_thinking_chemistry', 'synthesis_planning', 'spectroscopic_interpretation',
--   'industrial_application_awareness', 'research_engagement', 'project_enthusiasm',
--   'professor_interaction', 'question_formulation', 'scientific_writing_affinity',
--   'coding_proficiency', 'self_learning_activity', 'portfolio_building',
--   'internship_pursuit', 'skill_investment_level', 'tech_pivot_readiness',
--   'academic_disengagement', 'pivot_consideration', 'career_uncertainty',
--   'chemistry_commitment', 'performance_satisfaction', 'exam_preparation_intensity',
--   'competitive_readiness', 'top_tier_confidence', 'strategic_planning',
--   'stress_resilience', 'financial_pressure', 'family_job_expectation',
--   'stipend_acceptance', 'loan_burden', 'financial_independence_urgency',
--   'comparison_anxiety', 'pivot_openness', 'long_term_patience'
-- )
-- ORDER BY signal_name;
-- =====================================================

-- =====================================================
-- MIGRATION 085 COMPLETE
-- =====================================================

