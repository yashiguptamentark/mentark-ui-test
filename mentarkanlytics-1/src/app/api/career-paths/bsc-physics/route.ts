/**
 * B.SC PHYSICS CAREER PATHS API
 * 
 * Generates personalized career stimulation paths for B.Sc Physics students
 * 
 * POST /api/career-paths/bsc-physics
 * Body: {
 *   user_id: string,
 *   year: 1 | 2,
 *   path_ids?: string[] (optional, generate specific paths only)
 * }
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { generateAllBScPhysicsPaths } from '@/lib/career-stimulation/bscPhysicsPathGenerator';
import { getBScPhysicsTemplates } from '@/lib/career-stimulation/pathTemplates/getBScPhysicsTemplates';
import { transformY1Analytics, transformY2Analytics, transformY3Analytics } from '@/lib/career-stimulation/bscPhysicsAnalyticsTransformer';
import { logger } from '@/lib/utils/logger';
import type { BScPhysicsY1Analytics } from '@/lib/analytics/bsc-physics-y1-analytics';
import type { BScPhysicsY2Analytics } from '@/lib/analytics/bsc-physics-y2-analytics';
import type { BScPhysicsY3Analytics } from '@/lib/analytics/bsc-physics-y3-analytics';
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
    const body = await req.json();
    const { user_id, year, path_ids } = body;
    
    // Validate required fields
    if (!user_id || !year) {
      return NextResponse.json(
        { error: 'Missing required fields: user_id, year' },
        { status: 400 }
      );
    }
    
    // Validate year
    if (year !== 1 && year !== 2 && year !== 3) {
      return NextResponse.json(
        { error: 'Year must be 1, 2, or 3' },
        { status: 400 }
      );
    }
    
    // Validate user_id format (UUID)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(user_id)) {
      return NextResponse.json(
        { error: 'Invalid user_id format (must be UUID)' },
        { status: 400 }
      );
    }
    
    logger.info('[career-paths/bsc-physics] Request received', { user_id, year, path_ids });
    
    // Step 1: Fetch analytics
    const analyticsResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/analytics/bsc-physics?user_id=${user_id}&academic_year=${year}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    
    if (!analyticsResponse.ok) {
      logger.error('[career-paths/bsc-physics] Failed to fetch analytics', {
        status: analyticsResponse.status,
      });
      return NextResponse.json(
        { error: 'Analytics not found. Please complete the diagnostic first.' },
        { status: 404 }
      );
    }
    
    const analyticsData = await analyticsResponse.json();
    
    if (!analyticsData.success || !analyticsData.data?.analytics) {
      return NextResponse.json(
        { error: 'Invalid analytics data' },
        { status: 400 }
      );
    }
    
    // Step 2: Transform analytics to path generator format
    const analytics = analyticsData.data.analytics;
    let transformedAnalytics;
    
    if (year === 1) {
      transformedAnalytics = transformY1Analytics(
        analytics as BScPhysicsY1Analytics,
        user_id,
        19 // Default age for Year 1
      );
    } else if (year === 2) {
      transformedAnalytics = transformY2Analytics(
        analytics as BScPhysicsY2Analytics,
        user_id,
        20 // Default age for Year 2
      );
    } else {
      transformedAnalytics = transformY3Analytics(
        analytics as BScPhysicsY3Analytics,
        user_id,
        21 // Default age for Year 3
      );
    }
    
    // Step 3: Get path templates
    let templates = getBScPhysicsTemplates(year as 1 | 2 | 3);
    
    // Filter by specific path_ids if provided
    if (path_ids && path_ids.length > 0) {
      templates = templates.filter(t => path_ids.includes(t.id));
    }
    
    if (templates.length === 0) {
      return NextResponse.json(
        { error: 'No path templates found for this year' },
        { status: 404 }
      );
    }
    
    logger.info('[career-paths/bsc-physics] Generating paths', {
      user_id,
      template_count: templates.length,
    });
    
    // Step 4: Generate personalized paths
    const generatedPaths = await generateAllBScPhysicsPaths(templates, transformedAnalytics);
    
    const elapsedTime = Date.now() - startTime;
    
    logger.info('[career-paths/bsc-physics] Generation complete', {
      user_id,
      path_count: generatedPaths.length,
      elapsed_ms: elapsedTime,
    });
    
    return NextResponse.json({
      success: true,
      paths: generatedPaths,
      metadata: {
        user_id,
        year,
        path_count: generatedPaths.length,
        generation_time_ms: elapsedTime,
        generated_at: new Date().toISOString(),
        total_cost_usd: generatedPaths.reduce((sum, p) => sum + p.metadata.total_cost_usd, 0),
      },
    });
    
  } catch (error) {
    logger.error('[career-paths/bsc-physics] Error', { error: (error as Error).message });
    
    return NextResponse.json(
      {
        error: 'Failed to generate career paths',
        message: (error as Error).message,
      },
      { status: 500 }
    );
  }
}

