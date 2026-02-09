-- =====================================================
-- MIGRATION 096: Delete Old Generic JEE Possibility Questions
-- Purpose: Remove generic (first_time) JEE possibility questions as we now use enhanced 12th and repeater versions
-- =====================================================

-- Delete all JEE possibility questions with attempt_type = 'first_time'
-- These are being replaced by the enhanced '12th' version
DELETE FROM possibility_question_options
WHERE exam_type = 'jee' 
  AND attempt_type = 'first_time';

DELETE FROM possibility_questions
WHERE exam_type = 'jee' 
  AND attempt_type = 'first_time';

-- Verify deletion (uncomment to check)
-- SELECT COUNT(*) FROM possibility_questions WHERE exam_type = 'jee' AND attempt_type = 'first_time';
-- Should return 0

COMMENT ON TABLE possibility_questions IS 'All possibility layer questions for NEET and JEE (12th and repeater only - generic first_time removed)';







