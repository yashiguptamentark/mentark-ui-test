-- =====================================================
-- MENTARK DIAGNOSTICS - COMPLETE SUPABASE MIGRATION
-- Production-Ready Schema with All Tables
-- =====================================================
-- 
-- INSTRUCTIONS:
-- 1. Copy this entire file
-- 2. Go to Supabase Dashboard > SQL Editor
-- 3. Paste and run
-- 4. All tables will be created in the correct order
--
-- =====================================================

-- =====================================================
-- TABLE 1: tags (Master Tag Dictionary)
-- Purpose: Store all standardized tags with metadata
-- =====================================================
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tag VARCHAR(100) UNIQUE NOT NULL,                -- e.g., "strong_math", "panic_prone"
  category VARCHAR(20) NOT NULL CHECK (category IN ('academic', 'cognitive', 'mindset', 'habits', 'rank')),
  description TEXT NOT NULL,
  positive_impact BOOLEAN NOT NULL,               -- true = increases score, false = decreases
  default_weight INTEGER NOT NULL CHECK (default_weight >= -10 AND default_weight <= 10),
  affected_modules TEXT[] NOT NULL,               -- ['academic', 'cognitive', etc.]
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tags_tag_name ON tags(tag);
CREATE INDEX IF NOT EXISTS idx_tags_category ON tags(category);
CREATE INDEX IF NOT EXISTS idx_tags_affected_modules ON tags USING GIN(affected_modules);

COMMENT ON TABLE tags IS 'Master tag dictionary - all standardized tags used in questions';
COMMENT ON COLUMN tags.tag IS 'Tag name (lowercase, snake_case) - e.g., "strong_math"';
COMMENT ON COLUMN tags.default_weight IS 'Default impact weight (-10 to +10) on relevant score buckets';
COMMENT ON COLUMN tags.affected_modules IS 'Which score buckets this tag affects';

-- =====================================================
-- TABLE 2: questions
-- Purpose: Store all diagnostic questions (JEE and NEET)
-- =====================================================
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id VARCHAR(50) NOT NULL,               -- "1", "2", etc. (matches code)
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  question_text TEXT NOT NULL,
  question_type VARCHAR(20) NOT NULL DEFAULT 'single' CHECK (question_type IN ('single', 'multiple')),
  category VARCHAR(100) NOT NULL,                 -- e.g., "Subject Stability"
  module VARCHAR(20) NOT NULL CHECK (module IN ('academic', 'cognitive', 'mindset', 'habits', 'rank')),
  section VARCHAR(100) NOT NULL,                  -- e.g., "Academic Reality Check"
  display_order INTEGER NOT NULL,                 -- Order within exam type
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(exam_type, question_id)                 -- One question per ID per exam type
);

CREATE INDEX IF NOT EXISTS idx_questions_exam_type ON questions(exam_type);
CREATE INDEX IF NOT EXISTS idx_questions_module ON questions(module);
CREATE INDEX IF NOT EXISTS idx_questions_section ON questions(section);
CREATE INDEX IF NOT EXISTS idx_questions_display_order ON questions(exam_type, display_order);
CREATE INDEX IF NOT EXISTS idx_questions_active ON questions(exam_type, is_active) WHERE is_active = true;

COMMENT ON TABLE questions IS 'All diagnostic questions for JEE and NEET';
COMMENT ON COLUMN questions.question_id IS 'Question ID from code ("1", "2", etc.)';
COMMENT ON COLUMN questions.display_order IS 'Order in which question appears in diagnostic';

-- =====================================================
-- TABLE 3: question_options
-- Purpose: Store all options for each question
-- =====================================================
CREATE TABLE IF NOT EXISTS question_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_label TEXT NOT NULL,                     -- Display text
  option_value VARCHAR(255) NOT NULL,             -- Value used in responses
  display_order INTEGER NOT NULL,                 -- Order within question
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(question_id, option_value)              -- One option per value per question
);

