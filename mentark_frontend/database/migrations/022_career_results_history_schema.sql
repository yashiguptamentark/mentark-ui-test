-- =====================================================
-- MIGRATION 022: Career Results History Schema
-- Purpose: Store historical career simulation results for comparison
-- =====================================================
-- 
-- This migration:
-- 1. Creates user_career_results_history table
-- 2. Stores snapshots of indices and ComposedOutput for each attempt
-- 3. Enables historical comparison and trend analysis
--
-- IMPORTANT:
-- - Append-only (never update or delete historical records)
-- - Each attempt creates a new row
-- - JSON snapshots preserve complete state
-- =====================================================

-- =====================================================
-- TABLE: user_career_results_history
-- Purpose: Store historical career simulation results
-- =====================================================
CREATE TABLE IF NOT EXISTS user_career_results_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  attempt_id VARCHAR(100) NOT NULL, -- Unique identifier for this attempt
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  
  -- Indices snapshots (JSON)
  psychological_indices_snapshot JSONB NOT NULL,
  academic_indices_snapshot JSONB NOT NULL,
  
  -- ComposedOutput snapshot (JSON)
  composed_output_snapshot JSONB NOT NULL,
  
  -- Metadata
  branch VARCHAR(50),
  year INTEGER,
  execution_id VARCHAR(100),
  
  -- Constraints
  UNIQUE(user_id, attempt_id)
);

CREATE INDEX IF NOT EXISTS idx_career_results_history_user_id ON user_career_results_history(user_id);
CREATE INDEX IF NOT EXISTS idx_career_results_history_created_at ON user_career_results_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_career_results_history_attempt_id ON user_career_results_history(attempt_id);
CREATE INDEX IF NOT EXISTS idx_career_results_history_user_created ON user_career_results_history(user_id, created_at DESC);

COMMENT ON TABLE user_career_results_history IS 'Historical snapshots of career simulation results for trend analysis';
COMMENT ON COLUMN user_career_results_history.attempt_id IS 'Unique identifier for this simulation attempt';
COMMENT ON COLUMN user_career_results_history.psychological_indices_snapshot IS 'JSON snapshot of user_signal_indices at time of execution';
COMMENT ON COLUMN user_career_results_history.academic_indices_snapshot IS 'JSON snapshot of user_academic_indices at time of execution';
COMMENT ON COLUMN user_career_results_history.composed_output_snapshot IS 'JSON snapshot of ComposedOutput from orchestration';

-- =====================================================
-- FUNCTION: get_latest_career_result
-- Purpose: Get the most recent career result for a user
-- =====================================================
CREATE OR REPLACE FUNCTION get_latest_career_result(
  p_user_id UUID
)
RETURNS TABLE (
  id UUID,
  user_id UUID,
  attempt_id VARCHAR,
  created_at TIMESTAMP WITH TIME ZONE,
  psychological_indices_snapshot JSONB,
  academic_indices_snapshot JSONB,
  composed_output_snapshot JSONB,
  branch VARCHAR,
  year INTEGER,
  execution_id VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    crh.id,
    crh.user_id,
    crh.attempt_id,
    crh.created_at,
    crh.psychological_indices_snapshot,
    crh.academic_indices_snapshot,
    crh.composed_output_snapshot,
    crh.branch,
    crh.year,
    crh.execution_id
  FROM user_career_results_history crh
  WHERE crh.user_id = p_user_id
  ORDER BY crh.created_at DESC
  LIMIT 1;
END;
$$;

-- =====================================================
-- FUNCTION: get_career_results_history
-- Purpose: Get all career results for a user (ordered by date)
-- =====================================================
CREATE OR REPLACE FUNCTION get_career_results_history(
  p_user_id UUID,
  p_limit INTEGER DEFAULT 10
)
RETURNS TABLE (
  id UUID,
  user_id UUID,
  attempt_id VARCHAR,
  created_at TIMESTAMP WITH TIME ZONE,
  psychological_indices_snapshot JSONB,
  academic_indices_snapshot JSONB,
  composed_output_snapshot JSONB,
  branch VARCHAR,
  year INTEGER,
  execution_id VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    crh.id,
    crh.user_id,
    crh.attempt_id,
    crh.created_at,
    crh.psychological_indices_snapshot,
    crh.academic_indices_snapshot,
    crh.composed_output_snapshot,
    crh.branch,
    crh.year,
    crh.execution_id
  FROM user_career_results_history crh
  WHERE crh.user_id = p_user_id
  ORDER BY crh.created_at DESC
  LIMIT p_limit;
END;
$$;

COMMENT ON FUNCTION get_latest_career_result(UUID) IS 'Get the most recent career simulation result for a user';
COMMENT ON FUNCTION get_career_results_history(UUID, INTEGER) IS 'Get historical career simulation results for a user (limited)';

