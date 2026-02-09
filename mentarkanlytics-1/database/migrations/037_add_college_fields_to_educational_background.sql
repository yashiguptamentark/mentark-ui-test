-- =====================================================
-- MIGRATION 037: Add College Selection Fields to Educational Background
-- Purpose: Enable Google-like college name selection for graduate students
--          without storing a full colleges database
-- =====================================================

-- Add new college-specific fields to educational_background table
-- These fields are only populated for Graduate level records

ALTER TABLE educational_background
  ADD COLUMN IF NOT EXISTS college_name_raw VARCHAR(255),
  ADD COLUMN IF NOT EXISTS college_source VARCHAR(20) CHECK (college_source IN ('external_dataset', 'user_entered')),
  ADD COLUMN IF NOT EXISTS college_verified BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS college_selected_at TIMESTAMP WITH TIME ZONE;

-- Add index for college_name_raw for analytics queries
CREATE INDEX IF NOT EXISTS idx_educational_background_college_name_raw 
  ON educational_background(college_name_raw) 
  WHERE college_name_raw IS NOT NULL;

-- Add index for college_source for filtering
CREATE INDEX IF NOT EXISTS idx_educational_background_college_source 
  ON educational_background(college_source) 
  WHERE college_source IS NOT NULL;

-- Add comment explaining the field relationship
COMMENT ON COLUMN educational_background.college_name_raw IS 
  'Source-of-truth for graduate college selection. For Graduate records, this is the primary field. institution_name mirrors this value.';

COMMENT ON COLUMN educational_background.college_source IS 
  'How the college name was resolved: external_dataset (from lookup service) or user_entered (manual entry)';

COMMENT ON COLUMN educational_background.college_verified IS 
  'Deferred validation flag. Set to false initially, can be verified later through admin processes.';

COMMENT ON COLUMN educational_background.college_selected_at IS 
  'Timestamp when college was selected/updated. Used for audit and analytics.';

-- =====================================================
-- MIGRATION 037 COMPLETE
-- =====================================================

