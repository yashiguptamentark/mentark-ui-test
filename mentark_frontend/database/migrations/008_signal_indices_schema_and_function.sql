-- =====================================================
-- MIGRATION 008: Signal Indices Schema & Function
-- STEP 4B: Clustering Layer - Group signals into 10 capability indices
-- =====================================================
-- 
-- This migration:
-- 1. Creates user_signal_indices table
-- 2. Creates function to compute 10 indices from normalized signals
--
-- IMPORTANT:
-- - Pure deterministic compression only
-- - No AI, no heuristics, no interpretation
-- - Production-safe and auditable
-- =====================================================

-- =====================================================
-- TABLE: user_signal_indices
-- Purpose: Store computed capability indices for users
-- =====================================================
CREATE TABLE IF NOT EXISTS user_signal_indices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  index_name VARCHAR(100) NOT NULL,
  score DECIMAL(5, 2) NOT NULL CHECK (score >= 0.0 AND score <= 1.0),
  version INTEGER NOT NULL DEFAULT 1,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, index_name, version)
);

CREATE INDEX IF NOT EXISTS idx_user_signal_indices_user_id ON user_signal_indices(user_id);
CREATE INDEX IF NOT EXISTS idx_user_signal_indices_index_name ON user_signal_indices(index_name);
CREATE INDEX IF NOT EXISTS idx_user_signal_indices_version ON user_signal_indices(version);
CREATE INDEX IF NOT EXISTS idx_user_signal_indices_last_updated ON user_signal_indices(last_updated);

COMMENT ON TABLE user_signal_indices IS 'Clustering layer: 10 capability indices computed from normalized signal scores';
COMMENT ON COLUMN user_signal_indices.index_name IS 'Name of the index (e.g., "Cognitive Structuring Index")';
COMMENT ON COLUMN user_signal_indices.score IS 'Index score in [0.0, 1.0] range - mean of constituent signals';
COMMENT ON COLUMN user_signal_indices.version IS 'Version of index computation algorithm';

-- =====================================================
-- FUNCTION: compute_user_signal_indices
-- =====================================================
-- Purpose: Compute 10 capability indices from normalized signal scores
-- Input: user_id (UUID)
-- Output: JSON with success, count, timestamp, user_id
-- =====================================================

