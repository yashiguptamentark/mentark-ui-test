-- =====================================================
-- MIGRATION 070: Add B.Sc. Mathematics Signals
-- Adds new signals required for the B.Sc. Mathematics stream (Years 1-3)
-- =====================================================
-- Signals (domains):
-- - academic: logic_first_reasoning, symbolic_decomposition, conceptual_derivation_focus,
--   structural_thinking_entry, stepwise_proof_processing, proof_endurance, axiomatic_reasoning_strength,
--   abstraction_tolerance_depth, complexity_navigation, mathematical_synthesis_orientation,
--   advanced_abstraction_endurance
-- - psychological: example_scaffold_dependence, alternative_path_seeking, practice_driven_confidence,
--   procedural_computation_focus, example_supported_abstraction, definition_management_load
-- =====================================================

-- Academic signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
-- Year 1 signals
('logic_first_reasoning', 'academic', 'Preference for understanding logical ideas before examples or formulas', 1, FALSE),
('symbolic_decomposition', 'academic', 'Ability to rewrite dense mathematical notation in simpler logical form', 1, FALSE),
('conceptual_derivation_focus', 'academic', 'Focus on understanding why mathematical methods work, not just how', 1, FALSE),
('structural_thinking_entry', 'academic', 'Ability to see how mathematical concepts relate structurally', 1, FALSE),
('stepwise_proof_processing', 'academic', 'Ability to go through each logical step of a proof slowly and methodically', 1, FALSE),
-- Year 2 signals
('proof_endurance', 'academic', 'Ability to sustain logical focus when working on long proofs', 1, FALSE),
('axiomatic_reasoning_strength', 'academic', 'Understanding how axioms interact in abstract algebra', 1, FALSE),
('abstraction_tolerance_depth', 'academic', 'Tolerance for high levels of abstraction in real analysis', 1, FALSE),
('complexity_navigation', 'academic', 'Ability to manage complexity in mathematical structures', 1, FALSE),
-- Year 3 signals
('mathematical_synthesis_orientation', 'academic', 'Ability to integrate ideas conceptually when multiple mathematical areas intersect', 1, FALSE),
('advanced_abstraction_endurance', 'academic', 'Ability to sustain abstraction over time when studying advanced topics', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Psychological signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
-- Year 1 signals
('example_scaffold_dependence', 'psychological', 'Learning style that relies on seeing solved examples before understanding', 1, FALSE),
('alternative_path_seeking', 'psychological', 'Tendency to look for simpler explanations when initial understanding fails', 1, FALSE),
('practice_driven_confidence', 'psychological', 'Confidence built through practicing many problems', 1, FALSE),
('procedural_computation_focus', 'psychological', 'Focus on solving numerical examples rather than structural understanding', 1, FALSE),
-- Year 2 signals
('example_supported_abstraction', 'psychological', 'Using examples to support understanding of abstract concepts', 1, FALSE),
-- Year 3 signals
('definition_management_load', 'psychological', 'Strain from managing multiple definitions in advanced topics', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Hidden/negative signals (for inverse weighting)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('formula_reliance', 'psychological', 'Over-reliance on memorizing formulas without understanding logic', 1, FALSE),
('delayed_engagement', 'psychological', 'Tendency to postpone studying until later', 1, FALSE),
('proof_self_doubt', 'psychological', 'Self-doubt about ability when facing proofs', 1, FALSE),
('proof_avoidance', 'psychological', 'Avoiding proofs by skipping them for later', 1, FALSE),
('notation_example_dependency', 'psychological', 'Dependence on examples to understand notation', 1, FALSE),
('notation_overwhelm', 'psychological', 'Feeling mentally overloaded by dense notation', 1, FALSE),
('surface_symbol_learning', 'psychological', 'Memorizing symbols without clarity of meaning', 1, FALSE),
('formula_memory_strategy', 'psychological', 'Learning strategy focused on memorizing formulas', 1, FALSE),
('exam_oriented_revision', 'psychological', 'Revision driven primarily by exam preparation', 1, FALSE),
('method_recall_dependence', 'psychological', 'Dependence on recalling methods rather than understanding', 1, FALSE),
('model_following_preference', 'psychological', 'Preference for following solved models strictly', 1, FALSE),
('cognitive_fatigue_response', 'psychological', 'Response of mental fatigue when facing complexity', 1, FALSE),
('motivation_drop_pattern', 'psychological', 'Pattern of losing motivation during difficult work', 1, FALSE),
('definition_dependency', 'psychological', 'Over-dependence on memorizing definitions', 1, FALSE),
('revision_based_confidence', 'psychological', 'Confidence built through repeated revision', 1, FALSE),
('definition_load_pressure', 'psychological', 'Pressure from retaining multiple definitions', 1, FALSE),
('time_stress_sensitivity', 'psychological', 'High sensitivity to time pressure affecting performance', 1, FALSE),
('attention_drift', 'psychological', 'Loss of focus during complex work', 1, FALSE),
('single_domain_preference', 'psychological', 'Preference for focusing on one area at a time', 1, FALSE),
('integration_overwhelm', 'psychological', 'Feeling mentally overwhelmed when integrating multiple areas', 1, FALSE),
('synthesis_avoidance', 'psychological', 'Avoiding deep synthesis of mathematical concepts', 1, FALSE),
('attention_fatigue', 'psychological', 'Fatigue in maintaining attention during advanced study', 1, FALSE),
('final_year_burnout_signal', 'psychological', 'Signal of burnout in final year of study', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Verification (optional)
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'logic_first_reasoning', 'symbolic_decomposition', 'conceptual_derivation_focus',
--   'structural_thinking_entry', 'stepwise_proof_processing', 'proof_endurance',
--   'axiomatic_reasoning_strength', 'abstraction_tolerance_depth', 'complexity_navigation',
--   'mathematical_synthesis_orientation', 'advanced_abstraction_endurance', 'example_scaffold_dependence',
--   'alternative_path_seeking', 'practice_driven_confidence', 'procedural_computation_focus',
--   'example_supported_abstraction', 'definition_management_load'
-- )
-- ORDER BY signal_name;

