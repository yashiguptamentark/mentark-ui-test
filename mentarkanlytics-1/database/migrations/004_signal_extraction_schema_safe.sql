-- =====================================================
-- MIGRATION 004: Signal Extraction Schema (SAFE VERSION)
-- Core data structure for Mentark signal extraction platform
-- =====================================================
-- 
-- This version safely handles existing tables by checking for columns
-- Use this if you have existing data you want to preserve
-- =====================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TABLE 1: signal_definitions
-- Purpose: Canonical signal dictionary (append-only, immutable)
-- =====================================================
CREATE TABLE IF NOT EXISTS signal_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_name VARCHAR(100) NOT NULL UNIQUE,
  domain VARCHAR(50) NOT NULL CHECK (domain IN (
    'Cognitive',
    'Problem Solving',
    'Learning',
    'Attention',
    'Stress',
    'Emotional',
    'Motivation',
    'Decision / Risk',
    'Self-Perception',
    'Communication'
  )),
  definition TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  deprecated BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add missing columns if table exists but is missing them
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'signal_definitions') THEN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'signal_definitions' AND column_name = 'version') THEN
      ALTER TABLE signal_definitions ADD COLUMN version INTEGER NOT NULL DEFAULT 1;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'signal_definitions' AND column_name = 'deprecated') THEN
      ALTER TABLE signal_definitions ADD COLUMN deprecated BOOLEAN NOT NULL DEFAULT FALSE;
    END IF;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_signal_definitions_name ON signal_definitions(signal_name);
CREATE INDEX IF NOT EXISTS idx_signal_definitions_domain ON signal_definitions(domain);
CREATE INDEX IF NOT EXISTS idx_signal_definitions_deprecated ON signal_definitions(deprecated) WHERE deprecated = FALSE;

COMMENT ON TABLE signal_definitions IS 'Canonical signal dictionary - append-only, never delete';
COMMENT ON COLUMN signal_definitions.signal_name IS 'Unique identifier for the signal (immutable)';
COMMENT ON COLUMN signal_definitions.deprecated IS 'Signals are never deleted, only marked deprecated';

-- =====================================================
-- TABLE 2: questions
-- Purpose: Optional metadata table (audit only, no logic dependency)
-- =====================================================
CREATE TABLE IF NOT EXISTS questions (
  question_id VARCHAR(100) PRIMARY KEY,
  category VARCHAR(100),
  text TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add missing columns if table exists
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'questions') THEN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'questions' AND column_name = 'version') THEN
      ALTER TABLE questions ADD COLUMN version INTEGER NOT NULL DEFAULT 1;
    END IF;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(category);
CREATE INDEX IF NOT EXISTS idx_questions_version ON questions(version);

COMMENT ON TABLE questions IS 'Optional metadata table for audit purposes only - no logic depends on this';
COMMENT ON COLUMN questions.question_id IS 'String identifier (not UUID) - matches UI question keys';

-- =====================================================
-- TABLE 3: question_options
-- Purpose: UI display layer (no intelligence, pure presentation)
-- =====================================================
CREATE TABLE IF NOT EXISTS question_options (
  option_id VARCHAR(100) PRIMARY KEY,
  question_id VARCHAR(100) NOT NULL,
  label VARCHAR(10) NOT NULL CHECK (label IN ('A', 'B', 'C', 'D', 'E')),
  text TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add missing columns if table exists
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'question_options') THEN
    -- Add question_id if missing (before foreign key)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'question_options' AND column_name = 'question_id') THEN
      ALTER TABLE question_options ADD COLUMN question_id VARCHAR(100);
    END IF;
    -- Add label if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'question_options' AND column_name = 'label') THEN
      ALTER TABLE question_options ADD COLUMN label VARCHAR(10);
    END IF;
    -- Add text if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'question_options' AND column_name = 'text') THEN
      ALTER TABLE question_options ADD COLUMN text TEXT;
    END IF;
    -- Add display_order if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'question_options' AND column_name = 'display_order') THEN
      ALTER TABLE question_options ADD COLUMN display_order INTEGER DEFAULT 0;
    END IF;
    -- Add created_at if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'question_options' AND column_name = 'created_at') THEN
      ALTER TABLE question_options ADD COLUMN created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW();
    END IF;
    -- Add updated_at if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'question_options' AND column_name = 'updated_at') THEN
      ALTER TABLE question_options ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW();
    END IF;
  END IF;
