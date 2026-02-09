/**
 * B.SC BIOLOGY CAREER PATHS API
 * Mirrors B.Sc Physics Career Paths API structure
 * NOTE: Separate from Biotechnology (bsc-bio)
 */

import { NextRequest, NextResponse } from 'next/server';
import { generateAllBScBiologyPaths } from '@/lib/career-stimulation/bscBiologyPathGenerator';
import { logger } from '@/lib/utils/logger';
import type { BScBiologyY1Analytics } from '@/lib/analytics/bsc-biology-y1-analytics';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import type { BScBiologyY2Analytics } from '@/lib/analytics/bsc-biology-y2-analytics';
import type { BScBiologyY3Analytics } from '@/lib/analytics/bsc-biology-y3-analytics';
import { supabaseAdmin } from '@/lib/supabase/admin';

export interface PathTemplate {
  id: string;
  title: string;
  icon: string;
  gradient: string;
  slides: {
    slide1: { title: string; promptTemplate: string };
    slide2: { title: string; promptTemplate: string };
    slide3: { title: string; promptTemplate: string };
    slide4: { title: string; promptTemplate: string };
    slide5: { title: string; promptTemplate: string };
  };
  aiModelPreference?: 'openai' | 'gemini';
}

function getBScBiologyTemplates(year: 1 | 2 | 3): PathTemplate[] {
  if (year === 1) {
    return [
      {
        id: 'biology_research_path',
        title: 'M.Sc → PhD (Research)',
        icon: 'FlaskConical',
        gradient: 'from-green-500 to-emerald-500',
        slides: {
          slide1: {
            title: 'Your Biology Foundation',
            promptTemplate: 'Analyze a B.Sc Biology Year {year} student with theoretical score {theoretical_score}, experimental score {experimental_score}, systems score {systems_score}. Their biology archetype is {archetype}. Generate a personalized introduction to the research path in biology.',
          },
          slide2: { title: 'M.Sc Specialization Options', promptTemplate: 'Based on archetype {archetype}, recommend M.Sc specializations (Molecular Biology, Genetics, Ecology, Microbiology).' },
          slide3: { title: 'PhD Opportunities', promptTemplate: 'Explain PhD opportunities in biology research for this student profile.' },
          slide4: { title: 'Career Trajectory', promptTemplate: 'Describe the career trajectory from M.Sc to PhD to research scientist in biology.' },
          slide5: { title: 'Next Steps', promptTemplate: 'Provide specific next steps for Year {year} student to prepare for research path.' },
        },
      },
      {
        id: 'biology_industry_path',
        title: 'Pharma/Biotech Industry',
        icon: 'Briefcase',
        gradient: 'from-blue-500 to-indigo-500',
        slides: {
          slide1: { title: 'Industry Biology Career', promptTemplate: 'Introduce pharma/biotech industry career in biology for student with profile: {archetype}' },
          slide2: { title: 'Industry Roles', promptTemplate: 'Describe industry roles: R&D Scientist, Quality Control, Medical Research.' },
          slide3: { title: 'Companies & Opportunities', promptTemplate: 'List pharma and biotech companies hiring biology graduates.' },
          slide4: { title: 'Skills to Build', promptTemplate: 'Recommend skills to build for industry biology career.' },
          slide5: { title: 'Career Growth', promptTemplate: 'Explain career growth trajectory in pharma/biotech industry.' },
        },
      },
    ];
  }
  return [];
}

function transformY1Analytics(analytics: BScBiologyY1Analytics, userId: string, age: number) {
  return {
    user_id: userId,
    year: 1 as const,
    indices: analytics.indices,
    specialization_archetype: analytics.indices.biology_archetype,
    skills: analytics.learning_recommendations.primary_style,
  };
}

function transformY2Analytics(analytics: BScBiologyY2Analytics, userId: string, age: number) {
  return {
    user_id: userId,
    year: 2 as const,
    indices: {
      specialization_archetype: analytics.indices.specialization_archetype,
      research_readiness: analytics.indices.research_readiness,
    },
    specialization_archetype: analytics.indices.specialization_archetype,
    research_readiness: analytics.indices.research_readiness,
  };
}

function transformY3Analytics(analytics: BScBiologyY3Analytics, userId: string, age: number) {
  return {
    user_id: userId,
    year: 3 as const,
    indices: {
      specialization_clarity_score: analytics.indices.specialization_clarity_score,
      competitive_readiness_score: analytics.indices.competitive_readiness_score,
      career_commitment_score: analytics.indices.career_commitment_score,
    },
    specialization_archetype: analytics.recommended_paths[0]?.path_name || 'general',
  };
}

