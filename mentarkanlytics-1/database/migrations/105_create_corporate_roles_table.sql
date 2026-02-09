-- =====================================================
-- MIGRATION 105: Create Corporate Roles Table
-- Creates table for storing corporate role definitions
-- =====================================================

CREATE TABLE IF NOT EXISTS corporate_roles (
  role_id VARCHAR(100) PRIMARY KEY,
  job_title VARCHAR(200) NOT NULL,
  industry VARCHAR(100) NOT NULL,
  company_type VARCHAR(50) NOT NULL,
  cognitive_requirements JSONB NOT NULL,
  academic_requirements JSONB NOT NULL,
  skill_prerequisites TEXT[] NOT NULL,
  typical_tenure_years INTEGER[] NOT NULL CHECK (array_length(typical_tenure_years, 1) = 2),
  transition_checkpoint DECIMAL(3,1) NOT NULL,
  next_role_preparation JSONB NOT NULL,
  cognitive_load DECIMAL(3,2) NOT NULL CHECK (cognitive_load >= 0 AND cognitive_load <= 1),
  stress_risk DECIMAL(3,2) NOT NULL CHECK (stress_risk >= 0 AND stress_risk <= 1),
  learning_opportunity DECIMAL(3,2) NOT NULL CHECK (learning_opportunity >= 0 AND learning_opportunity <= 1),
  version VARCHAR(20) NOT NULL DEFAULT '1.0.0',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_corporate_roles_industry ON corporate_roles(industry);
CREATE INDEX IF NOT EXISTS idx_corporate_roles_company_type ON corporate_roles(company_type);
CREATE INDEX IF NOT EXISTS idx_corporate_roles_is_active ON corporate_roles(is_active) WHERE is_active = true;

COMMENT ON TABLE corporate_roles IS 'Stores corporate role definitions for career simulation';
COMMENT ON COLUMN corporate_roles.role_id IS 'Unique identifier for the role (e.g., cse_junior_backend_engineer)';
COMMENT ON COLUMN corporate_roles.cognitive_requirements IS 'JSON object mapping signal names to minimum thresholds';
COMMENT ON COLUMN corporate_roles.academic_requirements IS 'JSON object mapping academic signal names to minimum thresholds';
COMMENT ON COLUMN corporate_roles.next_role_preparation IS 'JSON object with skills_developed, cognitive_growth_areas, academic_growth_areas arrays';
