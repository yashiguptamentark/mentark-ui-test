-- =====================================================
-- MIGRATION 002: Add Scoring Tables
-- Adds tables for tag-based scoring (Phase 2)
-- Run this when tag system is implemented
-- =====================================================

-- =====================================================
-- TABLE 5: tag_extractions
-- =====================================================
CREATE TABLE IF NOT EXISTS tag_extractions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  tag VARCHAR(100) NOT NULL,
  count INTEGER NOT NULL DEFAULT 1,
  source_questions TEXT[],
  extracted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, tag)
);

CREATE INDEX IF NOT EXISTS idx_tags_session_id ON tag_extractions(session_id);
CREATE INDEX IF NOT EXISTS idx_tags_tag_name ON tag_extractions(tag);

-- =====================================================
-- TABLE 6: diagnostic_scores
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  academic_strength_score INTEGER NOT NULL CHECK (academic_strength_score >= 0 AND academic_strength_score <= 100),
  cognitive_blueprint_score INTEGER NOT NULL CHECK (cognitive_blueprint_score >= 0 AND cognitive_blueprint_score <= 100),
  exam_mindset_score INTEGER NOT NULL CHECK (exam_mindset_score >= 0 AND exam_mindset_score <= 100),
  study_habit_score INTEGER NOT NULL CHECK (study_habit_score >= 0 AND study_habit_score <= 100),
  rank_potential_score INTEGER NOT NULL CHECK (rank_potential_score >= 0 AND rank_potential_score <= 100),
  calculated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  calculation_version VARCHAR(20) DEFAULT '1.0',
  UNIQUE(session_id)
);

CREATE INDEX IF NOT EXISTS idx_scores_session_id ON diagnostic_scores(session_id);
CREATE INDEX IF NOT EXISTS idx_scores_academic ON diagnostic_scores(academic_strength_score);
CREATE INDEX IF NOT EXISTS idx_scores_rank_potential ON diagnostic_scores(rank_potential_score);

-- =====================================================
-- MIGRATION 002 COMPLETE
-- =====================================================

