/**
 * Database Diagnostic Endpoint
 * 
 * Verifies database schema, functions, and tables for Career Stimulation Engine.
 * Use this to diagnose environment alignment issues.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  if (!supabaseAdmin) {
    return NextResponse.json(
      { 
        error: "Supabase admin client not configured",
        configured: false,
      },
      { status: 500 }
    );
  }

  // NOTE: This endpoint is for operational diagnostics (not user-facing product logic).
  // Keep typing permissive to avoid TS build failures when we attach nested diagnostic structures.
  const diagnostics: any = {
    timestamp: new Date().toISOString(),
    configured: true,
  };

  try {
    // 1. Check database connection
    const { data: users, error: usersError } = await supabaseAdmin
      .from('users')
      .select('id')
      .limit(1);
    
    diagnostics.connection = {
      status: usersError ? 'error' : 'ok',
      error: usersError?.message,
      hasUsersTable: !usersError,
    };

    // 2. Check required tables
    const requiredTables = [
      'user_responses',
      'option_signal_map',
      'signal_definitions',
      'user_signal_scores',
      'user_signal_indices',
      'user_academic_indices',
      'questions',
      'question_options',
    ];

    const tableStatus: Record<string, boolean> = {};
    for (const tableName of requiredTables) {
      const { error } = await supabaseAdmin
        .from(tableName)
        .select('*')
        .limit(0);
      tableStatus[tableName] = !error;
    }

    diagnostics.tables = {
      required: requiredTables,
      status: tableStatus,
      allPresent: Object.values(tableStatus).every(Boolean),
    };

    // 3. Check required functions
    const requiredFunctions = [
      'aggregate_and_normalize_user_signals',
      'compute_user_signal_indices',
      'aggregate_and_normalize_academic_signals',
      'compute_user_academic_indices',
    ];

    const functionStatus: Record<string, { exists: boolean; error?: string }> = {};
    
    // Test each function by attempting to call it (will fail gracefully if missing)
    for (const funcName of requiredFunctions) {
      try {
        // Use a test UUID that won't cause issues
        const testUserId = '00000000-0000-0000-0000-000000000000';
        const { error } = await supabaseAdmin.rpc(funcName, {
          p_user_id: testUserId,
        });
        
        // If error is about function not existing, mark as missing
        // If error is about data/validation, function exists
        const errorMsg = error?.message || '';
        const functionExists = !errorMsg.includes('function') || !errorMsg.includes('does not exist');
        
        functionStatus[funcName] = {
          exists: functionExists,
          error: functionExists ? undefined : errorMsg,
        };
      } catch (err) {
        functionStatus[funcName] = {
          exists: false,
          error: err instanceof Error ? err.message : String(err),
        };
      }
    }

    diagnostics.functions = {
      required: requiredFunctions,
      status: functionStatus,
      allPresent: Object.values(functionStatus).every(f => f.exists),
    };

    // 4. Check schema search path (via query)
    // NOTE: supabaseAdmin.rpc(...) returns a PostgrestFilterBuilder (not a Promise),
    // so we cannot call .catch() on it. Use try/catch around the awaited call.
    let searchPathData: string | null = null;
    let searchPathError: { message?: string } | null = null;
    try {
      const { data, error } = await supabaseAdmin.rpc('current_setting', { setting_name: 'search_path' });
      // data is usually a string (e.g., "public, extensions")
      searchPathData = (data as unknown as string) ?? null;
      searchPathError = error as unknown as { message?: string } | null;
    } catch (err) {
      searchPathData = null;
      searchPathError = { message: err instanceof Error ? err.message : 'Could not query search_path' };
    }

    diagnostics.schema = {
      search_path: searchPathData || 'default',
      error: searchPathError?.message,
    };

    // Summary
    const allTablesPresent = diagnostics.tables.allPresent as boolean;
    const allFunctionsPresent = diagnostics.functions.allPresent as boolean;
    const isHealthy = allTablesPresent && allFunctionsPresent && !usersError;

    diagnostics.summary = {
      healthy: isHealthy,
      issues: [
        !allTablesPresent && 'Missing required tables',
        !allFunctionsPresent && 'Missing required functions',
        usersError && 'Database connection issue',
      ].filter(Boolean),
      recommendations: [
        !allTablesPresent && 'Run database migrations to create required tables',
        !allFunctionsPresent && 'Run database migrations to create required functions',
        !isHealthy && 'Fix the issues above before using Career Stimulation Engine',
      ].filter(Boolean),
    };

    return NextResponse.json(diagnostics, { status: isHealthy ? 200 : 503 });

  } catch (error) {
    return NextResponse.json(
      {
        error: "Diagnostic check failed",
        details: error instanceof Error ? error.message : String(error),
        diagnostics,
      },
      { status: 500 }
    );
  }
}





