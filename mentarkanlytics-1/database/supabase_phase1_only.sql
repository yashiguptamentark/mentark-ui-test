-- =====================================================
-- MENTARK DIAGNOSTICS - SUPABASE SCHEMA (PHASE 1 ONLY)
-- Core tables for immediate use
-- Run this first, then add Phase 2 & 3 later
-- =====================================================

-- =====================================================
-- TABLE 1: users
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,
  anonymous_id VARCHAR(64) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  metadata JSONB
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_users_anonymous_id ON users(anonymous_id);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active_at);

-- =====================================================
-- TABLE 2: diagnostic_sessions
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  time_spent_seconds INTEGER,
  current_section INTEGER DEFAULT 0,
  current_question_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON diagnostic_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_exam_type ON diagnostic_sessions(exam_type);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON diagnostic_sessions(status);
CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON diagnostic_sessions(started_at);
CREATE UNIQUE INDEX IF NOT EXISTS idx_sessions_user_active ON diagnostic_sessions(user_id, exam_type) 
  WHERE status = 'in_progress';

-- =====================================================
-- TABLE 3: diagnostic_responses
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  question_id VARCHAR(50) NOT NULL,
  selected_value VARCHAR(255) NOT NULL,
  answered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_responses_session_id ON diagnostic_responses(session_id);
CREATE INDEX IF NOT EXISTS idx_responses_question_id ON diagnostic_responses(question_id);

-- =====================================================
-- TABLE 4: ai_analysis_results
-- =====================================================
CREATE TABLE IF NOT EXISTS ai_analysis_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  analysis_data JSONB NOT NULL,
  ai_models_used TEXT[],
  generated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  generation_cost_usd DECIMAL(10, 4),
  UNIQUE(session_id)
);

CREATE INDEX IF NOT EXISTS idx_ai_results_session_id ON ai_analysis_results(session_id);
CREATE INDEX IF NOT EXISTS idx_ai_results_generated_at ON ai_analysis_results(generated_at);
CREATE INDEX IF NOT EXISTS idx_ai_results_models ON ai_analysis_results USING GIN(ai_models_used);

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
-- PHASE 1 COMPLETE
-- You now have: users, diagnostic_sessions, diagnostic_responses, ai_analysis_results
-- =====================================================

