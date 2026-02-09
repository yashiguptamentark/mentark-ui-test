-- =====================================================
-- MIGRATION 036: BA General Year 3 Analytics Table
-- =====================================================
-- 
-- Creates table to store BA Y3 analytics results
-- =====================================================

CREATE TABLE IF NOT EXISTS ba_y3_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  responses JSONB NOT NULL,
  analytics JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ba_y3_analytics_user_id ON ba_y3_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_ba_y3_analytics_created_at ON ba_y3_analytics(created_at);

-- Comments
COMMENT ON TABLE ba_y3_analytics IS 'Stores BA General Year 3 analytics results';
COMMENT ON COLUMN ba_y3_analytics.responses IS 'User responses to all 45 questions';
COMMENT ON COLUMN ba_y3_analytics.analytics IS 'Computed analytics output (insight cards, categories, etc.)';


