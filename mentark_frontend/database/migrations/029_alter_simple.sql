-- =====================================================
-- SIMPLE ALTER TABLE Statements for Migration 029
-- Use this version if tables don't exist yet (clean install)
-- =====================================================

-- If tables already exist and you need to modify them, use the full migration
-- file: 029_user_profiles_and_context.sql

-- These ALTER statements are for reference if you need to modify existing tables:

-- 1. Change age_group to age (INTEGER)
ALTER TABLE user_profiles 
  DROP COLUMN IF EXISTS age_group,
  ADD COLUMN age INTEGER NOT NULL CHECK (age >= 17 AND age <= 22);

-- Drop old index, create new one
DROP INDEX IF EXISTS idx_user_profiles_age_group;
CREATE INDEX IF NOT EXISTS idx_user_profiles_age ON user_profiles(age);

-- Update comment
COMMENT ON COLUMN user_profiles.age IS 'Numeric age: 17, 18, 19, 20, 21, or 22';

-- 2. Add 'Library' to institution_source constraint
ALTER TABLE educational_background 
  DROP CONSTRAINT IF EXISTS educational_background_institution_source_check;

ALTER TABLE educational_background 
  ADD CONSTRAINT educational_background_institution_source_check 
  CHECK (institution_source IN ('UGC', 'AICTE', 'Library', 'Manual'));