END $$;

-- Add foreign key constraint if it doesn't exist (only if questions table exists)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'questions') THEN
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints 
      WHERE constraint_name = 'question_options_question_id_fkey'
      AND table_name = 'question_options'
    ) THEN
      ALTER TABLE question_options 
      ADD CONSTRAINT question_options_question_id_fkey 
      FOREIGN KEY (question_id) REFERENCES questions(question_id) ON DELETE CASCADE;
    END IF;
  END IF;
END $$;

-- Create indexes (after columns are ensured to exist)
CREATE INDEX IF NOT EXISTS idx_question_options_question_id ON question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_question_options_label ON question_options(question_id, label);

COMMENT ON TABLE question_options IS 'UI display layer - pure presentation, no intelligence';
COMMENT ON COLUMN question_options.option_id IS 'String identifier (not UUID) - matches UI option keys';

-- =====================================================
-- TABLE 4: option_signal_map
-- Purpose: Core signal wiring - deterministic signal extraction rules
-- =====================================================
CREATE TABLE IF NOT EXISTS option_signal_map (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  option_id VARCHAR(100) NOT NULL REFERENCES question_options(option_id) ON DELETE CASCADE,
  signal_id UUID NOT NULL REFERENCES signal_definitions(id) ON DELETE RESTRICT,
  delta INTEGER NOT NULL CHECK (delta IN (-1, 0, 1)),
  weight DECIMAL(5, 2) NOT NULL DEFAULT 1.0 CHECK (weight >= 0 AND weight <= 10.0),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add missing columns if table exists
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'option_signal_map') THEN
    -- Add core columns if missing (required for foreign keys)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'option_signal_map' AND column_name = 'option_id') THEN
      ALTER TABLE option_signal_map ADD COLUMN option_id VARCHAR(100);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'option_signal_map' AND column_name = 'signal_id') THEN
      ALTER TABLE option_signal_map ADD COLUMN signal_id UUID;
    END IF;
    -- Add other columns
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'option_signal_map' AND column_name = 'version') THEN
      ALTER TABLE option_signal_map ADD COLUMN version INTEGER NOT NULL DEFAULT 1;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'option_signal_map' AND column_name = 'weight') THEN
      ALTER TABLE option_signal_map ADD COLUMN weight DECIMAL(5, 2) NOT NULL DEFAULT 1.0;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'option_signal_map' AND column_name = 'delta') THEN
      ALTER TABLE option_signal_map ADD COLUMN delta INTEGER NOT NULL DEFAULT 0;
    END IF;
  END IF;
END $$;

-- Add foreign key constraints if they don't exist
DO $$
BEGIN
  -- Add option_id foreign key if missing
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'question_options') THEN
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints 
      WHERE constraint_name = 'option_signal_map_option_id_fkey'
      AND table_name = 'option_signal_map'
    ) THEN
      ALTER TABLE option_signal_map 
      ADD CONSTRAINT option_signal_map_option_id_fkey 
      FOREIGN KEY (option_id) REFERENCES question_options(option_id) ON DELETE CASCADE;
    END IF;
  END IF;
  
  -- Add signal_id foreign key if missing
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'signal_definitions') THEN
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints 
      WHERE constraint_name = 'option_signal_map_signal_id_fkey'
      AND table_name = 'option_signal_map'
    ) THEN
      ALTER TABLE option_signal_map 
      ADD CONSTRAINT option_signal_map_signal_id_fkey 
      FOREIGN KEY (signal_id) REFERENCES signal_definitions(id) ON DELETE RESTRICT;
    END IF;
  END IF;
