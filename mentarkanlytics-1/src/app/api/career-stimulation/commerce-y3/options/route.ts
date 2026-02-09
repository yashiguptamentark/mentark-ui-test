/**
 * Commerce Year 3 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeCommerceAnalytics, CommerceSignals } from '@/lib/analytics/commerce-analytics';
import { getCommerceY3PathOptions } from '@/lib/career-stimulation/commerce/path-generator';
import { logger } from '@/lib/utils/logger';

export const dynamic = 'force-dynamic';
export const maxDuration = 10; // Short timeout as no AI generation is involved

export async function GET(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 500 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('user_id');
    const age = parseInt(searchParams.get('age') || '20', 10);

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required parameter: user_id' },
        { status: 400 }
      );
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: 'Invalid user_id format (must be UUID)' },
        { status: 400 }
      );
    }

    logger.info('[CommercePathOptionsY3] Starting path options retrieval', {
      userId,
      age
    });

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:48',message:'Entry: Starting Commerce Y3 path options fetch',data:{userId,age},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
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
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:67',message:'Before: Attempting to fetch signals from user_signal_scores',data:{userId,signalNames,signalCount:signalNames.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    // First, get signal definitions to map names to IDs
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:79',message:'After: Fetched signal definitions',data:{defError:defError?.message,defCount:signalDefs?.length,defIds:signalDefs?.map(d=>d.id)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error('[CommercePathOptionsY3] Failed to fetch signal definitions', defError);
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
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:95',message:'After: Fetched user signal scores from user_signal_scores',data:{signalsError:signalsError?.message,scoreCount:signalScores?.length,scoreData:signalScores?.map(s=>({signalId:s.signal_id,score:s.normalized_score}))},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    if (signalsError) {
      logger.error('[CommercePathOptionsY3] Failed to fetch signals', signalsError);
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:100',message:'Error: Database query failed',data:{error:signalsError.message},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

    if (!signalScores || signalScores.length === 0) {
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:107',message:'Error: No signal scores found in user_signal_scores',data:{userId,signalIds,queryFilter:'version=1'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      return NextResponse.json(
        { error: 'No Year 3 signals found. Please complete the Commerce Year 3 assessment first.' },
        { status: 400 }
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
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:115',message:'Before: Building signals object',data:{scoreCount:signalScores.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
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
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:128',message:'After: Built signals object',data:{signals,nonZeroCount:Object.values(signals).filter(v=>v!==0).length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    // Compute analytics
    const analytics = computeCommerceAnalytics(signals);
    const pathOptions = getCommerceY3PathOptions(analytics, signals);

    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-y3/options/route.ts:134',message:'After: Computed analytics and path options',data:{pathOptionsCount:pathOptions.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion

    if (pathOptions.length === 0) {
      return NextResponse.json(
        { error: 'No path options could be determined. Please try again later.' },
        { status: 500 }
      );
    }

    logger.info('[CommercePathOptionsY3] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 3,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[CommercePathOptionsY3] Error retrieving path options', {
      error: (error as Error).message,
      stack: (error as Error).stack
    });

    return NextResponse.json(
      {
        error: 'Failed to retrieve path options',
        message: (error as Error).message
      },
      { status: 500 }
    );
  }
}



