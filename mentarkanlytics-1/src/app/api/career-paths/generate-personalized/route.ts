/**
 * PERSONALIZED CAREER PATH GENERATION API
 * 
 * Generates AI-powered, personalized career stimulation paths based on student's analytics.
 * 
 * POST /api/career-paths/generate-personalized
 * Body: {
 *   user_id: string,
 *   branch: string (e.g., "BSC_PHYSICS", "BBA", "BPHARM", "JMC"),
 *   year: number,
 *   path_ids?: string[] (optional, generate specific paths only)
 * }
 * 
 * Returns: Array of personalized career paths with 5 AI-generated slides each
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { generateMultipleCareerPaths, type StudentAnalytics, type PathTemplate } from '@/lib/ai/careerPathGenerator';
import { logger } from '@/lib/utils/logger';
import { pathCache } from '@/lib/cache/pathCache';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { withLock } from '@/lib/redis/distributedLock';

// Import path templates from all analytics content files
import { getPathTemplatesForBScPhysics } from '@/lib/data/pathTemplates/bscPhysicsTemplates';
import { getPathTemplatesForBBA } from '@/lib/data/pathTemplates/bbaTemplates';
import { getPathTemplatesForBPharm } from '@/lib/data/pathTemplates/bpharmTemplates';
import { getPathTemplatesForJMC } from '@/lib/data/pathTemplates/jmcTemplates';
import { getPathTemplatesForCommerce } from '@/lib/data/pathTemplates/commerceTemplates';
import { getPathTemplatesForBAStreams } from '@/lib/data/pathTemplates/baStreamsTemplates';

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
    const { user_id, branch, year, path_ids, force_regenerate } = body;
    
    // Validate required fields
    if (!user_id || !branch || !year) {
      return NextResponse.json(
        { error: 'Missing required fields: user_id, branch, year' },
        { status: 400 }
      );
    }
    
    logger.info('[generate-personalized] Request received', { user_id, branch, year, path_ids, force_regenerate });
    
    // Step 1: Check cache (unless force_regenerate is true)
    if (!force_regenerate) {
      const cachedPaths = await pathCache.get<any[]>(user_id, branch, year);
      if (cachedPaths && Array.isArray(cachedPaths)) {
        logger.info('[generate-personalized] Returning cached paths', {
          user_id,
          branch,
          year,
          path_count: cachedPaths.length,
        });
        
        return NextResponse.json({
          success: true,
          paths: cachedPaths,
          metadata: {
            user_id,
            branch,
            year,
            path_count: cachedPaths.length,
            generation_time_ms: Date.now() - startTime,
            generated_at: new Date().toISOString(),
            from_cache: true,
          },
        });
      }
    }
    
    // Use distributed lock to prevent duplicate generation for same user
    const lockKey = `career-paths:${user_id}:${branch}:${year}`;
    const result = await withLock(
      lockKey,
      async () => {
        // Check cache again after acquiring lock (another request might have generated it)
        if (!force_regenerate) {
          const cachedPaths = await pathCache.get<any[]>(user_id, branch, year);
          if (cachedPaths && Array.isArray(cachedPaths)) {
            return cachedPaths;
          }
        }

        // Step 2: Fetch analytics for this user
        const analytics = await fetchUserAnalytics(user_id, branch, year);
        
        if (!analytics) {
          throw new Error('Analytics not found. Please complete the diagnostic first.');
        }
        
        // Step 3: Get path templates for this branch/year
        const pathTemplates = getPathTemplates(branch, year, path_ids);
        
        if (pathTemplates.length === 0) {
          throw new Error('No path templates found for this branch/year');
        }
        
        logger.info('[generate-personalized] Generating paths', {
          user_id,
          template_count: pathTemplates.length,
        });
        
        // Step 4: Generate personalized paths using AI
        const generatedPaths = await generateMultipleCareerPaths(pathTemplates, analytics);
        
        // Step 5: Cache the results
        await pathCache.set(user_id, branch, year, generatedPaths);
        
        return generatedPaths;
      },
      { ttl: 120, maxRetries: 5 } // 2 minute lock, 5 retries
    );

    if (!result) {
      return NextResponse.json(
        { error: 'Failed to acquire lock or generate paths. Please try again.' },
        { status: 503 }
      );
    }

    const generatedPaths = result;
    
    const elapsedTime = Date.now() - startTime;
    
    logger.info('[generate-personalized] Generation complete', {
      user_id,
      path_count: generatedPaths.length,
      elapsed_ms: elapsedTime,
    });
    
    return NextResponse.json({
      success: true,
      paths: generatedPaths,
      metadata: {
        user_id,
        branch,
        year,
        path_count: generatedPaths.length,
        generation_time_ms: elapsedTime,
        generated_at: new Date().toISOString(),
        from_cache: false,
      },
    });
    
  } catch (error) {
    logger.error('[generate-personalized] Error', { error: (error as Error).message });
    
    return NextResponse.json(
      {
        error: 'Failed to generate personalized paths',
        message: (error as Error).message,
      },
      { status: 500 }
    );
  }
}

/**
 * Fetch user's analytics data from appropriate API endpoint
 */
