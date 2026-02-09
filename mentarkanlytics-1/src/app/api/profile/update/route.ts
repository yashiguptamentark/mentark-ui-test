/**
 * API Route: Update user profile
 * POST /api/profile/update
 * 
 * Allows updating editable profile fields:
 * - full_name
 * - city_name, city_state
 * - institution_name
 * 
 * Does NOT allow updating:
 * - age (set once during registration)
 * - exam_type (determined by flow)
 * - class (determined by flow)
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from "@/lib/middleware/rateLimit";

// ============================================================================
// TYPES
// ============================================================================

interface UpdateProfileRequest {
  anonymous_id: string;
  full_name?: string;
  city_name?: string;
  city_state?: string;
  institution_name?: string;
}

// ============================================================================
// MAIN HANDLER
// ============================================================================

export async function POST(req: NextRequest) {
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
    const body: UpdateProfileRequest = await req.json();
    const { anonymous_id, full_name, city_name, city_state, institution_name } = body;

    // Validation
    if (!anonymous_id) {
      return NextResponse.json(
        { error: "anonymous_id is required" },
        { status: 400 }
      );
    }

    // Check if any editable field is provided
    if (!full_name && !city_name && !city_state && !institution_name) {
      return NextResponse.json(
        { error: "At least one field to update is required" },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (full_name && full_name.length > 100) {
      return NextResponse.json(
        { error: "full_name must be 100 characters or less" },
        { status: 400 }
      );
    }

    if (city_name && city_name.length > 100) {
      return NextResponse.json(
        { error: "city_name must be 100 characters or less" },
        { status: 400 }
      );
    }

    if (city_state && city_state.length > 100) {
      return NextResponse.json(
        { error: "city_state must be 100 characters or less" },
        { status: 400 }
      );
    }

    if (institution_name && institution_name.length > 200) {
      return NextResponse.json(
        { error: "institution_name must be 200 characters or less" },
        { status: 400 }
      );
    }

    // 1. Get user by anonymous_id
    const { data: user, error: userError } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("anonymous_id", anonymous_id)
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

    // 2. Update user_profiles if name or city fields provided
    if (full_name || city_name || city_state) {
      const profileUpdates: Record<string, string> = {};
      
      if (full_name) profileUpdates.full_name = full_name.trim();
      if (city_name) profileUpdates.city_name = city_name.trim();
      if (city_state) profileUpdates.city_state = city_state.trim();
      profileUpdates.updated_at = new Date().toISOString();

      const { error: profileError } = await supabaseAdmin
        .from("user_profiles")
        .update(profileUpdates)
        .eq("user_id", user.id);

      if (profileError) {
        logger.error("[profile/update] Error updating user_profiles", profileError);
        throw profileError;
      }
    }

    // 3. Update educational_background if institution_name provided
    if (institution_name) {
      const educationUpdates: Record<string, string> = {
        institution_name: institution_name.trim(),
        updated_at: new Date().toISOString(),
      };

      const { error: educationError } = await supabaseAdmin
        .from("educational_background")
        .update(educationUpdates)
        .eq("user_id", user.id);

      if (educationError) {
        logger.error("[profile/update] Error updating educational_background", educationError);
        throw educationError;
      }
    }

    // 4. Update last_active_at on users table
    await supabaseAdmin
      .from("users")
      .update({ last_active_at: new Date().toISOString() })
      .eq("id", user.id);

    // 5. Fetch updated profile to return
    const [profileResult, educationResult] = await Promise.all([
      supabaseAdmin
        .from("user_profiles")
        .select("full_name, age, gender, city_name, city_state")
        .eq("user_id", user.id)
        .single(),
      supabaseAdmin
        .from("educational_background")
        .select("institution_type, institution_name, degree_type")
        .eq("user_id", user.id)
        .single(),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        profile: profileResult.data,
        education: educationResult.data,
      },
    });
  } catch (error) {
    logger.error("[profile/update] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update profile" },
      { status: 500 }
    );
  }
}
