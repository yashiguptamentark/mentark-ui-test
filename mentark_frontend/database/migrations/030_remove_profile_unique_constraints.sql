-- =====================================================
-- MIGRATION 030: Remove UNIQUE Constraints from Profile Tables
-- Purpose: Allow multiple profile records per user_id
--          (user can submit profile form every time they visit)
-- =====================================================

-- Remove UNIQUE constraint from user_profiles
ALTER TABLE user_profiles DROP CONSTRAINT IF EXISTS user_profiles_user_id_key;

-- Remove UNIQUE constraint from educational_background  
ALTER TABLE educational_background DROP CONSTRAINT IF EXISTS educational_background_user_id_key;

-- Add non-unique indexes for performance (querying latest profile by created_at)
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id_created ON user_profiles(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_educational_background_user_id_created ON educational_background(user_id, created_at DESC);

-- =====================================================
-- MIGRATION 030 COMPLETE
-- =====================================================

