/**
 * API Route: Run B.Sc Biology Year 1 Migrations (097 and 098)
 * Executes migrations using Supabase admin client
 * 
 * NOTE: This is a development/admin route. In production, run migrations manually.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    // Read migration files
    const migrationsDir = path.join(process.cwd(), "database/migrations");
    
    // Migration 097: Biology Identity Questions
    const migration097Path = path.join(migrationsDir, "097_replace_bsc_biology_y1_identity_questions.sql");
    const migration097Content = fs.readFileSync(migration097Path, "utf8");
    
    // Migration 098: Signal Mappings
    const migration098Path = path.join(migrationsDir, "098_map_bsc_biology_y1_identity_options_to_signals.sql");
    const migration098Content = fs.readFileSync(migration098Path, "utf8");
    
    // Try to execute via exec_sql RPC function if it exists
    const results = [];
    
    // Execute Migration 097
    try {
      const { data: result097, error: error097 } = await supabaseAdmin.rpc('exec_sql', {
        query: migration097Content,
      });
      
      if (error097) {
        throw error097;
      }
      
      results.push({ migration: '097', status: 'success', result: result097 });
      logger.info('Migration 097 completed successfully');
    } catch (error097) {
      const errorMessage = error097 instanceof Error ? error097.message : String(error097);
      logger.error('Migration 097 failed', { error: errorMessage });
      results.push({ migration: '097', status: 'failed', error: errorMessage });
      
      return NextResponse.json(
        {
          error: "Migration 097 failed",
          details: errorMessage,
          suggestion: "Please run migration 097 manually in Supabase SQL Editor. File: database/migrations/097_replace_bsc_biology_y1_identity_questions.sql"
        },
        { status: 500 }
      );
    }
    
    // Execute Migration 098
    try {
      const { data: result098, error: error098 } = await supabaseAdmin.rpc('exec_sql', {
        query: migration098Content,
      });
      
      if (error098) {
        throw error098;
      }
      
      results.push({ migration: '098', status: 'success', result: result098 });
      logger.info('Migration 098 completed successfully');
    } catch (error098) {
      const errorMessage = error098 instanceof Error ? error098.message : String(error098);
      logger.error('Migration 098 failed', { error: errorMessage });
      results.push({ migration: '098', status: 'failed', error: errorMessage });
      
      return NextResponse.json(
        {
          error: "Migration 098 failed",
          details: errorMessage,
          suggestion: "Please run migration 098 manually in Supabase SQL Editor. File: database/migrations/098_map_bsc_biology_y1_identity_options_to_signals.sql"
        },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: "All migrations completed successfully",
      results,
    });
    
  } catch (error) {
    logger.error('Migration execution error', { error });
    return NextResponse.json(
      {
        error: "Failed to execute migrations",
        details: error instanceof Error ? error.message : String(error),
        suggestion: "Please run migrations manually in Supabase SQL Editor"
      },
      { status: 500 }
    );
  }
}

