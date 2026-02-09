-- =====================================================
-- MIGRATION 021: Academic Indices Schema & Function
-- STEP 4B-ACADEMIC: Convert normalized academic signals into academic indices
-- =====================================================
-- 
-- This migration:
-- 1. Creates user_academic_indices table
-- 2. Creates function to compute 5 academic indices from normalized academic signals
--
-- IMPORTANT:
-- - Pure deterministic compression only
-- - NO AI, no heuristics, no interpretation
-- - Branch-agnostic and year-agnostic
-- - Production-safe and auditable
-- =====================================================

-- =====================================================
-- TABLE: user_academic_indices
-- Purpose: Store computed academic indices for users
-- =====================================================
CREATE TABLE IF NOT EXISTS user_academic_indices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  index_name TEXT NOT NULL,
  score FLOAT NOT NULL CHECK (score >= 0.0 AND score <= 1.0),
  version INTEGER NOT NULL DEFAULT 1,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, index_name, version)
);

CREATE INDEX IF NOT EXISTS idx_user_academic_indices_user_id ON user_academic_indices(user_id);
CREATE INDEX IF NOT EXISTS idx_user_academic_indices_index_name ON user_academic_indices(index_name);
CREATE INDEX IF NOT EXISTS idx_user_academic_indices_version ON user_academic_indices(version);
CREATE INDEX IF NOT EXISTS idx_user_academic_indices_last_updated ON user_academic_indices(last_updated);

COMMENT ON TABLE user_academic_indices IS 'Academic indices computed from normalized academic signal scores - branch-agnostic capability layers';
COMMENT ON COLUMN user_academic_indices.index_name IS 'Name of the academic index';
COMMENT ON COLUMN user_academic_indices.score IS 'Index score in [0.0, 1.0] range - average of constituent signals';
COMMENT ON COLUMN user_academic_indices.version IS 'Version of index computation algorithm';

-- =====================================================
-- FUNCTION: compute_user_academic_indices
-- =====================================================
-- Purpose: Compute 5 academic indices from normalized academic signal scores
-- Input: user_id (UUID)
-- Output: JSON with success, count, timestamp, user_id
-- 
-- Algorithm:
-- 1. Read normalized academic signal scores from user_signal_scores
-- 2. Filter by domain = 'academic'
-- 3. For each index, compute AVG of constituent signals
-- 4. Invert academic_theory_application_gap (1.0 - score)
-- 5. Clamp results to [0.0, 1.0]
-- 6. UPSERT into user_academic_indices
-- =====================================================

