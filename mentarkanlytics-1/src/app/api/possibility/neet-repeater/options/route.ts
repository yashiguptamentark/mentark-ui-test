/**
 * NEET REPEATER POSSIBILITY LAYER - PATH OPTIONS API
 *
 * Returns top 3 path options for a category (repeater-specific)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getNEETRepeaterPathOptions } from '@/lib/possibility/neet/neetRepeaterPathGenerator';
import { buildNEETRepeaterBaseContext } from '@/lib/possibility/neet/neetRepeaterPossibilityContextBuilder';
import { buildNEETRepeaterCategoryContext } from '@/lib/possibility/neet/neetRepeaterCategoryContextBuilder';
import { processNEETPossibility } from '@/lib/possibility/neet/engine';
import { NEETPossibilityCategoryId, NEETPossibilityResponses } from '@/lib/possibility/neet/types';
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
      responses: NEETPossibilityResponses;
      categoryId?: NEETPossibilityCategoryId;
    };

    if (!responses) {
      return NextResponse.json(
        { error: 'Responses are required' },
        { status: 400 }
      );
    }

    // Process possibility results to get domain scores
    const result = processNEETPossibility(responses, 'repeater');

    // Build base context
    const baseContext = buildNEETRepeaterBaseContext(
      responses,
      result.domainScores.preparation_endurance.signals,
      result.domainScores,
      result.metadata.confidence_score
    );

    // Determine category
    let targetCategoryId: NEETPossibilityCategoryId;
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

    const categoryContext = buildNEETRepeaterCategoryContext(
      baseContext,
      category.id,
      category.alignmentScore,
      category.alignment
    );

    // Get path options
    const paths = getNEETRepeaterPathOptions(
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
    logger.error('Error fetching NEET Repeater path options', error);
    return NextResponse.json(
      { error: 'Failed to fetch path options' },
      { status: 500 }
    );
  }
}