CREATE INDEX IF NOT EXISTS idx_options_question_id ON question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_options_display_order ON question_options(question_id, display_order);

COMMENT ON TABLE question_options IS 'All options for each question';
COMMENT ON COLUMN question_options.option_value IS 'Value stored when user selects this option';

-- =====================================================
-- TABLE 4: question_option_tags
-- Purpose: Junction table linking options to tags (many-to-many)
-- =====================================================
CREATE TABLE IF NOT EXISTS question_option_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  option_id UUID NOT NULL REFERENCES question_options(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(option_id, tag_id)                       -- One tag per option (no duplicates)
);

CREATE INDEX IF NOT EXISTS idx_option_tags_option_id ON question_option_tags(option_id);
CREATE INDEX IF NOT EXISTS idx_option_tags_tag_id ON question_option_tags(tag_id);

COMMENT ON TABLE question_option_tags IS 'Junction table: which tags are associated with which options';

-- =====================================================
-- TABLE 5: users
-- Purpose: User identification (anonymous or authenticated)
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,                       -- NULL for anonymous users
  anonymous_id VARCHAR(64) UNIQUE NOT NULL,      -- Browser fingerprint or generated ID
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  metadata JSONB                                  -- Optional: device info, browser, etc.
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_users_anonymous_id ON users(anonymous_id);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active_at);

COMMENT ON TABLE users IS 'User identification for multi-attempt tracking';
COMMENT ON COLUMN users.anonymous_id IS 'Required for anonymous tracking (browser fingerprint or generated)';
COMMENT ON COLUMN users.metadata IS 'Flexible storage for device/browser info';

-- =====================================================
-- TABLE 6: diagnostic_sessions
-- Purpose: Track each diagnostic attempt (incomplete or complete)
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,         -- NULL if incomplete
  time_spent_seconds INTEGER,                    -- Total time taken
  current_section INTEGER DEFAULT 0,             -- Resume point
  current_question_index INTEGER DEFAULT 0,      -- Resume point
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
-- TABLE 7: diagnostic_responses
-- Purpose: Store individual question responses (raw data)
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_id UUID REFERENCES question_options(id) ON DELETE SET NULL,  -- Which option was selected
  selected_value VARCHAR(255) NOT NULL,            -- The option value selected (for redundancy)
  answered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, question_id)                 -- One response per question per session
);

CREATE INDEX IF NOT EXISTS idx_responses_session_id ON diagnostic_responses(session_id);
CREATE INDEX IF NOT EXISTS idx_responses_question_id ON diagnostic_responses(question_id);
CREATE INDEX IF NOT EXISTS idx_responses_option_id ON diagnostic_responses(option_id);

COMMENT ON TABLE diagnostic_responses IS 'Store individual question responses (raw data)';
COMMENT ON COLUMN diagnostic_responses.selected_value IS 'The option value the user selected (redundant but useful for queries)';

-- =====================================================
-- TABLE 7B: diagnostic_responses_raw
-- Purpose: Store raw frontend responses without requiring question UUID normalization.
-- Used during soft-launch and for backfill.
-- =====================================================
CREATE TABLE IF NOT EXISTS diagnostic_responses_raw (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  exam_type TEXT NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  question_key TEXT NOT NULL,                -- e.g., "1", "q1"
  selected_value TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',                  -- option tags as sent/derived
  answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (session_id, question_key)
);

CREATE INDEX IF NOT EXISTS idx_raw_responses_session_id ON diagnostic_responses_raw(session_id);

COMMENT ON TABLE diagnostic_responses_raw IS 'Stores raw frontend responses without requiring question UUID normalization. Used during soft-launch and for backfill.';