END $$;

-- Add unique constraint if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'option_signal_map_option_id_signal_id_version_key'
  ) THEN
    ALTER TABLE option_signal_map 
    ADD CONSTRAINT option_signal_map_option_id_signal_id_version_key 
    UNIQUE(option_id, signal_id, version);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_option_signal_map_option_id ON option_signal_map(option_id);
CREATE INDEX IF NOT EXISTS idx_option_signal_map_signal_id ON option_signal_map(signal_id);
CREATE INDEX IF NOT EXISTS idx_option_signal_map_version ON option_signal_map(version);
CREATE INDEX IF NOT EXISTS idx_option_signal_map_delta ON option_signal_map(delta);

COMMENT ON TABLE option_signal_map IS 'Core signal wiring - deterministic mapping from options to signals';
COMMENT ON COLUMN option_signal_map.delta IS 'Signal change: -1 (decrease), 0 (neutral), +1 (increase)';
COMMENT ON COLUMN option_signal_map.weight IS 'Multiplier for signal impact (0.0 to 10.0)';
COMMENT ON COLUMN option_signal_map.version IS 'Versioning for signal mapping changes over time';

-- =====================================================
-- TABLE 5: user_responses
-- Purpose: Immutable raw answer log (never updated or deleted)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id VARCHAR(100) NOT NULL,
  option_id VARCHAR(100) NOT NULL,
  answered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  session_id UUID, -- Optional: link to diagnostic session if exists
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add missing columns if table exists
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'user_responses') THEN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_responses' AND column_name = 'session_id') THEN
      ALTER TABLE user_responses ADD COLUMN session_id UUID;
    END IF;
  END IF;
END $$;

-- Add foreign key constraint if it doesn't exist
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'users') THEN
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints 
      WHERE constraint_name = 'user_responses_user_id_fkey'
      AND table_name = 'user_responses'
    ) THEN
      ALTER TABLE user_responses 
      ADD CONSTRAINT user_responses_user_id_fkey 
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
    END IF;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_user_responses_user_id ON user_responses(user_id);
CREATE INDEX IF NOT EXISTS idx_user_responses_question_id ON user_responses(question_id);
CREATE INDEX IF NOT EXISTS idx_user_responses_option_id ON user_responses(option_id);
CREATE INDEX IF NOT EXISTS idx_user_responses_answered_at ON user_responses(answered_at);
CREATE INDEX IF NOT EXISTS idx_user_responses_session_id ON user_responses(session_id) WHERE session_id IS NOT NULL;

COMMENT ON TABLE user_responses IS 'Immutable raw answer log - never updated or deleted';
COMMENT ON COLUMN user_responses.question_id IS 'String identifier matching questions.question_id';
COMMENT ON COLUMN user_responses.option_id IS 'String identifier matching question_options.option_id';

-- =====================================================
-- TABLE 6: user_signal_scores
-- Purpose: Aggregated signal state (truth layer - all analytics read from here)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_signal_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  signal_id UUID NOT NULL REFERENCES signal_definitions(id) ON DELETE RESTRICT,
  raw_score DECIMAL(10, 2) NOT NULL DEFAULT 0.0,
  normalized_score DECIMAL(5, 2), -- Nullable for now (normalization logic comes later)
  version INTEGER NOT NULL DEFAULT 1,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Add missing columns if table exists
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'user_signal_scores') THEN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_signal_scores' AND column_name = 'version') THEN
      ALTER TABLE user_signal_scores ADD COLUMN version INTEGER NOT NULL DEFAULT 1;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_signal_scores' AND column_name = 'normalized_score') THEN
      ALTER TABLE user_signal_scores ADD COLUMN normalized_score DECIMAL(5, 2);
    END IF;
  END IF;
END $$;

