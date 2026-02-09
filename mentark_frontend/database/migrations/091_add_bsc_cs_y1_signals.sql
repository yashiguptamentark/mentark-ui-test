-- =====================================================
-- MIGRATION 091: Add B.Sc. Computer Science Year 1 Signals
-- Adds comprehensive signal definitions for B.Sc. CS Year 1
-- =====================================================
-- 
-- This migration adds 70+ signals for Year 1 Computer Science students
-- Signals cover: Identity, Computational Foundation, Learning Style, Career Awareness, Financial Reality
-- =====================================================

-- =====================================================
-- SECTION 1: IDENTITY & CHOICE SIGNALS
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('bsc_cs_y1_choice_clarity', 'Self-Perception', 'How clear was their decision to choose computer science', 1, FALSE),
('bsc_cs_y1_intrinsic_interest', 'Motivation', 'Genuine curiosity in computing vs external pressure', 1, FALSE),
('bsc_cs_y1_career_awareness_entry', 'Motivation', 'Did they know CS career paths when choosing?', 1, FALSE),
('bsc_cs_y1_identity_coherence', 'Self-Perception', 'Consistency in self-perception and academic choice', 1, FALSE),
('bsc_cs_y1_engineering_backup', 'Decision / Risk', 'Was CS chosen after attempting/considering Engineering?', 1, FALSE),

-- =====================================================
-- SECTION 2: COMPUTATIONAL FOUNDATION SIGNALS
-- =====================================================

('bsc_cs_y1_logic_orientation', 'academic', 'Preference for understanding logic before syntax or examples', 1, FALSE),
('bsc_cs_y1_algorithmic_reasoning_entry', 'academic', 'Ability to reason about why algorithms work, not just how', 1, FALSE),
('bsc_cs_y1_abstraction_decomposition', 'academic', 'Ability to break abstract concepts into smaller, understandable parts', 1, FALSE),
('bsc_cs_y1_math_to_computation_linking', 'academic', 'Ability to connect mathematical concepts to computing applications', 1, FALSE),
('bsc_cs_y1_systematic_debugging', 'academic', 'Methodical approach to finding and fixing code errors', 1, FALSE),
('bsc_cs_y1_problem_structuring_entry', 'academic', 'Ability to structure problems before solving', 1, FALSE),
('bsc_cs_y1_systems_thinking_entry', 'academic', 'Understanding how system components interact', 1, FALSE),
('bsc_cs_y1_code_organization_thinking', 'academic', 'Ability to organize code logically and modularly', 1, FALSE),
('bsc_cs_y1_data_structure_comprehension', 'academic', 'Understanding of data structures and their use cases', 1, FALSE),
('bsc_cs_y1_recursion_understanding', 'academic', 'Understanding of recursive thinking and implementation', 1, FALSE),
('bsc_cs_y1_oop_comprehension', 'academic', 'Understanding of object-oriented programming concepts', 1, FALSE),

-- =====================================================
-- SECTION 3: LEARNING STYLE & COGNITIVE SIGNALS
-- =====================================================

('bsc_cs_y1_example_dependent_learning', 'psychological', 'Learning style that relies heavily on seeing worked examples', 1, FALSE),
('bsc_cs_y1_trial_error_preference', 'psychological', 'Preference for trying different approaches rather than systematic analysis', 1, FALSE),
('bsc_cs_y1_analogy_based_understanding', 'psychological', 'Using real-world analogies to understand abstract concepts', 1, FALSE),
('bsc_cs_y1_procedural_following', 'psychological', 'Comfort with following step-by-step procedures', 1, FALSE),
('bsc_cs_y1_practice_dependence', 'psychological', 'Learning through repeated practice rather than conceptual understanding', 1, FALSE),
('bsc_cs_y1_conceptual_learning', 'psychological', 'Prefers understanding concepts before implementation', 1, FALSE),
('bsc_cs_y1_visual_learning', 'psychological', 'Learns best with visual aids, diagrams, and flowcharts', 1, FALSE),
('bsc_cs_y1_syntax_processing_approach', 'psychological', 'How syntax and language details are processed', 1, FALSE),
('bsc_cs_y1_documentation_reading_preference', 'psychological', 'Preference for reading documentation vs examples', 1, FALSE),
('bsc_cs_y1_experimental_learning', 'psychological', 'Learning through hands-on coding and experimentation', 1, FALSE),

