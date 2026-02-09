/**
 * Engineering Analytics API Route
 * 
 * Returns Engineering-specific analytics for Years 1, 2, 3, and 4.
 * Works with generic cognitive and academic indices from /api/analytics/page1
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeEngineeringY1Analytics, EngineeringY1Signals } from "@/lib/analytics/engineering-y1-analytics";
import { computeEngineeringY2Analytics, EngineeringY2Signals } from "@/lib/analytics/engineering-y2-analytics";
import { computeEngineeringY3Analytics, EngineeringY3Signals } from "@/lib/analytics/engineering-y3-analytics";
import { computeEngineeringY4Analytics, EngineeringY4Signals } from "@/lib/analytics/engineering-y4-analytics";
import { generateAllEngineeringY1AIDescriptions } from "@/lib/ai/engineeringY1AILanguageLayer";
import { generateAllEngineeringY2AIDescriptions } from "@/lib/ai/engineeringY2AILanguageLayer";
import { generateAllEngineeringY3AIDescriptions } from "@/lib/ai/engineeringY3AILanguageLayer";
import { generateAllEngineeringY4AIDescriptions } from "@/lib/ai/engineeringY4AILanguageLayer";
import { getYearContext } from "@/lib/analytics/config/yearContext";
import { logger } from "@/lib/utils/logger";
import { generateCacheKey, warmCache } from "@/lib/redis/cacheUtils";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";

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
    
    // Try to get user_id from cookie first, then fallback to query param
    const { getServerUserId } = await import('@/lib/utils/cookies');
    let userId = await getServerUserId(req);
    
    // Fallback to query parameter if not in cookie
    if (!userId) {
      userId = searchParams.get('user_id');
    }
    
    const academicYearParam = searchParams.get('academic_year');
    const branchParam = searchParams.get('branch');

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id. Please provide user_id in query parameter or ensure you have a valid session." },
        { status: 400 }
      );
    }

    if (!academicYearParam) {
      return NextResponse.json(
        { error: "Missing required parameter: academic_year" },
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
        { error: "Engineering analytics supports Year 1, Year 2, Year 3, and Year 4 only" },
        { status: 400 }
      );
    }

    // Parse branch (default to CSE)
    const branch = (branchParam || 'CSE') as 'CSE' | 'ME' | 'ECE' | 'EE';

    // Generate cache key
    const cacheKey = generateCacheKey('analytics:engineering', userId, academicYear, branch);
    const validBranches = ['CSE', 'ME', 'ECE', 'EE'];
    if (!validBranches.includes(branch)) {
      return NextResponse.json(
        { error: `Invalid branch. Must be one of: ${validBranches.join(', ')}` },
        { status: 400 }
      );
    }

    // Use cache-aside pattern with 2-hour TTL
    const result = await warmCache(
      cacheKey,
      async () => {
        // Fetch generic indices from page1 API logic
    // We'll fetch from user_academic_indices and user_signal_indices
    if (!supabaseAdmin) {
      throw new Error('Database not configured');
    }
    const { data: academicIndices, error: academicError } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', [
        'academic_conceptual_readiness_index',
        'academic_problem_solving_readiness_index',
        'academic_practical_application_index',
        'academic_learning_stability_index',
        'academic_feedback_adaptability_index',
      ]);

    if (academicError) {
      logger.error("[analytics/engineering] Failed to fetch academic indices:", academicError);
      return NextResponse.json(
        { error: "Failed to fetch academic indices" },
        { status: 500 }
      );
    }

    const { data: cognitiveIndices, error: cognitiveError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', [
        'cognitive_structuring_index',
        'exploratory_thinking_index',
        'problem_solving_index',
        'pattern_recognition_index',
        'abstract_reasoning_index',
        'analytical_thinking_index',
        'decision_confidence_index',
      ]);

    if (cognitiveError) {
      logger.error("[analytics/engineering] Failed to fetch cognitive indices:", cognitiveError);
      return NextResponse.json(
        { error: "Failed to fetch cognitive indices" },
        { status: 500 }
      );
    }

    // Build index maps
    const academicIndexMap = new Map(
      (academicIndices || []).map(row => [row.index_name, Number(row.score) || 0])
    );
    const cognitiveIndexMap = new Map(
      (cognitiveIndices || []).map(row => [row.index_name, Number(row.score) || 0])
    );

    // Map to generic indices used by engineering analytics
    // Academic indices mapping (use available indices or compute from signals)
    // Try to get from academic indices first, fallback to 0.5 if not available
    const academicReadiness = academicIndexMap.get('academic_conceptual_readiness_index') || 
                              academicIndexMap.get('academic_problem_solving_readiness_index') || 0.5;
    const conceptualIntegration = academicIndexMap.get('academic_conceptual_readiness_index') || 0.5;
    const problemSolvingFlexibility = academicIndexMap.get('academic_problem_solving_readiness_index') || 0.5;
    const learningStability = academicIndexMap.get('academic_learning_stability_index') || 0.5;
    const subjectMastery = academicIndexMap.get('academic_practical_application_index') || 0.5;

    // Cognitive indices mapping
    const cognitiveStructuring = cognitiveIndexMap.get('cognitive_structuring_index') || 0.5;
    const cognitiveFlexibility = cognitiveIndexMap.get('exploratory_thinking_index') || 
                                 cognitiveIndexMap.get('cognitive_flexibility_index') || 0.5;
    const cognitiveDepth = cognitiveIndexMap.get('analytical_thinking_index') || 
                           cognitiveIndexMap.get('cognitive_depth_index') || 0.5;
    const cognitiveSpeed = cognitiveIndexMap.get('pattern_recognition_index') || 
                           cognitiveIndexMap.get('cognitive_speed_index') || 0.5;
    const cognitivePersistence = cognitiveIndexMap.get('decision_confidence_index') || 
                                 cognitiveIndexMap.get('cognitive_persistence_index') || 0.5;

    // Route to appropriate year handler
    let analytics: any;
    let signals: EngineeringY1Signals | EngineeringY2Signals | EngineeringY3Signals | EngineeringY4Signals;
    
    if (academicYear === 1) {
      signals = {
        academic_readiness_index: academicReadiness,
        conceptual_integration_index: conceptualIntegration,
        problem_solving_flexibility_index: problemSolvingFlexibility,
        learning_stability_index: learningStability,
        subject_mastery_index: subjectMastery,
        cognitive_structuring_index: cognitiveStructuring,
        cognitive_flexibility_index: cognitiveFlexibility,
        cognitive_depth_index: cognitiveDepth,
        cognitive_speed_index: cognitiveSpeed,
        cognitive_persistence_index: cognitivePersistence,
      } as EngineeringY1Signals;
      analytics = computeEngineeringY1Analytics(signals as EngineeringY1Signals, branch);
    } else if (academicYear === 2) {
      signals = {
        academic_readiness_index: academicReadiness,
        conceptual_integration_index: conceptualIntegration,
        problem_solving_flexibility_index: problemSolvingFlexibility,
        learning_stability_index: learningStability,
        subject_mastery_index: subjectMastery,
        cognitive_structuring_index: cognitiveStructuring,
        cognitive_flexibility_index: cognitiveFlexibility,
        cognitive_depth_index: cognitiveDepth,
        cognitive_speed_index: cognitiveSpeed,
        cognitive_persistence_index: cognitivePersistence,
      } as EngineeringY2Signals;
      analytics = computeEngineeringY2Analytics(signals as EngineeringY2Signals, branch);
    } else if (academicYear === 3) {
      signals = {
        academic_readiness_index: academicReadiness,
        conceptual_integration_index: conceptualIntegration,
        problem_solving_flexibility_index: problemSolvingFlexibility,
        learning_stability_index: learningStability,
        subject_mastery_index: subjectMastery,
        cognitive_structuring_index: cognitiveStructuring,
        cognitive_flexibility_index: cognitiveFlexibility,
        cognitive_depth_index: cognitiveDepth,
        cognitive_speed_index: cognitiveSpeed,
        cognitive_persistence_index: cognitivePersistence,
      } as EngineeringY3Signals;
      analytics = computeEngineeringY3Analytics(signals as EngineeringY3Signals, branch);
    } else if (academicYear === 4) {
      signals = {
        academic_readiness_index: academicReadiness,
        conceptual_integration_index: conceptualIntegration,
        problem_solving_flexibility_index: problemSolvingFlexibility,
        learning_stability_index: learningStability,
        subject_mastery_index: subjectMastery,
        cognitive_structuring_index: cognitiveStructuring,
        cognitive_flexibility_index: cognitiveFlexibility,
        cognitive_depth_index: cognitiveDepth,
        cognitive_speed_index: cognitiveSpeed,
        cognitive_persistence_index: cognitivePersistence,
      } as EngineeringY4Signals;
      analytics = computeEngineeringY4Analytics(signals as EngineeringY4Signals, branch);
    } else {
      // This should never happen due to validation above, but TypeScript needs this
      return NextResponse.json(
        { error: "Invalid academic year" },
        { status: 400 }
      );
    }

    // Fetch user profile data for personalization (name, gender, location, college)
    let profileData: {
      full_name?: string;
      gender?: string;
      city_name?: string;
      city_state?: string;
      college_name?: string;
      institution_name?: string;
    } = {};
    
    try {
      const { data: profile, error: profileError } = await supabaseAdmin
        .from('user_profiles')
        .select('full_name, gender, city_name, city_state')
        .eq('user_id', userId)
        .single();

      if (!profileError && profile) {
        profileData = {
          full_name: profile.full_name,
          gender: profile.gender,
          city_name: profile.city_name,
          city_state: profile.city_state,
        };
      }

      // Fetch educational background (college/university)
      const { data: eduBg, error: eduError } = await supabaseAdmin
        .from('educational_background')
        .select('institution_name, college_name')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (!eduError && eduBg) {
        profileData.institution_name = eduBg.institution_name;
        profileData.college_name = eduBg.college_name;
      }
    } catch (err) {
      logger.warn('[analytics/engineering] Failed to fetch profile data (non-critical)', { error: err });
      // Continue without profile data - analytics still work
    }

    // Get year context
    const yearContext = getYearContext(academicYear as 1 | 2 | 3 | 4);

    // Generate AI descriptions with proper error handling and fallback
    let ai: AIBlock<any>;
    try {
      let aiData;
      if (academicYear === 1) {
        aiData = await generateAllEngineeringY1AIDescriptions(analytics, signals as EngineeringY1Signals, branch, profileData);
      } else if (academicYear === 2) {
        aiData = await generateAllEngineeringY2AIDescriptions(analytics, signals as EngineeringY2Signals, branch, profileData);
      } else if (academicYear === 3) {
        aiData = await generateAllEngineeringY3AIDescriptions(analytics, signals as EngineeringY3Signals, branch, profileData);
      } else if (academicYear === 4) {
        aiData = await generateAllEngineeringY4AIDescriptions(analytics, signals as EngineeringY4Signals, branch, profileData);
      } else {
        throw new Error('Invalid academic year');
      }
      ai = createAISuccessBlock(aiData, 'openai+gemini');
      AIHealthMonitor.recordSuccess('/api/analytics/engineering');
      logger.info(`[analytics/engineering] Year ${academicYear} AI descriptions generated successfully`, {
        hasAiDescriptions: !!aiData,
        branch,
      });
    } catch (aiError) {
      const signalsRecord: Record<string, number> = Object.fromEntries(
        Object.entries(signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
      );
      ai = await FallbackManager.handleAIFailure(aiError, {
        route: '/api/analytics/engineering',
        degree: 'Engineering',
        branch: branch,
        year: academicYear,
        userId,
        analytics,
        signals: signalsRecord,
      });
      logger.error(`[analytics/engineering] Year ${academicYear} AI description generation failed:`, aiError);
    }

    // Transform engineering analytics to Page1AnalyticsPayload-compatible structure
    const engIndices = analytics.indices;
    const transformedData = {
      // Cognitive overview (map engineering indices to Page1 format)
      cognitiveOverview: {
        indices: [
          {
            name: 'cognitive_structuring_index',
            score: engIndices.cognitive_structuring,
            label: 'Cognitive Structuring',
            description: 'Ability to organize and structure complex information',
          },
          {
            name: 'cognitive_flexibility_index',
            score: engIndices.cognitive_flexibility,
            label: 'Cognitive Flexibility',
            description: 'Adaptability in thinking approaches',
          },
          {
            name: 'cognitive_depth_index',
            score: engIndices.cognitive_depth,
            label: 'Cognitive Depth',
            description: 'Deep analytical thinking capability',
          },
          {
            name: 'cognitive_speed_index',
            score: engIndices.cognitive_speed,
            label: 'Cognitive Speed',
            description: 'Quick processing of information',
          },
          {
            name: 'cognitive_persistence_index',
            score: engIndices.cognitive_persistence,
            label: 'Cognitive Persistence',
            description: 'Sustained focus and effort',
          },
        ],
      },
      // Academic readiness
      academicReadiness: {
        skills: [
          {
            name: 'academic_readiness',
            score: engIndices.academic_readiness,
            readinessLevel: engIndices.academic_readiness >= 0.67 ? 'strong' : engIndices.academic_readiness >= 0.33 ? 'working' : 'beginner',
            description: 'Overall academic foundation and readiness',
          },
          {
            name: 'conceptual_integration',
            score: engIndices.conceptual_integration,
            readinessLevel: engIndices.conceptual_integration >= 0.67 ? 'strong' : engIndices.conceptual_integration >= 0.33 ? 'working' : 'beginner',
            description: 'Ability to integrate concepts across subjects',
          },
          {
            name: 'problem_solving',
            score: engIndices.problem_solving,
            readinessLevel: engIndices.problem_solving >= 0.67 ? 'strong' : engIndices.problem_solving >= 0.33 ? 'working' : 'beginner',
            description: 'Problem-solving flexibility and capability',
          },
          {
            name: 'learning_stability',
            score: engIndices.learning_stability,
            readinessLevel: engIndices.learning_stability >= 0.67 ? 'strong' : engIndices.learning_stability >= 0.33 ? 'working' : 'beginner',
            description: 'Consistency in learning patterns',
          },
          {
            name: 'subject_mastery',
            score: engIndices.subject_mastery,
            readinessLevel: engIndices.subject_mastery >= 0.67 ? 'strong' : engIndices.subject_mastery >= 0.33 ? 'working' : 'beginner',
            description: 'Depth of subject knowledge',
          },
        ],
      },
      // Skills to improve (based on lowest scores)
      skillsToImprove: (() => {
        const skills = [
          { name: 'academic_readiness', score: engIndices.academic_readiness },
          { name: 'conceptual_integration', score: engIndices.conceptual_integration },
          { name: 'problem_solving', score: engIndices.problem_solving },
          { name: 'learning_stability', score: engIndices.learning_stability },
          { name: 'subject_mastery', score: engIndices.subject_mastery },
        ];
        return skills
          .filter(s => s.score < 0.5)
          .sort((a, b) => a.score - b.score)
          .slice(0, 3)
          .map(s => ({
            academicSkill: s.name,
            reason: `Score of ${(s.score * 100).toFixed(0)}% indicates room for improvement`,
            supportingCognitiveIndices: ['cognitive_persistence_index', 'cognitive_flexibility_index'],
          }));
      })(),
      // Year context
      yearContext,
      // Metadata
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0',
      },
      // Engineering-specific analytics (for future use)
      engineeringAnalytics: analytics,
      branch,
      academicYear,
      // AI descriptions (using AIBlock for consistent error handling)
      ai,
    };

        // Return response data
        return {
          success: true,
          data: transformedData,
          metadata: {
            executionTimeMs: Date.now() - startTime,
            aiEnabled: ai.status === 'success',
            aiError: ai.status !== 'success' ? ai.error_message : undefined,
          },
        };
      },
      7200 // Cache for 2 hours
    );

    // Create response
    const response = NextResponse.json(result);

    // Set user_id cookie for future requests (if not already set)
    const { createUserIdCookie } = await import('@/lib/utils/cookies');
    response.headers.append('Set-Cookie', createUserIdCookie(userId));

    return response;

  } catch (error) {
    logger.error("[analytics/engineering] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build Engineering analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