-- Add foreign key constraints if they don't exist
DO $$
BEGIN
  -- Add user_id foreign key if missing
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'users') THEN
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints 
      WHERE constraint_name = 'user_signal_scores_user_id_fkey'
      AND table_name = 'user_signal_scores'
    ) THEN
      ALTER TABLE user_signal_scores 
      ADD CONSTRAINT user_signal_scores_user_id_fkey 
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
    END IF;
  END IF;
  
  -- Add signal_id foreign key if missing
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'signal_definitions') THEN
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints 
      WHERE constraint_name = 'user_signal_scores_signal_id_fkey'
      AND table_name = 'user_signal_scores'
    ) THEN
      ALTER TABLE user_signal_scores 
      ADD CONSTRAINT user_signal_scores_signal_id_fkey 
      FOREIGN KEY (signal_id) REFERENCES signal_definitions(id) ON DELETE RESTRICT;
    END IF;
  END IF;
END $$;

-- Add unique constraint if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'user_signal_scores_user_id_signal_id_version_key'
  ) THEN
    ALTER TABLE user_signal_scores 
    ADD CONSTRAINT user_signal_scores_user_id_signal_id_version_key 
    UNIQUE(user_id, signal_id, version);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_user_signal_scores_user_id ON user_signal_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_user_signal_scores_signal_id ON user_signal_scores(signal_id);
CREATE INDEX IF NOT EXISTS idx_user_signal_scores_version ON user_signal_scores(version);
CREATE INDEX IF NOT EXISTS idx_user_signal_scores_last_updated ON user_signal_scores(last_updated);
CREATE INDEX IF NOT EXISTS idx_user_signal_scores_user_signal ON user_signal_scores(user_id, signal_id);

COMMENT ON TABLE user_signal_scores IS 'Aggregated signal state - truth layer for all analytics';
COMMENT ON COLUMN user_signal_scores.raw_score IS 'Accumulated signal score from all responses';
COMMENT ON COLUMN user_signal_scores.normalized_score IS 'Normalized score (nullable until normalization logic implemented)';
COMMENT ON COLUMN user_signal_scores.version IS 'Version of signal calculation algorithm';

-- =====================================================
-- SEED DATA: Insert Signal Canon v1 (49 signals - FINAL and IMMUTABLE)
-- =====================================================

