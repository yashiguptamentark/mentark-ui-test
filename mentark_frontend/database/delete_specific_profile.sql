-- =====================================================
-- Delete Specific User Profile
-- User ID: cac14594-97b1-4e97-af4d-374166fe90d1
-- Profile ID: 1bc89de6-4b0c-4551-aaa8-c1622f0ba5ec
-- =====================================================

-- Step 1: Delete quiz_attempts first (due to RESTRICT constraint on real_time_context)
DELETE FROM quiz_attempts 
WHERE user_id = 'cac14594-97b1-4e97-af4d-374166fe90d1';

-- Step 2: Delete real_time_context
DELETE FROM real_time_context 
WHERE user_id = 'cac14594-97b1-4e97-af4d-374166fe90d1';

-- Step 3: Delete educational_background
DELETE FROM educational_background 
WHERE user_id = 'cac14594-97b1-4e97-af4d-374166fe90d1';

-- Step 4: Delete user_profiles
DELETE FROM user_profiles 
WHERE user_id = 'cac14594-97b1-4e97-af4d-374166fe90d1';

-- Step 5: (Optional) Delete the user record itself
-- WARNING: This will also cascade delete other user data (diagnostic_sessions, etc.)
-- Uncomment only if you want to delete the entire user account
-- DELETE FROM users WHERE id = 'cac14594-97b1-4e97-af4d-374166fe90d1';

-- =====================================================
-- Verify Deletion (Run this to check if deletion was successful)
-- =====================================================

-- Check if profile still exists
SELECT 
  u.id,
  u.anonymous_id,
  up.full_name,
  up.age,
  up.gender,
  eb.institution_name,
  COUNT(DISTINCT rtc.id) as context_count,
  COUNT(DISTINCT qa.id) as quiz_attempt_count
FROM users u
LEFT JOIN user_profiles up ON up.user_id = u.id
LEFT JOIN educational_background eb ON eb.user_id = u.id
LEFT JOIN real_time_context rtc ON rtc.user_id = u.id
LEFT JOIN quiz_attempts qa ON qa.user_id = u.id
WHERE u.id = 'cac14594-97b1-4e97-af4d-374166fe90d1'
GROUP BY u.id, u.anonymous_id, up.full_name, up.age, up.gender, eb.institution_name;

-- If the query returns no rows or shows NULL for full_name, deletion was successful

