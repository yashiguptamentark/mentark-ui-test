-- =====================================================
-- MIGRATION 030: Delete User Profile Script
-- Purpose: Scripts to delete user profile and related data
-- =====================================================

-- =====================================================
-- OPTION 1: Delete profile for a specific user by anonymous_id
-- Usage: Replace 'your_anonymous_id_here' with actual anonymous_id
-- =====================================================

-- This script deletes all profile-related data for a user
-- It handles the deletion order correctly to avoid foreign key violations

-- Step 1: Delete quiz_attempts first (due to RESTRICT constraint on real_time_context)
DELETE FROM quiz_attempts 
WHERE user_id IN (
  SELECT id FROM users WHERE anonymous_id = 'your_anonymous_id_here'
);

-- Step 2: Delete real_time_context
DELETE FROM real_time_context 
WHERE user_id IN (
  SELECT id FROM users WHERE anonymous_id = 'your_anonymous_id_here'
);

-- Step 3: Delete educational_background (CASCADE will handle this, but explicit for clarity)
DELETE FROM educational_background 
WHERE user_id IN (
  SELECT id FROM users WHERE anonymous_id = 'your_anonymous_id_here'
);

-- Step 4: Delete user_profiles
DELETE FROM user_profiles 
WHERE user_id IN (
  SELECT id FROM users WHERE anonymous_id = 'your_anonymous_id_here'
);

-- Step 5: (Optional) Delete the user record itself
-- WARNING: This will also cascade delete other user data (diagnostic_sessions, etc.)
-- Uncomment only if you want to delete the entire user account
-- DELETE FROM users WHERE anonymous_id = 'your_anonymous_id_here';

-- =====================================================
-- OPTION 2: Delete profile for a specific user by user_id (UUID)
-- Usage: Replace 'user_id_uuid_here' with actual user_id UUID
-- =====================================================

-- DELETE FROM quiz_attempts WHERE user_id = 'user_id_uuid_here';
-- DELETE FROM real_time_context WHERE user_id = 'user_id_uuid_here';
-- DELETE FROM educational_background WHERE user_id = 'user_id_uuid_here';
-- DELETE FROM user_profiles WHERE user_id = 'user_id_uuid_here';
-- DELETE FROM users WHERE id = 'user_id_uuid_here'; -- Optional

-- =====================================================
-- OPTION 3: Delete ALL user profiles (USE WITH CAUTION!)
-- =====================================================

-- This will delete ALL profile data for ALL users
-- WARNING: This is destructive and cannot be undone!

-- DELETE FROM quiz_attempts;
-- DELETE FROM real_time_context;
-- DELETE FROM educational_background;
-- DELETE FROM user_profiles;
-- DELETE FROM users; -- This will also delete all other user data

-- =====================================================
-- OPTION 4: Delete only profile data (keep user records)
-- Use this if you want to keep the users table but remove profile data
-- =====================================================

-- DELETE FROM quiz_attempts;
-- DELETE FROM real_time_context;
-- DELETE FROM educational_background;
-- DELETE FROM user_profiles;
-- Users table remains intact

-- =====================================================
-- HELPER: Find your anonymous_id from localStorage
-- =====================================================
-- To find your anonymous_id:
-- 1. Open browser DevTools (F12)
-- 2. Go to Application/Storage tab
-- 3. Open Local Storage
-- 4. Look for key: mentark_anonymous_id
-- 5. Copy the value and use it in Option 1 above

-- =====================================================
-- HELPER: Verify deletion (check what will be deleted)
-- =====================================================

-- Check user profile data for a specific anonymous_id (before deletion)
-- SELECT 
--   u.anonymous_id,
--   up.full_name,
--   up.age,
--   up.gender,
--   eb.institution_name,
--   eb.degree_type,
--   COUNT(DISTINCT rtc.id) as context_count,
--   COUNT(DISTINCT qa.id) as quiz_attempt_count
-- FROM users u
-- LEFT JOIN user_profiles up ON up.user_id = u.id
-- LEFT JOIN educational_background eb ON eb.user_id = u.id
-- LEFT JOIN real_time_context rtc ON rtc.user_id = u.id
-- LEFT JOIN quiz_attempts qa ON qa.user_id = u.id
-- WHERE u.anonymous_id = 'your_anonymous_id_here'
-- GROUP BY u.anonymous_id, up.full_name, up.age, up.gender, eb.institution_name, eb.degree_type;

-- =====================================================
-- MIGRATION 030 COMPLETE
-- =====================================================

