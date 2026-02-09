-- =====================================================
-- MENTARK DIAGNOSTICS - SUPABASE DATABASE SCHEMA
-- Production-Ready Schema for Supabase PostgreSQL
-- =====================================================

-- Note: Supabase uses PostgreSQL 15, so all features are supported
-- Run this in Supabase SQL Editor: https://app.supabase.com/project/_/sql

-- =====================================================
-- TABLE 1: users
-- Purpose: User identification (anonymous or authenticated)
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,                    -- NULL for anonymous users
  anonymous_id VARCHAR(64) UNIQUE NOT NULL,     -- Browser fingerprint or generated ID
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  metadata JSONB                                -- Optional: device info, browser, etc.
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_users_anonymous_id ON users(anonymous_id);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active_at);

COMMENT ON TABLE users IS 'User identification for multi-attempt tracking';
COMMENT ON COLUMN users.anonymous_id IS 'Required for anonymous tracking (browser fingerprint or generated)';
COMMENT ON COLUMN users.metadata IS 'Flexible storage for device/browser info';

-- =====================================================
-- TABLE 2: diagnostic_sessions
-- Purpose: Track each diagnostic attempt (incomplete or complete)
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,        -- NULL if incomplete
  time_spent_seconds INTEGER,                   -- Total time taken
  current_section INTEGER DEFAULT 0,            -- Resume point
  current_question_index INTEGER DEFAULT 0,     -- Resume point
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON diagnostic_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_exam_type ON diagnostic_sessions(exam_type);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON diagnostic_sessions(status);
CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON diagnostic_sessions(started_at);
CREATE UNIQUE INDEX IF NOT EXISTS idx_sessions_user_active ON diagnostic_sessions(user_id, exam_type) 
  WHERE status = 'in_progress';  -- One active session per user per exam type

COMMENT ON TABLE diagnostic_sessions IS 'Track each diagnostic attempt (incomplete or complete)';
COMMENT ON COLUMN diagnostic_sessions.current_section IS 'Resume point for incomplete sessions';
COMMENT ON COLUMN diagnostic_sessions.current_question_index IS 'Resume point for incomplete sessions';

-- =====================================================
-- TABLE 3: diagnostic_responses
-- Purpose: Store individual question responses (raw data)
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  question_id VARCHAR(50) NOT NULL,             -- "q1", "q2", etc. (matches code)
  selected_value VARCHAR(255) NOT NULL,         -- The option value selected
  answered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, question_id)               -- One response per question per session
);

CREATE INDEX IF NOT EXISTS idx_responses_session_id ON diagnostic_responses(session_id);
CREATE INDEX IF NOT EXISTS idx_responses_question_id ON diagnostic_responses(question_id);

COMMENT ON TABLE diagnostic_responses IS 'Store individual question responses (raw data)';
COMMENT ON COLUMN diagnostic_responses.question_id IS 'Matches question ID from code ("q1", "q2", etc.)';
COMMENT ON COLUMN diagnostic_responses.selected_value IS 'The option value the user selected';

-- =====================================================
-- TABLE 4: diagnostic_scores
-- Purpose: Store deterministic scores (tag-based, when implemented)
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  academic_strength_score INTEGER NOT NULL CHECK (academic_strength_score >= 0 AND academic_strength_score <= 100),
  cognitive_blueprint_score INTEGER NOT NULL CHECK (cognitive_blueprint_score >= 0 AND cognitive_blueprint_score <= 100),
  exam_mindset_score INTEGER NOT NULL CHECK (exam_mindset_score >= 0 AND exam_mindset_score <= 100),
  study_habit_score INTEGER NOT NULL CHECK (study_habit_score >= 0 AND study_habit_score <= 100),
  rank_potential_score INTEGER NOT NULL CHECK (rank_potential_score >= 0 AND rank_potential_score <= 100),
  calculated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  calculation_version VARCHAR(20) DEFAULT '1.0', -- Track scoring algorithm version
  UNIQUE(session_id)                             -- One score set per session
);

CREATE INDEX IF NOT EXISTS idx_scores_session_id ON diagnostic_scores(session_id);
CREATE INDEX IF NOT EXISTS idx_scores_academic ON diagnostic_scores(academic_strength_score);
CREATE INDEX IF NOT EXISTS idx_scores_rank_potential ON diagnostic_scores(rank_potential_score);

COMMENT ON TABLE diagnostic_scores IS 'Store deterministic scores (tag-based, when implemented)';
COMMENT ON COLUMN diagnostic_scores.calculation_version IS 'Track algorithm version for future changes';

