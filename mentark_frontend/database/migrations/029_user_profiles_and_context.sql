-- =====================================================
-- MIGRATION 029: User Profiles & Real-Time Context System
-- Purpose: Normalized schema for user profiles, educational background, 
--          real-time academic context, and quiz attempts
-- =====================================================

-- =====================================================
-- TABLE 1: user_profiles
-- Purpose: Basic user identity data (collected once, before first quiz)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 17 AND age <= 22),
  gender VARCHAR(20) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other', 'Prefer not to say')),
  city_name VARCHAR(100) NOT NULL,
  city_state VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(user_id) -- One profile per user
);

CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_city ON user_profiles(city_name, city_state);
CREATE INDEX IF NOT EXISTS idx_user_profiles_age ON user_profiles(age);

COMMENT ON TABLE user_profiles IS 'Basic user identity data collected once before first quiz';
COMMENT ON COLUMN user_profiles.age IS 'Numeric age: 17, 18, 19, 20, 21, or 22';

-- =====================================================
-- TABLE 2: educational_background
-- Purpose: Educational institution information (school/college/university)
-- =====================================================
CREATE TABLE IF NOT EXISTS educational_background (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  institution_type VARCHAR(20) NOT NULL CHECK (institution_type IN ('College', 'School', 'JuniorCollege')),
  institution_name VARCHAR(255) NOT NULL,
  institution_id VARCHAR(100), -- Nullable: ID from UGC/AICTE dataset if available
  institution_source VARCHAR(20) NOT NULL CHECK (institution_source IN ('UGC', 'AICTE', 'Library', 'Manual')),
  city_name VARCHAR(100) NOT NULL,
  city_state VARCHAR(100) NOT NULL,
  degree_type VARCHAR(50), -- Nullable: Only for graduate level (Engineering, BCom, BBA, BA, Other)
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(user_id) -- One educational background per user (can update later if needed)
);

CREATE INDEX IF NOT EXISTS idx_educational_background_user_id ON educational_background(user_id);
CREATE INDEX IF NOT EXISTS idx_educational_background_institution ON educational_background(institution_type, institution_source);
CREATE INDEX IF NOT EXISTS idx_educational_background_city ON educational_background(city_name, city_state);
CREATE INDEX IF NOT EXISTS idx_educational_background_degree ON educational_background(degree_type) WHERE degree_type IS NOT NULL;

COMMENT ON TABLE educational_background IS 'Educational institution information (college/school/junior college)';
COMMENT ON COLUMN educational_background.institution_id IS 'ID from UGC/AICTE dataset if available, NULL for manual entries';
COMMENT ON COLUMN educational_background.degree_type IS 'Only for graduate level: Engineering, BCom, BBA, BA, Other';

-- =====================================================
-- TABLE 3: real_time_context
-- Purpose: Auto-captured academic context derived from user navigation/actions
-- =====================================================
CREATE TABLE IF NOT EXISTS real_time_context (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_type VARCHAR(20), -- Nullable: 'JEE', 'NEET', NULL for graduate analytics
  academic_level VARCHAR(20) NOT NULL CHECK (academic_level IN ('11_12', 'Graduate')),
  class INTEGER CHECK (class IN (11, 12)), -- Nullable: Only for 11th-12th level
  stream VARCHAR(50), -- Nullable: 'Science', 'Commerce', 'Arts', or engineering stream
  degree_type VARCHAR(50), -- Nullable: 'Engineering', 'BCom', 'BBA', 'BA', 'Other'
  specialization VARCHAR(100), -- Nullable: Specialization within degree/stream
  year INTEGER CHECK (year >= 1 AND year <= 4), -- Nullable: Academic year (for graduate)
  source_trigger VARCHAR(255) NOT NULL, -- Which button/flow initiated this context (e.g., '/jee', '/graduate-analytics')
  context_metadata JSONB, -- Flexible storage for additional context details
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_real_time_context_user_id ON real_time_context(user_id);
CREATE INDEX IF NOT EXISTS idx_real_time_context_exam_type ON real_time_context(exam_type) WHERE exam_type IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_real_time_context_academic_level ON real_time_context(academic_level);
CREATE INDEX IF NOT EXISTS idx_real_time_context_stream ON real_time_context(stream) WHERE stream IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_real_time_context_degree ON real_time_context(degree_type) WHERE degree_type IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_real_time_context_source ON real_time_context(source_trigger);
CREATE INDEX IF NOT EXISTS idx_real_time_context_created ON real_time_context(created_at DESC);

COMMENT ON TABLE real_time_context IS 'Auto-captured academic context derived from user navigation (never asked in forms)';
COMMENT ON COLUMN real_time_context.source_trigger IS 'Which button/route/flow initiated this context capture';
COMMENT ON COLUMN real_time_context.context_metadata IS 'Additional context details as JSON (e.g., branch for engineering)';

-- =====================================================
-- TABLE 4: quiz_attempts
-- Purpose: Links quiz attempts with user, context, and attempt details
-- =====================================================
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  real_time_context_id UUID NOT NULL REFERENCES real_time_context(id) ON DELETE RESTRICT,
  attempt_type VARCHAR(50) NOT NULL, -- 'diagnostic', 'possibility', 'graduate_analytics', etc.
  session_id UUID, -- Nullable: Reference to existing session tables (diagnostic_sessions, career_stimulation_sessions, etc.)
  status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  time_spent_seconds INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_id ON quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_context_id ON quiz_attempts(real_time_context_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_attempt_type ON quiz_attempts(attempt_type);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_status ON quiz_attempts(status);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_started_at ON quiz_attempts(started_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_session_id ON quiz_attempts(session_id) WHERE session_id IS NOT NULL;

COMMENT ON TABLE quiz_attempts IS 'Links quiz attempts with user, real-time context, and attempt metadata';
COMMENT ON COLUMN quiz_attempts.session_id IS 'Reference to existing session tables (diagnostic_sessions, career_stimulation_sessions, etc.)';
COMMENT ON COLUMN quiz_attempts.attempt_type IS 'Type of quiz attempt: diagnostic, possibility, graduate_analytics, etc.';

-- =====================================================
-- TRIGGERS: Update updated_at timestamp
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
CREATE TRIGGER update_user_profiles_updated_at 
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_educational_background_updated_at ON educational_background;
CREATE TRIGGER update_educational_background_updated_at 
  BEFORE UPDATE ON educational_background
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_real_time_context_updated_at ON real_time_context;
CREATE TRIGGER update_real_time_context_updated_at 
  BEFORE UPDATE ON real_time_context
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_quiz_attempts_updated_at ON quiz_attempts;
CREATE TRIGGER update_quiz_attempts_updated_at 
  BEFORE UPDATE ON quiz_attempts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- MIGRATION 029 COMPLETE
-- =====================================================

