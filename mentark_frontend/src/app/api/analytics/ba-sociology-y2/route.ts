/**
 * BA SOCIOLOGY YEAR 2 - ANALYTICS API ROUTE
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeBASocY2Analytics, SignalScores } from '@/lib/analytics/ba-sociology-y2';
import { generateBASocY2AIDescriptions, filterBASocY2AIDescriptions } from '@/lib/ai/baSocY2AILanguageLayer';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['analytics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'analytics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();

  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');

    if (!userId) {
      return NextResponse.json({ error: 'user_id is required' }, { status: 400 });
    }

    if (!supabaseAdmin) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    logger.info('[BA Soc Y2 Analytics] Request received', { userId });

    // Fetch user signals
    const { data: signalData, error: signalError } = await supabaseAdmin
      .from('user_signals')
      .select('signal_name, score')
      .eq('user_id', userId);

    if (signalError) {
      logger.error('[BA Soc Y2 Analytics] Error fetching signals', new Error(signalError.message));
      return NextResponse.json(
        { error: 'Failed to fetch user signals', details: signalError.message },
        { status: 500 }
      );
    }

    const signals: SignalScores = {};
    if (signalData) {
      for (const s of signalData) {
        signals[s.signal_name] = s.score;
      }
    }

    // Fallback to responses if no signals
    if (Object.keys(signals).length === 0) {
      logger.info('[BA Soc Y2 Analytics] No signals found; computing from responses', { userId });

      const { data: responses, error: respError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[BA Soc Y2 Analytics] Error fetching responses', new Error(respError.message));
        return NextResponse.json(
          { error: 'Failed to fetch user responses', details: respError.message },
          { status: 500 }
        );
      }

      if (!responses || responses.length === 0) {
        return NextResponse.json(
          { error: 'No responses found for user. Please complete the assessment first.' },
          { status: 404 }
        );
      }

      for (const response of responses) {
        const optionId = response.option_id;
        if (!optionId) continue;

        const { data: mappings, error: mapError } = await supabaseAdmin
          .from('option_signal_map')
          .select(`
            delta,
            signal_definitions!inner (
              signal_name
            )
          `)
          .eq('option_id', optionId);

        if (mapError) {
          logger.warn('[BA Soc Y2 Analytics] Error fetching mappings', {
            optionId,
            error: mapError.message,
          });
          continue;
        }

        if (mappings) {
          for (const mapping of mappings) {
            const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
            const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
            if (signalName) {
              signals[signalName] = (signals[signalName] || 0) + (mapping.delta || 0);
            }
          }
        }
      }
    }

    // Cache key includes endpoint, userId (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:ba-sociology-y2', userId);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Compute analytics
        const analytics = computeBASocY2Analytics(signals, userId);

        // Generate AI descriptions
        let aiDescriptions = null;
        try {
          const rawDescriptions = await generateBASocY2AIDescriptions(analytics);
          aiDescriptions = filterBASocY2AIDescriptions(rawDescriptions);
        } catch (aiError) {
          logger.warn('[BA Soc Y2 Analytics] AI descriptions failed', { error: aiError instanceof Error ? aiError.message : String(aiError) });
        }

        const duration = Date.now() - startTime;
        logger.info('[BA Soc Y2 Analytics] Request completed', { userId, duration });

        return {
          success: true,
          analytics,
          ai_descriptions: aiDescriptions,
          metadata: {
            computed_at: analytics.computed_at,
            signal_count: Object.keys(signals).length,
            duration_ms: duration,
          },
        };
      },
      7200 // 2 hours TTL
    );

    return NextResponse.json(result);
  } catch (error) {
    logger.error('[BA Soc Y2 Analytics] Unexpected error', error instanceof Error ? error : new Error(String(error)));
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

