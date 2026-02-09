/**
 * JEE REPEATER POSSIBILITY LAYER - PATH OPTIONS API
 *
 * Returns top 3 path options for a category (repeater-specific)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getJEERepeaterPathOptions } from '@/lib/possibility/jee/jeeRepeaterPathGenerator';
import { buildJEERepeaterBaseContext } from '@/lib/possibility/jee/jeeRepeaterPossibilityContextBuilder';
import { buildJEERepeaterCategoryContext } from '@/lib/possibility/jee/jeeRepeaterCategoryContextBuilder';
import { processJEEPossibility } from '@/lib/possibility/jee/engine';
import { JEEPossibilityCategoryId, JEEPossibilityResponses } from '@/lib/possibility/jee/types';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const maxDuration = 30;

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
    const { responses, categoryId } = body as {
      responses: JEEPossibilityResponses;
      categoryId?: JEEPossibilityCategoryId;
    };

    if (!responses) {
      return NextResponse.json(
        { error: 'Responses are required' },
        { status: 400 }
      );
    }

    // Process possibility results to get domain scores
    const result = processJEEPossibility(responses, 'repeater');

    // Calculate confidence score
    const confidenceScore = Object.values(result.domainScores).reduce(
      (sum, domain) => sum + domain.score,
      0
    ) / Object.keys(result.domainScores).length / 100;

    // Build base context
    const baseContext = buildJEERepeaterBaseContext(
      responses,
      result.signals,
      result.domainScores,
      confidenceScore
    );

    // Determine category
    let targetCategoryId: JEEPossibilityCategoryId;
    if (categoryId) {
      targetCategoryId = categoryId;
    } else {
      // Use top category
      const topCategory = result.categories
        .filter((c) => !c.blocked && c.alignment !== 'exploratory')
        .sort((a, b) => b.alignmentScore - a.alignmentScore)[0];
      if (!topCategory) {
        return NextResponse.json(
          { error: 'No suitable category found' },
          { status: 400 }
        );
      }
      targetCategoryId = topCategory.id;
    }

    // Build category context
    const category = result.categories.find((c) => c.id === targetCategoryId);
    if (!category) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 400 }
      );
    }

    const categoryContext = buildJEERepeaterCategoryContext(
      baseContext,
      category.id,
      category.alignmentScore,
      category.alignment
    );

    // Get path options
    const paths = getJEERepeaterPathOptions(
      targetCategoryId,
      baseContext,
      categoryContext
    );

    return NextResponse.json({
      categoryId: targetCategoryId,
      categoryName: category.label,
      paths: paths.slice(0, 3), // Top 3 paths
    });
  } catch (error) {
    logger.error('Error fetching JEE Repeater path options', error);
    return NextResponse.json(
      { error: 'Failed to fetch path options' },
      { status: 500 }
    );
  }
}







