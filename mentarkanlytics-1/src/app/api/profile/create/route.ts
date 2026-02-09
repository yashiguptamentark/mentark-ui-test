/**
 * API Route: Create user profile
 * POST /api/profile/create
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { withLock } from '@/lib/redis/distributedLock';

export async function POST(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['profile'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'profile',
    strategy: rateLimitConfig.strategy,
  });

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
    const body = await req.json();
    const {
      anonymous_id,
      full_name,
      age,
      gender,
      city,
      institution,
      degree_type,
      college_name,
      college_source,
      preparation_method,
    } = body;

    // Validation
    if (!anonymous_id || !full_name || !age || !gender || !city || !institution) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate age (must be between 17 and 22)
    if (typeof age !== 'number' || age < 17 || age > 22) {
      return NextResponse.json(
        { error: "Invalid age (must be between 17 and 22)" },
        { status: 400 }
      );
    }

    // Validate gender
    if (!["Male", "Female", "Other", "Prefer not to say"].includes(gender)) {
      return NextResponse.json(
        { error: "Invalid gender" },
        { status: 400 }
      );
    }

    // Get or create user (shared logic used with or without lock)
    const getOrCreateUserId = async (): Promise<string> => {
      if (!supabaseAdmin) {
        throw new Error('Database not configured');
      }
      const { data: existingUser, error: userError } = await supabaseAdmin
        .from("users")
        .select("id")
        .eq("anonymous_id", anonymous_id)
        .single();

      if (userError && userError.code !== "PGRST116") {
        throw userError;
      }

      if (existingUser) {
        return existingUser.id;
      }

      const { data: newUser, error: createError } = await supabaseAdmin
        .from("users")
        .insert({
          anonymous_id,
          metadata: {
            source: "profile_creation",
          },
        })
        .select("id")
        .single();

      if (createError || !newUser) {
        throw createError || new Error("Failed to create user");
      }
      return newUser.id;
    };

    // Use distributed lock to prevent duplicate profile creation; fallback to no-lock when Redis unavailable
    const lockKey = `profile:create:${anonymous_id}`;
    let userId: string | null = await withLock(
      lockKey,
      getOrCreateUserId,
      { ttl: 30, maxRetries: 5 }
    );

    if (!userId) {
      // Lock not acquired (e.g. Redis down or contention): run without lock so dev/local works; duplicate risk is low
      logger.warn("[profile/create] Lock not acquired, proceeding without lock", { anonymous_id: anonymous_id?.slice(0, 8) });
      userId = await getOrCreateUserId();
    }

    // Continue with profile creation

    // Always create new profile record (no UPDATE logic)
    const { error: profileError } = await supabaseAdmin
      .from("user_profiles")
      .insert({
        user_id: userId,
        full_name,
        age,
        gender,
        city_name: city.name,
        city_state: city.state,
      });

    if (profileError) throw profileError;

    // Determine if this is a Graduate record
    const isGraduate = !!degree_type;

    // For Graduate records: college_name_raw is primary, institution_name mirrors it
    // For 11_12 records: use institution_name only
    let collegeNameRaw: string | null = null;
    let collegeSource: 'external_dataset' | 'user_entered' | null = null;
    let finalInstitutionName: string = institution.name; // Default value

    if (isGraduate && college_name) {
      // Graduate record with college selection
      collegeNameRaw = college_name.trim();
      finalInstitutionName = collegeNameRaw!; // Mirror value (non-null because college_name is checked)
      collegeSource = (college_source === 'external_dataset' || college_source === 'user_entered')
        ? college_source
        : 'user_entered'; // Default to user_entered if not specified
    }
    // else: 11_12 record or Graduate without college selection - use default institution.name
    // college_name_raw and college_source remain NULL for non-Graduate records

    // Always create new educational background record (no UPDATE logic)
    const eduData: Record<string, unknown> = {
      user_id: userId,
      institution_type: institution.type,
      institution_name: finalInstitutionName,
      institution_id: institution.id || null,
      institution_source: institution.source,
      city_name: institution.city,
      city_state: institution.state,
      degree_type: degree_type || null,
    };

    // Add preparation method for 11_12 level users
    if (preparation_method && !isGraduate) {
      eduData.preparation_method = preparation_method;
    }

    // Add college fields only for Graduate records
    if (isGraduate && collegeNameRaw) {
      eduData.college_name_raw = collegeNameRaw;
      eduData.college_source = collegeSource;
      eduData.college_verified = false;
      eduData.college_selected_at = new Date().toISOString();
    }

    const { error: createEduError } = await supabaseAdmin
      .from("educational_background")
      .insert(eduData);

    if (createEduError) throw createEduError;

    return NextResponse.json({
      success: true,
      userId,
    });
  } catch (error) {
    logger.error("[profile/create] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create profile" },
      { status: 500 }
    );
  }
}

