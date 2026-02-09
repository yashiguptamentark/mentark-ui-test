-- =====================================================
-- MIGRATION 056: Add BCA Signals
-- Adds new signals required for the BCA stream (BCA Year 1-3)
-- =====================================================
-- Signals (domains):
-- - academic: problem_decomposition, programming_logic_entry, analytical_handling, application_reasoning, systems_thinking, execution_endurance
-- - Decision / Risk: transition_readiness (already exists for other streams; keep idempotent)
-- =====================================================

-- Academic signals
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('problem_decomposition', 'academic', 'Ability to break programming or systems problems into structured subproblems', 1, FALSE),
('programming_logic_entry', 'academic', 'Foundational grasp of programming logic and flow for beginners', 1, FALSE),
('analytical_handling', 'academic', 'Ability to choose, trace, and reason about data structures and logic flows', 1, FALSE),
('application_reasoning', 'academic', 'Ability to reason about applying concepts to practical programming/database scenarios', 1, FALSE),
('systems_thinking', 'academic', 'Ability to reason across system layers (OS, networks, architecture) coherently', 1, FALSE),
('execution_endurance', 'academic', 'Ability to sustain consistent execution across long projects and iterations', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Decision / Risk (reuse if exists)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('transition_readiness', 'Decision / Risk', 'Readiness to transition to next stage (industry/advanced study) without avoidance', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Verification (optional)
-- SELECT signal_name, domain FROM signal_definitions
-- WHERE signal_name IN (
--   'problem_decomposition','programming_logic_entry','analytical_handling',
--   'application_reasoning','systems_thinking','execution_endurance','transition_readiness'
-- )
-- ORDER BY signal_name;

