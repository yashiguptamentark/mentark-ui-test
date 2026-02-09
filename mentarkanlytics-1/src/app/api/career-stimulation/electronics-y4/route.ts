/**
 * Electronics Year 4 Path Stimulation API
 */

import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/utils/logger";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { generateElectronicsY4Paths } from "@/lib/career-stimulation/engineering/path-generator";
import { buildEngineeringAnalytics } from "@/lib/career-stimulation/engineering/analytics-builder";

export async function GET(req: NextRequest) {
  const startTime = Date.now();
  
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const ageParam = searchParams.get('age');

    if (!userId) {
      return NextResponse.json({ error: "Missing required parameter: user_id" }, { status: 400 });
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json({ error: "Invalid user_id format (must be UUID)" }, { status: 400 });
    }

    const age = ageParam ? parseInt(ageParam, 10) : 21;
    if (isNaN(age) || age < 17 || age > 25) {
      return NextResponse.json({ error: "Invalid age (must be between 17 and 25)" }, { status: 400 });
    }

    const { analytics, signals } = await buildEngineeringAnalytics(userId, 'Electronics', 4);
    const paths = await generateElectronicsY4Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    return NextResponse.json({
      success: true,
      data: {
        paths,
        metadata: {
          generated_at: new Date().toISOString(),
          total_paths: paths.length,
          total_cost_usd: parseFloat(totalCost.toFixed(2)),
          generation_time_ms: totalTime,
          user_id: userId,
          branch: 'Electronics',
          year: 4
        }
      }
    });
  } catch (error) {
    logger.error("[career-stimulation/electronics-y4] Error", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate career paths", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
