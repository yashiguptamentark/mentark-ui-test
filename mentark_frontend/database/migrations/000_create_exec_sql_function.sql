-- Migration: 000_create_exec_sql_function.sql
-- Description: Create exec_sql RPC function to execute raw SQL via REST API
-- This function is needed for automated migrations via PowerShell/scripts
-- Idempotent - safe to re-run

-- ============================================================================
-- Create exec_sql RPC Function
-- ============================================================================

CREATE OR REPLACE FUNCTION exec_sql(query TEXT)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result JSON;
BEGIN
  -- Execute the query dynamically
  EXECUTE query;
  
  -- Return success result
  result := json_build_object(
    'success', TRUE,
    'message', 'Query executed successfully',
    'timestamp', NOW()
  );
  
  RETURN result;
EXCEPTION
  WHEN OTHERS THEN
    -- Return error result
    result := json_build_object(
      'success', FALSE,
      'error', SQLERRM,
      'timestamp', NOW()
    );
    
    RETURN result;
END;
$$;

-- Grant execute permission to service_role
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO anon;

-- Note: This function allows executing raw SQL via REST API
-- Use with caution - it's intended for migrations only
-- In production, consider restricting to service_role only







