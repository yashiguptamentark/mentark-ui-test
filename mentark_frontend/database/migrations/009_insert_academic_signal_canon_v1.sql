-- =====================================================
-- MIGRATION 009: Insert Academic Signal Canon v1
-- Academic Signal Layer - 20 signals for academic readiness assessment
-- =====================================================
-- 
-- This migration inserts 20 academic signals into signal_definitions table.
-- Academic signals represent a student's current academic handling ability.
--
-- IMPORTANT:
-- - Academic signals are NOT psychological traits
-- - Academic signals are NOT job skills
-- - Academic signals are NOT branch-specific or year-specific
-- - Academic signals are observable via syllabus-based questions
-- - Academic signals are reusable across branches (CSE, ECE, ME, EE, etc.)
-- - Academic Signal Canon v1 is FINAL and IMMUTABLE (20 signals)
-- =====================================================

-- =====================================================
-- STEP 1: Add 'academic' domain to CHECK constraint
-- =====================================================
-- The signal_definitions table has a CHECK constraint that restricts domains.
-- We need to add 'academic' to the allowed domains list.
-- =====================================================

-- Find and drop the existing CHECK constraint (name may vary)
DO $$
DECLARE
  constraint_name TEXT;
BEGIN
  -- Find the constraint name
  SELECT conname INTO constraint_name
  FROM pg_constraint
  WHERE conrelid = 'signal_definitions'::regclass
    AND contype = 'c'
    AND conname LIKE '%domain%';
  
  -- Drop if found
  IF constraint_name IS NOT NULL THEN
    EXECUTE 'ALTER TABLE signal_definitions DROP CONSTRAINT ' || quote_ident(constraint_name);
  END IF;
END $$;

-- Add new CHECK constraint that includes 'academic' domain
ALTER TABLE signal_definitions
ADD CONSTRAINT signal_definitions_domain_check CHECK (domain IN (
  'Cognitive',
  'Problem Solving',
  'Learning',
  'Attention',
  'Stress',
  'Emotional',
  'Motivation',
  'Decision / Risk',
  'Self-Perception',
  'Communication',
  'academic'
));

-- =====================================================
-- CATEGORY 1: Conceptual & Logical Readiness (4 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('academic_logical_reasoning', 'academic', 'Ability to reason through logical sequences and follow logical arguments', 1, FALSE),
('academic_mathematical_comfort', 'academic', 'Comfort level with mathematical concepts and operations', 1, FALSE),
('academic_conceptual_understanding', 'academic', 'Depth of understanding of core concepts and principles', 1, FALSE),
('academic_abstraction_handling', 'academic', 'Ability to work with abstract concepts and theoretical frameworks', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- CATEGORY 2: Problem Handling & Execution (4 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('academic_problem_decomposition', 'academic', 'Ability to break down complex academic problems into manageable steps', 1, FALSE),
('academic_multi_step_handling', 'academic', 'Capability to maintain accuracy across multi-step problem-solving processes', 1, FALSE),
('academic_error_detection', 'academic', 'Ability to identify and correct errors in academic work', 1, FALSE),
('academic_solution_consistency', 'academic', 'Consistency in applying solution methods and maintaining quality', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- CATEGORY 3: Learning & Study Behavior (4 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('academic_subject_persistence', 'academic', 'Persistence in studying difficult subjects without disengaging', 1, FALSE),
('academic_learning_speed', 'academic', 'Rate at which new academic material is understood and retained', 1, FALSE),
('academic_revision_effectiveness', 'academic', 'Effectiveness of revision and review strategies for retention', 1, FALSE),
('academic_theory_application_gap', 'academic', 'Gap between theoretical knowledge and practical application ability', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- CATEGORY 4: Practical & Applied Readiness (3 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('academic_practical_application', 'academic', 'Ability to apply academic knowledge to practical problems and scenarios', 1, FALSE),
('academic_tool_familiarity', 'academic', 'Familiarity and comfort with academic tools, software, and methodologies', 1, FALSE),
('academic_experimental_comfort', 'academic', 'Comfort level with experimental work, labs, and hands-on learning', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- CATEGORY 5: Adaptability & Progress (3 signals)
-- =====================================================

INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('academic_feedback_utilization', 'academic', 'Effectiveness in using feedback to improve academic performance', 1, FALSE),
('academic_exam_pressure_handling', 'academic', 'Ability to perform under exam conditions and time pressure', 1, FALSE),
('academic_syllabus_progress_stability', 'academic', 'Consistency in maintaining progress through syllabus coverage', 1, FALSE)
ON CONFLICT (signal_name) DO NOTHING;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT COUNT(*) FROM signal_definitions WHERE domain = 'academic'; -- Should be 20
-- SELECT signal_name, definition FROM signal_definitions WHERE domain = 'academic' ORDER BY signal_name;
-- SELECT COUNT(*) FROM signal_definitions; -- Should be 69 total (49 psychological + 20 academic)
-- =====================================================

COMMENT ON TABLE signal_definitions IS 'Signal Canon v1: 49 psychological signals + 20 academic signals (69 total). All signals are versioned and immutable.';

