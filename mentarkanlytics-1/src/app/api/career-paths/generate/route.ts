/**
 * Career Path Generation API
 * 
 * Generates year-wise, alignment-based career paths using deterministic logic.
 * Returns a single, linear time-based career timeline per alignment.
 */

import { NextRequest, NextResponse } from "next/server";
import { generateCareerStimulation } from "@/lib/career-stimulator";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { BranchCode } from "@/lib/career-stimulator/types";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

/**
 * Normalize branch code to match registry
 * Maps various branch formats to registry format: CSE | Electronics | Mechanical | Commerce
 */
function normalizeBranchCode(branch: string): BranchCode | null {
  const normalized = branch.trim();
  
  // Direct matches
  if (['CSE', 'Electronics', 'Mechanical', 'Commerce'].includes(normalized)) {
    return normalized as BranchCode;
  }
  
  // Mappings
  if (normalized === 'Electrical') {
    return 'Electronics'; // Map Electrical to Electronics
  }
  
  // Case-insensitive matching
  const lower = normalized.toLowerCase();
  if (lower === 'cs' || lower === 'cs/it' || lower === 'computer science' || lower === 'it') {
    return 'CSE';
  }
  if (lower === 'electronics' || lower === 'ece' || lower === 'electrical') {
    return 'Electronics';
  }
  if (lower === 'mechanical' || lower === 'me') {
    return 'Mechanical';
  }
  if (lower === 'commerce' || lower === 'bcom' || lower === 'bba') {
    return 'Commerce';
  }
  
  return null;
}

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
    const { user_id, branch, year, selected_alignment } = body;

    // Validate required fields
    if (!user_id || !branch || !year || !selected_alignment) {
      return NextResponse.json(
        { error: "Missing required fields: user_id, branch, year, selected_alignment" },
        { status: 400 }
      );
    }

    // Validate alignment
    if (!['strong', 'moderate', 'exploratory'].includes(selected_alignment)) {
      return NextResponse.json(
        { error: "Invalid selected_alignment. Must be 'strong', 'moderate', or 'exploratory'" },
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

    // Normalize branch code to match registry
    const normalizedBranch = normalizeBranchCode(branch);
    if (!normalizedBranch) {
      return NextResponse.json(
        { error: `Unsupported branch: ${branch}. Supported branches: CSE, Electronics, Mechanical, Commerce` },
        { status: 400 }
      );
    }

    logger.info("[career-paths/generate] Generating paths", {
      user_id,
      branch: normalizedBranch,
      year: yearNum,
      selected_alignment,
    });

    // Build unified AI payload to get indices
    // Note: We need an AffinityOutput for buildUnifiedAIPayload, but we only need the indices
    // We'll create a minimal affinity output for this purpose, or fetch indices directly
    
    // Import index name mapping
    const { PSYCH_INDEX_MAP, ACADEMIC_INDEX_MAP } = await import('@/lib/analytics/config/indexNameMap');

    // Fetch psychological indices using the mapping keys
    const psychIndexDbNames = Object.keys(PSYCH_INDEX_MAP);
    const { data: psychIndices, error: psychError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', user_id)
      .eq('version', 1)
      .in('index_name', psychIndexDbNames);

    if (psychError) {
      logger.error("[career-paths/generate] Failed to fetch psychological indices", psychError as Error);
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

    // Map to simplified names using PSYCH_INDEX_MAP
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

    // Fetch academic indices using the mapping keys
    const academicIndexDbNames = Object.keys(ACADEMIC_INDEX_MAP);
    const { data: academicIndices, error: academicError } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name, score')
      .eq('user_id', user_id)
      .eq('version', 1)
      .in('index_name', academicIndexDbNames);

    let academic_indices: Record<string, number> = {};

    if (!academicError && academicIndices && academicIndices.length > 0) {
      // Map to simplified names using ACADEMIC_INDEX_MAP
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

    // If no academic indices from user_academic_indices, try fallback from user_signal_indices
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

    // Generate career stimulation using new deterministic logic
    const careerStimulation = generateCareerStimulation({
      user_id,
      year: yearNum as 1 | 2 | 3 | 4,
      branch: normalizedBranch,
      alignment: selected_alignment as 'strong' | 'moderate' | 'exploratory',
      academic_signals: academic_indices,
      cognitive_signals: psychological_indices,
    });

    logger.info(`[career-paths/generate] Generated career stimulation`, { timeMs: Date.now() - startTime });

    // Return response in format compatible with existing frontend
    // The response has a single path in career_paths array (linear timeline)
    return NextResponse.json({
      success: true,
      data: careerStimulation,
      metadata: {
        execution_time_ms: Date.now() - startTime,
        user_id,
        branch: normalizedBranch,
        year: yearNum,
        alignment: selected_alignment,
      },
    });

  } catch (error) {
    logger.error("[career-paths/generate] Error", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate career paths",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

