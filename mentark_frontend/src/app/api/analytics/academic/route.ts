/**
 * Academic Analysis API Route
 * 
 * Returns subject-wise and concept-wise academic analysis.
 */

import { NextRequest, NextResponse } from "next/server";
import { calculateAcademicAnalysis, calculateAcademicAnalysisWithConcepts } from "@/lib/analytics/academicAnalysis/calculationEngine";
import { mapStreamToBranch } from "@/lib/analytics/academicAnalysis/branchSubjects";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { buildPage1AnalyticsDashboard } from "@/lib/analytics/page1/buildAnalyticsDashboard";
import { logger } from "@/lib/utils/logger";
import { generateCacheKey, warmCache } from "@/lib/redis/cacheUtils";

export async function GET(req: NextRequest) {
  const startTime = Date.now();
  
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const academicYearParam = searchParams.get('academic_year');
    const streamParam = searchParams.get('branch') || searchParams.get('stream');
    const subjectId = searchParams.get('subject_id'); // Optional: for specific subject analysis

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
        { status: 400 }
      );
    }

    if (!academicYearParam) {
      return NextResponse.json(
        { error: "Missing required parameter: academic_year" },
        { status: 400 }
      );
    }

    if (!streamParam) {
      return NextResponse.json(
        { error: "Missing required parameter: branch or stream" },
        { status: 400 }
      );
    }

    // Validate user_id format (UUID)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: "Invalid user_id format (must be UUID)" },
        { status: 400 }
      );
    }

    // Validate and parse academic year
    const academicYear = parseInt(academicYearParam, 10);
    if (isNaN(academicYear) || academicYear < 1 || academicYear > 4) {
      return NextResponse.json(
        { error: "Invalid academic_year (must be 1, 2, 3, or 4)" },
        { status: 400 }
      );
    }

    // Map stream to branch
    // Handle both stream IDs (cs_it, mechanical, etc.) and branch codes (CSE, ME, BA, BSC, MATH, etc.)
    let branch: 'CSE' | 'ME' | 'ECE' | 'EE' | 'BA' | 'BSC' | 'MATH' | null = null;
    
    // Check if it's already a branch code
    const branchCodes: Record<string, 'CSE' | 'ME' | 'ECE' | 'EE' | 'BA' | 'BSC' | 'MATH'> = {
      'CSE': 'CSE',
      'ME': 'ME',
      'ECE': 'ECE',
      'EE': 'EE',
      'BA': 'BA', // BA Sociology, BA Psychology, and BA Political Science
      'BSC': 'BSC', // B.Sc. Computer Science and B.Sc. Biotechnology
      'MATH': 'MATH', // B.Sc. Mathematics
    };
    
    if (branchCodes[streamParam.toUpperCase()]) {
      branch = branchCodes[streamParam.toUpperCase()];
    } else {
      // Try mapping from stream ID
      branch = mapStreamToBranch(streamParam);
    }
    
    // Handle Pharmacy/B.Pharm - it has its own dedicated route
    if (streamParam.toLowerCase() === 'pharmacy' || streamParam.toLowerCase() === 'bpharm' || streamParam.toLowerCase() === 'b.pharm') {
      return NextResponse.json({
        success: true,
        data: {
          message: 'B.Pharm uses a dedicated analytics route. Please use /api/analytics/bpharm instead.',
          subjects: [],
          overallReadiness: null,
        },
        metadata: {
          executionTimeMs: Date.now() - startTime,
          branch: 'PHARMACY',
          year: academicYear,
          subjectId: subjectId || null,
          note: 'B.Pharm analytics are available at /api/analytics/bpharm?user_id={userId}&academic_year={year}',
          redirectRoute: `/api/analytics/bpharm?user_id=${userId}&academic_year=${academicYear}`,
        },
      });
    }

    // For BA, BSC, and MATH streams, subject-based academic analysis is not available
    // Return a response indicating this
    if (branch === 'BA' || branch === 'BSC' || branch === 'MATH') {
      const streamType = branch === 'BA' ? 'BA streams (BA Sociology, BA Psychology, BA Political Science)' : (branch === 'BSC' ? 'BSC streams (B.Sc. Computer Science/Biotechnology)' : 'MATH streams (B.Sc. Mathematics)');
      return NextResponse.json({
        success: true,
        data: {
          message: `Subject-based academic analysis is not available for ${streamType}. Academic readiness is assessed through general academic signals.`,
          subjects: [],
          overallReadiness: null,
        },
        metadata: {
          executionTimeMs: Date.now() - startTime,
          branch: branch,
          year: academicYear,
          subjectId: subjectId || null,
          note: `${branch} streams use general academic signal analysis rather than subject-specific analysis`,
        },
      });
    }
    
    if (!branch) {
      return NextResponse.json(
        { error: `Invalid branch/stream: ${streamParam}. Must be one of: cs_it, mechanical, electrical, electronics, sociology, psychology, computer_science, mathematics, pharmacy, bpharm, CSE, ME, ECE, EE, BA, BSC, MATH, PHARMACY. Note: Pharmacy/B.Pharm should use /api/analytics/bpharm instead.` },
        { status: 400 }
      );
    }

    // Generate cache key
    const cacheKey = generateCacheKey(
      'analytics:academic',
      userId,
      academicYear,
      streamParam,
      subjectId || 'all'
    );

    // Use cache-aside pattern
    const result = await warmCache(
      cacheKey,
      async () => {
        if (!supabaseAdmin) {
          throw new Error('Database not configured');
        }
        // Fetch academic and cognitive indices from dashboard builder
        const dashboardPayload = await buildPage1AnalyticsDashboard(userId, academicYear as 1 | 2 | 3 | 4);
        
        // Extract indices
        const academicIndices: Record<string, number> = {};
        dashboardPayload.academicReadiness.skills.forEach(skill => {
          academicIndices[skill.name] = skill.score;
        });

        const cognitiveIndices: Record<string, number> = {};
        dashboardPayload.cognitiveOverview.indices.forEach(index => {
          cognitiveIndices[index.name] = index.score;
        });

        // Also add psychological indices if available
        if (dashboardPayload.psychological_indices) {
          Object.entries(dashboardPayload.psychological_indices).forEach(([key, value]) => {
            const indexNameMap: Record<string, string> = {
              'problem_solving': 'cognitive_structuring_index',
              'stress_resilience': 'stress_resilience_index',
              'learning_adaptability': 'learning_adaptability_index',
              'decision_confidence': 'decision_confidence_index',
              'exploratory_thinking': 'exploratory_thinking_index',
              'analytical_thinking': 'analytical_thinking_index',
              'creative_problem_solving': 'creative_problem_solving_index',
            };
            
            const fullKey = indexNameMap[key] || key;
            if (!cognitiveIndices[fullKey]) {
              cognitiveIndices[fullKey] = value as number;
            }
          });
        }

        // Calculate academic analysis
        let analysis;
        if (subjectId) {
          // Return analysis with concept breakdown for specific subject
          analysis = calculateAcademicAnalysisWithConcepts(
            branch,
            academicYear as 1 | 2 | 3 | 4,
            subjectId,
            academicIndices,
            cognitiveIndices
          );
        } else {
          // Return analysis for all subjects
          analysis = calculateAcademicAnalysis(
            branch,
            academicYear as 1 | 2 | 3 | 4,
            academicIndices,
            cognitiveIndices
          );
        }

        return {
          success: true,
          data: analysis,
          metadata: {
            executionTimeMs: Date.now() - startTime,
            branch,
            year: academicYear,
            subjectId: subjectId || null,
          },
        };
      },
      3600 // Cache for 1 hour
    );

    // Return success response
    return NextResponse.json(result);

  } catch (error) {
    logger.error("[analytics/academic] Error calculating academic analysis", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to calculate academic analysis",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