-- =====================================================
-- TABLE 8: tag_extractions
-- Purpose: Store extracted tags from responses (computed from selected options)
-- =====================================================
CREATE TABLE IF NOT EXISTS tag_extractions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  tag_name VARCHAR(100) NOT NULL,                 -- Redundant but useful for queries
  count INTEGER NOT NULL DEFAULT 1,               -- How many times tag appeared
  source_question_ids UUID[],                    -- Question IDs where tag came from
  extracted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, tag_id)                      -- One row per tag per session
);

CREATE INDEX IF NOT EXISTS idx_tags_session_id ON tag_extractions(session_id);
CREATE INDEX IF NOT EXISTS idx_tags_tag_id ON tag_extractions(tag_id);
CREATE INDEX IF NOT EXISTS idx_tags_tag_name ON tag_extractions(tag_name);
CREATE INDEX IF NOT EXISTS idx_tags_source_questions ON tag_extractions USING GIN(source_question_ids);

COMMENT ON TABLE tag_extractions IS 'Store extracted tags from responses (computed from selected options)';
COMMENT ON COLUMN tag_extractions.tag_name IS 'Tag name (redundant but useful for queries without joins)';
COMMENT ON COLUMN tag_extractions.source_question_ids IS 'Which questions contributed this tag';

-- =====================================================
-- TABLE 9: diagnostic_scores
-- Purpose: Store deterministic scores (tag-based calculation)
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
  calculation_details JSONB,                      -- Store tag weights used, formula details
  UNIQUE(session_id)                              -- One score set per session
);

CREATE INDEX IF NOT EXISTS idx_scores_session_id ON diagnostic_scores(session_id);
CREATE INDEX IF NOT EXISTS idx_scores_academic ON diagnostic_scores(academic_strength_score);
CREATE INDEX IF NOT EXISTS idx_scores_rank_potential ON diagnostic_scores(rank_potential_score);

COMMENT ON TABLE diagnostic_scores IS 'Store deterministic scores (tag-based calculation)';
COMMENT ON COLUMN diagnostic_scores.calculation_version IS 'Track algorithm version for future changes';
COMMENT ON COLUMN diagnostic_scores.calculation_details IS 'Store tag weights, formula parameters for transparency';

-- =====================================================
-- TABLE 10: ai_analysis_results
-- Purpose: Store AI-generated analysis (for reference, not recomputed)
-- =====================================================
CREATE TABLE IF NOT EXISTS ai_analysis_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  analysis_data JSONB NOT NULL,                   -- Full EnhancedAnalysisResult JSON
  ai_models_used TEXT[],                          -- ['gemini-2.5-flash', 'openai-gpt-4o', etc.]
  generated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  generation_cost_usd DECIMAL(10, 4),            -- Track API costs
  UNIQUE(session_id)                              -- One AI result per session
);

CREATE INDEX IF NOT EXISTS idx_ai_results_session_id ON ai_analysis_results(session_id);
CREATE INDEX IF NOT EXISTS idx_ai_results_generated_at ON ai_analysis_results(generated_at);
CREATE INDEX IF NOT EXISTS idx_ai_results_models ON ai_analysis_results USING GIN(ai_models_used);

COMMENT ON TABLE ai_analysis_results IS 'Store AI-generated analysis (for reference, not recomputed)';
COMMENT ON COLUMN ai_analysis_results.analysis_data IS 'Full EnhancedAnalysisResult JSON (store as-is, don''t normalize)';
COMMENT ON COLUMN ai_analysis_results.generation_cost_usd IS 'Track API costs for budgeting';

