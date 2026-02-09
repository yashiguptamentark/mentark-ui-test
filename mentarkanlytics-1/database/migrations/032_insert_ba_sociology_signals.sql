-- =====================================================
-- MIGRATION 032: Insert BA Sociology-Specific Signals
-- BA Sociology Clarity Scan - Additional Signal Definitions
-- =====================================================
-- 
-- This migration inserts BA Sociology-specific signals that are not
-- already in the signal canon. These signals are used for mapping
-- BA Sociology questions to psychological and academic signals.
--
-- IMPORTANT:
-- - Only adds signals that don't already exist
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- Self-Perception Domain - Additional Signals
-- =====================================================

-- identity_clarity: Clarity of personal identity and sense of direction
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('identity_clarity', 'Self-Perception', 'Clarity of personal identity, values, and sense of direction in life', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- self_trust: Trust in one's ability to handle future challenges
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('self_trust', 'Self-Perception', 'Trust in one''s own ability to handle future challenges and make decisions', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT signal_name, domain, definition FROM signal_definitions 
-- WHERE signal_name IN ('identity_clarity', 'self_trust');
-- 
-- SELECT COUNT(*) FROM signal_definitions WHERE domain = 'Self-Perception'; 
-- -- Should be 6 (4 original + 2 new)
-- =====================================================

-- =====================================================
-- MIGRATION 032 COMPLETE
-- =====================================================

