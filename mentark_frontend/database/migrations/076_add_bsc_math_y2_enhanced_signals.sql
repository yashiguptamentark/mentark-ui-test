-- =====================================================
-- MIGRATION 076: Add B.Sc. Mathematics Year 2 Enhanced Signals
-- Adds 45+ context-aware signals for Year 2 analytics
-- Focus: Specialization Discovery, Research Readiness, Computational Skills,
--        Competitive Positioning, Financial Planning
-- =====================================================

-- =====================================================
-- GROUP 1: SPECIALIZATION DISCOVERY SIGNALS (12 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
-- Pure vs Applied
('pure_math_affinity', 'academic', 'Interest in pure mathematics - proofs, structures, abstract beauty', 1, FALSE),
('applied_math_affinity', 'academic', 'Interest in applied mathematics - solving real-world problems', 1, FALSE),
('computational_math_interest', 'academic', 'Interest in computational mathematics - algorithms, numerical methods', 1, FALSE),
('statistics_data_science_orientation', 'academic', 'Orientation towards statistics and data science - modeling and analysis', 1, FALSE),

-- Branch Affinities
('abstract_algebra_affinity', 'academic', 'Interest in abstract algebra - groups, rings, fields', 1, FALSE),
('real_analysis_affinity', 'academic', 'Interest in real analysis - limits, continuity, differentiation', 1, FALSE),
('complex_analysis_affinity', 'academic', 'Interest in complex analysis - complex functions, residues', 1, FALSE),
('linear_algebra_affinity', 'academic', 'Interest in linear algebra - vector spaces, transformations', 1, FALSE),
('topology_affinity', 'academic', 'Interest in topology - spaces, continuity, compactness', 1, FALSE),

-- Career Orientation
('research_orientation', 'academic', 'Orientation towards research career - proving new theorems', 1, FALSE),
('industry_orientation', 'academic', 'Orientation towards industry career - solving industry problems', 1, FALSE),
('teaching_interest', 'academic', 'Interest in teaching mathematics career', 1, FALSE),
('software_development_interest', 'academic', 'Interest in software development for mathematics', 1, FALSE),
('data_science_orientation', 'academic', 'Orientation towards data science and machine learning', 1, FALSE),

-- Interdisciplinary
('physics_interdisciplinary', 'academic', 'Interest in mathematical physics - quantum mechanics, etc.', 1, FALSE),
('cs_interdisciplinary', 'academic', 'Interest in computer science applications - algorithms, complexity', 1, FALSE),
('economics_interdisciplinary', 'academic', 'Interest in mathematical economics - game theory, etc.', 1, FALSE),
('biology_interdisciplinary', 'academic', 'Interest in mathematical biology - modeling, etc.', 1, FALSE),
('finance_interdisciplinary', 'academic', 'Interest in quantitative finance - risk modeling, etc.', 1, FALSE),
('pure_math_commitment', 'academic', 'Commitment to pure mathematics only - no interest in combining fields', 1, FALSE),

-- Clarity
('specialization_clarity', 'academic', 'Clarity about which subfield of mathematics to pursue', 1, FALSE),
('career_uncertainty', 'psychological', 'Uncertainty about career direction (reverse indicator)', 1, FALSE),
('math_commitment', 'academic', 'Commitment to mathematics career', 1, FALSE)

ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- GROUP 2: RESEARCH & ACADEMIC PATH SIGNALS (8 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('research_engagement', 'academic', 'Engagement with research papers and academic literature', 1, FALSE),
('academic_literacy', 'academic', 'Ability to read and understand academic papers', 1, FALSE),
('research_readiness', 'academic', 'Readiness for research work and independent exploration', 1, FALSE),
('project_enthusiasm', 'academic', 'Enthusiasm for project work and independent research', 1, FALSE),
('independent_work_capacity', 'academic', 'Capacity for independent mathematical work', 1, FALSE),
('research_initiative', 'academic', 'Initiative in seeking research opportunities', 1, FALSE),
('professor_interaction', 'academic', 'Frequency and quality of interactions with professors', 1, FALSE),
('mentorship_seeking', 'academic', 'Proactiveness in seeking mentorship from professors', 1, FALSE),
('academic_confidence', 'psychological', 'Confidence in academic settings and approaching professors', 1, FALSE),
('masters_intention', 'academic', 'Intention to pursue M.Sc in Mathematics', 1, FALSE),
('research_career_readiness', 'academic', 'Readiness for research career path', 1, FALSE),
('academic_path_commitment', 'academic', 'Commitment to academic path vs industry path', 1, FALSE),
('research_question_formulation', 'academic', 'Ability to formulate research questions and identify gaps', 1, FALSE),
('scientific_writing_affinity', 'academic', 'Affinity for scientific writing and documentation', 1, FALSE)

ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- GROUP 3: SKILLS & COMPUTATIONAL READINESS SIGNALS (10 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('coding_proficiency', 'academic', 'Current coding proficiency level (Python, MATLAB, R, etc.)', 1, FALSE),
('computational_readiness', 'academic', 'Readiness for computational work and programming', 1, FALSE),
('tech_skill_building', 'academic', 'Momentum in building technical skills', 1, FALSE),
('matlab_proficiency', 'academic', 'Proficiency with MATLAB software', 1, FALSE),
('python_proficiency', 'academic', 'Proficiency with Python (NumPy, SciPy)', 1, FALSE),
('mathematica_proficiency', 'academic', 'Proficiency with Mathematica software', 1, FALSE),
('r_proficiency', 'academic', 'Proficiency with R statistical software', 1, FALSE),
('latex_proficiency', 'academic', 'Proficiency with LaTeX typesetting', 1, FALSE),
('computational_tool_awareness', 'academic', 'Awareness of computational tools and software', 1, FALSE),
('self_learning_activity', 'academic', 'Activity level in self-directed learning (online courses, etc.)', 1, FALSE),
('skill_building_momentum', 'academic', 'Momentum in skill building and learning new tools', 1, FALSE),
('autonomous_learning', 'academic', 'Capacity for autonomous learning and self-directed study', 1, FALSE),
('portfolio_building', 'academic', 'Efforts in building project portfolio beyond academics', 1, FALSE),
('project_initiative', 'academic', 'Initiative in personal projects and portfolio development', 1, FALSE),
('practical_application_readiness', 'academic', 'Readiness for practical applications of mathematics', 1, FALSE),
('skill_investment_level', 'academic', 'Time and effort invested in skill development', 1, FALSE)

ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- GROUP 4: COMPETITIVE POSITIONING SIGNALS (6 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('exam_preparation_intensity', 'academic', 'Intensity of preparation for JAM/NET/GATE exams', 1, FALSE),
('competitive_readiness', 'academic', 'Overall readiness for competitive exams (mock test performance)', 1, FALSE),
('academic_path_seriousness', 'academic', 'Seriousness about pursuing academic path through competitive exams', 1, FALSE),
('exam_performance', 'academic', 'Performance in mock tests for competitive exams', 1, FALSE),
('top_tier_confidence', 'academic', 'Confidence in securing admission to top-tier institutes (IIT/IISER)', 1, FALSE),
('stress_resilience', 'psychological', 'Resilience to competition-induced stress', 1, FALSE),
('competition_anxiety', 'psychological', 'Anxiety from competitive environment and peer comparison (reverse indicator)', 1, FALSE),
('peer_comparison_handling', 'psychological', 'Ability to handle peer comparison and competitive pressure', 1, FALSE),
('strategic_planning', 'academic', 'Strategic planning and backup options for competitive exams', 1, FALSE)

ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- GROUP 5: FINANCIAL & CAREER TIMELINE SIGNALS (8 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('financial_pressure_y2', 'psychological', 'Financial pressure to start earning money (Year 2 context)', 1, FALSE),
('earnings_urgency', 'psychological', 'Urgency to start earning money after graduation', 1, FALSE),
('family_financial_support', 'psychological', 'Family financial support available for higher studies', 1, FALSE),
('family_job_expectation', 'psychological', 'Family expectation to get a job vs pursue higher studies (reverse indicator)', 1, FALSE),
('family_education_support', 'psychological', 'Family support for higher education (M.Sc/PhD)', 1, FALSE),
('family_pressure', 'psychological', 'Family pressure regarding career choices (reverse indicator)', 1, FALSE),
('stipend_acceptance', 'psychological', 'Acceptance of low stipend (₹30-40k/month) for M.Sc/PhD', 1, FALSE),
('financial_independence_urgency', 'psychological', 'Urgency to achieve financial independence', 1, FALSE),
('research_career_commitment', 'academic', 'Commitment to research career despite financial constraints', 1, FALSE),
('career_timeline_patience', 'psychological', 'Patience for long-term career development vs quick returns', 1, FALSE),
('long_term_career_commitment', 'academic', 'Commitment to long-term career path in mathematics', 1, FALSE),
('quick_return_preference', 'psychological', 'Preference for quick financial returns over long-term career (reverse indicator)', 1, FALSE),
('loan_burden', 'psychological', 'Education loan burden requiring repayment', 1, FALSE),
('masters_vs_job_preference', 'academic', 'Preference for M.Sc admission vs immediate job offer', 1, FALSE)

ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- VERIFICATION QUERY (Optional)
-- =====================================================
-- Uncomment to verify all signals were inserted:
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'pure_math_affinity', 'applied_math_affinity', 'computational_math_interest',
--   'abstract_algebra_affinity', 'research_engagement', 'coding_proficiency',
--   'exam_preparation_intensity', 'financial_pressure_y2', 'stipend_acceptance'
-- )
-- ORDER BY signal_name;

-- =====================================================
-- MIGRATION COMPLETE
-- Total: 50+ new context-aware signals for Year 2
-- Groups: Specialization (12), Research (8), Skills (10), Competitive (6), Financial (8)
-- =====================================================

