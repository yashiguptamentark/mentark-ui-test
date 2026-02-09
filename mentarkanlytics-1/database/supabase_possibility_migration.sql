-- =====================================================
-- MENTARK POSSIBILITY LAYER - SUPABASE MIGRATION
-- Tables for storing NEET and JEE Possibility Layer results
-- =====================================================
-- 
-- INSTRUCTIONS:
-- 1. Copy this entire file
-- 2. Go to Supabase Dashboard > SQL Editor
-- 3. Paste and run
-- 4. Tables will be created for possibility results
--
-- =====================================================

-- =====================================================
-- TABLE 1: possibility_sessions
-- Purpose: Track possibility layer sessions (one per user attempt)
-- =====================================================
CREATE TABLE IF NOT EXISTS possibility_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  attempt_type VARCHAR(20) NOT NULL CHECK (attempt_type IN ('first_time', 'repeater')),
  status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, exam_type, attempt_type, created_at) -- Allow multiple sessions but track each
);

CREATE INDEX IF NOT EXISTS idx_possibility_sessions_user_id ON possibility_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_possibility_sessions_exam_type ON possibility_sessions(exam_type);
CREATE INDEX IF NOT EXISTS idx_possibility_sessions_attempt_type ON possibility_sessions(attempt_type);
CREATE INDEX IF NOT EXISTS idx_possibility_sessions_status ON possibility_sessions(status);
CREATE INDEX IF NOT EXISTS idx_possibility_sessions_created_at ON possibility_sessions(created_at DESC);

COMMENT ON TABLE possibility_sessions IS 'Track possibility layer sessions for each user and exam type';
COMMENT ON COLUMN possibility_sessions.attempt_type IS 'first_time or repeater';

-- =====================================================
-- TABLE 2: possibility_responses_raw
-- Purpose: Store raw responses to possibility questions
-- =====================================================
CREATE TABLE IF NOT EXISTS possibility_responses_raw (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES possibility_sessions(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  question_key VARCHAR(50) NOT NULL,                  -- Question ID from code (e.g., "1", "2")
  selected_value TEXT NOT NULL,                       -- Can be single value or JSON array for multi-select
  is_multi_select BOOLEAN NOT NULL DEFAULT false,     -- true if selected_value is a JSON array
  answered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_possibility_responses_session_id ON possibility_responses_raw(session_id);
CREATE INDEX IF NOT EXISTS idx_possibility_responses_exam_type ON possibility_responses_raw(exam_type);
CREATE INDEX IF NOT EXISTS idx_possibility_responses_question_key ON possibility_responses_raw(question_key);

COMMENT ON TABLE possibility_responses_raw IS 'Store raw responses to possibility layer questions';
COMMENT ON COLUMN possibility_responses_raw.selected_value IS 'Single value or JSON array for multi-select questions';
COMMENT ON COLUMN possibility_responses_raw.question_key IS 'Question ID from code (matches question.id in possibility questions)';

-- =====================================================
-- TABLE 3: possibility_results
-- Purpose: Store computed possibility results (domain scores, categories, etc.)
-- =====================================================
CREATE TABLE IF NOT EXISTS possibility_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES possibility_sessions(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  attempt_type VARCHAR(20) NOT NULL CHECK (attempt_type IN ('first_time', 'repeater')),
  
  -- Domain Scores (stored as JSONB for flexibility across exam types)
  domain_scores JSONB NOT NULL,                       -- Record<DomainId, DomainScore>
  
  -- Category Results
  categories JSONB NOT NULL,                          -- Array of CategoryResult
  recommended_category_ids TEXT[] NOT NULL,           -- Array of category IDs
  
  -- Built Capabilities
  built_cards JSONB NOT NULL,                         -- Array of BuiltCapabilityCard
  
  -- Simulations
  selected_simulations JSONB,                         -- Array of Simulation objects (optional)
  
  -- Drop Profile (optional, mainly for repeaters)
  drop_profile JSONB,                                 -- DropProfile object (optional)
  
  -- Metadata
  confidence_score DECIMAL(3, 2) NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 1),
  calculation_version VARCHAR(20) DEFAULT '1.0',      -- Track algorithm version
  calculation_details JSONB,                          -- Store signal mappings, weights, etc.
  
  generated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(session_id)                                  -- One result per session
);

CREATE INDEX IF NOT EXISTS idx_possibility_results_session_id ON possibility_results(session_id);
CREATE INDEX IF NOT EXISTS idx_possibility_results_exam_type ON possibility_results(exam_type);
CREATE INDEX IF NOT EXISTS idx_possibility_results_attempt_type ON possibility_results(attempt_type);
CREATE INDEX IF NOT EXISTS idx_possibility_results_recommended_categories ON possibility_results USING GIN(recommended_category_ids);
CREATE INDEX IF NOT EXISTS idx_possibility_results_domain_scores ON possibility_results USING GIN(domain_scores);
CREATE INDEX IF NOT EXISTS idx_possibility_results_generated_at ON possibility_results(generated_at DESC);

COMMENT ON TABLE possibility_results IS 'Store computed possibility layer results';
COMMENT ON COLUMN possibility_results.domain_scores IS 'JSONB object mapping domain IDs to DomainScore objects';
COMMENT ON COLUMN possibility_results.categories IS 'JSONB array of CategoryResult objects';
COMMENT ON COLUMN possibility_results.calculation_version IS 'Track algorithm version for future changes';

-- =====================================================
-- TABLE 4: possibility_ai_discoveries
-- Purpose: Store AI-generated category discoveries (optional, generated on-demand)
-- =====================================================
CREATE TABLE IF NOT EXISTS possibility_ai_discoveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES possibility_sessions(id) ON DELETE CASCADE,
  category_id VARCHAR(50) NOT NULL,                   -- e.g., "clinical_medicine", "core_engineering_tech"
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('jee', 'neet')),
  
  -- AI Discovery Content
  discovery_data JSONB NOT NULL,                      -- AICategoryDiscovery object
  
  -- AI Metadata
  ai_models_used TEXT[],                              -- ['openai-gpt-4o', 'gemini-1.5-flash', etc.]
  generated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  generation_cost_usd DECIMAL(10, 4),                -- Track API costs
  
  UNIQUE(session_id, category_id)                     -- One discovery per category per session
);

