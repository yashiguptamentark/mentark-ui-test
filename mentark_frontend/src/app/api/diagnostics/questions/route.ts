/**
 * API Route to fetch diagnostic questions from Supabase
 * 
 * Supports all diagnostic types:
 * - JEE 11th, 12th, Repeater
 * - NEET 11th, 12th, Repeater
 */

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  logger.error("Missing Supabase environment variables");
}

const supabase = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

export async function GET(req: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['diagnostics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'diagnostics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 500 }
    );
  }

  try {
    const searchParams = req.nextUrl.searchParams;
    const branch = searchParams.get("branch"); // 'jee' or 'neet'
    const year = searchParams.get("year"); // '11', '12', or null for repeater
    const examType = searchParams.get("examType"); // 'jee-11th', 'jee-12th', 'jee-repeater', etc.

    if (!branch && !examType) {
      return NextResponse.json(
        { error: "Missing branch or examType parameter" },
        { status: 400 }
      );
    }

    // Build query
    let query = supabase
      .from("questions")
      .select(`
        question_id,
        text,
        category,
        domain,
        branch,
        year,
        question_options (
          option_id,
          label,
          text,
          display_order
        )
      `)
      .eq("domain", "diagnostic");

    // Determine branch and year from examType if provided
    let finalBranch = branch;
    let finalYear: number | null = year ? parseInt(year) : null;

    if (examType) {
      if (examType.startsWith("jee-")) {
        finalBranch = "jee";
        if (examType === "jee-11th") finalYear = 11;
        else if (examType === "jee-12th") finalYear = 12;
        else if (examType === "jee-repeater") finalYear = null;
      } else if (examType.startsWith("neet-")) {
        finalBranch = "neet";
        if (examType === "neet-11th") finalYear = 11;
        else if (examType === "neet-12th") finalYear = 12;
        else if (examType === "neet-repeater") finalYear = null;
      }
    }

    if (finalBranch) {
      query = query.eq("branch", finalBranch);
    }

    if (finalYear !== null) {
      query = query.eq("year", finalYear);
    } else {
      query = query.is("year", null);
    }

    const { data: questions, error } = await query.order("question_id");

    if (error) {
      logger.error("Error fetching questions", error);
      return NextResponse.json(
        { error: "Failed to fetch questions", details: error.message },
        { status: 500 }
      );
    }

    if (!questions || questions.length === 0) {
      return NextResponse.json(
        { error: "No questions found", branch: finalBranch, year: finalYear },
        { status: 404 }
      );
    }

    // Transform to match the frontend Question type
    const transformedQuestions = questions.map((q: any) => {
      // Sort options by display_order
      const sortedOptions = (q.question_options || [])
        .sort((a: any, b: any) => a.display_order - b.display_order)
        .map((opt: any) => ({
          label: opt.text || opt.label || '', // Use text (the actual option content), fallback to label (A/B/C/D) if text is empty
          value: opt.option_id, // Use option_id as value for backend tracking
          tags: [], // Tags are not stored in DB, can be added later if needed
        }));

      // Determine module/section from question_id
      // Map based on the actual question IDs we inserted into the database
      let module = "foundation";
      let section = "Foundation Assessment";
      
      // NEET 11th: n11-1 to n11-40
      if (q.question_id.startsWith("n11-")) {
        const num = parseInt(q.question_id.split("-")[1]);
        if (num >= 1 && num <= 8) {
          module = "foundation";
          section = "10th Foundation Assessment";
        } else if (num >= 9 && num <= 15) {
          module = "critical_thinking";
          section = "Critical Thinking & Problem Solving";
        } else if (num >= 16 && num <= 22) {
          module = "psychology";
          section = "Psychology, Seriousness & Dedication";
        } else if (num >= 23 && num <= 30) {
          module = "subject_understanding";
          section = "Current Subject Understanding (11th)";
        } else if (num >= 31 && num <= 35) {
          module = "smart_study";
          section = "Smart Study Strategies";
        } else if (num >= 36 && num <= 40) {
          module = "early_advantage";
          section = "Getting Ahead Early";
        }
      }
      // JEE 11th: j11-1 to j11-40 (same mapping)
      else if (q.question_id.startsWith("j11-")) {
        const num = parseInt(q.question_id.split("-")[1]);
        if (num >= 1 && num <= 8) {
          module = "foundation";
          section = "10th Foundation Assessment";
        } else if (num >= 9 && num <= 15) {
          module = "critical_thinking";
          section = "Critical Thinking & Problem Solving";
        } else if (num >= 16 && num <= 22) {
          module = "psychology";
          section = "Psychology, Seriousness & Dedication";
        } else if (num >= 23 && num <= 30) {
          module = "subject_understanding";
          section = "Current Subject Understanding (11th)";
        } else if (num >= 31 && num <= 35) {
          module = "smart_study";
          section = "Smart Study Strategies";
        } else if (num >= 36 && num <= 40) {
          module = "early_advantage";
          section = "Getting Ahead Early";
        }
      }
      // NEET 12th: n12-1 to n12-38
      else if (q.question_id.startsWith("n12-")) {
        const num = parseInt(q.question_id.split("-")[1]);
        if (num >= 1 && num <= 10) {
          module = "foundation";
          section = "Current Academic Foundation";
        } else if (num >= 11 && num <= 18) {
          module = "time_management";
          section = "Time Management & Balance";
        } else if (num >= 19 && num <= 26) {
          module = "gaps"; // Note: TypeScript file uses "gaps", not "gap_identification"
          section = "Early Gap Identification";
        } else if (num >= 27 && num <= 32) {
          module = "mindset";
          section = "Mindset & Motivation";
        } else {
          module = "strategy";
          section = "Strategic Planning";
        }
      }
      // JEE 12th: j1 to j50 format
      else if (q.question_id.match(/^j\d+$/) && finalYear === 12 && finalBranch === "jee") {
        const match = q.question_id.match(/^j(\d+)$/);
        if (match) {
          const num = parseInt(match[1]);
          if (num >= 1 && num <= 10) {
            module = "foundation";
            section = "Foundation & Syllabus Status";
          } else if (num >= 11 && num <= 18) {
            module = "time_management";
            section = "Time Management & Board-JEE Balance";
          } else if (num >= 19 && num <= 28) {
            module = "problem_solving";
            section = "Problem-Solving & Practice Strategy";
          } else if (num >= 29 && num <= 38) {
            module = "prioritization";
            section = "Chapter Prioritization & Weightage";
          } else if (num >= 39 && num <= 45) {
            module = "smart_study";
            section = "Smart Study & Revision Strategy";
          } else {
            module = "motivation";
            section = "Rank Improvement & Motivation";
          }
        }
      }
      // NEET Repeater: nr-1 to nr-40
      else if (q.question_id.startsWith("nr-")) {
        const num = parseInt(q.question_id.split("-")[1]);
        if (num >= 1 && num <= 8) {
          module = "first_attempt";
          section = "First Attempt Analysis";
        } else if (num >= 9 && num <= 18) {
          module = "drop_year";
          section = "Drop Year Reality Check";
        } else if (num >= 19 && num <= 26) {
          module = "current_state";
          section = "Current Academic State";
        } else if (num >= 27 && num <= 33) {
          module = "strategy";
          section = "Strategic Focus Areas";
        } else {
          module = "chapters";
          section = "Chapter-Level Assessment";
        }
      }
      // JEE Repeater: jr-1 to jr-50
      else if (q.question_id.startsWith("jr-")) {
        const num = parseInt(q.question_id.split("-")[1]);
        if (num >= 1 && num <= 8) {
          module = "repeater_reality";
          section = "Last Attempt Autopsy";
        } else if (num >= 9 && num <= 17) {
          module = "academic_repair";
          section = "Academic Repair Status";
        } else if (num >= 18 && num <= 25) {
          module = "repeater_mindset";
          section = "Repeater Mindset & Emotional Load";
        } else if (num >= 26 && num <= 31) {
          module = "repeater_habits";
          section = "Study Habits (Repeater)";
        } else {
          module = "rank_rebound";
          section = "Rank Rebound Predictor";
        }
      }

      return {
        id: q.question_id,
        question: q.text,
        type: "single" as const,
        options: sortedOptions,
        category: q.category,
        module,
        section,
      };
    });

    return NextResponse.json({
      questions: transformedQuestions,
      count: transformedQuestions.length,
      branch: finalBranch,
      year: finalYear,
    });

  } catch (error) {
    logger.error("Unexpected error in questions API", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

