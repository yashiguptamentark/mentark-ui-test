/**
 * JEE REPEATER POSSIBILITY LAYER - RESULTS PROCESSING API
 *
 * Processes responses and generates possibility results for repeaters
 */

import { NextRequest, NextResponse } from 'next/server';
import { processJEEPossibility } from '@/lib/possibility/jee/engine';
import { buildJEERepeaterBaseContext } from '@/lib/possibility/jee/jeeRepeaterPossibilityContextBuilder';
import { buildJEERepeaterCategoryContext } from '@/lib/possibility/jee/jeeRepeaterCategoryContextBuilder';
import { JEEPossibilityResponses } from '@/lib/possibility/jee/types';
import { logger } from '@/lib/utils/logger';
import { getJEEAnalyticsDescriptions } from '@/lib/ai/jeeAnalyticsAIDescriptions';
import { generateJeeRepeaterPossibilityInsights } from '@/lib/utils/jeeRepeaterPossibilityAILanguageLayer';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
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
    const result = processJEEPossibility(responses, 'repeater');

    // Calculate confidence score (simple average of domain scores)
    const confidenceScore = Object.values(result.domainScores).reduce(
      (sum, domain) => sum + domain.score,
      0
    ) / Object.keys(result.domainScores).length / 100;

    // Build base context
    const baseContext = buildJEERepeaterBaseContext(
      responses,
      result.signals, // JEE engine returns signals directly
      result.domainScores,
      confidenceScore
    );

    // Build category contexts for top categories
    const categoryContexts: Record<string, any> = {};
    const topCategories = result.categories
      .filter((c) => !c.blocked && c.alignment !== 'exploratory')
      .slice(0, 3);

    for (const category of topCategories) {
      categoryContexts[category.id] = buildJEERepeaterCategoryContext(
        baseContext,
        category.id,
        category.alignmentScore,
        category.alignment
      );
    }

    // Generate AI Descriptions for analytics dimensions
    // and "Elder Brother" insights in parallel
    const [analyticsAIDescriptions, aiInsights] = await Promise.all([
      getJEEAnalyticsDescriptions(result),
      generateJeeRepeaterPossibilityInsights(result, body.studentName || null)
    ]);

    return NextResponse.json({
      domainScores: result.domainScores,
      categories: result.categories,
      baseContext,
      categoryContexts,
      recommendedCategoryIds: result.recommendedCategoryIds,
      builtCards: result.builtCards,
      selectedSimulations: result.selectedSimulations,
      dropProfile: result.dropProfile,
      metadata: {
        ...result.metadata,
        confidence_score: confidenceScore,
      },
      analyticsAIDescriptions,
      aiInsights,
    });
  } catch (error) {
    logger.error('Error processing JEE Repeater possibility', error);
    return NextResponse.json(
      { error: 'Failed to process possibility results' },
      { status: 500 }
    );
  }
}