CREATE INDEX IF NOT EXISTS idx_possibility_ai_discoveries_session_id ON possibility_ai_discoveries(session_id);
CREATE INDEX IF NOT EXISTS idx_possibility_ai_discoveries_category_id ON possibility_ai_discoveries(category_id);
CREATE INDEX IF NOT EXISTS idx_possibility_ai_discoveries_exam_type ON possibility_ai_discoveries(exam_type);
CREATE INDEX IF NOT EXISTS idx_possibility_ai_discoveries_models ON possibility_ai_discoveries USING GIN(ai_models_used);

COMMENT ON TABLE possibility_ai_discoveries IS 'Store AI-generated category discoveries (generated on-demand when user expands category)';
COMMENT ON COLUMN possibility_ai_discoveries.discovery_data IS 'AICategoryDiscovery JSON object';
COMMENT ON COLUMN possibility_ai_discoveries.generation_cost_usd IS 'Track API costs for budgeting';

-- =====================================================
-- TRIGGERS: Update updated_at timestamps
-- =====================================================
DROP TRIGGER IF EXISTS update_possibility_sessions_updated_at ON possibility_sessions;
CREATE TRIGGER update_possibility_sessions_updated_at 
  BEFORE UPDATE ON possibility_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- HELPER VIEWS (Optional - for easier querying)
-- =====================================================

-- View: Get complete possibility results with user info
CREATE OR REPLACE VIEW possibility_results_detail_view AS
SELECT 
  pr.id AS result_id,
  pr.session_id,
  ps.user_id,
  u.anonymous_id,
  ps.exam_type,
  ps.attempt_type,
  ps.status,
  ps.created_at AS session_created_at,
  pr.domain_scores,
  pr.categories,
  pr.recommended_category_ids,
  pr.built_cards,
  pr.selected_simulations,
  pr.drop_profile,
  pr.confidence_score,
  pr.generated_at,
  COUNT(DISTINCT pra.id) AS response_count,
  COUNT(DISTINCT pad.id) AS ai_discovery_count
FROM possibility_results pr
JOIN possibility_sessions ps ON pr.session_id = ps.id
JOIN users u ON ps.user_id = u.id
LEFT JOIN possibility_responses_raw pra ON pr.session_id = pra.session_id
LEFT JOIN possibility_ai_discoveries pad ON pr.session_id = pad.session_id
GROUP BY pr.id, pr.session_id, ps.user_id, u.anonymous_id, ps.exam_type, ps.attempt_type, ps.status, ps.created_at,
         pr.domain_scores, pr.categories, pr.recommended_category_ids, pr.built_cards, pr.selected_simulations,
         pr.drop_profile, pr.confidence_score, pr.generated_at
ORDER BY pr.generated_at DESC;

COMMENT ON VIEW possibility_results_detail_view IS 'View showing complete possibility results with user and session info';

-- =====================================================
-- ROW LEVEL SECURITY (RLS) - Optional
-- Uncomment if you want to enable RLS for user data isolation
-- =====================================================

-- Enable RLS on tables (optional - uncomment if needed)
-- ALTER TABLE possibility_sessions ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE possibility_responses_raw ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE possibility_results ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE possibility_ai_discoveries ENABLE ROW LEVEL SECURITY;

-- Example RLS policies (adjust based on your auth requirements)
-- CREATE POLICY "Users can view their own possibility sessions" ON possibility_sessions
--   FOR SELECT USING (user_id = (SELECT id FROM users WHERE anonymous_id = current_setting('app.anonymous_id', true)));
-- 
-- CREATE POLICY "Users can insert their own possibility sessions" ON possibility_sessions
--   FOR INSERT WITH CHECK (user_id = (SELECT id FROM users WHERE anonymous_id = current_setting('app.anonymous_id', true)));

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- 
-- All tables created successfully!
-- 
-- Next steps:
-- 1. API route should call this after generating possibility results
-- 2. Store responses, results, and optional AI discoveries
-- 3. Link to users via anonymous_id
--
-- =====================================================




