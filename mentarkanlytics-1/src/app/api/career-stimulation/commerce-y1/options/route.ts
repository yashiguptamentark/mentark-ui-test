/**
 * Commerce Year 1 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeCommerceY1Analytics, CommerceY1Signals } from '@/lib/analytics/commerce-y1-analytics';
import { getCommerceY1PathOptions } from '@/lib/career-stimulation/commerce/path-generator-y1';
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
    const age = parseInt(searchParams.get('age') || '18', 10);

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

    logger.info('[CommercePathOptionsY1] Starting path options retrieval', {
      userId,
      age
    });

    // Fetch Commerce Year 1 signals from database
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

    const { data: signalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', signalNames);

    if (signalsError) {
      logger.error('[CommercePathOptionsY1] Failed to fetch signals', signalsError);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json(
        { error: 'No Year 1 signals found. Please complete the Commerce Year 1 assessment first.' },
        { status: 400 }
      );
    }

    // Build signals object
    const signals: CommerceY1Signals = {} as CommerceY1Signals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof CommerceY1Signals;
      const score = Number(row.score);
      if (!isNaN(score) && score >= -10 && score <= 10) {
        (signals as any)[signalName] = score;
      }
    }

    // Compute analytics
    const analytics = computeCommerceY1Analytics(signals);
    const pathOptions = getCommerceY1PathOptions(analytics, signals);

    if (pathOptions.length === 0) {
      return NextResponse.json(
        { error: 'No path options could be determined. Please try again later.' },
        { status: 500 }
      );
    }

    logger.info('[CommercePathOptionsY1] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 1,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[CommercePathOptionsY1] Error retrieving path options', {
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