export async function POST(req: NextRequest) {
  // Rate limiting: 20 requests per minute
  const rateLimitConfig = RATE_LIMITS['career-paths'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'career-paths',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();
  
  try {
    const body = await req.json();
    const { user_id, year, path_ids } = body;
    
    if (!user_id || !year) {
      return NextResponse.json(
        { error: 'Missing required fields: user_id, year' },
        { status: 400 }
      );
    }
    
    if (year !== 1 && year !== 2 && year !== 3) {
      return NextResponse.json(
        { error: 'Year must be 1, 2, or 3' },
        { status: 400 }
      );
    }
    
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(user_id)) {
      return NextResponse.json(
        { error: 'Invalid user_id format (must be UUID)' },
        { status: 400 }
      );
    }
    
    logger.info('[career-paths/bsc-biology] Request received', { user_id, year, path_ids });
    
    // Fetch analytics
    const analyticsResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/analytics/bsc-biology?user_id=${user_id}&academic_year=${year}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }
    );
    
    if (!analyticsResponse.ok) {
      logger.error('[career-paths/bsc-biology] Failed to fetch analytics', {
        status: analyticsResponse.status,
      });
      return NextResponse.json(
        { error: 'Analytics not found. Please complete the diagnostic first.' },
        { status: 404 }
      );
    }
    
    const analyticsData = await analyticsResponse.json();
    
    if (!analyticsData.success || !analyticsData.data?.analytics) {
      return NextResponse.json(
        { error: 'Invalid analytics data' },
        { status: 400 }
      );
    }
    
    const analytics = analyticsData.data.analytics;
    let transformedAnalytics;
    
    if (year === 1) {
      transformedAnalytics = transformY1Analytics(analytics as BScBiologyY1Analytics, user_id, 19);
    } else if (year === 2) {
      transformedAnalytics = transformY2Analytics(analytics as BScBiologyY2Analytics, user_id, 20);
    } else {
      transformedAnalytics = transformY3Analytics(analytics as BScBiologyY3Analytics, user_id, 21);
    }
    
    // Get path templates
    let templates = getBScBiologyTemplates(year as 1 | 2 | 3);
    
    if (path_ids && path_ids.length > 0) {
      templates = templates.filter(t => path_ids.includes(t.id));
    }
    
    if (templates.length === 0) {
      return NextResponse.json(
        { error: 'No path templates found for this year' },
        { status: 404 }
      );
    }
    
    // Fetch user profile data for personalization
    let profileData: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string } = {};
    try {
      if (supabaseAdmin) {
        const { data: profile, error: profileError } = await supabaseAdmin
          .from('user_profiles')
          .select('full_name, gender')
          .eq('user_id', user_id)
          .single();

        if (!profileError && profile) {
          profileData.full_name = profile.full_name;
          profileData.gender = profile.gender;
        }

        const { data: educational, error: educationalError } = await supabaseAdmin
          .from('educational_background')
          .select('city_name, city_state, college_name, institution_name')
          .eq('user_id', user_id)
          .single();

        if (!educationalError && educational) {
          profileData.city_name = educational.city_name;
          profileData.city_state = educational.city_state;
          profileData.college_name = educational.college_name;
          profileData.institution_name = educational.institution_name;
        }
      }
    } catch (profileFetchError) {
      logger.warn('[career-paths/bsc-biology] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    logger.info('[career-paths/bsc-biology] Generating paths', {
      user_id,
      template_count: templates.length,
    });
    
    // Generate personalized paths
    const generatedPaths = await generateAllBScBiologyPaths(templates, transformedAnalytics as any, profileData);
    
    const elapsedTime = Date.now() - startTime;
    
    logger.info('[career-paths/bsc-biology] Generation complete', {
      user_id,
      path_count: generatedPaths.length,
      elapsed_ms: elapsedTime,
    });
    
    return NextResponse.json({
      success: true,
      paths: generatedPaths,
      metadata: {
        user_id,
        year,
        path_count: generatedPaths.length,
        generation_time_ms: elapsedTime,
        generated_at: new Date().toISOString(),
        total_cost_usd: generatedPaths.reduce((sum, p) => sum + p.metadata.total_cost_usd, 0),
      },
    });
    
  } catch (error) {
    logger.error('[career-paths/bsc-biology] Error', { error: (error as Error).message });
    return NextResponse.json(
      { error: 'Failed to generate career paths', details: (error as Error).message },
      { status: 500 }
    );
  }
}

