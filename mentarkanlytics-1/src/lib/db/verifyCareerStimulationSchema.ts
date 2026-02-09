/**
 * Database Schema Verification Utility
 * 
 * Verifies that all required tables and functions exist before career stimulation execution.
 * This prevents silent hangs when database elements are missing.
 * 
 * PURPOSE:
 * - Check table existence via information_schema
 * - Check function existence via pg_proc
 * - Return structured status report
 * - Fail fast with clear diagnostics
 * 
 * RULES:
 * - Zero impact on happy-path performance (only runs once per request)
 * - No schema mutations
 * - No auto-creation of tables/functions
 * - Read-only operations only
 */

import { supabaseAdmin } from '@/lib/supabase/admin';

/**
 * Required database tables for career stimulation
 */
const REQUIRED_TABLES = [
  'user_responses',
  'signal_definitions',
  'option_signal_map',
  'user_signal_scores',
  'user_signal_indices',
  'user_academic_indices',
] as const;

/**
 * Required database functions for career stimulation
 */
const REQUIRED_FUNCTIONS = [
  {
    name: 'aggregate_and_normalize_user_signals',
    signature: 'aggregate_and_normalize_user_signals(uuid)',
  },
  {
    name: 'compute_user_signal_indices',
    signature: 'compute_user_signal_indices(uuid)',
  },
  {
    name: 'aggregate_and_normalize_academic_signals',
    signature: 'aggregate_and_normalize_academic_signals(uuid)',
  },
  {
    name: 'compute_user_academic_indices',
    signature: 'compute_user_academic_indices(uuid)',
  },
] as const;

/**
 * Schema name (default is 'public' in PostgreSQL/Supabase)
 */
const SCHEMA_NAME = 'public';

/**
 * Table verification result
 */
export interface TableVerification {
  table_name: string;
  exists: boolean;
  error?: string;
}

/**
 * Function verification result
 */
export interface FunctionVerification {
  function_name: string;
  function_signature: string;
  exists: boolean;
  error?: string;
}

/**
 * Complete schema verification result
 */
export interface SchemaVerificationResult {
  valid: boolean;
  schema_name: string;
  tables: TableVerification[];
  functions: FunctionVerification[];
  missing_tables: string[];
  missing_functions: string[];
  errors: string[];
  summary: string;
}

/**
 * Verify all required tables and functions exist
 * 
 * @returns SchemaVerificationResult with detailed status
 */
export async function verifyCareerStimulationSchema(): Promise<SchemaVerificationResult> {
  if (!supabaseAdmin) {
    return {
      valid: false,
      schema_name: SCHEMA_NAME,
      tables: [],
      functions: [],
      missing_tables: REQUIRED_TABLES.slice(),
      missing_functions: REQUIRED_FUNCTIONS.map(f => f.name),
      errors: ['Supabase admin client not configured'],
      summary: 'Database connection not available',
    };
  }

  const tableVerifications: TableVerification[] = [];
  const functionVerifications: FunctionVerification[] = [];
  const errors: string[] = [];

  // Verify tables by attempting to query each one
  // This is the most reliable way to check table existence with Supabase client
  for (const tableName of REQUIRED_TABLES) {
    try {
      const { error: checkError } = await supabaseAdmin
        .from(tableName)
        .select('*')
        .limit(0);
      
      // Table exists if there's no error (or error is just about no rows, which is fine)
      // PGRST116 = "no rows returned" but table exists
      const exists = !checkError;
      
      tableVerifications.push({
        table_name: tableName,
        exists,
        error: checkError ? checkError.message : undefined,
      });
      
      if (!exists && checkError) {
        errors.push(`Table ${tableName}: ${checkError.message}`);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      tableVerifications.push({
        table_name: tableName,
        exists: false,
        error: errorMessage,
      });
      errors.push(`Table ${tableName}: ${errorMessage}`);
    }
  }

  // Verify functions by attempting to call each one with a test UUID
  // This is the most reliable way to check function existence with Supabase
  const testUuid = '00000000-0000-0000-0000-000000000000';
  
  for (const func of REQUIRED_FUNCTIONS) {
    try {
      // Try to call the function - if it doesn't exist, we'll get a clear error
      const { error: callError } = await supabaseAdmin.rpc(func.name, {
        p_user_id: testUuid,
      } as any);

      // Determine if function exists based on error message
      // - If error mentions "function does not exist" -> function missing
      // - If error is about data/validation (e.g., user not found, invalid UUID) -> function exists
      // Logic matches diagnostic endpoint: function exists if error doesn't contain BOTH "function" AND "does not exist"
      const errorMsg = callError?.message || '';
      const functionExists = !errorMsg.includes('function') || !errorMsg.includes('does not exist');
      const isFunctionMissing = !functionExists;

      functionVerifications.push({
        function_name: func.name,
        function_signature: func.signature,
        exists: !isFunctionMissing,
        error: isFunctionMissing ? callError?.message : undefined,
      });
      
      if (isFunctionMissing && callError) {
        errors.push(`Function ${func.name}: ${callError.message}`);
      }
    } catch (err) {
      // Catch block handles exceptions during RPC call
      const errorMessage = err instanceof Error ? err.message : String(err);
      // Use same logic as try block: function exists if error doesn't contain BOTH "function" AND "does not exist"
      const functionExists = !errorMessage.includes('function') || !errorMessage.includes('does not exist');
      const isFunctionMissing = !functionExists;
      
      functionVerifications.push({
        function_name: func.name,
        function_signature: func.signature,
        exists: !isFunctionMissing,
        error: isFunctionMissing ? undefined : errorMessage,
      });
      
      if (!isFunctionMissing && errorMessage) {
        errors.push(`Function ${func.name}: ${errorMessage}`);
      }
    }
  }

  // Calculate missing elements
  const missing_tables = tableVerifications
    .filter(t => !t.exists)
    .map(t => t.table_name);
  
  const missing_functions = functionVerifications
    .filter(f => !f.exists)
    .map(f => f.function_name);

  // Determine overall validity
  const valid = missing_tables.length === 0 && missing_functions.length === 0 && errors.length === 0;

  // Build summary message
  let summary: string;
  if (valid) {
    summary = `All required database elements exist in schema '${SCHEMA_NAME}'.`;
  } else {
    const missingParts: string[] = [];
    if (missing_tables.length > 0) {
      missingParts.push(`${missing_tables.length} table(s): ${missing_tables.join(', ')}`);
    }
    if (missing_functions.length > 0) {
      missingParts.push(`${missing_functions.length} function(s): ${missing_functions.join(', ')}`);
    }
    summary = `Missing ${missingParts.join('; ')} in schema '${SCHEMA_NAME}'. Please run database migrations.`;
  }

  return {
    valid,
    schema_name: SCHEMA_NAME,
    tables: tableVerifications,
    functions: functionVerifications,
    missing_tables,
    missing_functions,
    errors,
    summary,
  };
}

/**
 * Quick verification that throws if schema is invalid
 * 
 * Use this at API entry points for fail-fast behavior
 * 
 * @throws Error if schema verification fails
 */
export async function verifyCareerStimulationSchemaOrThrow(): Promise<void> {
  const result = await verifyCareerStimulationSchema();
  
  if (!result.valid) {
    const errorMessage = `Database schema verification failed: ${result.summary}`;
    console.error('[verifyCareerStimulationSchema]', errorMessage, {
      missing_tables: result.missing_tables,
      missing_functions: result.missing_functions,
      errors: result.errors,
    });
    throw new Error(errorMessage);
  }
}

