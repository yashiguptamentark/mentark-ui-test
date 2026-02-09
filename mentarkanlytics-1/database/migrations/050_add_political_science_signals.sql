-- =====================================================
-- MIGRATION 050: Add Political Science Signals
-- Adds academic and psychological signals for BA Political Science
-- =====================================================
-- 
-- This migration adds signals needed for BA Political Science mappings:
-- - Academic signals: institutional_reasoning, comparative_reasoning_strength, 
--   constitutional_application, theory_to_event_translation, policy_reasoning_depth,
--   intellectual_endurance, conceptual_integration, theory_application_gap, abstraction_tolerance
-- - Psychological signals: early_identity_confidence, stress_response_pattern,
--   decision_confidence, ambiguity_tolerance, effort_sustainability, cognitive_overload_risk,
--   engagement_drop, high_order_reasoning, contextual_application, pressure_sensitivity,
--   transition_avoidance
--
-- IMPORTANT:
-- - Idempotent and safe to re-run
-- - Some signals may already exist with different names (e.g., stress_response vs stress_response_pattern)
-- - Uses ON CONFLICT to handle existing signals gracefully
-- =====================================================

-- =====================================================
-- STEP 1: Add Academic Signals (academic domain)
-- =====================================================

-- institutional_reasoning: Ability to understand how political institutions function as systems
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('institutional_reasoning', 'academic', 'Ability to understand how political institutions function as systems', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- comparative_reasoning_strength: Capacity to compare ideologies, systems, thinkers without confusion
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('comparative_reasoning_strength', 'academic', 'Capacity to compare ideologies, systems, thinkers without confusion', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- constitutional_application: Ability to map constitutional concepts to real events/cases
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('constitutional_application', 'academic', 'Ability to map constitutional concepts to real events/cases', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- theory_to_event_translation: Applying political theory to contemporary/global events (IR focus)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('theory_to_event_translation', 'academic', 'Applying political theory to contemporary/global events (IR focus)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- policy_reasoning_depth: Understanding cause–effect chains in public policy
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('policy_reasoning_depth', 'academic', 'Understanding cause–effect chains in public policy', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- intellectual_endurance: Ability to sustain engagement across dense, abstract political material
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('intellectual_endurance', 'academic', 'Ability to sustain engagement across dense, abstract political material', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- conceptual_integration: Ability to integrate multiple political perspectives coherently
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('conceptual_integration', 'academic', 'Ability to integrate multiple political perspectives coherently', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- theory_application_gap: Gap between theoretical knowledge and practical application in political contexts
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('theory_application_gap', 'academic', 'Gap between theoretical knowledge and practical application in political contexts', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- abstraction_tolerance: Comfort level with abstract political concepts and theoretical frameworks
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('abstraction_tolerance', 'academic', 'Comfort level with abstract political concepts and theoretical frameworks', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'academic', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- STEP 2: Add Psychological Signals (psychological domain)
-- =====================================================

-- early_identity_confidence: Confidence in academic and personal identity during early stages
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('early_identity_confidence', 'psychological', 'Confidence in academic and personal identity during early stages', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- stress_response_pattern: Pattern of response to stress, pressure, and challenging situations
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('stress_response_pattern', 'psychological', 'Pattern of response to stress, pressure, and challenging situations', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- decision_confidence: Confidence in making decisions under uncertainty
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('decision_confidence', 'psychological', 'Confidence in making decisions under uncertainty', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- ambiguity_tolerance: Comfort level with ambiguous or uncertain situations
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('ambiguity_tolerance', 'psychological', 'Comfort level with ambiguous or uncertain situations', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- effort_sustainability: Ability to sustain effort over semesters, not bursts
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('effort_sustainability', 'psychological', 'Ability to sustain effort over semesters, not bursts', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- cognitive_overload_risk: Risk of cognitive overload when handling complex information
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('cognitive_overload_risk', 'psychological', 'Risk of cognitive overload when handling complex information', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- engagement_drop: Tendency to disengage from academic work under pressure or uncertainty
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('engagement_drop', 'psychological', 'Tendency to disengage from academic work under pressure or uncertainty', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- high_order_reasoning: Ability to engage in synthesis, evaluation, and complex reasoning
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('high_order_reasoning', 'psychological', 'Ability to engage in synthesis, evaluation, and complex reasoning', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- contextual_application: Ability to apply concepts contextually with appropriate caution
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('contextual_application', 'psychological', 'Ability to apply concepts contextually with appropriate caution', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- pressure_sensitivity: Sensitivity to pressure and stress in academic contexts
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('pressure_sensitivity', 'psychological', 'Sensitivity to pressure and stress in academic contexts', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- transition_avoidance: Tendency to avoid thinking about or planning for transitions
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('transition_avoidance', 'psychological', 'Tendency to avoid thinking about or planning for transitions', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'psychological', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT signal_name, domain, definition FROM signal_definitions 
-- WHERE signal_name IN (
--   'institutional_reasoning', 'comparative_reasoning_strength', 'constitutional_application',
--   'theory_to_event_translation', 'policy_reasoning_depth', 'intellectual_endurance',
--   'conceptual_integration', 'theory_application_gap', 'abstraction_tolerance',
--   'early_identity_confidence', 'stress_response_pattern', 'decision_confidence',
--   'ambiguity_tolerance', 'effort_sustainability', 'cognitive_overload_risk',
--   'engagement_drop', 'high_order_reasoning', 'contextual_application',
--   'pressure_sensitivity', 'transition_avoidance'
-- )
-- ORDER BY domain, signal_name;
-- 
-- Expected result: 20 rows
-- =====================================================

-- =====================================================
-- MIGRATION 050 COMPLETE
-- =====================================================
-- 
-- This migration adds all signals needed for BA Political Science mappings.
-- These signals will be used in option-to-signal mappings for Political Science questions.
-- =====================================================

