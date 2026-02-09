/**
 * Career Path Tree Generation API
 * 
 * Generates a tree structure with exactly one path per alignment category.
 * All three paths are guaranteed to be different.
 */

import { NextRequest, NextResponse } from "next/server";
import { generateCareerPathTree } from "@/lib/career-paths/careerPathTreeGenerator";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export async function POST(req: NextRequest) {
  // Rate limiting: 20 requests per minute
  const rateLimitConfig = RATE_LIMITS['career-paths'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'career-paths',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();

  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { user_id, branch, year } = body;

    // Validate required fields
    if (!user_id || !branch || !year) {
      return NextResponse.json(
        { error: "Missing required fields: user_id, branch, year" },
        { status: 400 }
      );
    }

    // Validate year
    const yearNum = Number(year);
    if (isNaN(yearNum) || yearNum < 1 || yearNum > 4) {
      return NextResponse.json(
        { error: "Invalid year. Must be 1, 2, 3, or 4" },
        { status: 400 }
      );
    }

    logger.info("[career-paths/tree] Generating tree", {
      user_id,
      branch,
      year: yearNum,
    });

    // Import index name mapping
    const { PSYCH_INDEX_MAP, ACADEMIC_INDEX_MAP } = await import('@/lib/analytics/config/indexNameMap');

    // Fetch psychological indices
    const psychIndexDbNames = Object.keys(PSYCH_INDEX_MAP);
    const { data: psychIndices, error: psychError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', user_id)
      .eq('version', 1)
      .in('index_name', psychIndexDbNames);

    if (psychError) {
      logger.error("[career-paths/tree] Failed to fetch psychological indices", psychError);
      return NextResponse.json(
        { error: `Failed to fetch psychological indices: ${psychError.message}` },
        { status: 500 }
      );
    }

    if (!psychIndices || psychIndices.length === 0) {
      return NextResponse.json(
        { error: "No psychological indices found for user. Please complete the questions first." },
        { status: 404 }
      );
    }

    // Map to simplified names
    const psychological_indices: Record<string, number> = {};
    for (const idx of psychIndices) {
      const simplifiedName = PSYCH_INDEX_MAP[idx.index_name];
      if (simplifiedName && idx.score !== null && idx.score !== undefined) {
        const score = Number(idx.score);
        if (!isNaN(score) && score >= 0 && score <= 1) {
          psychological_indices[simplifiedName] = Math.max(0.0, Math.min(1.0, score));
        }
      }
    }

    // Fetch academic indices
    const academicIndexDbNames = Object.keys(ACADEMIC_INDEX_MAP);
    const { data: academicIndices, error: academicError } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name, score')
      .eq('user_id', user_id)
      .eq('version', 1)
      .in('index_name', academicIndexDbNames);

    let academic_indices: Record<string, number> = {};

    if (!academicError && academicIndices && academicIndices.length > 0) {
      for (const idx of academicIndices) {
        const simplifiedName = ACADEMIC_INDEX_MAP[idx.index_name];
        if (simplifiedName && idx.score !== null && idx.score !== undefined) {
          const score = Number(idx.score);
          if (!isNaN(score) && score >= 0 && score <= 1) {
            academic_indices[simplifiedName] = Math.max(0.0, Math.min(1.0, score));
          }
        }
      }
    }

    // Fallback to user_signal_indices if needed
    if (Object.keys(academic_indices).length === 0) {
      const { data: fallbackIndices } = await supabaseAdmin
        .from('user_signal_indices')
        .select('index_name, score')
        .eq('user_id', user_id)
        .eq('version', 1)
        .in('index_name', academicIndexDbNames);

      if (fallbackIndices && fallbackIndices.length > 0) {
        for (const idx of fallbackIndices) {
          const simplifiedName = ACADEMIC_INDEX_MAP[idx.index_name];
          if (simplifiedName && idx.score !== null && idx.score !== undefined) {
            const score = Number(idx.score);
            if (!isNaN(score) && score >= 0 && score <= 1) {
              academic_indices[simplifiedName] = Math.max(0.0, Math.min(1.0, score));
            }
          }
        }
      }
    }

    // Generate career path tree
    const careerPathTree = await generateCareerPathTree({
      branch,
      year: yearNum,
      psychological_indices,
      academic_indices,
    });

    logger.info(`[career-paths/tree] Generated tree`, { timeMs: Date.now() - startTime });

    return NextResponse.json({
      success: true,
      data: careerPathTree,
      metadata: {
        execution_time_ms: Date.now() - startTime,
        user_id,
        branch,
        year: yearNum,
      },
    });

  } catch (error) {
    logger.error("[career-paths/tree] Error", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate career path tree",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

