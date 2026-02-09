/**
 * CAREER STIMULATION INDICES API
 * 
 * Fetches user indices for analytics visualization.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { fetchAllIndices } from "@/lib/db/fetchUserIndices";
import { logger } from "@/lib/utils/logger";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const userId = searchParams.get('user_id');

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
    const { psychological, academic } = await fetchAllIndices(userId);

    // Validate indices are in [0, 1] range
    const validateIndices = (indices: Array<{ score: number }>) => {
      return indices.every(idx => idx.score >= 0 && idx.score <= 1);
    };

    if (!validateIndices(psychological) || !validateIndices(academic)) {
      return NextResponse.json(
        { error: "Invalid index values detected (must be in [0, 1] range)" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      psychological,
      academic,
    });

  } catch (error) {
    logger.error("[career-stimulation/indices] Error", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Failed to fetch indices", details: errorMessage },
      { status: 500 }
    );
  }
}

