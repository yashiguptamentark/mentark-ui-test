/**
 * CAREER STIMULATION HISTORY API
 * 
 * Fetches historical career simulation results for comparison.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const userId = searchParams.get('user_id');
  const limit = parseInt(searchParams.get('limit') || '10', 10);

  if (!userId) {
    return NextResponse.json(
      { error: "Missing required parameter: user_id" },
      { status: 400 }
    );
  }

  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 500 }
    );
  }

  try {
    // Check if table exists (graceful degradation)
    const { data: tableCheck } = await supabaseAdmin
      .from('user_career_results_history')
      .select('id')
      .limit(1);

    // If table doesn't exist, return empty array (migration not run yet)
    if (tableCheck === null) {
      return NextResponse.json({
        success: true,
        history: [],
        message: 'History table not found. Please run migration 022.',
      });
    }

    // Use the database function to fetch history
    const { data, error } = await supabaseAdmin.rpc('get_career_results_history', {
      p_user_id: userId,
      p_limit: limit,
    });

    if (error) {
      // If function doesn't exist, fallback to direct query
      if (error.message?.includes('function') && error.message?.includes('does not exist')) {
        const { data: fallbackData, error: fallbackError } = await supabaseAdmin
          .from('user_career_results_history')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(limit);

        if (fallbackError) {
          throw fallbackError;
        }

        return NextResponse.json({
          success: true,
          history: fallbackData || [],
        });
      }
      throw error;
    }

    return NextResponse.json({
      success: true,
      history: data || [],
    });

  } catch (error) {
    logger.error("[career-stimulation/history] Error", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Failed to fetch history", details: errorMessage },
      { status: 500 }
    );
  }
}

