/**
 * Engineering Year 3 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeEngineeringY3Analytics, EngineeringY3Signals } from '@/lib/analytics/engineering-y3-analytics';
import { generateEngineeringY3Paths, generateSingleEngineeringY3Path } from '@/lib/career-stimulation/engineering/path-generator';
import { logger } from '@/lib/utils/logger';

export const dynamic = 'force-dynamic';
export const maxDuration = 120; // 120 seconds timeout for single path generation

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
    const pathId = searchParams.get('path_id'); // Optional: if provided, generate only this path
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

    logger.info('[EngineeringPathStimY3] Starting path stimulation', {
      userId,
      age,
      branch,
      pathId
    });

    // Fetch indices from database (same as options route)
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
      logger.error('[EngineeringPathStimY3] Failed to fetch indices', indexError);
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

    // Initialize signals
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

    // Validate analytics
    if (!analytics || !analytics.career_clusters || analytics.career_clusters.length === 0) {
      logger.error('[EngineeringPathStimY3] Invalid analytics computed', {
        userId,
        analytics: analytics ? 'exists' : 'null',
        clustersCount: analytics?.career_clusters?.length || 0
      });
      return NextResponse.json(
        { error: 'Failed to compute analytics. Please try again.' },
        { status: 500 }
      );
    }

    // If path_id is provided, generate only that path
    if (pathId) {
      logger.info('[EngineeringPathStimY3] Generating single path', {
        userId,
        pathId,
        branch
      });

      try {
        const path = await generateSingleEngineeringY3Path(pathId, analytics as any, signals as any, age, branch);

        logger.info('[EngineeringPathStimY3] Single path generated', {
          userId,
          path_id: pathId,
          branch,
          cost: path.metadata.total_cost_usd.toFixed(2)
        });

        return NextResponse.json({
          success: true,
          paths: [path],
          metadata: {
            generated_at: new Date().toISOString(),
            year: 3,
            branch,
            total_paths: 1,
            total_cost_usd: path.metadata.total_cost_usd.toFixed(3)
          }
        });
      } catch (error) {
        logger.error('[EngineeringPathStimY3] Failed to generate single path', {
          error: (error as Error).message,
          pathId,
          branch
        });
        return NextResponse.json(
          { error: `Failed to generate path: ${(error as Error).message}` },
          { status: 500 }
        );
      }
    }

    // Generate all paths (legacy behavior)
    const paths = await generateEngineeringY3Paths(analytics as any, signals as any, age, branch);

    if (paths.length === 0) {
      return NextResponse.json(
        { error: 'No paths could be generated. Please try again later.' },
        { status: 500 }
      );
    }

    logger.info('[EngineeringPathStimY3] Path stimulation completed', {
      userId,
      branch,
      paths_count: paths.length,
      total_cost: paths.reduce((sum, p) => sum + p.metadata.total_cost_usd, 0).toFixed(2)
    });

    return NextResponse.json({
      success: true,
      paths,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 3,
        branch,
        total_paths: paths.length,
        total_cost_usd: paths.reduce((sum, p) => sum + p.metadata.total_cost_usd, 0).toFixed(3)
      }
    });

  } catch (error) {
    logger.error('[EngineeringPathStimY3] Error generating paths', {
      error: (error as Error).message,
      stack: (error as Error).stack
    });

    return NextResponse.json(
      {
        error: 'Failed to generate paths',
        message: (error as Error).message
      },
      { status: 500 }
    );
  }
}
