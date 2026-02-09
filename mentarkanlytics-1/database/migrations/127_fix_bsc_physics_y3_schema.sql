-- =====================================================
-- MIGRATION 127: Fix B.Sc Physics Year 3 Schema Issues
-- =====================================================
-- 
-- This migration fixes schema mismatches in Physics Year 3 questions:
-- 1. Updates question_text -> text
-- 2. Updates academic_year -> year  
-- 3. Updates BSC_PHYSICS -> PHYSICS
-- 4. Updates option_text -> text in question_options
-- 5. Updates option_order -> display_order in question_options
-- 6. Adds missing domain column (should be 'academic')
-- 7. Adds missing label column in question_options (A, B, C, D, etc.)
--
-- =====================================================

-- Step 1: Add missing columns if they don't exist
DO $$
BEGIN
  -- Add domain column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'questions' AND column_name = 'domain') THEN
    ALTER TABLE questions ADD COLUMN domain VARCHAR(50);
  END IF;
  
  -- Add label column to question_options if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'question_options' AND column_name = 'label') THEN
    ALTER TABLE question_options ADD COLUMN label VARCHAR(10);
  END IF;
END $$;

-- Step 2: Update questions table - fix column mappings
UPDATE questions
SET 
  text = question_text,
  year = academic_year,
  branch = 'PHYSICS',
  domain = 'academic',
  category = COALESCE(category, section)
WHERE question_id LIKE 'bsc_physics_y3_q%'
  AND branch = 'BSC_PHYSICS';

-- Step 3: Update question_options table - fix column mappings and add labels
UPDATE question_options
SET 
  text = option_text,
  display_order = option_order,
  label = CASE 
    WHEN option_order = 1 THEN 'A'
    WHEN option_order = 2 THEN 'B'
    WHEN option_order = 3 THEN 'C'
    WHEN option_order = 4 THEN 'D'
    WHEN option_order = 5 THEN 'E'
    WHEN option_order = 6 THEN 'F'
    WHEN option_order = 7 THEN 'G'
    WHEN option_order = 8 THEN 'H'
    ELSE 'A'
  END
WHERE question_id LIKE 'bsc_physics_y3_q%'
  AND option_text IS NOT NULL;

-- Step 4: Drop old columns if they exist (optional - can be done manually)
-- Note: Commented out to avoid breaking anything. Uncomment if you want to clean up.
/*
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns 
             WHERE table_name = 'questions' AND column_name = 'question_text') THEN
    ALTER TABLE questions DROP COLUMN question_text;
  END IF;
  
  IF EXISTS (SELECT 1 FROM information_schema.columns 
             WHERE table_name = 'questions' AND column_name = 'academic_year') THEN
    ALTER TABLE questions DROP COLUMN academic_year;
  END IF;
  
  IF EXISTS (SELECT 1 FROM information_schema.columns 
             WHERE table_name = 'question_options' AND column_name = 'option_text') THEN
    ALTER TABLE question_options DROP COLUMN option_text;
  END IF;
  
  IF EXISTS (SELECT 1 FROM information_schema.columns 
             WHERE table_name = 'question_options' AND column_name = 'option_order') THEN
    ALTER TABLE question_options DROP COLUMN option_order;
  END IF;
END $$;
*/

-- Verification query (run this to check results):
-- SELECT question_id, text, year, branch, domain, category 
-- FROM questions 
-- WHERE question_id LIKE 'bsc_physics_y3_q%' 
-- LIMIT 5;

-- SELECT option_id, question_id, label, text, display_order 
-- FROM question_options 
-- WHERE question_id LIKE 'bsc_physics_y3_q%' 
-- LIMIT 10;
