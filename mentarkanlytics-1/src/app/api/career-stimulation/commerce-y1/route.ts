/**
 * Commerce Year 1 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeCommerceY1Analytics, CommerceY1Signals } from "@/lib/analytics/commerce-y1-analytics";
import { generateCommerceY1Paths, generateSingleCommerceY1Path } from "@/lib/career-stimulation/commerce/path-generator-y1";
import { logger } from "@/lib/utils/logger";

export const dynamic = 'force-dynamic';
export const maxDuration = 120; // 120 seconds timeout for single path generation

export async function GET(req: NextRequest) {
  const startTime = Date.now();

  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(req.url);
    // Sanitize user_id (remove quotes if present, trim whitespace)
    let userId = searchParams.get('user_id');
    const ageParam = searchParams.get('age');
    const pathId = searchParams.get('path_id'); // Optional: if provided, generate only this path

    if (userId) {
      userId = userId.trim().replace(/^["']|["']$/g, '');
    }

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
        { status: 400 }
      );
    }

    // Validate user_id format (UUID)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: "Invalid user_id format (must be UUID)" },
        { status: 400 }
      );
    }

    // Parse age (default to 18 for Year 1)
    const age = ageParam ? parseInt(ageParam, 10) : 18;
    if (isNaN(age) || age < 17 || age > 25) {
      return NextResponse.json(
        { error: "Invalid age (must be between 17 and 25)" },
        { status: 400 }
      );
    }

    // Fetch Commerce Year 1 signals from database
    // Note: Commerce signals don't have 'commerce_' prefix, they use 'academic_' prefix
    const signalNames = [
      'academic_execution_consistency',
      'academic_directional_clarity',
      'academic_commercial_orientation',
      'academic_opportunity_awareness',
      'academic_confidence_stability',
      'academic_risk_appetite',
      'academic_constraint_sensitivity',
      'academic_motivation_source',
      'academic_analytical_operational_fit',
    ];

    // Fetch signals from user_signal_indices
    const { data: signalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', signalNames);

    if (signalsError) {
      logger.error('[path-stimulation/commerce-y1] Error fetching signals', signalsError);
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the analytics first." },
        { status: 404 }
      );
    }

    // Build signals object
    const signals: CommerceY1Signals = {} as CommerceY1Signals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof CommerceY1Signals;
      const score = Number(row.score);
      if (!isNaN(score) && score >= -10 && score <= 10) {
        // Commerce signals are raw scores (-10 to 10), not normalized
        (signals as any)[signalName] = score;
      }
    }

    // Compute analytics
    const analytics = computeCommerceY1Analytics(signals);

    // Add user_id to analytics for logging
    (analytics as any).user_id = userId;

    // If path_id is provided, generate only that path
    if (pathId) {
      logger.info('[CommercePathStimY1] Generating single path', { userId, pathId });

      try {
        const path = await generateSingleCommerceY1Path(pathId, analytics, signals, age);

        logger.info('[CommercePathStimY1] Single path generated', {
          userId,
          path_id: pathId,
          cost: path.metadata.total_cost_usd.toFixed(2)
        });

        return NextResponse.json({
          success: true,
          data: {
            paths: [path],
            metadata: {
              generated_at: new Date().toISOString(),
              total_paths: 1,
              total_cost_usd: parseFloat(path.metadata.total_cost_usd.toFixed(2)),
              generation_time_ms: path.metadata.generation_time_ms,
              user_id: userId,
              year: 1
            }
          }
        });
      } catch (error) {
        logger.error('[CommercePathStimY1] Failed to generate single path', {
          error: (error as Error).message,
          pathId
        });
        return NextResponse.json(
          {
            success: false,
            error: `Failed to generate path: ${(error as Error).message}`,
            details: (error as Error).message
          },
          { status: 500 }
        );
      }
    }

    // Generate all paths (legacy behavior)
    const paths = await generateCommerceY1Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[CommercePathStimY1] Generated ${paths.length} paths in ${totalTime}ms (cost: $${totalCost.toFixed(2)})`);

    return NextResponse.json({
      success: true,
      data: {
        paths,
        metadata: {
          generated_at: new Date().toISOString(),
          total_paths: paths.length,
          total_cost_usd: parseFloat(totalCost.toFixed(2)),
          generation_time_ms: totalTime,
          user_id: userId,
          year: 1
        }
      }
    });
  } catch (error) {
    logger.error("[CommercePathStimY1] Error generating paths:", {
      error: (error as Error).message,
      stack: (error as Error).stack
    });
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


