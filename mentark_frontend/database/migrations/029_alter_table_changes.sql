-- =====================================================
-- ALTER TABLE Statements for Migration 029 Changes
-- Run these if tables already exist
-- =====================================================

-- =====================================================
-- ALTER 1: Change age_group to age (INTEGER) in user_profiles
-- =====================================================

-- Step 1: Drop the old index on age_group
DROP INDEX IF EXISTS idx_user_profiles_age_group;

-- Step 2: Alter the column from VARCHAR to INTEGER
-- Note: This will fail if there's existing data. If you have existing data:
-- Option A: Drop and recreate (data loss)
-- Option B: Migrate data first (see below)

-- For new installations (no existing data):
ALTER TABLE user_profiles 
  DROP COLUMN IF EXISTS age_group,
  ADD COLUMN age INTEGER CHECK (age >= 17 AND age <= 22);

-- For existing installations with data, use this migration approach:
-- ALTER TABLE user_profiles 
--   ADD COLUMN age INTEGER;
-- 
-- -- Migrate data (convert age groups to numeric - you'll need to decide mapping)
-- UPDATE user_profiles 
-- SET age = CASE 
--   WHEN age_group = '13-15' THEN 17  -- or your preferred mapping
--   WHEN age_group = '16-18' THEN 18
--   WHEN age_group = '18-21' THEN 20
--   WHEN age_group = '21-25' THEN 22
--   ELSE 19  -- default
-- END
-- WHERE age IS NULL;
--
-- -- Then drop old column and add constraint
-- ALTER TABLE user_profiles 
--   DROP COLUMN age_group,
--   ADD CONSTRAINT check_age_range CHECK (age >= 17 AND age <= 22);

-- Step 3: Create new index on age
CREATE INDEX IF NOT EXISTS idx_user_profiles_age ON user_profiles(age);

-- Step 4: Update comment
COMMENT ON COLUMN user_profiles.age IS 'Numeric age: 17, 18, 19, 20, 21, or 22';

-- =====================================================
-- ALTER 2: Add 'Library' to institution_source CHECK constraint
-- =====================================================

-- Step 1: Drop the old CHECK constraint
ALTER TABLE educational_background 
  DROP CONSTRAINT IF EXISTS educational_background_institution_source_check;

-- Step 2: Add new CHECK constraint with 'Library' included
ALTER TABLE educational_background 
  ADD CONSTRAINT educational_background_institution_source_check 
  CHECK (institution_source IN ('UGC', 'AICTE', 'Library', 'Manual'));

-- =====================================================
-- ALTER TABLE Statements Complete
-- =====================================================

