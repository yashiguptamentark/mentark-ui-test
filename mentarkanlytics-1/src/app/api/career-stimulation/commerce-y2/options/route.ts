/**
 * Commerce Year 2 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeCommerceY2Analytics, CommerceY2Signals } from '@/lib/analytics/commerce-y2-analytics';
import { getCommerceY2PathOptions } from '@/lib/career-stimulation/commerce/path-generator-y2';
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
    const age = parseInt(searchParams.get('age') || '19', 10);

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

    logger.info('[CommercePathOptionsY2] Starting path options retrieval', {
      userId,
      age
    });

    // Fetch Commerce Year 2 signals from database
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
      logger.error('[CommercePathOptionsY2] Failed to fetch signals', signalsError);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json(
        { error: 'No Year 2 signals found. Please complete the Commerce Year 2 assessment first.' },
        { status: 400 }
      );
    }

    // Build signals object
    const signals: CommerceY2Signals = {} as CommerceY2Signals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof CommerceY2Signals;
      const score = Number(row.score);
      if (!isNaN(score) && score >= -10 && score <= 10) {
        (signals as any)[signalName] = score;
      }
    }

    // Compute analytics
    const analytics = computeCommerceY2Analytics(signals);
    const pathOptions = getCommerceY2PathOptions(analytics, signals);

    if (pathOptions.length === 0) {
      return NextResponse.json(
        { error: 'No path options could be determined. Please try again later.' },
        { status: 500 }
      );
    }

    logger.info('[CommercePathOptionsY2] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 2,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[CommercePathOptionsY2] Error retrieving path options', {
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



