/**
 * Engineering Year 1 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { buildEngineeringAnalytics } from '@/lib/career-stimulation/engineering/analytics-builder';
import { getEngineeringY1PathOptions } from '@/lib/career-stimulation/engineering/path-generator';
import { logger } from '@/lib/utils/logger';

export const dynamic = 'force-dynamic';
export const maxDuration = 10;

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
    const branchCode = (searchParams.get('branch') || 'CSE') as 'CSE' | 'ME' | 'ECE' | 'EE';

    // Map branch codes to full names for buildEngineeringAnalytics
    const branchMap: Record<'CSE' | 'ME' | 'ECE' | 'EE', 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical'> = {
      'CSE': 'CSE',
      'ME': 'Mechanical',
      'ECE': 'Electronics',
      'EE': 'Electrical',
    };
    const branchFullName = branchMap[branchCode];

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

    logger.info('[EngineeringPathOptionsY1] Starting path options retrieval', {
      userId,
      age,
      branch: branchCode
    });

    // Build analytics using the analytics builder (needs full branch name)
    const { analytics, signals } = await buildEngineeringAnalytics(userId, branchFullName, 1);
    const pathOptions = getEngineeringY1PathOptions(analytics, signals, branchCode);

    if (pathOptions.length === 0) {
      return NextResponse.json(
        { error: 'No path options found for your profile.' },
        { status: 400 }
      );
    }

    logger.info('[EngineeringPathOptionsY1] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
      branch: branchCode
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 1,
        branch: branchCode,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[EngineeringPathOptionsY1] Error retrieving path options', {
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
