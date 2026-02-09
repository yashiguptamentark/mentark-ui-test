-- =====================================================
-- MIGRATION 007: Signal Aggregation & Normalization Function
-- STEP 4A: Pure deterministic signal score computation
-- =====================================================
-- 
-- This migration creates a PostgreSQL function that:
-- 1. Aggregates raw signal scores from user responses
-- 2. Normalizes scores using min-max normalization
-- 3. Persists results to user_signal_scores table
--
-- IMPORTANT:
-- - Pure deterministic math only
-- - No AI, no heuristics, no interpretation
-- - Production-safe and auditable
-- =====================================================

-- =====================================================
-- FUNCTION: aggregate_and_normalize_user_signals
-- =====================================================
-- Purpose: Convert raw user responses into normalized signal profile
-- Input: user_id (UUID)
-- Output: JSON with success, count, timestamp
-- =====================================================

CREATE OR REPLACE FUNCTION aggregate_and_normalize_user_signals(
  p_user_id UUID
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  v_signal_count INTEGER := 0;
  v_processed_count INTEGER := 0;
  v_result JSON;
BEGIN
  -- Step 1: Aggregate raw signal scores from user responses
  -- For each user response, get option_signal_map entries and sum (delta * weight)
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
    GROUP BY sd.id, sd.signal_name
    HAVING COUNT(osm.id) > 0  -- Only include signals that were actually triggered
  ),
  -- Step 2: Calculate min and max for normalization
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

  -- Get count of signals processed (from aggregated_signals)
  -- This represents signals that were computed from user responses
  WITH aggregated_signals AS (
    SELECT 
      sd.id AS signal_id
    FROM user_responses ur
    INNER JOIN option_signal_map osm ON ur.option_id = osm.option_id
    INNER JOIN signal_definitions sd ON osm.signal_id = sd.id
    WHERE ur.user_id = p_user_id
      AND osm.version = 1
      AND sd.deprecated = FALSE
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
-- FUNCTION: recompute_all_user_signals
-- =====================================================
-- Purpose: Recompute signals for all users (utility function)
-- Use case: Data migration, bulk recomputation
-- =====================================================

CREATE OR REPLACE FUNCTION recompute_all_user_signals()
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
  -- Get all users who have responses
  FOR v_user_record IN 
    SELECT DISTINCT user_id 
    FROM user_responses
  LOOP
    BEGIN
      PERFORM aggregate_and_normalize_user_signals(v_user_record.user_id);
      v_successful := v_successful + 1;
    EXCEPTION
      WHEN OTHERS THEN
        v_failed := v_failed + 1;
        -- Log error but continue processing
        RAISE WARNING 'Failed to process user %: %', v_user_record.user_id, SQLERRM;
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
-- GRANT EXECUTE ON FUNCTION aggregate_and_normalize_user_signals(UUID) TO authenticated;
-- GRANT EXECUTE ON FUNCTION aggregate_and_normalize_user_signals(UUID) TO service_role;
-- GRANT EXECUTE ON FUNCTION recompute_all_user_signals() TO service_role;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Test the function with a sample user:
--
-- SELECT aggregate_and_normalize_user_signals('USER_UUID_HERE');
--
-- Verify results:
-- SELECT 
--   uss.user_id,
--   sd.signal_name,
--   uss.raw_score,
--   uss.normalized_score,
--   uss.last_updated
-- FROM user_signal_scores uss
-- INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
-- WHERE uss.user_id = 'USER_UUID_HERE'
--   AND uss.version = 1
-- ORDER BY uss.normalized_score DESC;
--
-- Verify normalization bounds:
-- SELECT 
--   MIN(normalized_score) as min_norm,
--   MAX(normalized_score) as max_norm,
--   COUNT(*) as signal_count
-- FROM user_signal_scores
-- WHERE user_id = 'USER_UUID_HERE' AND version = 1;
-- -- min_norm should be >= 0.0, max_norm should be <= 1.0
-- =====================================================

COMMENT ON FUNCTION aggregate_and_normalize_user_signals(UUID) IS 
'Step 4A: Aggregates raw signal scores from user responses and normalizes them using min-max normalization. Pure deterministic math only.';

COMMENT ON FUNCTION recompute_all_user_signals() IS 
'Utility function to recompute signals for all users. Use for bulk operations or data migrations.';

