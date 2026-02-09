-- =====================================================
-- MIGRATION 065: Add B.Sc. Biotechnology / Life Sciences Signals
-- Adds new signals required for the B.Sc. Biotechnology stream (Years 1-3)
-- =====================================================
-- Signals (domains):
-- - academic: lab_literacy_entry, biological_process_entry, systems_thinking_entry,
--   experimental_reasoning, research_reasoning_readiness, biological_synthesis_capability
-- - psychological: (reuse existing signals)
-- =====================================================

-- Academic signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
-- Year 1 signals
('lab_literacy_entry', 'academic', 'Foundational ability to read, interpret, and follow laboratory procedures and observations', 1, FALSE),
('biological_process_entry', 'academic', 'Entry-level understanding of biological processes, pathways, and their interconnections', 1, FALSE),
-- Year 2 signals
('systems_thinking_entry', 'academic', 'Ability to understand biological systems and trace interactions between components', 1, FALSE),
('experimental_reasoning', 'academic', 'Ability to reason about experimental design, results interpretation, and troubleshooting', 1, FALSE),
-- Year 3 signals
('research_reasoning_readiness', 'academic', 'Readiness to engage with research literature, design experiments, and interpret complex findings', 1, FALSE),
('biological_synthesis_capability', 'academic', 'Ability to synthesize multiple biological concepts, findings, and systems into coherent understanding', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Note: Most signals are reused from existing definitions (conceptual_integration, abstraction_tolerance,
-- theory_application_ability, comparative_reasoning, learning_stability, effort_sustainability,
-- stress_reactivity, ambiguity_tolerance, pressure_distortion_index, intellectual_endurance,
-- decision_containment, avoidance_pattern, identity_coherence, etc.)

-- Verification (optional)
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'lab_literacy_entry', 'biological_process_entry', 'systems_thinking_entry',
--   'experimental_reasoning', 'research_reasoning_readiness', 'biological_synthesis_capability'
-- )
-- ORDER BY signal_name;

