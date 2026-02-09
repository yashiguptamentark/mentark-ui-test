/**
 * Electronics Year 3 Path Stimulation API
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { generateElectronicsY3Paths } from "@/lib/career-stimulation/engineering/path-generator";
import { buildEngineeringAnalytics } from "@/lib/career-stimulation/engineering/analytics-builder";

export async function GET(req: NextRequest) {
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

    const age = ageParam ? parseInt(ageParam, 10) : 20;
    if (isNaN(age) || age < 17 || age > 25) {
      return NextResponse.json({ error: "Invalid age" }, { status: 400 });
    }

    const { analytics, signals } = await buildEngineeringAnalytics(userId, 'Electronics', 3);
    const paths = await generateElectronicsY3Paths(analytics, signals, age);
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    return NextResponse.json({
      success: true,
      data: { paths, metadata: { generated_at: new Date().toISOString(), total_paths: paths.length, total_cost_usd: parseFloat(totalCost.toFixed(2)), user_id: userId, branch: 'Electronics', year: 3 } }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to generate career paths", details: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
