/**
 * API Route: Get full user profile with all assessments
 * GET /api/profile/full?anonymous_id=xxx
 * 
 * Returns complete profile data for the profile page including:
 * - User identity
 * - Profile info (name, age, gender, city)
 * - Education background
 * - Real-time context
 * - All JEE assessments (diagnostic + possibility)
 * - All NEET assessments (diagnostic + possibility)
 * - Aggregated stats
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from "@/lib/middleware/rateLimit";

// ============================================================================
// TYPES
// ============================================================================

interface DiagnosticAssessment {
  type: "diagnostic";
  session_id: string;
  exam_type: "jee" | "neet";
  status: "in_progress" | "completed" | "abandoned";
  started_at: string;
  completed_at: string | null;
  current_section?: number;
  current_question_index?: number;
  scores: {
    academic_strength: number;
    cognitive_blueprint: number;
    exam_mindset: number;
    study_habits: number;
    rank_potential: number;
  } | null;
  rank_prediction: {
    estimated_score: number;
    score_range: [number, number];
    predicted_rank_range: string;
    confidence_level: number;
    stability_index: number;
    improvement_potential: number;
  } | null;
}

interface PossibilityAssessment {
  type: "possibility";
  session_id: string;
  exam_type: "jee" | "neet";
  attempt_type: "first_time" | "repeater";
  status: "in_progress" | "completed";
  completed_at: string | null;
  top_categories: Array<{
    id: string;
    name: string;
    fit_score: number;
  }>;
}

type Assessment = DiagnosticAssessment | PossibilityAssessment;

interface ProfileFullResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      email: string | null;
      created_at: string;
      last_active_at: string;
    };
    profile: {
      full_name: string;
      age: number;
      gender: string;
      city_name: string;
      city_state: string;
    } | null;
    education: {
      institution_type: string;
      institution_name: string;
      degree_type: string | null;
      college_name_raw: string | null;
      college_source: string | null;
      preparation_method: string | null;
    } | null;
    context: {
      academic_level: string;
      exam_type: string | null;
      class: number | null;
      stream: string | null;
      degree_type: string | null;
      year: number | null;
    } | null;
    jee_assessments: Assessment[];
    neet_assessments: Assessment[];
    has_jee: boolean;
    has_neet: boolean;
    stats: {
      total_assessments: number;
      completed_assessments: number;
      in_progress_assessments: number;
      first_assessment_date: string | null;
      last_assessment_date: string | null;
    };
  };
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

async function fetchDiagnosticAssessments(
  userId: string,
  examType: "jee" | "neet"
): Promise<DiagnosticAssessment[]> {
  if (!supabaseAdmin) return [];

  // Fetch diagnostic sessions
  const { data: sessions, error: sessionsError } = await supabaseAdmin
    .from("diagnostic_sessions")
    .select("*")
    .eq("user_id", userId)
    .eq("exam_type", examType)
    .order("started_at", { ascending: false });

  if (sessionsError || !sessions) {
    logger.error("[profile/full] Error fetching diagnostic sessions", sessionsError);
    return [];
  }

  const assessments: DiagnosticAssessment[] = [];

  for (const session of sessions) {
    // Fetch scores for this session
    const { data: scores } = await supabaseAdmin
      .from("diagnostic_scores")
      .select("*")
      .eq("session_id", session.id)
      .single();

    // Fetch rank prediction for this session
    const { data: rankPrediction } = await supabaseAdmin
      .from("rank_predictions")
      .select("*")
      .eq("session_id", session.id)
      .single();

    assessments.push({
      type: "diagnostic",
      session_id: session.id,
      exam_type: examType,
      status: session.status,
      started_at: session.started_at,
      completed_at: session.completed_at,
      current_section: session.current_section,
      current_question_index: session.current_question_index,
      scores: scores
        ? {
            academic_strength: scores.academic_strength_score,
            cognitive_blueprint: scores.cognitive_blueprint_score,
            exam_mindset: scores.exam_mindset_score,
            study_habits: scores.study_habit_score,
            rank_potential: scores.rank_potential_score,
          }
        : null,
      rank_prediction: rankPrediction
        ? {
            estimated_score: rankPrediction.estimated_score,
            score_range: [rankPrediction.score_range_low, rankPrediction.score_range_high],
            predicted_rank_range: rankPrediction.predicted_rank_range,
            confidence_level: rankPrediction.confidence_level,
            stability_index: rankPrediction.stability_index,
            improvement_potential: rankPrediction.improvement_potential,
          }
        : null,
    });
  }

  return assessments;
}

async function fetchPossibilityAssessments(
  userId: string,
  examType: "jee" | "neet"
): Promise<PossibilityAssessment[]> {
  if (!supabaseAdmin) return [];

  // Fetch possibility sessions
  const { data: sessions, error: sessionsError } = await supabaseAdmin
    .from("possibility_sessions")
    .select("*")
    .eq("user_id", userId)
    .eq("exam_type", examType)
    .order("created_at", { ascending: false });

  if (sessionsError || !sessions) {
    logger.error("[profile/full] Error fetching possibility sessions", sessionsError);
    return [];
  }

  const assessments: PossibilityAssessment[] = [];

  for (const session of sessions) {
    // Fetch results for this session
    const { data: results } = await supabaseAdmin
      .from("possibility_results")
      .select("categories, recommended_category_ids")
      .eq("session_id", session.id)
      .single();

    // Extract top categories from results
    let topCategories: Array<{ id: string; name: string; fit_score: number }> = [];

    if (results?.categories && Array.isArray(results.categories)) {
      // Sort by fit score and take top 3
      const categories = results.categories as Array<{
        category_id?: string;
        id?: string;
        name?: string;
        title?: string;
        fit_score?: number;
        score?: number;
      }>;

      topCategories = categories
        .map((cat) => ({
          id: cat.category_id || cat.id || "",
          name: cat.name || cat.title || "",
          fit_score: Math.round((cat.fit_score || cat.score || 0) * 100),
        }))
        .sort((a, b) => b.fit_score - a.fit_score)
        .slice(0, 3);
    }

    assessments.push({
      type: "possibility",
      session_id: session.id,
      exam_type: examType,
      attempt_type: session.attempt_type,
      status: session.status,
      completed_at: session.completed_at,
      top_categories: topCategories,
    });
  }

  return assessments;
}

// ============================================================================
// MAIN HANDLER
// ============================================================================

export async function GET(req: NextRequest) {
  // Rate limiting
  const rateLimitConfig = RATE_LIMITS["profile"];
  const rateLimitResult = await rateLimitMiddleware(
    req,
    rateLimitConfig.limit,
    rateLimitConfig.windowSeconds,
    {
      endpoint: "profile",
      strategy: rateLimitConfig.strategy,
    }
  );

  if (rateLimitResult) {
    return rateLimitResult;
  }

  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: "Database connection not available" },
      { status: 500 }
    );
  }

  try {
    const searchParams = req.nextUrl.searchParams;
    const anonymousId = searchParams.get("anonymous_id");

    if (!anonymousId) {
      return NextResponse.json(
        { error: "anonymous_id is required" },
        { status: 400 }
      );
    }

    // 1. Get user by anonymous_id
    const { data: user, error: userError } = await supabaseAdmin
      .from("users")
      .select("id, email, created_at, last_active_at")
      .eq("anonymous_id", anonymousId)
      .single();

    if (userError && userError.code !== "PGRST116") {
      throw userError;
    }

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // 2. Fetch all related data in parallel
    const [
      profileResult,
      educationResult,
      contextResult,
      jeeDiagnostics,
      jeePossibilities,
      neetDiagnostics,
      neetPossibilities,
    ] = await Promise.all([
      // Profile
      supabaseAdmin
        .from("user_profiles")
        .select("full_name, age, gender, city_name, city_state")
        .eq("user_id", user.id)
        .single(),
      // Education
      supabaseAdmin
        .from("educational_background")
        .select("institution_type, institution_name, degree_type, college_name_raw, college_source, preparation_method")
        .eq("user_id", user.id)
        .single(),
      // Context (get latest)
      supabaseAdmin
        .from("real_time_context")
        .select("academic_level, exam_type, class, stream, degree_type, year")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single(),
      // JEE Diagnostics
      fetchDiagnosticAssessments(user.id, "jee"),
      // JEE Possibility
      fetchPossibilityAssessments(user.id, "jee"),
      // NEET Diagnostics
      fetchDiagnosticAssessments(user.id, "neet"),
      // NEET Possibility
      fetchPossibilityAssessments(user.id, "neet"),
    ]);

    // Combine assessments
    const jeeAssessments: Assessment[] = [...jeeDiagnostics, ...jeePossibilities];
    const neetAssessments: Assessment[] = [...neetDiagnostics, ...neetPossibilities];
    const allAssessments = [...jeeAssessments, ...neetAssessments];

    // Calculate stats
    const completedAssessments = allAssessments.filter(
      (a) => a.status === "completed"
    );
    const inProgressAssessments = allAssessments.filter(
      (a) => a.status === "in_progress"
    );

    // Get date range
    const allDates = allAssessments
      .map((a) => {
        if (a.type === "diagnostic") {
          return a.started_at;
        }
        return a.completed_at;
      })
      .filter(Boolean) as string[];

    const sortedDates = allDates.sort();

    // Build response
    const response: ProfileFullResponse = {
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          created_at: user.created_at,
          last_active_at: user.last_active_at,
        },
        profile: profileResult.data
          ? {
              full_name: profileResult.data.full_name,
              age: profileResult.data.age,
              gender: profileResult.data.gender,
              city_name: profileResult.data.city_name,
              city_state: profileResult.data.city_state,
            }
          : null,
        education: educationResult.data
          ? {
              institution_type: educationResult.data.institution_type,
              institution_name: educationResult.data.institution_name,
              degree_type: educationResult.data.degree_type,
              college_name_raw: educationResult.data.college_name_raw,
              college_source: educationResult.data.college_source,
              preparation_method: educationResult.data.preparation_method,
            }
          : null,
        context: contextResult.data
          ? {
              academic_level: contextResult.data.academic_level,
              exam_type: contextResult.data.exam_type,
              class: contextResult.data.class,
              stream: contextResult.data.stream,
              degree_type: contextResult.data.degree_type,
              year: contextResult.data.year,
            }
          : null,
        jee_assessments: jeeAssessments,
        neet_assessments: neetAssessments,
        has_jee: jeeAssessments.length > 0,
        has_neet: neetAssessments.length > 0,
        stats: {
          total_assessments: allAssessments.length,
          completed_assessments: completedAssessments.length,
          in_progress_assessments: inProgressAssessments.length,
          first_assessment_date: sortedDates[0] || null,
          last_assessment_date: sortedDates[sortedDates.length - 1] || null,
        },
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    logger.error("[profile/full] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to get full profile" },
      { status: 500 }
    );
  }
}
