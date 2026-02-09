/**
 * BA POLITICAL SCIENCE YEAR 3 - ANALYTICS API ROUTE
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeBAPolSciY3Analytics, SignalScores } from '@/lib/analytics/ba-political-science-y3';
import { generateBAPolSciY3AIDescriptions, filterBAPolSciY3AIDescriptions } from '@/lib/ai/baPolSciY3AILanguageLayer';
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

    logger.info('[BA PolSci Y3 Analytics] Request received', { userId });

    const { data: signalData, error: signalError } = await supabaseAdmin
      .from('user_signals')
      .select('signal_name, score')
      .eq('user_id', userId);

    if (signalError) {
      logger.error('[BA PolSci Y3 Analytics] Error fetching signals', new Error(signalError.message));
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

    // Fallback: compute from responses if signals are missing
    if (Object.keys(signals).length === 0) {
      logger.info('[BA PolSci Y3 Analytics] No signals found; computing from responses', { userId });

      const { data: responses, error: respError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[BA PolSci Y3 Analytics] Error fetching responses', new Error(respError.message));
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
          .select(
            `
            delta,
            weight,
            signal_definitions (
              signal_name
            )
          `
          )
          .eq('option_id', optionId);

        if (mapError) continue;

        if (mappings) {
          for (const m of mappings) {
            const signalName = (m.signal_definitions as any)?.signal_name as string | undefined;
            if (!signalName) continue;
            signals[signalName] = (signals[signalName] || 0) + (m.delta * m.weight);
          }
        }
      }
    }

    // Cache key includes endpoint, userId (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:ba-political-science-y3', userId);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        const analytics = computeBAPolSciY3Analytics(userId, signals);

        let aiDescriptions = null;
        try {
          const raw = await generateBAPolSciY3AIDescriptions(analytics);
          aiDescriptions = filterBAPolSciY3AIDescriptions(raw);
        } catch (aiError) {
          logger.warn('[BA PolSci Y3 Analytics] AI generation failed; continuing without AI', { error: aiError instanceof Error ? aiError.message : String(aiError) });
        }

        const duration = Date.now() - startTime;
        logger.info('[BA PolSci Y3 Analytics] Analytics computed', { userId, duration });

        return {
          success: true,
          analytics,
          ai_descriptions: aiDescriptions,
          metadata: {
            user_id: userId,
            academic_year: 3,
            degree: 'BA',
            specialization: 'POLITICAL_SCIENCE',
            computed_at: new Date().toISOString(),
            duration_ms: duration,
          },
        };
      },
      7200 // 2 hours TTL
    );

    return NextResponse.json(result);
  } catch (error) {
    logger.error('[BA PolSci Y3 Analytics] Unexpected error', error instanceof Error ? error : new Error(String(error)));
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}


