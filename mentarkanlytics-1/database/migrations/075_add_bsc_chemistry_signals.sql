-- =====================================================
-- MIGRATION 075: Add B.Sc. Chemistry Signals
-- Adds new signals required for the B.Sc. Chemistry stream (Years 1-3)
-- =====================================================
-- Signals (domains):
-- - academic: chemical_concept_entry, lab_safety_awareness, reaction_mechanism_understanding, 
--   stoichiometric_reasoning, analytical_thinking_chemistry, synthesis_planning, 
--   spectroscopic_interpretation, industrial_application_awareness, advanced_synthesis_reasoning,
--   research_methodology_chemistry, green_chemistry_orientation, career_specialization_readiness_chemistry
-- - psychological: Reuses existing signals from other B.Sc. streams
-- =====================================================

-- Academic signals - Year 1
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('chemical_concept_entry', 'academic', 'Core grasp of chemical bonding, periodic table trends, acid-base concepts, and fundamental chemical principles', 1, FALSE),
('lab_safety_awareness', 'academic', 'Priority given to safety protocols and proper procedures in laboratory work', 1, FALSE),
('reaction_mechanism_understanding', 'academic', 'Ability to understand and apply reaction mechanisms, redox processes, and kinetic principles', 1, FALSE),
('stoichiometric_reasoning', 'academic', 'Systematic approach to balancing equations, mole calculations, and quantitative chemical analysis', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Academic signals - Year 2
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('analytical_thinking_chemistry', 'academic', 'Ability to analyze chemical systems, interpret spectroscopic data, and reason about analytical methods', 1, FALSE),
('synthesis_planning', 'academic', 'Ability to plan multi-step organic syntheses and understand reaction sequences', 1, FALSE),
('spectroscopic_interpretation', 'academic', 'Skill in interpreting IR, NMR, UV-Vis, and mass spectrometry data for structure elucidation', 1, FALSE),
('industrial_application_awareness', 'academic', 'Understanding of how chemistry principles apply to industrial processes and real-world applications', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Academic signals - Year 3
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('advanced_synthesis_reasoning', 'academic', 'Ability to reason about complex synthetic routes, retrosynthetic analysis, and advanced reaction mechanisms', 1, FALSE),
('research_methodology_chemistry', 'academic', 'Understanding of research design, experimental planning, and data interpretation in chemistry research', 1, FALSE),
('green_chemistry_orientation', 'academic', 'Awareness and application of green chemistry principles, sustainability, and environmental considerations', 1, FALSE),
('career_specialization_readiness_chemistry', 'academic', 'Readiness to specialize in specific chemistry areas (organic, inorganic, physical, analytical, industrial)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Hidden/negative signals for Chemistry (for inverse weighting)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('chemical_concept_entry_low', 'academic', 'Weak grasp of fundamental chemical concepts and principles', 1, FALSE),
('lab_safety_awareness_low', 'academic', 'Low priority given to safety protocols in laboratory work', 1, FALSE),
('reaction_mechanism_understanding_low', 'academic', 'Difficulty understanding reaction mechanisms and chemical processes', 1, FALSE),
('stoichiometric_reasoning_low', 'academic', 'Weak ability in balancing equations and quantitative analysis', 1, FALSE),
('surface_learning_pattern', 'psychological', 'Learning pattern focused on memorization without deep understanding', 1, FALSE),
('definition_reliance', 'psychological', 'Over-reliance on memorizing definitions without application', 1, FALSE),
('delayed_engagement', 'psychological', 'Tendency to postpone studying until later', 1, FALSE),
('avoidant_engagement', 'psychological', 'Tendency to delay engagement with new concepts', 1, FALSE),
('self_doubt_activation', 'psychological', 'Self-doubt triggered by abstract or difficult concepts', 1, FALSE),
('cognitive_overload_response', 'psychological', 'Response of feeling mentally overloaded when facing complexity', 1, FALSE),
('stress_resilience_low', 'psychological', 'Low ability to maintain performance under pressure', 1, FALSE),
('procrastination_pattern', 'psychological', 'Pattern of delaying tasks and decisions', 1, FALSE),
('avoidance_pattern', 'psychological', 'Pattern of avoiding difficult tasks', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Social/Financial signals (use 'psychological' domain as they affect student psychology)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('financial_support_high', 'psychological', 'High level of family financial support for education', 1, FALSE),
('financial_independence_partial', 'psychological', 'Partial financial independence with some family support', 1, FALSE),
('financial_pressure_load', 'psychological', 'Financial pressure affecting academic and career decisions', 1, FALSE),
('financial_constraint_severe', 'psychological', 'Severe financial constraints limiting opportunities', 1, FALSE),
('family_support_career', 'psychological', 'Family support for chosen career path', 1, FALSE),
('moderate_expectations', 'psychological', 'Moderate family expectations about career', 1, FALSE),
('high_family_expectations', 'psychological', 'High family expectations creating pressure', 1, FALSE),
('career_constraint_pressure', 'psychological', 'Family pressure constraining career choices', 1, FALSE),
('social_support_strong', 'psychological', 'Strong social support network for studies', 1, FALSE),
('peer_network_good', 'psychological', 'Good peer network for group study and support', 1, FALSE),
('social_isolation', 'psychological', 'Social isolation affecting academic engagement', 1, FALSE),
('support_network_weak', 'psychological', 'Weak support network for academic pursuits', 1, FALSE),
('cultural_exposure_high', 'psychological', 'High exposure to cultural and educational opportunities', 1, FALSE),
('moderate_exposure', 'psychological', 'Moderate exposure to cultural opportunities', 1, FALSE),
('low_cultural_opportunities', 'psychological', 'Limited access to cultural and educational opportunities', 1, FALSE),
('exposure_constraint', 'psychological', 'Constraints limiting cultural exposure', 1, FALSE),
('low_financial_barrier', 'psychological', 'Low financial barriers to educational opportunities', 1, FALSE),
('managed_constraints', 'psychological', 'Financial constraints that are manageable', 1, FALSE),
('financial_barrier_medium', 'psychological', 'Medium financial barriers affecting choices', 1, FALSE),
('severe_financial_limit', 'psychological', 'Severe financial limitations restricting opportunities', 1, FALSE),
('no_work_need', 'psychological', 'No need for part-time work during studies', 1, FALSE),
('low_work_need', 'psychological', 'Low need for part-time work', 1, FALSE),
('high_work_pressure', 'psychological', 'High pressure to work part-time for financial support', 1, FALSE),
('scholarship_urgent', 'psychological', 'Urgent need for scholarships or financial aid', 1, FALSE),
('expectation_passion_match', 'psychological', 'Family expectations align with personal passion', 1, FALSE),
('moderate_mismatch', 'psychological', 'Moderate mismatch between expectations and passion', 1, FALSE),
('expectation_conflict', 'psychological', 'Conflict between family expectations and personal interests', 1, FALSE),
('severe_expectation_clash', 'psychological', 'Severe clash between family expectations and field choice', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Interests & Hobbies signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('curiosity_academic_aligned', 'psychological', 'Curiosity oriented toward academic and scientific topics', 1, FALSE),
('hobby_energy_recovery', 'psychological', 'Hobbies that provide energy recovery and engagement', 1, FALSE),
('passive_consumption', 'psychological', 'Passive consumption of media without active engagement', 1, FALSE),
('low_curiosity', 'psychological', 'Low curiosity orientation toward new topics', 1, FALSE),
('active_recovery_academic', 'psychological', 'Active recovery through academic-aligned activities', 1, FALSE),
('social_energy_source', 'psychological', 'Social activities as primary energy source', 1, FALSE),
('passive_avoidant_recovery', 'psychological', 'Passive recovery patterns that avoid engagement', 1, FALSE),
('low_energy_engagement', 'psychological', 'Low energy engagement in recovery activities', 1, FALSE),
('high_extracurricular_academic', 'psychological', 'High engagement in academic-aligned extracurricular activities', 1, FALSE),
('balanced_hobbies', 'psychological', 'Balanced mix of hobbies and interests', 1, FALSE),
('low_engagement', 'psychological', 'Low engagement in extracurricular activities', 1, FALSE),
('overloaded_no_hobbies', 'psychological', 'Overloaded with studies and no time for hobbies', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Verification (optional)
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'chemical_concept_entry', 'lab_safety_awareness', 'reaction_mechanism_understanding', 'stoichiometric_reasoning',
--   'analytical_thinking_chemistry', 'synthesis_planning', 'spectroscopic_interpretation', 'industrial_application_awareness',
--   'advanced_synthesis_reasoning', 'research_methodology_chemistry', 'green_chemistry_orientation', 'career_specialization_readiness_chemistry'
-- )
-- ORDER BY signal_name;

