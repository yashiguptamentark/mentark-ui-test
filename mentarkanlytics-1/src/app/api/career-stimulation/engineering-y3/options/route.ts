/**
 * Engineering Year 3 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeEngineeringY3Analytics, EngineeringY3Signals } from '@/lib/analytics/engineering-y3-analytics';
import { getEngineeringY3PathOptions } from '@/lib/career-stimulation/engineering/path-generator';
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
    const branch = (searchParams.get('branch') || 'CSE') as 'CSE' | 'ME' | 'ECE' | 'EE';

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

    logger.info('[EngineeringPathOptionsY3] Starting path options retrieval', {
      userId,
      age,
      branch
    });

    // Fetch academic indices from /api/analytics/page1 equivalent
    // Engineering uses generic indices from user_signal_indices
    const academicIndexNames = [
      'academic_readiness_index',
      'conceptual_integration_index',
      'problem_solving_flexibility_index',
      'learning_stability_index',
      'subject_mastery_index',
    ];

    const cognitiveIndexNames = [
      'cognitive_structuring_index',
      'cognitive_flexibility_index',
      'cognitive_depth_index',
      'cognitive_speed_index',
      'cognitive_persistence_index',
    ];

    const { data: indexData, error: indexError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', [...academicIndexNames, ...cognitiveIndexNames]);

    if (indexError) {
      logger.error('[EngineeringPathOptionsY3] Failed to fetch indices', indexError);
      return NextResponse.json(
        { error: `Failed to fetch indices: ${indexError.message}` },
        { status: 500 }
      );
    }

    if (!indexData || indexData.length === 0) {
      return NextResponse.json(
        { error: 'No indices found. Please complete the Engineering Year 3 assessment first.' },
        { status: 400 }
      );
    }

    // Initialize signals with defaults
    const signals: EngineeringY3Signals = {
      academic_readiness_index: 0,
      conceptual_integration_index: 0,
      problem_solving_flexibility_index: 0,
      learning_stability_index: 0,
      subject_mastery_index: 0,
      cognitive_structuring_index: 0,
      cognitive_flexibility_index: 0,
      cognitive_depth_index: 0,
      cognitive_speed_index: 0,
      cognitive_persistence_index: 0,
    };

    // Populate signals from database
    if (indexData) {
      for (const index of indexData) {
        const indexName = index.index_name as keyof EngineeringY3Signals;
        if (indexName in signals) {
          signals[indexName] = Number(index.score) || 0;
        }
      }
    }

    // Compute analytics
    const analytics = computeEngineeringY3Analytics(signals, branch);
    const pathOptions = getEngineeringY3PathOptions(analytics as any, signals as any, branch);

    if (pathOptions.length === 0) {
      return NextResponse.json(
        { error: 'No path options found for your profile.' },
        { status: 400 }
      );
    }

    logger.info('[EngineeringPathOptionsY3] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
      branch
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 3,
        branch,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[EngineeringPathOptionsY3] Error retrieving path options', {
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
