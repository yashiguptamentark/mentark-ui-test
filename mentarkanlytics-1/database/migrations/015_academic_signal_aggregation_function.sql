-- =====================================================
-- MIGRATION 015: Academic Signal Aggregation & Normalization Function
-- STEP 4A-ACADEMIC: Pure deterministic academic signal score computation
-- =====================================================
-- 
-- This migration creates PostgreSQL functions that:
-- 1. Aggregate raw academic signal scores from user responses
-- 2. Normalize scores using min-max normalization
-- 3. Persist results to user_signal_scores table
--
-- IMPORTANT:
-- - Pure deterministic math only
-- - NO AI, no heuristics, no interpretation
-- - ONLY processes signals where domain = 'academic'
-- - Does NOT modify or interfere with psychological signals
-- - Production-safe and auditable
-- =====================================================

-- =====================================================
-- FUNCTION: aggregate_and_normalize_academic_signals
-- =====================================================
-- Purpose: Convert raw user responses into normalized academic signal profile
-- Input: user_id (UUID)
-- Output: JSON with success, count, timestamp, user_id
-- 
-- Algorithm:
-- 1. Aggregate raw scores: SUM(delta * weight) for each academic signal
-- 2. Calculate min/max across all academic signals for this user
-- 3. Normalize: (raw_score - min) / (max - min)
-- 4. Handle edge case: if max = min, set normalized_score = 0.5
-- 5. Clamp normalized_score to [0.0, 1.0]
-- 6. UPSERT into user_signal_scores
-- =====================================================

