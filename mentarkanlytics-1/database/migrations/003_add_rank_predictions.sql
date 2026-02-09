-- =====================================================
-- MIGRATION 003: Add Rank Predictions Table
-- Adds table for rank prediction outputs (Phase 3)
-- Run this when rank prediction is implemented
-- =====================================================

-- =====================================================
-- TABLE 7: rank_predictions
-- =====================================================
CREATE TABLE IF NOT EXISTS rank_predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  estimated_score INTEGER NOT NULL,
  score_range_low INTEGER NOT NULL,
  score_range_high INTEGER NOT NULL,
  predicted_rank_range VARCHAR(50) NOT NULL,
  stability_index INTEGER NOT NULL CHECK (stability_index >= 0 AND stability_index <= 100),
  improvement_potential INTEGER NOT NULL CHECK (improvement_potential >= 0 AND improvement_potential <= 100),
  confidence_level INTEGER NOT NULL CHECK (confidence_level >= 0 AND confidence_level <= 100),
  risk_level VARCHAR(20) NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  predicted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  prediction_version VARCHAR(20) DEFAULT '1.0',
  UNIQUE(session_id)
);

CREATE INDEX IF NOT EXISTS idx_rank_predictions_session_id ON rank_predictions(session_id);
CREATE INDEX IF NOT EXISTS idx_rank_predictions_estimated_score ON rank_predictions(estimated_score);
CREATE INDEX IF NOT EXISTS idx_rank_predictions_risk_level ON rank_predictions(risk_level);

-- =====================================================
-- MIGRATION 003 COMPLETE
-- =====================================================

