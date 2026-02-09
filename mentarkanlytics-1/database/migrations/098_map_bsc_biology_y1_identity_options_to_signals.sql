-- Migration: 098_map_bsc_biology_y1_identity_options_to_signals.sql
-- Description: Map B.Sc Biology Year 1 Identity Questions (Q1-Q8) to signals
-- Replaces old generic psychological mappings with Biology-specific identity signals

-- First, ensure identity signals exist (they should already exist from migration 081 or are generic psychological)
-- Add medical_backup signal if it doesn't exist
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated)
VALUES
  ('medical_backup', 'identity', 'Did they attempt medical/professional courses before choosing Biology?', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- Delete old mappings for Q1-Q8
DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y1_Q[1-8]_%';

-- ============================================================================
-- Q1: Choice Clarity
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, 1, 0.1, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q1_D', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q2: Medical/Professional Backup
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'medical_backup' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_A', id, -1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_C', id, 0, 1.0, 1 FROM signal_definitions WHERE signal_name = 'medical_backup' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q2_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'medical_backup' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q3: What Excites You About Biology (MULTI-SELECT)
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'theoretical_biology_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_A', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'cell_structure_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'taxonomic_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'microscopy_skills' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'lab_comfort' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'systems_thinking_biology' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_D', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'problem_solving_learning' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_E', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_F', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q3_F', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q4: Career Awareness
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_B', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_B', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_C', id, 1, 0.2, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q4_D', id, 1, 0.0, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q5: Influences on Decision (MULTI-SELECT)
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_C', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_D', id, 1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_E', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'career_awareness_entry' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_F', id, 1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_G', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'medical_backup' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q5_G', id, -1, 0.4, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q6: Current Feelings About Choice
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_C', id, 1, 0.3, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, -1, 0.5, 1 FROM signal_definitions WHERE signal_name = 'choice_clarity' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q6_D', id, -1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'intrinsic_interest' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q7: Ideal Work Environment (MULTI-SELECT)
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_B', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'tech_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_C', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'medical_backup' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_D', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'teaching_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_E', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_F', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'industry_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_G', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'research_interest' AND domain = 'career'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q7_G', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'geographic_flexibility' AND domain = 'psychological'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

-- ============================================================================
-- Q8: High School Biology Interest
-- ============================================================================

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'cell_structure_understanding' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_A', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'theoretical_biology_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'taxonomic_reasoning' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_B', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'diversity_comprehension' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_C', id, 1, 0.6, 1 FROM signal_definitions WHERE signal_name = 'medical_backup' AND domain = 'identity'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_D', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'systems_thinking_biology' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_E', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'theoretical_biology_curiosity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_F', id, 1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'experimental_lab_affinity' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;

INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_BIO_Y1_Q8_F', id, 1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'microscopy_skills' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO UPDATE SET delta = EXCLUDED.delta, weight = EXCLUDED.weight;