CREATE OR REPLACE FUNCTION aggregate_and_normalize_academic_signals(
  p_user_id UUID
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  v_signal_count INTEGER := 0;
  v_result JSON;
BEGIN
  -- Step 1: Aggregate raw academic signal scores from user responses
  -- Filter ONLY for domain = 'academic' signals
  WITH aggregated_signals AS (
    SELECT 
      sd.id AS signal_id,
      sd.signal_name,
      SUM(osm.delta * osm.weight) AS raw_score
    FROM user_responses ur
    INNER JOIN option_signal_map osm ON ur.option_id = osm.option_id
    INNER JOIN signal_definitions sd ON osm.signal_id = sd.id
    WHERE ur.user_id = p_user_id
      AND osm.version = 1
      AND sd.deprecated = FALSE
      AND sd.domain = 'academic'  -- CRITICAL: Only academic signals
    GROUP BY sd.id, sd.signal_name
    HAVING COUNT(osm.id) > 0  -- Only include signals that were actually triggered
  ),
  -- Step 2: Calculate min and max for normalization (academic signals only)
  score_range AS (
    SELECT 
      MIN(raw_score) AS min_score,
      MAX(raw_score) AS max_score
    FROM aggregated_signals
  ),
  -- Step 3: Normalize scores (min-max normalization)
  normalized_signals AS (
    SELECT 
      asig.signal_id,
      asig.signal_name,
      asig.raw_score,
      CASE
        -- Edge case: all scores are the same (max = min) or only one signal
        WHEN sr.max_score = sr.min_score OR sr.max_score IS NULL THEN 0.5
        -- Standard min-max normalization: (score - min) / (max - min)
        ELSE (asig.raw_score - sr.min_score) / (sr.max_score - sr.min_score)
      END AS normalized_score
    FROM aggregated_signals asig
    CROSS JOIN score_range sr
  )
  -- Step 4: UPSERT into user_signal_scores
  -- This will update existing records or insert new ones
  INSERT INTO user_signal_scores (
    user_id,
    signal_id,
    raw_score,
    normalized_score,
    version,
    last_updated,
    created_at
  )
  SELECT 
    p_user_id,
    ns.signal_id,
    ns.raw_score,
    -- Ensure normalized score is within [0.0, 1.0] bounds
    GREATEST(0.0, LEAST(1.0, ns.normalized_score)) AS normalized_score,
    1 AS version,
    NOW() AS last_updated,
    COALESCE(
      (SELECT created_at FROM user_signal_scores 
       WHERE user_id = p_user_id AND signal_id = ns.signal_id AND version = 1),
      NOW()
    ) AS created_at
  FROM normalized_signals ns
  ON CONFLICT (user_id, signal_id, version)
  DO UPDATE SET
    raw_score = EXCLUDED.raw_score,
    normalized_score = EXCLUDED.normalized_score,
    last_updated = NOW();

  -- Get count of academic signals processed
  WITH aggregated_signals AS (
    SELECT 
      sd.id AS signal_id
    FROM user_responses ur
    INNER JOIN option_signal_map osm ON ur.option_id = osm.option_id
    INNER JOIN signal_definitions sd ON osm.signal_id = sd.id
    WHERE ur.user_id = p_user_id
      AND osm.version = 1
      AND sd.deprecated = FALSE
      AND sd.domain = 'academic'  -- CRITICAL: Only academic signals
    GROUP BY sd.id
    HAVING COUNT(osm.id) > 0
  )
  SELECT COUNT(*) INTO v_signal_count
  FROM aggregated_signals;

  -- Return result as JSON
  v_result := json_build_object(
    'success', TRUE,
    'count', v_signal_count,
    'timestamp', NOW(),
    'user_id', p_user_id
  );

  RETURN v_result;

EXCEPTION
  WHEN OTHERS THEN
    -- Return error information
    RETURN json_build_object(
      'success', FALSE,
      'error', SQLERRM,
      'timestamp', NOW(),
      'user_id', p_user_id
    );
END;
$$;

-- =====================================================
-- FUNCTION: recompute_all_academic_signals
-- =====================================================
-- Purpose: Recompute academic signals for all users (utility function)
-- Use case: Data migration, bulk recomputation
-- 
-- IMPORTANT: Only processes users who have academic responses
-- =====================================================

CREATE OR REPLACE FUNCTION recompute_all_academic_signals()
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  v_user_record RECORD;
  v_total_users INTEGER := 0;
  v_successful INTEGER := 0;
  v_failed INTEGER := 0;
  v_result JSON;
BEGIN
  -- Get all users who have responses that map to academic signals
  FOR v_user_record IN 
    SELECT DISTINCT ur.user_id 
    FROM user_responses ur
    INNER JOIN option_signal_map osm ON ur.option_id = osm.option_id
    INNER JOIN signal_definitions sd ON osm.signal_id = sd.id
    WHERE osm.version = 1
      AND sd.deprecated = FALSE
      AND sd.domain = 'academic'  -- CRITICAL: Only users with academic responses
  LOOP
    BEGIN
      PERFORM aggregate_and_normalize_academic_signals(v_user_record.user_id);
      v_successful := v_successful + 1;
    EXCEPTION
      WHEN OTHERS THEN
        v_failed := v_failed + 1;
        -- Log error but continue processing
        RAISE WARNING 'Failed to process user % for academic signals: %', v_user_record.user_id, SQLERRM;
    END;
    v_total_users := v_total_users + 1;
  END LOOP;

  v_result := json_build_object(
    'success', TRUE,
    'total_users', v_total_users,
    'successful', v_successful,
    'failed', v_failed,
    'timestamp', NOW()
  );

  RETURN v_result;
END;
$$;

-- =====================================================
-- GRANT PERMISSIONS (if using Supabase RLS)
-- =====================================================
-- Uncomment if you need to call these functions from application code
-- GRANT EXECUTE ON FUNCTION aggregate_and_normalize_academic_signals(UUID) TO authenticated;
-- GRANT EXECUTE ON FUNCTION aggregate_and_normalize_academic_signals(UUID) TO service_role;
-- GRANT EXECUTE ON FUNCTION recompute_all_academic_signals() TO service_role;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Test the function with a sample user:
--
-- SELECT aggregate_and_normalize_academic_signals('USER_UUID_HERE');
--
-- Verify academic signals only (should show only domain = 'academic'):
-- SELECT 
--   uss.user_id,
--   sd.signal_name,
--   sd.domain,
--   uss.raw_score,
--   uss.normalized_score,
--   uss.last_updated
-- FROM user_signal_scores uss
-- INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
-- WHERE uss.user_id = 'USER_UUID_HERE'
--   AND uss.version = 1
--   AND sd.domain = 'academic'
-- ORDER BY uss.normalized_score DESC;
--
-- Verify normalization bounds (academic signals only):
-- SELECT 
--   MIN(uss.normalized_score) as min_norm,
--   MAX(uss.normalized_score) as max_norm,
--   COUNT(*) as academic_signal_count
-- FROM user_signal_scores uss
-- INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
-- WHERE uss.user_id = 'USER_UUID_HERE' 
--   AND uss.version = 1
--   AND sd.domain = 'academic';
-- -- min_norm should be >= 0.0, max_norm should be <= 1.0
--
-- Verify no psychological signals were processed:
-- SELECT 
--   COUNT(*) as psychological_count
-- FROM user_signal_scores uss
-- INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
-- WHERE uss.user_id = 'USER_UUID_HERE'
--   AND uss.version = 1
--   AND sd.domain != 'academic';
-- -- This should return 0 if function was called correctly
--
-- Count academic signals per user:
-- SELECT 
--   uss.user_id,
--   COUNT(*) as academic_signal_count
-- FROM user_signal_scores uss
-- INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
-- WHERE sd.domain = 'academic'
--   AND uss.version = 1
-- GROUP BY uss.user_id
-- ORDER BY academic_signal_count DESC;
-- =====================================================

COMMENT ON FUNCTION aggregate_and_normalize_academic_signals(UUID) IS 
'Step 4A-Academic: Aggregates raw academic signal scores from user responses and normalizes them using min-max normalization. Only processes signals where domain = ''academic''. Pure deterministic math only.';

COMMENT ON FUNCTION recompute_all_academic_signals() IS 
'Utility function to recompute academic signals for all users. Only processes users with academic responses. Use for bulk operations or data migrations.';

