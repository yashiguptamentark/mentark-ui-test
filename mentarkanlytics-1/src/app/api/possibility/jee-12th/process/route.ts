/**
 * JEE 12TH POSSIBILITY LAYER - RESULTS PROCESSING API
 *
 * Processes responses and generates possibility results
 */

import { NextRequest, NextResponse } from 'next/server';
import { processJEEPossibility } from '@/lib/possibility/jee/engine';
import { buildJEE12thBaseContext } from '@/lib/possibility/jee/jee12thPossibilityContextBuilder';
import { buildJEE12thCategoryContext } from '@/lib/possibility/jee/jee12thCategoryContextBuilder';
import { JEEPossibilityResponses } from '@/lib/possibility/jee/types';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { getJEEAnalyticsDescriptions } from '@/lib/ai/jeeAnalyticsAIDescriptions';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['possibility'];
  const rateLimitResult = await rateLimitMiddleware(request, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'possibility',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  try {
    const body = await request.json();
    const { responses } = body as { responses: JEEPossibilityResponses };

    if (!responses) {
      return NextResponse.json(
        { error: 'Responses are required' },
        { status: 400 }
      );
    }

    // Process possibility results
    const result = processJEEPossibility(responses, '12th');

    // Calculate confidence score (simple average of domain scores)
    const confidenceScore = Object.values(result.domainScores).reduce(
      (sum, domain) => sum + domain.score,
      0
    ) / Object.keys(result.domainScores).length / 100;

    // Build base context
    const baseContext = buildJEE12thBaseContext(
      responses,
      result.signals,
      result.domainScores,
      confidenceScore
    );

    // Build category contexts for top categories
    const categoryContexts: Record<string, any> = {};
    const topCategories = result.categories
      .filter((c) => !c.blocked && c.alignment !== 'exploratory')
      .slice(0, 3);

    for (const category of topCategories) {
      categoryContexts[category.id] = buildJEE12thCategoryContext(
        baseContext,
        category.id,
        category.alignmentScore,
        category.alignment
      );
    }

    // Generate AI Descriptions for analytics dimensions
    const analyticsAIDescriptions = await getJEEAnalyticsDescriptions(result);

    return NextResponse.json({
      domainScores: result.domainScores,
      categories: result.categories,
      baseContext,
      categoryContexts,
      recommendedCategoryIds: result.recommendedCategoryIds,
      builtCards: result.builtCards,
      selectedSimulations: result.selectedSimulations,
      metadata: {
        ...result.metadata,
        confidence_score: confidenceScore,
      },
      analyticsAIDescriptions,
    });
  } catch (error) {
    logger.error('Error processing JEE 12th possibility', error);
    return NextResponse.json(
      { error: 'Failed to process possibility results' },
      { status: 500 }
    );
  }
}







