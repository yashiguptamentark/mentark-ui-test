-- =====================================================
-- ALTER TABLE Statements for Migration 029 Changes
-- Run these if the tables already exist
-- =====================================================

-- =====================================================
-- CHANGE 1: user_profiles.age_group → age (INTEGER)
-- =====================================================

-- Drop old index
DROP INDEX IF EXISTS idx_user_profiles_age_group;

-- Step 1: Add new age column as nullable first
ALTER TABLE user_profiles 
  ADD COLUMN IF NOT EXISTS age INTEGER;

-- Step 2: Set default value for existing rows (or migrate from age_group if needed)
-- If you have existing age_group data, you may want to migrate it here:
-- UPDATE user_profiles 
-- SET age = CASE 
--   WHEN age_group = '13-15' THEN 17
--   WHEN age_group = '16-18' THEN 18
--   WHEN age_group = '18-21' THEN 20
--   WHEN age_group = '21-25' THEN 22
--   ELSE 19
-- END
-- WHERE age IS NULL;

-- For new rows, set a default (optional - you can remove this if you always want explicit values)
UPDATE user_profiles 
SET age = 19 
WHERE age IS NULL;

-- Step 3: Now add NOT NULL constraint and CHECK constraint
ALTER TABLE user_profiles 
  ALTER COLUMN age SET NOT NULL,
  ADD CONSTRAINT user_profiles_age_check CHECK (age >= 17 AND age <= 22);

-- Step 4: Drop old age_group column
ALTER TABLE user_profiles 
  DROP COLUMN IF EXISTS age_group;

-- Create new index
CREATE INDEX IF NOT EXISTS idx_user_profiles_age ON user_profiles(age);

-- Update comment
COMMENT ON COLUMN user_profiles.age IS 'Numeric age: 17, 18, 19, 20, 21, or 22';

-- =====================================================
-- CHANGE 2: Add 'Library' to institution_source constraint
-- =====================================================

-- Drop old constraint
ALTER TABLE educational_background 
  DROP CONSTRAINT IF EXISTS educational_background_institution_source_check;

-- Add new constraint with 'Library' included
ALTER TABLE educational_background 
  ADD CONSTRAINT educational_background_institution_source_check 
  CHECK (institution_source IN ('UGC', 'AICTE', 'Library', 'Manual'));

-- =====================================================
-- ALTER Statements Complete
-- =====================================================