CREATE OR REPLACE FUNCTION compute_user_academic_indices(
  p_user_id UUID
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  v_index_count INTEGER := 0;
  v_result JSON;
BEGIN
  -- Compute all 5 academic indices using CTEs
  WITH academic_signals AS (
    -- Get all normalized academic signal scores for this user
    SELECT 
      sd.signal_name,
      uss.normalized_score
    FROM user_signal_scores uss
    INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
    WHERE uss.user_id = p_user_id
      AND uss.version = 1
      AND sd.deprecated = FALSE
      AND sd.domain = 'academic'
  ),
  -- Index 1: academic_conceptual_readiness_index
  index_1 AS (
    SELECT 
      'academic_conceptual_readiness_index' AS index_name,
      GREATEST(0.0, LEAST(1.0, AVG(adjusted_score))) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_conceptual_understanding'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_abstraction_handling'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_mathematical_comfort'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_logical_reasoning'
    ) AS signals
    WHERE adjusted_score IS NOT NULL
  ),
  -- Index 2: academic_problem_solving_readiness_index
  index_2 AS (
    SELECT 
      'academic_problem_solving_readiness_index' AS index_name,
      GREATEST(0.0, LEAST(1.0, AVG(adjusted_score))) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_problem_decomposition'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_multi_step_handling'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_error_detection'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_solution_consistency'
    ) AS signals
    WHERE adjusted_score IS NOT NULL
  ),
  -- Index 3: academic_learning_stability_index
  index_3 AS (
    SELECT 
      'academic_learning_stability_index' AS index_name,
      GREATEST(0.0, LEAST(1.0, AVG(adjusted_score))) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_learning_speed'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_subject_persistence'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_revision_effectiveness'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_syllabus_progress_stability'
    ) AS signals
    WHERE adjusted_score IS NOT NULL
  ),
  -- Index 4: academic_practical_application_index
  -- Note: academic_theory_application_gap is INVERTED (1.0 - score)
  index_4 AS (
    SELECT 
      'academic_practical_application_index' AS index_name,
      GREATEST(0.0, LEAST(1.0, AVG(adjusted_score))) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_practical_application'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_tool_familiarity'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_experimental_comfort'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_theory_application_gap'
    ) AS signals
    WHERE adjusted_score IS NOT NULL
  ),
  -- Index 5: academic_feedback_and_adaptability_index
  index_5 AS (
    SELECT 
      'academic_feedback_and_adaptability_index' AS index_name,
      GREATEST(0.0, LEAST(1.0, AVG(adjusted_score))) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_feedback_utilization'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM academic_signals WHERE signal_name = 'academic_exam_pressure_handling'
    ) AS signals
    WHERE adjusted_score IS NOT NULL
  ),
  -- Combine all indices
  all_indices AS (
    SELECT index_name, index_score FROM index_1
    UNION ALL
    SELECT index_name, index_score FROM index_2
    UNION ALL
    SELECT index_name, index_score FROM index_3
    UNION ALL
    SELECT index_name, index_score FROM index_4
    UNION ALL
    SELECT index_name, index_score FROM index_5
  )
  -- UPSERT into user_academic_indices
  INSERT INTO user_academic_indices (
    user_id,
    index_name,
    score,
    version,
    last_updated,
    created_at
  )
  SELECT 
    p_user_id,
    ai.index_name,
    ai.index_score,
    1 AS version,
    NOW() AS last_updated,
    COALESCE(
      (SELECT created_at FROM user_academic_indices 
       WHERE user_id = p_user_id AND index_name = ai.index_name AND version = 1),
      NOW()
    ) AS created_at
  FROM all_indices ai
  WHERE ai.index_score IS NOT NULL
  ON CONFLICT (user_id, index_name, version)
  DO UPDATE SET
    score = EXCLUDED.score,
    last_updated = NOW();

  -- Get count of indices computed
  SELECT COUNT(*) INTO v_index_count
  FROM user_academic_indices
  WHERE user_id = p_user_id
    AND version = 1;

  -- Return result as JSON
  v_result := json_build_object(
    'success', TRUE,
    'count', v_index_count,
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
-- FUNCTION: recompute_all_academic_indices
-- =====================================================
-- Purpose: Recompute academic indices for all users with academic signals
-- Use case: Data migration, bulk recomputation
-- 
-- IMPORTANT: Only processes users who have academic signal scores
-- =====================================================

CREATE OR REPLACE FUNCTION recompute_all_academic_indices()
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
  -- Get all users who have academic signal scores
  FOR v_user_record IN 
    SELECT DISTINCT uss.user_id 
    FROM user_signal_scores uss
    INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
    WHERE uss.version = 1
      AND sd.deprecated = FALSE
      AND sd.domain = 'academic'
  LOOP
    BEGIN
      PERFORM compute_user_academic_indices(v_user_record.user_id);
      v_successful := v_successful + 1;
    EXCEPTION
      WHEN OTHERS THEN
        v_failed := v_failed + 1;
        -- Log error but continue processing
        RAISE WARNING 'Failed to process user % for academic indices: %', v_user_record.user_id, SQLERRM;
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
-- GRANT EXECUTE ON FUNCTION compute_user_academic_indices(UUID) TO authenticated;
-- GRANT EXECUTE ON FUNCTION compute_user_academic_indices(UUID) TO service_role;
-- GRANT EXECUTE ON FUNCTION recompute_all_academic_indices() TO service_role;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify data integrity:
--
-- Test the function with a sample user:
-- SELECT compute_user_academic_indices('USER_UUID_HERE');
--
-- Verify all 5 indices are computed:
-- SELECT 
--   index_name,
--   score,
--   last_updated
-- FROM user_academic_indices
-- WHERE user_id = 'USER_UUID_HERE'
--   AND version = 1
-- ORDER BY index_name;
-- -- Expected: 5 rows (one per index)
--
-- Verify index score bounds:
-- SELECT 
--   MIN(score) as min_score,
--   MAX(score) as max_score,
--   COUNT(*) as index_count
-- FROM user_academic_indices
-- WHERE user_id = 'USER_UUID_HERE'
--   AND version = 1;
-- -- min_score should be >= 0.0, max_score should be <= 1.0
--
-- Verify index names match expected set:
-- SELECT DISTINCT index_name
-- FROM user_academic_indices
-- WHERE version = 1
-- ORDER BY index_name;
-- -- Expected: 5 distinct index names
--
-- Count indices per user:
-- SELECT 
--   user_id,
--   COUNT(*) as index_count
-- FROM user_academic_indices
-- WHERE version = 1
-- GROUP BY user_id
-- HAVING COUNT(*) != 5
-- ORDER BY index_count DESC;
-- -- Should return 0 rows if all users have complete indices
--
-- Verify inverted signal handling (academic_theory_application_gap):
-- SELECT 
--   uss.user_id,
--   uss.normalized_score as theory_gap_score,
--   uai.score as practical_app_index,
--   (1.0 - uss.normalized_score) as expected_inverted
-- FROM user_signal_scores uss
-- INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
-- INNER JOIN user_academic_indices uai ON uss.user_id = uai.user_id
-- WHERE sd.signal_name = 'academic_theory_application_gap'
--   AND uai.index_name = 'academic_practical_application_index'
--   AND uss.version = 1
--   AND uai.version = 1
-- LIMIT 10;
-- -- Verify that theory_application_gap is properly inverted in the index
-- =====================================================

COMMENT ON FUNCTION compute_user_academic_indices(UUID) IS 
'Step 4B-Academic: Computes 5 academic indices from normalized academic signal scores. Branch-agnostic and year-agnostic. Pure deterministic math only.';

COMMENT ON FUNCTION recompute_all_academic_indices() IS 
'Utility function to recompute academic indices for all users. Only processes users with academic signal scores. Use for bulk operations or data migrations.';

