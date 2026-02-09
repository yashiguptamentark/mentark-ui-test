import { NextRequest, NextResponse } from 'next/server';
import { generateInsightsFromSignals } from '@/lib/utils/aiLanguageLayer';
import { FinalSignals } from '@/lib/types/signals';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

/**
 * API Route: Generate AI Insights from Diagnostic Signals
 * 
 * This route handles AI generation server-side to:
 * 1. Protect API keys (not exposed to client)
 * 2. Avoid CORS issues with Perplexity
 * 3. Handle rate limiting properly
 */
export async function POST(request: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['ai-discover-category'];
  const rateLimitResult = await rateLimitMiddleware(request, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'ai-discover-category',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult; // Returns 429 response
  }

  try {
    const body = await request.json();
    const { signals } = body;

    if (!signals) {
      return NextResponse.json(
        { error: 'Signals are required' },
        { status: 400 }
      );
    }

    // Validate signals structure
    const finalSignals: FinalSignals = signals as FinalSignals;
    
    if (!finalSignals.signalBands || !finalSignals.userContext) {
      return NextResponse.json(
        { error: 'Invalid signals structure' },
        { status: 400 }
      );
    }

    // Cache key includes endpoint and request body hash (24 hour TTL for cost savings)
    const cacheKey = generateCacheKeyWithHash('ai:generate-insights', finalSignals);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Generate insights server-side (has access to process.env)
        const aiInsights = await generateInsightsFromSignals(finalSignals);
        return { 
          success: true,
          insights: aiInsights 
        };
      },
      86400 // 24 hours TTL - AI responses are stable
    );

    return NextResponse.json(result);

  } catch (error) {
    logger.error('[API] Error generating AI insights', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate AI insights',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