async function fetchUserAnalytics(
  userId: string,
  branch: string,
  year: number
): Promise<StudentAnalytics | null> {
  try {
    // Determine which analytics API to call based on branch
    let apiPath = '';
    
    if (branch === 'BSC_PHYSICS') {
      apiPath = `/api/analytics/bsc-physics?user_id=${userId}&academic_year=${year}`;
    } else if (branch === 'BBA') {
      apiPath = `/api/analytics/bba?user_id=${userId}&year=${year}`;
    } else if (branch.startsWith('BPHARM')) {
      apiPath = `/api/analytics/bpharm?user_id=${userId}&year=${year}`;
    } else if (branch === 'JMC') {
      apiPath = `/api/analytics/jmc?user_id=${userId}&year=${year}`;
    } else {
      // Generic academic analytics
      apiPath = `/api/analytics/academic?user_id=${userId}&stream=${branch}&year=${year}`;
    }
    
    // Make internal API call
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}${apiPath}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      logger.error('[fetchUserAnalytics] API call failed', {
        apiPath,
        status: response.status,
      });
      return null;
    }
    
    const data = await response.json();
    
    // Transform analytics data into StudentAnalytics format
    return transformToStudentAnalytics(data.data, branch, year, userId);
    
  } catch (error) {
    logger.error('[fetchUserAnalytics] Error', { error: (error as Error).message });
    return null;
  }
}

/**
 * Transform analytics API response to StudentAnalytics format
 */
function transformToStudentAnalytics(
  analyticsData: any,
  branch: string,
  year: number,
  userId: string
): StudentAnalytics {
  // Extract scores (handles different analytics structures)
  const scores: Record<string, number> = {};
  const bands: Record<string, string> = {};
  
  if (analyticsData.analytics) {
    const analytics = analyticsData.analytics;
    
    // For B.Sc Physics Y2 structure
    if (analytics.primary_analytics) {
      Object.entries(analytics.primary_analytics).forEach(([key, value]: [string, any]) => {
        if (typeof value === 'object' && value.score !== undefined) {
          scores[key] = value.score;
          if (value.band) bands[key] = value.band;
        }
      });
    }
    
    // For simpler structures
    if (analytics.indices) {
      Object.entries(analytics.indices).forEach(([key, value]) => {
        if (typeof value === 'number') {
          scores[key] = value;
        }
      });
    }
  }
  
  // Extract signals
  const signals = analyticsData.analytics?.signals || analyticsData.signals || {};
  
  // Extract enhanced analytics
  const enhanced = {
    competitive_percentile: analyticsData.analytics?.enhanced_analytics?.competitive_percentile_estimate,
    skill_gaps: analyticsData.analytics?.enhanced_analytics?.skill_gap_roadmap?.map((s: any) => s.skill),
    strengths: analyticsData.analytics?.primary_analytics?.advanced_foundations?.strengths,
    weaknesses: analyticsData.analytics?.primary_analytics?.advanced_foundations?.gaps,
    financial_pressure_level: analyticsData.analytics?.primary_analytics?.financial_pressure?.band,
    trajectory_health: analyticsData.analytics?.primary_analytics?.trajectory_health?.status,
  };
  
  return {
    scores,
    bands,
    signals,
    enhanced,
    metadata: {
      user_id: userId,
      academic_year: year,
      degree: branch,
      branch,
    },
  };
}

/**
 * Get path templates for given branch/year
 */
function getPathTemplates(
  branch: string,
  year: number,
  pathIds?: string[]
): PathTemplate[] {
  let templates: PathTemplate[] = [];
  
  // Get templates based on branch
  if (branch === 'BSC_PHYSICS') {
    templates = getPathTemplatesForBScPhysics(year);
  } else if (branch === 'BBA') {
    templates = getPathTemplatesForBBA(year);
  } else if (branch.startsWith('BPHARM')) {
    templates = getPathTemplatesForBPharm(year);
  } else if (branch === 'JMC') {
    templates = getPathTemplatesForJMC(year);
  } else if (branch === 'COMMERCE' || branch === 'BCOM') {
    templates = getPathTemplatesForCommerce(year);
  } else if (branch === 'BA_PSYCHOLOGY' || branch === 'PSYCHOLOGY') {
    templates = getPathTemplatesForBAStreams('PSYCHOLOGY', year);
  } else if (branch === 'BA_SOCIOLOGY' || branch === 'SOCIOLOGY') {
    templates = getPathTemplatesForBAStreams('SOCIOLOGY', year);
  } else if (branch === 'BA_POLITICAL_SCIENCE' || branch === 'POLITICAL_SCIENCE') {
    templates = getPathTemplatesForBAStreams('POLITICAL_SCIENCE', year);
  } else if (branch === 'BSC_CHEMISTRY') {
    // TODO: Implement B.Sc Chemistry templates
    // Status: Pending - Another team member is working on this implementation
    // Impact: B.Sc Chemistry students will not receive personalized career paths
    templates = [];
  } else if (branch === 'BSC_BIOLOGY') {
    // TODO: Implement B.Sc Biology templates
    // Status: Pending - Another team member is working on this implementation
    // Impact: B.Sc Biology students will not receive personalized career paths
    templates = [];
  }
  
  // Filter by specific path_ids if provided
  if (pathIds && pathIds.length > 0) {
    templates = templates.filter(t => pathIds.includes(t.path_id));
  }
  
  return templates;
}

