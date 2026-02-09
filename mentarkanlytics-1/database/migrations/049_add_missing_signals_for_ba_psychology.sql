-- =====================================================
-- MIGRATION 049: Add Missing Signals for BA Psychology Mappings
-- Adds signals that are referenced in BA Psychology mappings but missing from signal_definitions
-- =====================================================
-- 
-- This migration adds 3 critical signals that are already being used in BA Psychology
-- option-to-signal mappings but are missing from the signal_definitions table:
-- 1. decision_containment (Decision / Risk domain)
-- 2. transition_readiness (Decision / Risk domain)
-- 3. adaptability (psychological domain)
--
-- IMPORTANT:
-- - Idempotent and safe to re-run
-- - These signals are CRITICAL - they are already referenced in mappings
-- - Without these, BA Psychology Year 3 and Year 4 mappings will fail
-- - Also ensures 'psychological' domain is in CHECK constraint (in case migration 048 wasn't run)
-- =====================================================

-- =====================================================
-- STEP 0: Ensure 'psychological' domain is in CHECK constraint
-- =====================================================
-- This step ensures the constraint includes 'psychological' domain
-- (in case migration 048 wasn't run or constraint update failed)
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
-- STEP 1: Add decision_containment (Decision / Risk domain)
-- =====================================================
-- Ability to make decisions without excessive regret or rumination
-- Used in: BA Psychology Year 4 (Q22, Q30)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('decision_containment', 'Decision / Risk', 'Ability to make decisions without excessive regret or rumination', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'Decision / Risk', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- STEP 2: Add transition_readiness (Decision / Risk domain)
-- =====================================================
-- Psychological readiness for next stage (higher study / work)
-- Used in: BA Psychology Year 3 (Q39), Year 4 (Q27, Q40)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('transition_readiness', 'Decision / Risk', 'Psychological readiness for next stage (higher study / work)', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = 'Decision / Risk', 
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- STEP 3: Add adaptability (psychological domain)
-- =====================================================
-- Ability to adapt to changing circumstances and situations
-- Used in: BA Psychology Year 4 (Q22)
-- Note: This is different from learning_adaptability which focuses on learning strategies
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('adaptability', 'psychological', 'Ability to adapt to changing circumstances and situations', 1, FALSE)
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
-- WHERE signal_name IN ('decision_containment', 'transition_readiness', 'adaptability')
-- ORDER BY signal_name;
-- 
-- Expected result: 3 rows
-- =====================================================

-- =====================================================
-- MIGRATION 049 COMPLETE
-- =====================================================
-- 
-- This migration fixes critical issues where signals were referenced
-- in option mappings but did not exist in signal_definitions.
-- 
-- After this migration, the following mappings will work correctly:
-- - BA Psychology Year 3: transition_readiness (Q39)
-- - BA Psychology Year 4: decision_containment (Q22, Q30), transition_readiness (Q27, Q40), adaptability (Q22)
-- =====================================================

