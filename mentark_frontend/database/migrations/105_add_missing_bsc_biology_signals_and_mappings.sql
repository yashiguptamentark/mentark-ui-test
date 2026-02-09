-- =====================================================
-- MIGRATION 105: Add Missing Signal Definitions and Complete B.Sc Biology Mappings
-- =====================================================
-- 
-- This migration:
-- 1. Adds missing signal definitions that were referenced but didn't exist
-- 2. Updates existing signals to correct domains where needed
-- 3. Completes all missing option-to-signal mappings for B.Sc Biology Years 1-3
--
-- Signals Added/Updated:
-- - ambiguity_tolerance (academic) - updated from psychological
-- - learning_stability (psychological) - new
-- - exploratory_thinking (psychological) - new
-- - stress_reactivity (psychological) - new
-- - cognitive_structuring (academic) - new
-- - decision_containment (academic) - updated from 'Decision / Risk'
--
-- Mappings Completed:
-- - Year 1: 9 missing mappings → 160/160 complete
-- - Year 2: 8 missing mappings → 160/160 complete
-- - Year 3: 8 missing mappings → 160/160 complete
-- =====================================================

-- =====================================================
-- STEP 1: ADD/UPDATE MISSING SIGNAL DEFINITIONS
-- =====================================================

-- Update ambiguity_tolerance to academic domain
UPDATE signal_definitions 
SET domain = 'academic', definition = 'Ability to work with uncertain or ambiguous information and make decisions despite incomplete data'
WHERE signal_name = 'ambiguity_tolerance' AND domain = 'psychological';

-- Update decision_containment to academic domain
UPDATE signal_definitions 
SET domain = 'academic', definition = 'Ability to make decisions efficiently when facing multiple options'
WHERE signal_name = 'decision_containment' AND domain = 'Decision / Risk';

-- Add learning_stability (psychological)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated)
SELECT 'learning_stability', 'psychological', 'Consistent learning approach and ability to maintain focus over time', 1, false
WHERE NOT EXISTS (SELECT 1 FROM signal_definitions WHERE signal_name = 'learning_stability');

-- Add exploratory_thinking (psychological)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated)
SELECT 'exploratory_thinking', 'psychological', 'Tendency to explore multiple approaches and seek alternative explanations', 1, false
WHERE NOT EXISTS (SELECT 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking');

-- Add stress_reactivity (psychological)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated)
SELECT 'stress_reactivity', 'psychological', 'Response to stress and pressure in learning situations', 1, false
WHERE NOT EXISTS (SELECT 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity');

-- Add cognitive_structuring (academic)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated)
SELECT 'cognitive_structuring', 'academic', 'Ability to organize and structure information logically', 1, false
WHERE NOT EXISTS (SELECT 1 FROM signal_definitions WHERE signal_name = 'cognitive_structuring');

-- =====================================================
-- STEP 2: COMPLETE YEAR 1 MISSING MAPPINGS
-- =====================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structuring' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q20_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- STEP 3: COMPLETE YEAR 2 MISSING MAPPINGS
-- =====================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structuring' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y2_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- STEP 4: COMPLETE YEAR 3 MISSING MAPPINGS
-- =====================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q5_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'stress_reactivity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'ambiguity_tolerance' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'cognitive_structuring' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'exploratory_thinking' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'decision_containment' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y3_Q10_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'learning_stability' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION 105 COMPLETE
-- =====================================================
-- All B.Sc Biology signal definitions added/updated
-- All missing option-to-signal mappings completed
-- Year 1: 160/160 mappings complete
-- Year 2: 160/160 mappings complete
-- Year 3: 160/160 mappings complete
-- Total: 480/480 mappings complete (100%)
-- =====================================================
