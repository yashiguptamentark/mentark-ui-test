-- =====================================================
-- DATABASE CHECK QUERIES FOR SAKINA'S BBA 3RD YEAR ANALYTICS
-- Run these queries in Supabase SQL Editor or your PostgreSQL client
-- =====================================================

-- =====================================================
-- QUERY 1: Check for user named "Sakina" in users table
-- =====================================================
SELECT 
    id,
    email,
    anonymous_id,
    created_at,
    last_active_at,
    metadata
FROM users
WHERE 
    email ILIKE '%sakina%' 
    OR anonymous_id ILIKE '%sakina%'
    OR (metadata::text ILIKE '%sakina%');

-- =====================================================
-- QUERY 2: Check ALL users (to see if Sakina might be there with different name/email)
-- =====================================================
SELECT 
    id,
    email,
    anonymous_id,
    created_at,
    last_active_at,
    metadata
FROM users
ORDER BY created_at DESC
LIMIT 50;

-- =====================================================
-- QUERY 3: Check diagnostic_sessions for ANY graduate/BBA entries
-- Note: Current schema only allows 'jee' or 'neet', but check anyway
-- =====================================================
SELECT 
    ds.id,
    ds.user_id,
    ds.exam_type,
    ds.status,
    ds.started_at,
    ds.completed_at,
    u.email,
    u.anonymous_id,
    u.metadata as user_metadata
FROM diagnostic_sessions ds
LEFT JOIN users u ON ds.user_id = u.id
WHERE 
    ds.exam_type NOT IN ('jee', 'neet')  -- Check for any non-standard exam types
    OR ds.exam_type IS NULL
ORDER BY ds.created_at DESC;

-- =====================================================
-- QUERY 4: Check ALL diagnostic sessions (recent ones)
-- =====================================================
SELECT 
    ds.id as session_id,
    ds.user_id,
    ds.exam_type,
    ds.status,
    ds.started_at,
    ds.completed_at,
    u.email,
    u.anonymous_id,
    u.metadata as user_metadata
FROM diagnostic_sessions ds
LEFT JOIN users u ON ds.user_id = u.id
ORDER BY ds.created_at DESC
LIMIT 100;

-- =====================================================
-- QUERY 5: Check diagnostic_responses_raw table (if it exists)
-- This table might have graduate data even if exam_type constraint exists
-- =====================================================
SELECT 
    drr.id,
    drr.session_id,
    drr.exam_type,
    drr.question_key,
    drr.selected_value,
    drr.answered_at,
    ds.user_id,
    u.email,
    u.anonymous_id
FROM diagnostic_responses_raw drr
LEFT JOIN diagnostic_sessions ds ON drr.session_id = ds.id
LEFT JOIN users u ON ds.user_id = u.id
WHERE 
    drr.exam_type NOT IN ('jee', 'neet')
    OR drr.exam_type ILIKE '%bba%'
    OR drr.exam_type ILIKE '%graduate%'
    OR drr.exam_type ILIKE '%bcom%'
ORDER BY drr.answered_at DESC
LIMIT 100;

-- =====================================================
-- QUERY 6: Check users metadata for graduate/BBA context
-- =====================================================
SELECT 
    id,
    email,
    anonymous_id,
    metadata,
    created_at
FROM users
WHERE 
    metadata::text ILIKE '%bba%'
    OR metadata::text ILIKE '%bcom%'
    OR metadata::text ILIKE '%graduate%'
    OR metadata::text ILIKE '%year%3%'
    OR metadata::text ILIKE '%year%third%'
ORDER BY created_at DESC;

-- =====================================================
-- QUERY 7: Check if diagnostic_sessions table has any metadata column
-- that might store graduate context
-- =====================================================
SELECT 
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name = 'diagnostic_sessions'
ORDER BY ordinal_position;

-- =====================================================
-- QUERY 8: Check ALL tables that might contain graduate analytics data
-- =====================================================
SELECT 
    table_name,
    column_name,
    data_type
FROM information_schema.columns
WHERE table_schema = 'public'
    AND (
        column_name ILIKE '%graduate%'
        OR column_name ILIKE '%bba%'
        OR column_name ILIKE '%bcom%'
        OR column_name ILIKE '%degree%'
        OR column_name ILIKE '%stream%'
        OR column_name ILIKE '%year%'
    )
ORDER BY table_name, ordinal_position;

-- =====================================================
-- QUERY 9: Count sessions by exam_type to see what's actually in the database
-- =====================================================
SELECT 
    exam_type,
    status,
    COUNT(*) as count,
    MAX(created_at) as latest_session
FROM diagnostic_sessions
GROUP BY exam_type, status
ORDER BY exam_type, status;

-- =====================================================
-- QUERY 10: Check for any sessions with unusual exam_type values
-- (in case constraint was bypassed or modified)
-- =====================================================
SELECT 
    exam_type,
    COUNT(*) as count
FROM diagnostic_sessions
GROUP BY exam_type
ORDER BY count DESC;

-- =====================================================
-- QUERY 11: Check ai_analysis_results for any graduate/BBA mentions
-- =====================================================
SELECT 
    aar.id,
    aar.session_id,
    aar.analysis_data,
    aar.generated_at,
    ds.exam_type,
    u.email,
    u.anonymous_id
FROM ai_analysis_results aar
LEFT JOIN diagnostic_sessions ds ON aar.session_id = ds.id
LEFT JOIN users u ON ds.user_id = u.id
WHERE 
    aar.analysis_data::text ILIKE '%bba%'
    OR aar.analysis_data::text ILIKE '%bcom%'
    OR aar.analysis_data::text ILIKE '%graduate%'
    OR aar.analysis_data::text ILIKE '%sakina%'
ORDER BY aar.generated_at DESC
LIMIT 50;

-- =====================================================
-- QUERY 12: Check if there's a separate graduate_analytics table
-- =====================================================
SELECT 
    table_name
FROM information_schema.tables
WHERE table_schema = 'public'
    AND (
        table_name ILIKE '%graduate%'
        OR table_name ILIKE '%bba%'
        OR table_name ILIKE '%bcom%'
        OR table_name ILIKE '%analytics%'
    )
ORDER BY table_name;

-- =====================================================
-- SUMMARY QUERY: Get overview of all data
-- =====================================================
SELECT 
    'Total Users' as metric,
    COUNT(*)::text as value
FROM users
UNION ALL
SELECT 
    'Total Sessions' as metric,
    COUNT(*)::text as value
FROM diagnostic_sessions
UNION ALL
SELECT 
    'JEE Sessions' as metric,
    COUNT(*)::text as value
FROM diagnostic_sessions
WHERE exam_type = 'jee'
UNION ALL
SELECT 
    'NEET Sessions' as metric,
    COUNT(*)::text as value
FROM diagnostic_sessions
WHERE exam_type = 'neet'
UNION ALL
SELECT 
    'Other Exam Types' as metric,
    COUNT(*)::text as value
FROM diagnostic_sessions
WHERE exam_type NOT IN ('jee', 'neet')
UNION ALL
SELECT 
    'Completed Sessions' as metric,
    COUNT(*)::text as value
FROM diagnostic_sessions
WHERE status = 'completed'
UNION ALL
SELECT 
    'Users with Email' as metric,
    COUNT(*)::text as value
FROM users
WHERE email IS NOT NULL;


