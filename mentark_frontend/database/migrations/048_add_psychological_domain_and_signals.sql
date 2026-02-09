-- =====================================================
-- MIGRATION 048: Add 'psychological' Domain and BA Sociology/Psychology Signals
-- Adds 'psychological' domain to signal_definitions and creates missing signals
-- =====================================================
-- 
-- This migration:
-- 1. Adds 'psychological' to the domain CHECK constraint
-- 2. Inserts missing psychological signals used by BA Sociology and BA Psychology
--
-- IMPORTANT:
-- - Idempotent and safe to re-run
-- - These signals are used by BA Sociology and BA Psychology mappings
-- =====================================================

-- =====================================================
-- STEP 1: Add 'psychological' domain to CHECK constraint
-- =====================================================
-- Find and drop the existing CHECK constraint (name may vary)
DO $$
DECLARE
  constraint_name TEXT;
BEGIN
  -- Find the constraint name
  SELECT conname INTO constraint_name
  FROM pg_constraint
  WHERE conrelid = 'signal_definitions'::regclass
    AND contype = 'c'
    AND conname LIKE '%domain%';
  
  -- Drop if found
  IF constraint_name IS NOT NULL THEN
    EXECUTE 'ALTER TABLE signal_definitions DROP CONSTRAINT ' || quote_ident(constraint_name);
  END IF;
END $$;

-- Add new CHECK constraint that includes 'psychological' domain
ALTER TABLE signal_definitions
ADD CONSTRAINT signal_definitions_domain_check CHECK (domain IN (
  'Cognitive',
  'Problem Solving',
  'Learning',
  'Attention',
  'Stress',
  'Emotional',
  'Motivation',
  'Decision / Risk',
  'Self-Perception',
  'Communication',
  'academic',
  'psychological'
));

-- =====================================================
-- STEP 2: Insert Missing Psychological Signals
-- =====================================================
-- These signals are used by BA Sociology and BA Psychology mappings
-- with domain = 'psychological'

-- stress_response: How an individual responds to stress and pressure
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('stress_response', 'psychological', 'How an individual responds to stress, pressure, and challenging situations', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- cognitive_processing_style: Individual cognitive processing patterns
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('cognitive_processing_style', 'psychological', 'Individual patterns and preferences in cognitive processing and information handling', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- decision_style: How individuals approach decision-making
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('decision_style', 'psychological', 'How individuals approach decision-making, including speed, deliberation, and risk tolerance', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- emotional_recovery: Speed and pattern of emotional recovery
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('emotional_recovery', 'psychological', 'Speed and pattern of recovery from emotional setbacks and difficult experiences', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- motivation_driver: What drives an individual's motivation
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('motivation_driver', 'psychological', 'Primary drivers and sources of motivation for an individual', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- identity_clarity: Clarity of personal identity (update if exists with different domain)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('identity_clarity', 'psychological', 'Clarity of personal identity, values, and sense of direction in life', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- self_trust: Trust in one's own abilities (update if exists with different domain)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('self_trust', 'psychological', 'Trust in one''s own ability to handle future challenges and make decisions', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- confidence_calibration: Accuracy of self-confidence assessment (alias for self_confidence_calibration)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('confidence_calibration', 'psychological', 'Accuracy of self-confidence assessment and calibration of self-perception', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- attention_sustainability: Ability to sustain attention over time
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('attention_sustainability', 'psychological', 'Ability to sustain attention and focus over extended periods of time', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- learning_adaptability: Ability to adapt learning strategies
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('learning_adaptability', 'psychological', 'Ability to adapt learning strategies and approaches when facing challenges', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- communication_expression: Ability to express thoughts and ideas
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('communication_expression', 'psychological', 'Ability to express thoughts, ideas, and perspectives effectively', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET domain = 'psychological', definition = EXCLUDED.definition;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT signal_name, domain, definition FROM signal_definitions 
-- WHERE domain = 'psychological' ORDER BY signal_name;
-- 
-- SELECT COUNT(*) FROM signal_definitions WHERE domain = 'psychological';
-- =====================================================

-- =====================================================
-- MIGRATION 048 COMPLETE
-- =====================================================