-- Cognitive Domain (7 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('cognitive_structure_preference', 'Cognitive', 'Preference for structured vs unstructured thinking patterns', 1),
('cognitive_big_picture_bias', 'Cognitive', 'Tendency to focus on high-level concepts vs details', 1),
('cognitive_abstract_reasoning', 'Cognitive', 'Ability to reason with abstract concepts', 1),
('cognitive_exploratory_bias', 'Cognitive', 'Tendency to explore multiple possibilities vs commit early', 1),
('cognitive_decision_speed', 'Cognitive', 'Speed of decision-making under uncertainty', 1),
('cognitive_ambiguity_tolerance', 'Cognitive', 'Comfort level with ambiguous or incomplete information', 1),
('cognitive_instruction_dependence', 'Cognitive', 'Reliance on external instructions vs self-direction', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Problem Solving Domain (6 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('problem_decomposition_skill', 'Problem Solving', 'Ability to break complex problems into smaller parts', 1),
('problem_execution_consistency', 'Problem Solving', 'Consistency in executing problem-solving steps', 1),
('problem_action_bias', 'Problem Solving', 'Tendency to take action vs analyze further', 1),
('problem_iteration_patience', 'Problem Solving', 'Patience for iterative refinement of solutions', 1),
('problem_commitment_confidence', 'Problem Solving', 'Confidence in committing to a solution path', 1),
('problem_avoidance_tendency', 'Problem Solving', 'Tendency to avoid or delay difficult problems', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Learning Domain (6 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('learning_speed', 'Learning', 'Rate of acquiring new knowledge or skills', 1),
('learning_adaptability', 'Learning', 'Ability to adapt learning strategies to new contexts', 1),
('learning_applied_preference', 'Learning', 'Preference for hands-on application vs theoretical study', 1),
('learning_theoretical_preference', 'Learning', 'Preference for theoretical understanding vs practical application', 1),
('learning_self_direction', 'Learning', 'Ability to direct own learning without external guidance', 1),
('learning_disengagement_risk', 'Learning', 'Risk of disengaging when material becomes difficult', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Attention Domain (5 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('attention_focus_stability', 'Attention', 'Ability to maintain focus on a single task', 1),
('attention_context_switching', 'Attention', 'Ability to switch between different tasks or contexts', 1),
('energy_consistency', 'Attention', 'Consistency of energy levels across time', 1),
('energy_burst_bias', 'Attention', 'Tendency toward burst work vs sustained effort', 1),
('attention_distraction_sensitivity', 'Attention', 'Susceptibility to external distractions', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Stress Domain (5 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('stress_pressure_tolerance', 'Stress', 'Ability to perform under pressure and stress', 1),
('stress_cognitive_clarity', 'Stress', 'Maintenance of clear thinking under stress', 1),
('stress_recovery_speed', 'Stress', 'Speed of recovery from stressful situations', 1),
('stress_error_proneness', 'Stress', 'Tendency to make errors when under stress', 1),
('stress_freeze_risk', 'Stress', 'Risk of freezing or shutting down under extreme stress', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Emotional Domain (4 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('emotional_regulation_strength', 'Emotional', 'Ability to regulate emotional responses', 1),
('emotional_resilience', 'Emotional', 'Ability to bounce back from emotional setbacks', 1),
('emotional_self_criticism', 'Emotional', 'Tendency toward self-critical thoughts', 1),
('emotional_avoidance_tendency', 'Emotional', 'Tendency to avoid emotionally difficult situations', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Motivation Domain (5 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('motivation_intrinsic_drive', 'Motivation', 'Internal motivation independent of external rewards', 1),
('motivation_progress_drive', 'Motivation', 'Motivation driven by seeing progress and improvement', 1),
('motivation_recognition_dependence', 'Motivation', 'Dependence on external recognition or validation', 1),
('motivation_security_drive', 'Motivation', 'Motivation driven by security and stability needs', 1),
('motivation_fear_based', 'Motivation', 'Motivation driven by fear of negative outcomes', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Decision / Risk Domain (5 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('risk_tolerance_level', 'Decision / Risk', 'Comfort level with taking risks', 1),
('uncertainty_comfort', 'Decision / Risk', 'Comfort level with uncertain outcomes', 1),
('decision_decisiveness', 'Decision / Risk', 'Ability to make decisions quickly and confidently', 1),
('decision_delay_tendency', 'Decision / Risk', 'Tendency to delay decisions when possible', 1),
('stability_preference', 'Decision / Risk', 'Preference for stable, predictable situations', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Self-Perception Domain (4 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('self_confidence_calibration', 'Self-Perception', 'Accuracy of self-confidence assessment', 1),
('self_comparison_sensitivity', 'Self-Perception', 'Sensitivity to comparing self with others', 1),
('self_decision_autonomy', 'Self-Perception', 'Perceived autonomy in making decisions', 1),
('self_identity_stability', 'Self-Perception', 'Stability of self-identity and self-concept', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- Communication Domain (5 signals)
INSERT INTO signal_definitions (signal_name, domain, definition, version) VALUES
('communication_verbal_expression', 'Communication', 'Ability to express thoughts verbally', 1),
('communication_written_expression', 'Communication', 'Ability to express thoughts in writing', 1),
('communication_visual_thinking', 'Communication', 'Tendency to think and communicate visually', 1),
('communication_internal_processing', 'Communication', 'Preference for internal processing vs external expression', 1),
('communication_social_inhibition', 'Communication', 'Tendency to inhibit communication in social contexts', 1)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT COUNT(*) FROM signal_definitions; -- Should be 49
-- SELECT domain, COUNT(*) FROM signal_definitions GROUP BY domain ORDER BY domain;
-- SELECT * FROM signal_definitions WHERE deprecated = FALSE ORDER BY domain, signal_name;
-- =====================================================