-- =====================================================
-- SECTION 4: PERSISTENCE & RESILIENCE SIGNALS
-- =====================================================

('bsc_cs_y1_problem_persistence', 'psychological', 'Willingness to persist with difficult programming problems', 1, FALSE),
('bsc_cs_y1_confusion_tolerance', 'psychological', 'Ability to tolerate confusion while learning programming', 1, FALSE),
('bsc_cs_y1_debugging_resilience', 'psychological', 'Resilience when debugging takes longer than expected', 1, FALSE),
('bsc_cs_y1_learning_patience', 'psychological', 'Patience with gradual learning process in programming', 1, FALSE),
('bsc_cs_y1_overwhelm_management', 'psychological', 'Ability to manage feeling overwhelmed by complexity', 1, FALSE),
('bsc_cs_y1_error_recovery', 'psychological', 'Ability to recover from errors and setbacks', 1, FALSE),
('bsc_cs_y1_intellectual_endurance', 'psychological', 'Mental stamina for complex computational thinking', 1, FALSE),
('bsc_cs_y1_assignment_planning', 'psychological', 'Ability to plan and organize multiple assignments', 1, FALSE),

-- =====================================================
-- SECTION 5: CAREER ORIENTATION SIGNALS
-- =====================================================

('bsc_cs_y1_research_interest', 'Motivation', 'Interest in computer science research and academia', 1, FALSE),
('bsc_cs_y1_industry_interest', 'Motivation', 'Interest in software engineering and industry work', 1, FALSE),
('bsc_cs_y1_software_engineering_interest', 'Motivation', 'Interest in software development and engineering', 1, FALSE),
('bsc_cs_y1_data_science_interest', 'Motivation', 'Interest in data science and machine learning', 1, FALSE),
('bsc_cs_y1_web_dev_interest', 'Motivation', 'Interest in web development (frontend/backend)', 1, FALSE),
('bsc_cs_y1_teaching_interest', 'Motivation', 'Interest in teaching and education', 1, FALSE),
('bsc_cs_y1_startup_interest', 'Motivation', 'Interest in startup culture and entrepreneurship', 1, FALSE),
('bsc_cs_y1_research_vs_industry_clarity', 'Motivation', 'Clarity on research vs industry career preference', 1, FALSE),
('bsc_cs_y1_higher_studies_interest', 'Motivation', 'Interest in pursuing M.Sc, M.Tech, or PhD', 1, FALSE),
('bsc_cs_y1_self_learning_activity', 'Motivation', 'Proactivity in learning technologies outside coursework', 1, FALSE),
('bsc_cs_y1_career_optimism', 'Motivation', 'Optimism about future career prospects in CS', 1, FALSE),

-- =====================================================
-- SECTION 6: FINANCIAL & PRACTICAL SIGNALS
-- =====================================================

('bsc_cs_y1_financial_pressure', 'Decision / Risk', 'Level of financial pressure affecting career decisions', 1, FALSE),
('bsc_cs_y1_financial_planning', 'Decision / Risk', 'Ability to plan for academic and career expenses', 1, FALSE),
('bsc_cs_y1_resource_access', 'Decision / Risk', 'Access to computer and internet for coding practice', 1, FALSE),
('bsc_cs_y1_geographic_flexibility', 'Decision / Risk', 'Flexibility to relocate for work or higher studies', 1, FALSE),
('bsc_cs_y1_family_support', 'Decision / Risk', 'Family support for CS studies and career choices', 1, FALSE),
('bsc_cs_y1_opportunity_accessibility', 'Decision / Risk', 'Access to opportunities and resources for growth', 1, FALSE),

