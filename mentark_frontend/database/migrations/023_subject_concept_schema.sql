-- =====================================================
-- MIGRATION 023: Subject & Concept Schema
-- Purpose: Store subject and concept definitions for academic analysis
-- =====================================================
-- 
-- This migration:
-- 1. Creates subjects table
-- 2. Creates concepts table
-- 3. Creates academic_question_mappings table
-- 4. Creates user_subject_scores table
-- 5. Creates user_concept_scores table
--
-- IMPORTANT:
-- - These tables store the structure for academic analysis
-- - Subject/concept definitions are inserted separately (via application code)
-- - Question mappings use placeholders initially
-- =====================================================

-- =====================================================
-- TABLE: subjects
-- Purpose: Store subject definitions by branch and year
-- =====================================================
CREATE TABLE IF NOT EXISTS subjects (
  subject_id VARCHAR(50) PRIMARY KEY,
  subject_name VARCHAR(200) NOT NULL,
  branch VARCHAR(10) NOT NULL CHECK (branch IN ('CSE', 'ME', 'ECE', 'EE')),
  year INTEGER NOT NULL CHECK (year >= 1 AND year <= 4),
  description TEXT,
  difficulty_level VARCHAR(20) CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_subjects_branch ON subjects(branch);
CREATE INDEX IF NOT EXISTS idx_subjects_year ON subjects(year);
CREATE INDEX IF NOT EXISTS idx_subjects_branch_year ON subjects(branch, year);

COMMENT ON TABLE subjects IS 'Subject definitions for each branch and year';
COMMENT ON COLUMN subjects.subject_id IS 'Unique identifier (e.g., CSE_Y1_MATHS)';
COMMENT ON COLUMN subjects.branch IS 'Engineering branch: CSE, ME, ECE, or EE';
COMMENT ON COLUMN subjects.year IS 'Academic year: 1, 2, 3, or 4';
COMMENT ON COLUMN subjects.difficulty_level IS 'Subject difficulty: beginner, intermediate, or advanced';

-- =====================================================
-- TABLE: concepts
-- Purpose: Store concept definitions within subjects
-- =====================================================
CREATE TABLE IF NOT EXISTS concepts (
  concept_id VARCHAR(50) PRIMARY KEY,
  concept_name VARCHAR(200) NOT NULL,
  subject_id VARCHAR(50) NOT NULL REFERENCES subjects(subject_id) ON DELETE CASCADE,
  description TEXT,
  difficulty_level VARCHAR(20) CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_concepts_subject_id ON concepts(subject_id);
CREATE INDEX IF NOT EXISTS idx_concepts_difficulty ON concepts(difficulty_level);

COMMENT ON TABLE concepts IS 'Concept definitions within subjects';
COMMENT ON COLUMN concepts.concept_id IS 'Unique identifier (e.g., CSE_Y1_PROG_BASICS)';
COMMENT ON COLUMN concepts.subject_id IS 'Parent subject identifier';

-- =====================================================
-- TABLE: concept_prerequisites
-- Purpose: Store prerequisite relationships between concepts
-- =====================================================
CREATE TABLE IF NOT EXISTS concept_prerequisites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id VARCHAR(50) NOT NULL REFERENCES concepts(concept_id) ON DELETE CASCADE,
  prerequisite_concept_id VARCHAR(50) NOT NULL REFERENCES concepts(concept_id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(concept_id, prerequisite_concept_id),
  CHECK (concept_id != prerequisite_concept_id)
);

CREATE INDEX IF NOT EXISTS idx_concept_prerequisites_concept_id ON concept_prerequisites(concept_id);
CREATE INDEX IF NOT EXISTS idx_concept_prerequisites_prereq_id ON concept_prerequisites(prerequisite_concept_id);

COMMENT ON TABLE concept_prerequisites IS 'Prerequisite relationships between concepts';
COMMENT ON COLUMN concept_prerequisites.concept_id IS 'Concept that requires the prerequisite';
COMMENT ON COLUMN concept_prerequisites.prerequisite_concept_id IS 'Prerequisite concept';

-- =====================================================
-- TABLE: academic_question_mappings
-- Purpose: Map academic questions to subjects and concepts
-- =====================================================
CREATE TABLE IF NOT EXISTS academic_question_mappings (
  mapping_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id VARCHAR(100) NOT NULL,
  subject_id VARCHAR(50) NOT NULL REFERENCES subjects(subject_id) ON DELETE CASCADE,
  concept_id VARCHAR(50) REFERENCES concepts(concept_id) ON DELETE CASCADE,
  weight DECIMAL(3,2) DEFAULT 1.0 CHECK (weight >= 0.0 AND weight <= 1.0),
  difficulty VARCHAR(20) CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_academic_question_mappings_question_id ON academic_question_mappings(question_id);
CREATE INDEX IF NOT EXISTS idx_academic_question_mappings_subject_id ON academic_question_mappings(subject_id);
CREATE INDEX IF NOT EXISTS idx_academic_question_mappings_concept_id ON academic_question_mappings(concept_id);

COMMENT ON TABLE academic_question_mappings IS 'Maps academic questions to subjects and concepts';
COMMENT ON COLUMN academic_question_mappings.question_id IS 'Question identifier (e.g., CSE_Y1_Q1)';
COMMENT ON COLUMN academic_question_mappings.subject_id IS 'Subject this question maps to';
COMMENT ON COLUMN academic_question_mappings.concept_id IS 'Concept this question maps to (optional)';
COMMENT ON COLUMN academic_question_mappings.weight IS 'Weight of this question for subject/concept score (0.0 to 1.0)';

-- =====================================================
-- TABLE: user_subject_scores
-- Purpose: Store calculated subject scores for users
-- =====================================================
CREATE TABLE IF NOT EXISTS user_subject_scores (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_id VARCHAR(50) NOT NULL REFERENCES subjects(subject_id) ON DELETE CASCADE,
  overall_score DECIMAL(5,2) CHECK (overall_score >= 0.0 AND overall_score <= 100.0),
  problem_solving_score DECIMAL(5,2) CHECK (problem_solving_score >= 0.0 AND problem_solving_score <= 100.0),
  conceptual_score DECIMAL(5,2) CHECK (conceptual_score >= 0.0 AND conceptual_score <= 100.0),
  practical_score DECIMAL(5,2) CHECK (practical_score >= 0.0 AND practical_score <= 100.0),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (user_id, subject_id)
);

CREATE INDEX IF NOT EXISTS idx_user_subject_scores_user_id ON user_subject_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_user_subject_scores_subject_id ON user_subject_scores(subject_id);
CREATE INDEX IF NOT EXISTS idx_user_subject_scores_overall_score ON user_subject_scores(overall_score);
CREATE INDEX IF NOT EXISTS idx_user_subject_scores_last_updated ON user_subject_scores(last_updated);

COMMENT ON TABLE user_subject_scores IS 'Calculated subject scores for users';
COMMENT ON COLUMN user_subject_scores.overall_score IS 'Overall subject score (0-100)';
COMMENT ON COLUMN user_subject_scores.problem_solving_score IS 'Problem-solving component score (0-100)';
COMMENT ON COLUMN user_subject_scores.conceptual_score IS 'Conceptual understanding component score (0-100)';
COMMENT ON COLUMN user_subject_scores.practical_score IS 'Practical application component score (0-100)';

-- =====================================================
-- TABLE: user_concept_scores
-- Purpose: Store calculated concept scores for users
-- =====================================================
CREATE TABLE IF NOT EXISTS user_concept_scores (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  concept_id VARCHAR(50) NOT NULL REFERENCES concepts(concept_id) ON DELETE CASCADE,
  understanding_score DECIMAL(5,2) CHECK (understanding_score >= 0.0 AND understanding_score <= 100.0),
  problem_solving_score DECIMAL(5,2) CHECK (problem_solving_score >= 0.0 AND problem_solving_score <= 100.0),
  decision_making_score DECIMAL(5,2) CHECK (decision_making_score >= 0.0 AND decision_making_score <= 100.0),
  combined_score DECIMAL(5,2) CHECK (combined_score >= 0.0 AND combined_score <= 100.0),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (user_id, concept_id)
);

CREATE INDEX IF NOT EXISTS idx_user_concept_scores_user_id ON user_concept_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_user_concept_scores_concept_id ON user_concept_scores(concept_id);
CREATE INDEX IF NOT EXISTS idx_user_concept_scores_combined_score ON user_concept_scores(combined_score);
CREATE INDEX IF NOT EXISTS idx_user_concept_scores_last_updated ON user_concept_scores(last_updated);

COMMENT ON TABLE user_concept_scores IS 'Calculated concept scores for users';
COMMENT ON COLUMN user_concept_scores.understanding_score IS 'Understanding component score (0-100)';
COMMENT ON COLUMN user_concept_scores.problem_solving_score IS 'Problem-solving component score (0-100)';
COMMENT ON COLUMN user_concept_scores.decision_making_score IS 'Decision-making component score (0-100)';
COMMENT ON COLUMN user_concept_scores.combined_score IS 'Combined concept score (0-100)';

-- =====================================================
-- TRIGGER: Update updated_at timestamp
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_subjects_updated_at
  BEFORE UPDATE ON subjects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_concepts_updated_at
  BEFORE UPDATE ON concepts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_academic_question_mappings_updated_at
  BEFORE UPDATE ON academic_question_mappings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- HELPER FUNCTION: Get subjects for branch and year
-- =====================================================
CREATE OR REPLACE FUNCTION get_subjects_for_branch_year(
  p_branch VARCHAR(10),
  p_year INTEGER
)
RETURNS TABLE (
  subject_id VARCHAR(50),
  subject_name VARCHAR(200),
  branch VARCHAR(10),
  year INTEGER,
  description TEXT,
  difficulty_level VARCHAR(20)
)
LANGUAGE sql
AS $$
  SELECT 
    s.subject_id,
    s.subject_name,
    s.branch,
    s.year,
    s.description,
    s.difficulty_level
  FROM subjects s
  WHERE s.branch = p_branch
    AND s.year = p_year
  ORDER BY s.subject_name;
$$;

COMMENT ON FUNCTION get_subjects_for_branch_year IS 'Get all subjects for a specific branch and year';

-- =====================================================
-- HELPER FUNCTION: Get concepts for subject
-- =====================================================
CREATE OR REPLACE FUNCTION get_concepts_for_subject(
  p_subject_id VARCHAR(50)
)
RETURNS TABLE (
  concept_id VARCHAR(50),
  concept_name VARCHAR(200),
  subject_id VARCHAR(50),
  description TEXT,
  difficulty_level VARCHAR(20)
)
LANGUAGE sql
AS $$
  SELECT 
    c.concept_id,
    c.concept_name,
    c.subject_id,
    c.description,
    c.difficulty_level
  FROM concepts c
  WHERE c.subject_id = p_subject_id
  ORDER BY c.concept_name;
$$;

COMMENT ON FUNCTION get_concepts_for_subject IS 'Get all concepts for a specific subject';


