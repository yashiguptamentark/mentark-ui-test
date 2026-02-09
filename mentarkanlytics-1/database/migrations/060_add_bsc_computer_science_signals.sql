-- =====================================================
-- MIGRATION 060: Add B.Sc. Computer Science Signals
-- Adds new signals required for the B.Sc. CS stream (Years 1-3)
-- =====================================================
-- Signals (domains):
-- - academic: logic_first_orientation, algorithmic_reasoning_entry, abstraction_decomposition,
--   math_to_computation_linking, systematic_debugging, problem_structuring_strength,
--   data_structure_reasoning, systems_interaction_thinking, advanced_systems_thinking,
--   complexity_navigation, incremental_problem_solving
-- - psychological: example_dependent_learning, trial_error_preference, analogy_based_understanding,
--   procedural_following, practice_dependence, pattern_lookup_dependency, comfort_based_choice,
--   execution_endurance
-- =====================================================

-- Academic signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
-- Year 1 signals
('logic_first_orientation', 'academic', 'Preference for understanding logic before syntax or examples', 1, FALSE),
('algorithmic_reasoning_entry', 'academic', 'Ability to reason about why algorithms work, not just how', 1, FALSE),
('abstraction_decomposition', 'academic', 'Ability to break abstract concepts into smaller, understandable parts', 1, FALSE),
('math_to_computation_linking', 'academic', 'Ability to connect mathematical concepts to computing applications', 1, FALSE),
('systematic_debugging', 'academic', 'Methodical approach to finding and fixing code errors', 1, FALSE),
-- Year 2 signals
('problem_structuring_strength', 'academic', 'Ability to identify core problems and constraints before solving', 1, FALSE),
('data_structure_reasoning', 'academic', 'Ability to choose data structures based on efficiency and use-case', 1, FALSE),
('systems_interaction_thinking', 'academic', 'Understanding how system components interact and affect each other', 1, FALSE),
-- Year 3 signals
('advanced_systems_thinking', 'academic', 'Deep analysis of complex system interactions and behaviors', 1, FALSE),
('complexity_navigation', 'academic', 'Ability to manage and navigate complex problem spaces', 1, FALSE),
('incremental_problem_solving', 'academic', 'Approach of solving problems through small, iterative adjustments', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Psychological signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
-- Year 1 signals
('example_dependent_learning', 'psychological', 'Learning style that relies heavily on seeing worked examples', 1, FALSE),
('trial_error_preference', 'psychological', 'Preference for trying different approaches rather than systematic analysis', 1, FALSE),
('analogy_based_understanding', 'psychological', 'Using real-world analogies to understand abstract concepts', 1, FALSE),
('procedural_following', 'psychological', 'Comfort with following step-by-step procedures', 1, FALSE),
('practice_dependence', 'psychological', 'Learning through repeated practice rather than conceptual understanding', 1, FALSE),
-- Year 2 signals
('pattern_lookup_dependency', 'psychological', 'Tendency to search for similar solved problems rather than structuring from scratch', 1, FALSE),
('comfort_based_choice', 'psychological', 'Choosing solutions based on familiarity rather than optimal fit', 1, FALSE),
-- Year 3 signals
('execution_endurance', 'psychological', 'Ability to maintain consistency across long-term projects', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Hidden/negative signals (for inverse weighting)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('syntax_reliance', 'psychological', 'Over-reliance on memorizing syntax without understanding logic', 1, FALSE),
('avoidant_engagement', 'psychological', 'Tendency to delay engagement with new concepts', 1, FALSE),
('debugging_anxiety', 'psychological', 'Anxiety when facing code errors or debugging tasks', 1, FALSE),
('task_avoidance', 'psychological', 'Avoiding difficult tasks rather than addressing them', 1, FALSE),
('self_doubt_activation', 'psychological', 'Self-doubt triggered by abstract or difficult concepts', 1, FALSE),
('surface_learning_pattern', 'psychological', 'Learning pattern focused on memorization without deep understanding', 1, FALSE),
('rote_algorithm_learning', 'psychological', 'Memorizing algorithm steps without understanding reasoning', 1, FALSE),
('definition_reliance', 'psychological', 'Over-reliance on memorizing definitions without application', 1, FALSE),
('assessment_driven_learning', 'psychological', 'Learning driven primarily by exam preparation', 1, FALSE),
('cognitive_overload_response', 'psychological', 'Response of feeling mentally overloaded when facing complexity', 1, FALSE),
('decision_delay_pattern', 'psychological', 'Pattern of delaying decisions when facing uncertainty', 1, FALSE),
('component_memorisation', 'psychological', 'Memorizing system components without understanding interactions', 1, FALSE),
('visual_dependency', 'psychological', 'Over-dependence on visual aids for understanding', 1, FALSE),
('exam_centric_focus', 'psychological', 'Focus primarily on exam performance rather than understanding', 1, FALSE),
('implementation_bias', 'psychological', 'Bias toward easier implementation over optimal solution', 1, FALSE),
('recency_dependence', 'psychological', 'Choosing solutions based on what was recently taught', 1, FALSE),
('time_pressure_sensitivity', 'psychological', 'High sensitivity to time pressure affecting performance', 1, FALSE),
('motivation_drift', 'psychological', 'Loss of motivation over time in long-term projects', 1, FALSE),
('systems_overwhelm', 'psychological', 'Feeling overwhelmed by system complexity', 1, FALSE),
('avoidant_debugging', 'psychological', 'Avoiding deep debugging of complex system issues', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Verification (optional)
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'logic_first_orientation', 'algorithmic_reasoning_entry', 'abstraction_decomposition',
--   'math_to_computation_linking', 'systematic_debugging', 'problem_structuring_strength',
--   'data_structure_reasoning', 'systems_interaction_thinking', 'advanced_systems_thinking',
--   'complexity_navigation', 'incremental_problem_solving', 'example_dependent_learning',
--   'trial_error_preference', 'analogy_based_understanding', 'procedural_following',
--   'practice_dependence', 'pattern_lookup_dependency', 'comfort_based_choice', 'execution_endurance'
-- )
-- ORDER BY signal_name;