CREATE OR REPLACE FUNCTION compute_user_signal_indices(
  p_user_id UUID
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
  v_index_count INTEGER := 0;
  v_result JSON;
BEGIN
  -- Compute all 10 indices using CTEs for clarity
  WITH signal_scores AS (
    -- Get all normalized signal scores for this user
    SELECT 
      sd.signal_name,
      uss.normalized_score
    FROM user_signal_scores uss
    INNER JOIN signal_definitions sd ON uss.signal_id = sd.id
    WHERE uss.user_id = p_user_id
      AND uss.version = 1
      AND sd.deprecated = FALSE
  ),
  -- Index 1: Cognitive Structuring Index
  index_1 AS (
    SELECT 
      'Cognitive Structuring Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'cognitive_structure_preference'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'problem_decomposition_skill'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'cognitive_decision_speed'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'cognitive_instruction_dependence'
    ) AS signals
  ),
  -- Index 2: Exploratory Thinking Index
  index_2 AS (
    SELECT 
      'Exploratory Thinking Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'cognitive_exploratory_bias'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'cognitive_ambiguity_tolerance'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'uncertainty_comfort'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'problem_action_bias'
    ) AS signals
  ),
  -- Index 3: Learning Adaptability Index
  index_3 AS (
    SELECT 
      'Learning Adaptability Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'learning_adaptability'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'learning_speed'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'learning_applied_preference'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'learning_disengagement_risk'
    ) AS signals
  ),
  -- Index 4: Focus Sustainability Index
  index_4 AS (
    SELECT 
      'Focus Sustainability Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'attention_focus_stability'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'energy_consistency'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'attention_distraction_sensitivity'
    ) AS signals
  ),
  -- Index 5: Stress Resilience Index
  index_5 AS (
    SELECT 
      'Stress Resilience Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'stress_pressure_tolerance'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'stress_cognitive_clarity'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'stress_recovery_speed'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'stress_freeze_risk'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'stress_error_proneness'
    ) AS signals
  ),
  -- Index 6: Emotional Recovery Index
  index_6 AS (
    SELECT 
      'Emotional Recovery Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'emotional_resilience'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'emotional_regulation_strength'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'emotional_self_criticism'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'emotional_avoidance_tendency'
    ) AS signals
  ),
  -- Index 7: Motivation Stability Index
  index_7 AS (
    SELECT 
      'Motivation Stability Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'motivation_intrinsic_drive'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'motivation_progress_drive'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'motivation_security_drive'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'motivation_fear_based'
    ) AS signals
  ),
  -- Index 8: Decision Confidence Index
  index_8 AS (
    SELECT 
      'Decision Confidence Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'decision_decisiveness'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'problem_commitment_confidence'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'self_decision_autonomy'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'decision_delay_tendency'
    ) AS signals
  ),
  -- Index 9: Risk Navigation Index
  index_9 AS (
    SELECT 
      'Risk Navigation Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'risk_tolerance_level'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'uncertainty_comfort'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'stability_preference'
    ) AS signals
  ),
  -- Index 10: Communication Expression Index
  index_10 AS (
    SELECT 
      'Communication Expression Index' AS index_name,
      AVG(adjusted_score) AS index_score
    FROM (
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'communication_verbal_expression'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'communication_written_expression'
      UNION ALL
      SELECT normalized_score AS adjusted_score FROM signal_scores WHERE signal_name = 'communication_visual_thinking'
      UNION ALL
      SELECT (1.0 - normalized_score) AS adjusted_score FROM signal_scores WHERE signal_name = 'communication_social_inhibition'
    ) AS signals
  ),
  -- Combine all indices
  all_indices AS (
    SELECT * FROM index_1
    UNION ALL SELECT * FROM index_2
    UNION ALL SELECT * FROM index_3
    UNION ALL SELECT * FROM index_4
    UNION ALL SELECT * FROM index_5
    UNION ALL SELECT * FROM index_6
    UNION ALL SELECT * FROM index_7
    UNION ALL SELECT * FROM index_8
    UNION ALL SELECT * FROM index_9
    UNION ALL SELECT * FROM index_10
  )
  -- UPSERT into user_signal_indices
  INSERT INTO user_signal_indices (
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
    -- Ensure score is within [0.0, 1.0] bounds
    GREATEST(0.0, LEAST(1.0, COALESCE(ai.index_score, 0.0))) AS score,
    1 AS version,
    NOW() AS last_updated,
    COALESCE(
      (SELECT created_at FROM user_signal_indices 
       WHERE user_id = p_user_id AND index_name = ai.index_name AND version = 1),
      NOW()
    ) AS created_at
  FROM all_indices ai
  WHERE ai.index_score IS NOT NULL  -- Only insert indices that have at least one signal
  ON CONFLICT (user_id, index_name, version)
  DO UPDATE SET
    score = EXCLUDED.score,
    last_updated = NOW();

  -- Get count of indices computed
  SELECT COUNT(*) INTO v_index_count
  FROM user_signal_indices
  WHERE user_id = p_user_id AND version = 1;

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
-- FUNCTION: recompute_all_user_indices
-- =====================================================
-- Purpose: Recompute indices for all users (utility function)
-- Use case: Data migration, bulk recomputation
-- =====================================================

CREATE OR REPLACE FUNCTION recompute_all_user_indices()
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
  -- Get all users who have signal scores
  FOR v_user_record IN 
    SELECT DISTINCT user_id 
    FROM user_signal_scores
    WHERE version = 1
  LOOP
    BEGIN
      PERFORM compute_user_signal_indices(v_user_record.user_id);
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
-- GRANT EXECUTE ON FUNCTION compute_user_signal_indices(UUID) TO authenticated;
-- GRANT EXECUTE ON FUNCTION compute_user_signal_indices(UUID) TO service_role;
-- GRANT EXECUTE ON FUNCTION recompute_all_user_indices() TO service_role;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Test the function with a sample user:
--
-- SELECT compute_user_signal_indices('USER_UUID_HERE');
--
-- Verify results:
-- SELECT 
--   user_id,
--   index_name,
--   score,
--   last_updated
-- FROM user_signal_indices
-- WHERE user_id = 'USER_UUID_HERE'
--   AND version = 1
-- ORDER BY index_name;
--
-- Verify score bounds:
-- SELECT 
--   MIN(score) as min_score,
--   MAX(score) as max_score,
--   COUNT(*) as index_count
-- FROM user_signal_indices
-- WHERE user_id = 'USER_UUID_HERE' AND version = 1;
-- -- min_score should be >= 0.0, max_score should be <= 1.0
--
-- Verify all 10 indices exist:
-- SELECT COUNT(*) FROM user_signal_indices 
-- WHERE user_id = 'USER_UUID_HERE' AND version = 1;
-- -- Should be 10 (or fewer if some signals are missing)
-- =====================================================

COMMENT ON FUNCTION compute_user_signal_indices(UUID) IS 
'Step 4B: Computes 10 capability indices from normalized signal scores. Pure deterministic compression layer.';

COMMENT ON FUNCTION recompute_all_user_indices() IS 
'Utility function to recompute indices for all users. Use for bulk operations or data migrations.';

