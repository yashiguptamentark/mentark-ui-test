/**
 * Commerce Year 3 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeCommerceAnalytics, CommerceSignals } from "@/lib/analytics/commerce-analytics";
import { generateCommerceY3Paths, generateSingleCommerceY3Path } from "@/lib/career-stimulation/commerce/path-generator";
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
    const userId = searchParams.get('user_id');
    const ageParam = searchParams.get('age');
    const pathId = searchParams.get('path_id'); // Optional: if provided, generate only this path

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

    // Parse age (default to 20 for Year 3)
    const age = ageParam ? parseInt(ageParam, 10) : 20;
    if (isNaN(age) || age < 17 || age > 25) {
      return NextResponse.json(
        { error: "Invalid age (must be between 17 and 25)" },
        { status: 400 }
      );
    }

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:58',message:'Entry: Starting Commerce Y3 path stimulation',data:{userId,age,pathId},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    // Fetch Commerce Year 3 signals from database
    // NOTE: Commerce signals are stored in user_signal_scores, not user_signal_indices
    // We need to read from user_signal_scores like the analytics route does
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

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:72',message:'Before: Attempting to fetch signals from user_signal_scores',data:{userId,signalNames,signalCount:signalNames.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    // First, get signal definitions to map names to IDs
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:83',message:'After: Fetched signal definitions',data:{defError:defError?.message,defCount:signalDefs?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error('[CommercePathStimY3] Failed to fetch signal definitions', defError);
      return NextResponse.json(
        { error: `Failed to fetch signal definitions: ${defError?.message || 'No definitions found'}` },
        { status: 500 }
      );
    }

    const signalIds = signalDefs.map(sd => sd.id);
    const signalNameMap = new Map(signalDefs.map(sd => [sd.id, sd.signal_name]));

    // Now fetch user signal scores
    const { data: signalScores, error: signalsError } = await supabaseAdmin
      .from('user_signal_scores')
      .select('signal_id, normalized_score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('signal_id', signalIds);

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:100',message:'After: Fetched user signal scores from user_signal_scores',data:{signalsError:signalsError?.message,scoreCount:signalScores?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    if (signalsError) {
      logger.error('[CommercePathStimY3] Failed to fetch signals', signalsError);
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:106',message:'Error: Database query failed',data:{error:signalsError.message},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    if (!signalScores || signalScores.length === 0) {
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:113',message:'Error: No signal scores found in user_signal_scores',data:{userId,signalIds,queryFilter:'version=1'},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      return NextResponse.json(
        { error: "No signals found for user. Please complete the analytics first." },
        { status: 404 }
      );
    }

    // Build signals object from user_signal_scores
    // Commerce signals use normalized_score (0-1 range) which needs to be converted to raw score (-10 to 10)
    const signals: CommerceSignals = {
      academic_execution_consistency: 0,
      academic_directional_clarity: 0,
      academic_commercial_orientation: 0,
      academic_opportunity_awareness: 0,
      academic_confidence_stability: 0,
      academic_risk_appetite: 0,
      academic_constraint_sensitivity: 0,
      academic_motivation_source: 0,
      academic_analytical_operational_fit: 0,
    };

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:127',message:'Before: Building signals object',data:{scoreCount:signalScores.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    for (const row of signalScores) {
      const signalName = signalNameMap.get(row.signal_id);
      if (signalName && signalName in signals) {
        // Convert normalized_score (0-1) to raw score (-10 to 10)
        // normalizeSignal function in commerce-analytics expects raw scores in -10 to 10 range
        // normalized_score of 0.0 -> raw -10, normalized_score of 1.0 -> raw 10
        const normalizedScore = Number(row.normalized_score) || 0;
        const rawScore = (normalizedScore * 20) - 10; // Scale 0-1 to -10 to 10
        (signals as any)[signalName as keyof CommerceSignals] = rawScore;
      }
    }

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:141',message:'After: Built signals object',data:{nonZeroCount:Object.values(signals).filter(v=>v!==0).length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:143',message:'Before: Computing analytics',data:{signals,nonZeroCount:Object.values(signals).filter(v=>v!==0).length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'E'})}).catch(()=>{});
    // #endregion

    // Compute analytics
    const analytics = computeCommerceAnalytics(signals);

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:148',message:'After: Computed analytics',data:{analyticsUndefined:analytics===undefined,hasCareerClusters:!!analytics?.career_clusters,careerClustersType:typeof analytics?.career_clusters,careerClustersIsArray:Array.isArray(analytics?.career_clusters),topClustersLength:analytics?.top_clusters?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'E'})}).catch(()=>{});
    // #endregion
    
    // Add user_id to analytics for logging
    (analytics as any).user_id = userId;

    // If path_id is provided, generate only that path
    if (pathId) {
      logger.info('[CommercePathStimY3] Generating single path', { userId, pathId });
      
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:185',message:'Before: Calling generateSingleCommerceY3Path',data:{pathId,hasAnalytics:!!analytics,hasSignals:!!signals,hasCareerClusters:!!analytics?.career_clusters,careerClustersIsArray:Array.isArray(analytics?.career_clusters)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'J'})}).catch(()=>{});
      // #endregion

      // Validate analytics before calling generateSingleCommerceY3Path
      if (!analytics || !analytics.career_clusters || !Array.isArray(analytics.career_clusters)) {
        // #region agent log
        fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/route.ts:191',message:'Error: Invalid analytics before generateSingleCommerceY3Path',data:{hasAnalytics:!!analytics,hasCareerClusters:!!analytics?.career_clusters,careerClustersIsArray:Array.isArray(analytics?.career_clusters)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'J'})}).catch(()=>{});
        // #endregion
        return NextResponse.json(
          { 
            success: false,
            error: 'Invalid analytics data: career_clusters is missing or invalid',
            details: 'Analytics object is missing required career_clusters array'
          },
          { status: 500 }
        );
      }

      try {
        const path = await generateSingleCommerceY3Path(pathId, analytics, signals, age);
        
        logger.info('[CommercePathStimY3] Single path generated', {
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
              year: 3
            }
          }
        });
      } catch (error) {
        logger.error('[CommercePathStimY3] Failed to generate single path', {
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
    const paths = await generateCommerceY3Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[CommercePathStimY3] Generated ${paths.length} paths in ${totalTime}ms (cost: $${totalCost.toFixed(2)})`);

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
          year: 3
        }
      }
    });
  } catch (error) {
    logger.error("[CommercePathStimY3] Error generating paths:", {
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

