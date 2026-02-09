-- =====================================================
-- DIAGNOSTIC QUERIES: Check what's actually in the database
-- Run these one by one in Supabase SQL Editor
-- =====================================================

-- QUERY 1: Check what exam types actually exist in the database
SELECT 
    exam_type,
    COUNT(*) as total_attempts,
    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed,
    MAX(started_at) as latest_attempt
FROM diagnostic_sessions
GROUP BY exam_type
ORDER BY total_attempts DESC;

-- QUERY 2: Show ALL recent diagnostic sessions (to see what's actually being saved)
SELECT 
    ds.started_at as attempt_timestamp,
    ds.completed_at,
    ds.status,
    ds.exam_type,
    u.email,
    u.anonymous_id as user_id
FROM diagnostic_sessions ds
LEFT JOIN users u ON ds.user_id = u.id
ORDER BY ds.started_at DESC
LIMIT 50;

-- QUERY 3: Check if BBA data might be in user metadata
SELECT 
    u.id,
    u.email,
    u.anonymous_id,
    u.metadata,
    u.created_at,
    COUNT(ds.id) as session_count
FROM users u
LEFT JOIN diagnostic_sessions ds ON u.id = ds.user_id
WHERE u.metadata IS NOT NULL
GROUP BY u.id, u.email, u.anonymous_id, u.metadata, u.created_at
ORDER BY u.created_at DESC
LIMIT 20;

-- QUERY 4: Check if there are any tables that might store graduate/BBA data
SELECT 
    table_name,
    column_name,
    data_type
FROM information_schema.columns
WHERE table_schema = 'public'
    AND (
        table_name ILIKE '%graduate%'
        OR table_name ILIKE '%bba%'
        OR table_name ILIKE '%bcom%'
        OR column_name ILIKE '%graduate%'
        OR column_name ILIKE '%bba%'
        OR column_name ILIKE '%degree%'
        OR column_name ILIKE '%stream%'
    )
ORDER BY table_name, ordinal_position;

-- QUERY 5: Count total users and sessions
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
    'Completed Sessions' as metric,
    COUNT(*)::text as value
FROM diagnostic_sessions
WHERE status = 'completed';

