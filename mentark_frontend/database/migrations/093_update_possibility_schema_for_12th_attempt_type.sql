-- =====================================================
-- MIGRATION 093: Update Possibility Schema for 12th Attempt Type
-- Purpose: Add '12th' as a valid attempt_type for possibility layers
-- =====================================================

-- Update possibility_sessions table check constraint
ALTER TABLE possibility_sessions
DROP CONSTRAINT IF EXISTS possibility_sessions_attempt_type_check;

ALTER TABLE possibility_sessions
ADD CONSTRAINT possibility_sessions_attempt_type_check
CHECK (attempt_type IN ('first_time', 'repeater', '12th'));

COMMENT ON COLUMN possibility_sessions.attempt_type IS 'first_time, repeater, or 12th';

-- Update possibility_results table check constraint
ALTER TABLE possibility_results
DROP CONSTRAINT IF EXISTS possibility_results_attempt_type_check;

ALTER TABLE possibility_results
ADD CONSTRAINT possibility_results_attempt_type_check
CHECK (attempt_type IN ('first_time', 'repeater', '12th'));

-- Update possibility_questions table check constraint (if exists)
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'possibility_questions_attempt_type_check'
        AND table_name = 'possibility_questions'
    ) THEN
        ALTER TABLE possibility_questions
        DROP CONSTRAINT possibility_questions_attempt_type_check;
    END IF;
END $$;

ALTER TABLE possibility_questions
ADD CONSTRAINT possibility_questions_attempt_type_check
CHECK (attempt_type IN ('first_time', 'repeater', '12th'));

-- Update possibility_question_options table check constraint (if exists)
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'possibility_question_options_attempt_type_check'
        AND table_name = 'possibility_question_options'
    ) THEN
        ALTER TABLE possibility_question_options
        DROP CONSTRAINT possibility_question_options_attempt_type_check;
    END IF;
END $$;

ALTER TABLE possibility_question_options
ADD CONSTRAINT possibility_question_options_attempt_type_check
CHECK (attempt_type IN ('first_time', 'repeater', '12th'));

-- Migration complete
COMMENT ON TABLE possibility_questions IS 'All possibility layer questions for NEET and JEE (first_time, repeater, and 12th)';
COMMENT ON TABLE possibility_question_options IS 'Options for possibility layer questions (supports first_time, repeater, and 12th attempt types)';







