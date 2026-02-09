import { NextRequest, NextResponse } from "next/server";
import { generateNEETRepeaterSimulation } from "@/lib/utils/neetRepeaterPersonalizedSimulation";
import { FinalSignals } from "@/lib/types/signals";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['diagnostics'];
  const rateLimitResult = await rateLimitMiddleware(request, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'diagnostics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  try {
    const body = await request.json();
    const { signals, studentName } = body as {
      signals: FinalSignals;
      studentName?: string | null;
    };

    if (!signals) {
      return NextResponse.json(
        { error: "Signals are required" },
        { status: 400 }
      );
    }

    const simulation = await generateNEETRepeaterSimulation(signals, studentName || null);

    return NextResponse.json({
      success: true,
      simulation,
      metadata: {
        generated_at: new Date().toISOString(),
      },
    });
  } catch (error) {
    logger.error("Error generating personalized simulation", error);
    return NextResponse.json(
      {
        error: "Failed to generate simulation",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}


