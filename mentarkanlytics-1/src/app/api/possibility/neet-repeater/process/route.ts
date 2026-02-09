/**
 * NEET REPEATER POSSIBILITY LAYER - RESULTS PROCESSING API
 *
 * Processes responses and generates possibility results for repeaters
 */

import { NextRequest, NextResponse } from 'next/server';
import { processNEETPossibility } from '@/lib/possibility/neet/engine';
import { buildNEETRepeaterBaseContext } from '@/lib/possibility/neet/neetRepeaterPossibilityContextBuilder';
import { buildNEETRepeaterCategoryContext } from '@/lib/possibility/neet/neetRepeaterCategoryContextBuilder';
import { NEETPossibilityResponses } from '@/lib/possibility/neet/types';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { getNEETAnalyticsDescriptions } from '@/lib/ai/neetAnalyticsAIDescriptions';
import { generateNeetRepeaterPossibilityInsights } from '@/lib/utils/neetRepeaterPossibilityAILanguageLayer';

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
    const { responses } = body as { responses: NEETPossibilityResponses };

    if (!responses) {
      return NextResponse.json(
        { error: 'Responses are required' },
        { status: 400 }
      );
    }

    // Process possibility results
    const result = processNEETPossibility(responses, 'repeater');

    // Build base context
    const baseContext = buildNEETRepeaterBaseContext(
      responses,
      result.domainScores.preparation_endurance.signals,
      result.domainScores,
      result.metadata.confidence_score
    );

    // Build category contexts for top categories
    const categoryContexts: Record<string, any> = {};
    const topCategories = result.categories
      .filter((c) => !c.blocked && c.alignment !== 'exploratory')
      .slice(0, 3);

    for (const category of topCategories) {
      categoryContexts[category.id] = buildNEETRepeaterCategoryContext(
        baseContext,
        category.id,
        category.alignmentScore,
        category.alignment
      );
    }

    // Generate AI Descriptions for analytics dimensions
    // and "Elder Brother" insights in parallel
    const [analyticsAIDescriptions, aiInsights] = await Promise.all([
      getNEETAnalyticsDescriptions(result),
      generateNeetRepeaterPossibilityInsights(result, body.studentName || null)
    ]);

    return NextResponse.json({
      domainScores: result.domainScores,
      categories: result.categories,
      baseContext,
      categoryContexts,
      recommendedCategoryIds: result.recommendedCategoryIds,
      builtCards: result.builtCards,
      selectedSimulations: result.selectedSimulations,
      metadata: result.metadata,
      analyticsAIDescriptions,
      aiInsights,
    });
  } catch (error) {
    logger.error('Error processing NEET Repeater possibility', error);
    return NextResponse.json(
      { error: 'Failed to process possibility results' },
      { status: 500 }
    );
  }
}








