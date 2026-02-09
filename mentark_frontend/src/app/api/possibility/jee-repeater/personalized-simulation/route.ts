/**
 * JEE Repeater Personalized Simulation API
 * 
 * Generates personalized career path simulations based on analytics using AI
 * Uses the same underlying engine as JEE 12th but with repeater-specific context
 */

import { NextRequest, NextResponse } from "next/server";
import { generatePersonalizedSimulation } from "@/lib/possibility/jee/personalized-simulation";
import type { JEEPossibilityOutput, JEEPossibilityCategoryId } from "@/lib/possibility/jee/types";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const maxDuration = 120;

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
    const { analyticsData, categoryId, studentName } = body as {
      analyticsData: JEEPossibilityOutput;
      categoryId: JEEPossibilityCategoryId;
      studentName?: string | null;
    };

    if (!analyticsData || !categoryId) {
      return NextResponse.json(
        { error: "analyticsData and categoryId are required" },
        { status: 400 }
      );
    }

    // Validate analytics data structure
    if (!analyticsData.domainScores || !analyticsData.builtCards || !analyticsData.categories) {
      return NextResponse.json(
        { error: "Invalid analyticsData structure" },
        { status: 400 }
      );
    }

    // Check if category exists
    const category = analyticsData.categories.find((c) => c.id === categoryId);
    if (!category) {
      return NextResponse.json(
        { error: "Category not found in analytics data" },
        { status: 400 }
      );
    }

    // Generate personalized simulation (uses attemptType from analyticsData)
    const personalizedSimulation = await generatePersonalizedSimulation(
      categoryId,
      analyticsData,
      studentName || null
    );

    return NextResponse.json({
      success: true,
      simulation: personalizedSimulation,
      category: {
        id: category.id,
        label: category.label,
        alignment: category.alignment,
        alignmentScore: category.alignmentScore,
      },
      metadata: {
        generated_at: new Date().toISOString(),
        attemptType: analyticsData.attemptType,
      },
    });
  } catch (error) {
    logger.error("Error generating personalized simulation", error);
    return NextResponse.json(
      {
        error: "Failed to generate personalized simulation",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}