-- =====================================================
-- TABLE 5: ai_analysis_results
-- Purpose: Store AI-generated analysis (for reference, not recomputed)
-- =====================================================
CREATE TABLE IF NOT EXISTS ai_analysis_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  analysis_data JSONB NOT NULL,                 -- Full EnhancedAnalysisResult JSON
  ai_models_used TEXT[],                        -- ['gemini-2.5-flash', 'openai-gpt-4o', etc.]
  generated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  generation_cost_usd DECIMAL(10, 4),           -- Track API costs
  UNIQUE(session_id)                            -- One AI result per session
);

CREATE INDEX IF NOT EXISTS idx_ai_results_session_id ON ai_analysis_results(session_id);
CREATE INDEX IF NOT EXISTS idx_ai_results_generated_at ON ai_analysis_results(generated_at);
CREATE INDEX IF NOT EXISTS idx_ai_results_models ON ai_analysis_results USING GIN(ai_models_used);

COMMENT ON TABLE ai_analysis_results IS 'Store AI-generated analysis (for reference, not recomputed)';
COMMENT ON COLUMN ai_analysis_results.analysis_data IS 'Full EnhancedAnalysisResult JSON (store as-is, don''t normalize)';
COMMENT ON COLUMN ai_analysis_results.generation_cost_usd IS 'Track API costs for budgeting';

-- =====================================================
-- TABLE 6: tag_extractions
-- Purpose: Store extracted tags from responses (when tag system is implemented)
-- =====================================================
CREATE TABLE IF NOT EXISTS tag_extractions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  tag VARCHAR(100) NOT NULL,                    -- Tag name from dictionary
  count INTEGER NOT NULL DEFAULT 1,             -- How many times tag appeared
  source_questions TEXT[],                      -- Question IDs where tag came from
  extracted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, tag)                       -- One row per tag per session
);

CREATE INDEX IF NOT EXISTS idx_tags_session_id ON tag_extractions(session_id);
CREATE INDEX IF NOT EXISTS idx_tags_tag_name ON tag_extractions(tag);

COMMENT ON TABLE tag_extractions IS 'Store extracted tags from responses (when tag system is implemented)';
COMMENT ON COLUMN tag_extractions.tag IS 'Tag name (e.g., "strong_math", "panic_prone")';
COMMENT ON COLUMN tag_extractions.source_questions IS 'Which questions contributed this tag';

-- =====================================================
-- TABLE 7: rank_predictions
-- Purpose: Store rank prediction outputs
-- =====================================================
CREATE TABLE IF NOT EXISTS rank_predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  estimated_score INTEGER NOT NULL,             -- JEE: 0-300, NEET: 0-720
  score_range_low INTEGER NOT NULL,
  score_range_high INTEGER NOT NULL,
  predicted_rank_range VARCHAR(50) NOT NULL,    -- "5000-15000"
  stability_index INTEGER NOT NULL CHECK (stability_index >= 0 AND stability_index <= 100),
  improvement_potential INTEGER NOT NULL CHECK (improvement_potential >= 0 AND improvement_potential <= 100),
  confidence_level INTEGER NOT NULL CHECK (confidence_level >= 0 AND confidence_level <= 100),
  risk_level VARCHAR(20) NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  predicted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  prediction_version VARCHAR(20) DEFAULT '1.0', -- Track prediction algorithm version
  UNIQUE(session_id)                            -- One prediction per session
);

CREATE INDEX IF NOT EXISTS idx_rank_predictions_session_id ON rank_predictions(session_id);
CREATE INDEX IF NOT EXISTS idx_rank_predictions_estimated_score ON rank_predictions(estimated_score);
CREATE INDEX IF NOT EXISTS idx_rank_predictions_risk_level ON rank_predictions(risk_level);

COMMENT ON TABLE rank_predictions IS 'Store rank prediction outputs';
COMMENT ON COLUMN rank_predictions.prediction_version IS 'Track algorithm version';

-- =====================================================
-- TRIGGER: Update updated_at timestamp
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_diagnostic_sessions_updated_at ON diagnostic_sessions;
CREATE TRIGGER update_diagnostic_sessions_updated_at 
  BEFORE UPDATE ON diagnostic_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- ROW LEVEL SECURITY (RLS) - Optional
-- Uncomment if you want to enable RLS for user data isolation
-- =====================================================

-- Enable RLS on tables (optional - uncomment if needed)
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE diagnostic_sessions ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE diagnostic_responses ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE diagnostic_scores ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE ai_analysis_results ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tag_extractions ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE rank_predictions ENABLE ROW LEVEL SECURITY;

-- Example RLS policies (adjust based on your auth requirements)
-- CREATE POLICY "Users can view their own data" ON users
--   FOR SELECT USING (auth.uid() = id OR anonymous_id = current_setting('app.anonymous_id', true));
-- 
-- CREATE POLICY "Users can insert their own data" ON users
--   FOR INSERT WITH CHECK (auth.uid() = id OR anonymous_id = current_setting('app.anonymous_id', true));

-- =====================================================
-- SCHEMA COMPLETE
-- =====================================================