-- =====================================================
-- TABLE 11: rank_predictions
-- Purpose: Store rank prediction outputs
-- =====================================================
CREATE TABLE IF NOT EXISTS rank_predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES diagnostic_sessions(id) ON DELETE CASCADE,
  estimated_score INTEGER NOT NULL,               -- JEE: 0-300, NEET: 0-720
  score_range_low INTEGER NOT NULL,
  score_range_high INTEGER NOT NULL,
  predicted_rank_range VARCHAR(50) NOT NULL,       -- "5000-15000"
  stability_index INTEGER NOT NULL CHECK (stability_index >= 0 AND stability_index <= 100),
  improvement_potential INTEGER NOT NULL CHECK (improvement_potential >= 0 AND improvement_potential <= 100),
  confidence_level INTEGER NOT NULL CHECK (confidence_level >= 0 AND confidence_level <= 100),
  risk_level VARCHAR(20) NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  predicted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  prediction_version VARCHAR(20) DEFAULT '1.0',  -- Track prediction algorithm version
  prediction_details JSONB,                       -- Store model parameters, inputs used
  UNIQUE(session_id)                              -- One prediction per session
);

CREATE INDEX IF NOT EXISTS idx_rank_predictions_session_id ON rank_predictions(session_id);
CREATE INDEX IF NOT EXISTS idx_rank_predictions_estimated_score ON rank_predictions(estimated_score);
CREATE INDEX IF NOT EXISTS idx_rank_predictions_risk_level ON rank_predictions(risk_level);

COMMENT ON TABLE rank_predictions IS 'Store rank prediction outputs';
COMMENT ON COLUMN rank_predictions.prediction_version IS 'Track algorithm version';
COMMENT ON COLUMN rank_predictions.prediction_details IS 'Store model parameters, inputs for transparency';

-- =====================================================
-- TRIGGERS: Update updated_at timestamps
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to tables with updated_at column
DROP TRIGGER IF EXISTS update_tags_updated_at ON tags;
CREATE TRIGGER update_tags_updated_at 
  BEFORE UPDATE ON tags
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_questions_updated_at ON questions;
CREATE TRIGGER update_questions_updated_at 
  BEFORE UPDATE ON questions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_diagnostic_sessions_updated_at ON diagnostic_sessions;
CREATE TRIGGER update_diagnostic_sessions_updated_at 
  BEFORE UPDATE ON diagnostic_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- HELPER VIEWS (Optional - for easier querying)
-- =====================================================

-- View: Get all tags for a question option
CREATE OR REPLACE VIEW question_option_tags_view AS
SELECT 
  qo.id AS option_id,
  qo.question_id,
  qo.option_label,
  qo.option_value,
  t.id AS tag_id,
  t.tag AS tag_name,
  t.category AS tag_category,
  t.positive_impact,
  t.default_weight,
  t.affected_modules
FROM question_options qo
JOIN question_option_tags qot ON qo.id = qot.option_id
JOIN tags t ON qot.tag_id = t.id
ORDER BY qo.question_id, qo.display_order, t.tag;

COMMENT ON VIEW question_option_tags_view IS 'View showing all tags associated with each question option';

-- View: Get all responses with question and option details
CREATE OR REPLACE VIEW diagnostic_responses_detail_view AS
SELECT 
  dr.id AS response_id,
  dr.session_id,
  ds.exam_type,
  ds.user_id,
  q.id AS question_db_id,
  q.question_id AS question_code_id,
  q.question_text,
  q.module,
  q.section,
  qo.id AS option_db_id,
  qo.option_label,
  dr.selected_value,
  dr.answered_at
FROM diagnostic_responses dr
JOIN diagnostic_sessions ds ON dr.session_id = ds.id
JOIN questions q ON dr.question_id = q.id
LEFT JOIN question_options qo ON dr.option_id = qo.id
ORDER BY dr.session_id, q.display_order;

COMMENT ON VIEW diagnostic_responses_detail_view IS 'View showing responses with full question and option details';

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
-- MIGRATION COMPLETE
-- =====================================================
-- 
-- All tables created successfully!
-- 
-- Next steps:
-- 1. Populate tags table with tag dictionary data
-- 2. Populate questions table with JEE/NEET questions
-- 3. Populate question_options table with all options
-- 4. Populate question_option_tags table linking options to tags
--
-- =====================================================

