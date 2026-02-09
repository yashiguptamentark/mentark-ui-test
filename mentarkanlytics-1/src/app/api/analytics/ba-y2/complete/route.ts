/**
 * API Route: BA General Year 2 Analytics Completion
 * 
 * Computes analytics from responses and stores in database
 */

import { NextRequest, NextResponse } from 'next/server';
import { computeBAY2Analytics } from '@/lib/analytics/ba-general-y2/engine';
import { BAY2Responses } from '@/lib/analytics/ba-general-y2/types';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['analytics'];
  const rateLimitResult = await rateLimitMiddleware(request, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'analytics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  try {
    const body = await request.json();
    const { responses } = body;

    if (!responses || typeof responses !== 'object') {
      return NextResponse.json(
        { error: 'Responses are required' },
        { status: 400 }
      );
    }

    // Compute analytics
    const analytics = computeBAY2Analytics(responses as BAY2Responses);

    // Store in database (optional)
    if (!supabaseAdmin) {
      logger.warn('[API] Supabase not configured; skipping BA Y2 analytics persistence.');
    } else {
      try {
        const { error: dbError } = await supabaseAdmin
          .from('ba_y2_analytics')
          .insert({
            user_id: body.user_id || 'anonymous',
            responses: responses,
            analytics: analytics,
            created_at: new Date().toISOString(),
          });

        if (dbError) {
          logger.warn('Database storage failed (non-critical)', { error: dbError instanceof Error ? dbError.message : String(dbError) });
        }
      } catch (dbErr) {
        logger.warn('Database storage error (non-critical)', { error: dbErr instanceof Error ? dbErr.message : String(dbErr) });
      }
    }

    return NextResponse.json(analytics, { status: 200 });

  } catch (error) {
    logger.error('[API] BA Y2 Analytics error', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to compute analytics',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}