-- =====================================================
-- SECTION 7: CONFIDENCE & SELF-PERCEPTION SIGNALS
-- =====================================================

('bsc_cs_y1_academic_confidence', 'psychological', 'Confidence in academic abilities in CS', 1, FALSE),
('bsc_cs_y1_programming_confidence', 'psychological', 'Confidence in programming skills', 1, FALSE),
('bsc_cs_y1_confidence_stability', 'psychological', 'Stability of confidence across different situations', 1, FALSE),
('bsc_cs_y1_peer_comparison_impact', 'psychological', 'How peer comparison affects self-perception', 1, FALSE),
('bsc_cs_y1_imposter_syndrome_awareness', 'psychological', 'Awareness and management of imposter syndrome', 1, FALSE),
('bsc_cs_y1_learning_from_peers', 'psychological', 'Ability to learn from peers without feeling discouraged', 1, FALSE),

-- =====================================================
-- SECTION 8: WORKLOAD & COMMITMENT SIGNALS
-- =====================================================

('bsc_cs_y1_commitment_energy_response', 'psychological', 'Energy level response to programming commitments', 1, FALSE),
('bsc_cs_y1_project_planning', 'psychological', 'Ability to plan and organize programming projects', 1, FALSE),
('bsc_cs_y1_long_session_tolerance', 'psychological', 'Tolerance for long coding sessions', 1, FALSE),
('bsc_cs_y1_workload_management', 'psychological', 'Ability to manage workload and deadlines', 1, FALSE),

-- =====================================================
-- SECTION 9: HIDDEN/NEGATIVE SIGNALS (for inverse weighting)
-- =====================================================

('bsc_cs_y1_syntax_reliance', 'psychological', 'Over-reliance on memorizing syntax without understanding logic', 1, FALSE),
('bsc_cs_y1_avoidant_engagement', 'psychological', 'Tendency to delay engagement with new concepts', 1, FALSE),
('bsc_cs_y1_debugging_anxiety', 'psychological', 'Anxiety when facing code errors or debugging tasks', 1, FALSE),
('bsc_cs_y1_task_avoidance', 'psychological', 'Avoiding difficult tasks rather than addressing them', 1, FALSE),
('bsc_cs_y1_self_doubt_activation', 'psychological', 'Self-doubt triggered by abstract or difficult concepts', 1, FALSE),
('bsc_cs_y1_surface_learning_pattern', 'psychological', 'Learning pattern focused on memorization without deep understanding', 1, FALSE),
('bsc_cs_y1_rote_algorithm_learning', 'psychological', 'Memorizing algorithm steps without understanding reasoning', 1, FALSE),
('bsc_cs_y1_assessment_driven_learning', 'psychological', 'Learning driven primarily by exam preparation', 1, FALSE),
('bsc_cs_y1_cognitive_overload_response', 'psychological', 'Response of feeling mentally overloaded when facing complexity', 1, FALSE),
('bsc_cs_y1_decision_delay_pattern', 'psychological', 'Pattern of delaying decisions when facing uncertainty', 1, FALSE),
('bsc_cs_y1_exam_centric_focus', 'psychological', 'Focus primarily on exam performance rather than understanding', 1, FALSE),
('bsc_cs_y1_implementation_bias', 'psychological', 'Bias toward easier implementation over optimal solution', 1, FALSE),
('bsc_cs_y1_recency_dependence', 'psychological', 'Choosing solutions based on what was recently taught', 1, FALSE),
('bsc_cs_y1_time_pressure_sensitivity', 'psychological', 'High sensitivity to time pressure affecting performance', 1, FALSE),
('bsc_cs_y1_comparison_anxiety', 'psychological', 'Anxiety when comparing self to peers', 1, FALSE),
('bsc_cs_y1_fragmented_understanding', 'psychological', 'Understanding feels fragmented rather than systematic', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- MIGRATION 091 COMPLETE
-- =====================================================
-- B.Sc. CS Year 1 - 70+ signals added
-- Domains: identity, academic, psychological, career, financial, practical
-- =====================================================

