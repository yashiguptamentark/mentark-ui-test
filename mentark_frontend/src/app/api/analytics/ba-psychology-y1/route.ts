/**
 * BA PSYCHOLOGY YEAR 1 - ANALYTICS API ROUTE
 * 
 * GET: Compute analytics for BA Psychology Year 1 students
 * - Fetches user signals from database
 * - Computes psychology-specific indices and categories
 * - Generates AI-powered descriptions
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeBAPsychY1Analytics, SignalScores } from '@/lib/analytics/ba-psychology-y1';
import { generateBAPsychY1AIDescriptions, filterBAPsychY1AIDescriptions } from '@/lib/ai/baPsychY1AILanguageLayer';
import { logger } from '@/lib/utils/logger';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['analytics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'analytics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();
  
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'user_id is required' },
        { status: 400 }
      );
    }
    
    logger.info('[BA Psychology Y1 Analytics] Request received', { userId });
    
    // Fetch user signals from database
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 500 }
      );
    }
    
    // Get user's signal scores
    const { data: signalData, error: signalError } = await supabaseAdmin
      .from('user_signals')
      .select('signal_name, score')
      .eq('user_id', userId);
    
    if (signalError) {
      logger.error('[BA Psychology Y1 Analytics] Error fetching signals', new Error(signalError.message));
      return NextResponse.json(
        { error: 'Failed to fetch user signals', details: signalError.message },
        { status: 500 }
      );
    }
    
    // Convert signal data to SignalScores format
    const signals: SignalScores = {};
    if (signalData) {
      for (const signal of signalData) {
        signals[signal.signal_name] = signal.score;
      }
    }
    
    // If no signals found, try to compute from responses
    if (Object.keys(signals).length === 0) {
      logger.info('[BA Psychology Y1 Analytics] No signals found, attempting to compute from responses');
      
      // Fetch responses
      const { data: responses, error: respError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, selected_option')
        .eq('user_id', userId);
      
      if (respError) {
        logger.error('[BA Psychology Y1 Analytics] Error fetching responses', new Error(respError.message));
        return NextResponse.json(
          { error: 'Failed to fetch user responses', details: respError.message },
          { status: 500 }
        );
      }
      
      if (!responses || responses.length === 0) {
        return NextResponse.json(
          { error: 'No responses found for user. Please complete the assessment first.' },
          { status: 404 }
        );
      }
      
      // Compute signals from responses using option_signal_map
      for (const response of responses) {
        const optionId = `${response.question_id}_${response.selected_option}`;
        
        const { data: signalMappings, error: mapError } = await supabaseAdmin
          .from('option_signal_map')
          .select(`
            delta,
            weight,
            signal_definitions (
              signal_name
            )
          `)
          .eq('option_id', optionId);
        
        if (!mapError && signalMappings) {
          for (const mapping of signalMappings) {
            const signalName = (mapping.signal_definitions as any)?.signal_name;
            if (signalName) {
              signals[signalName] = (signals[signalName] || 0) + (mapping.delta * mapping.weight);
            }
          }
        }
      }
    }
    
    // Cache key includes endpoint, userId (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:ba-psychology-y1', userId);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Compute analytics
        const analytics = computeBAPsychY1Analytics(userId, signals);
        
        // Generate AI descriptions
        let aiDescriptions = null;
        try {
          const gateway = new AIGateway();
          const rawDescriptions = await generateBAPsychY1AIDescriptions(analytics, gateway);
          aiDescriptions = filterBAPsychY1AIDescriptions(rawDescriptions);
        } catch (aiError) {
          logger.warn('[BA Psychology Y1 Analytics] AI generation failed, continuing without AI', { error: aiError instanceof Error ? aiError.message : String(aiError) });
        }
        
        const duration = Date.now() - startTime;
        logger.info('[BA Psychology Y1 Analytics] Analytics computed', { userId, duration });
        
        return {
          success: true,
          analytics,
          ai_descriptions: aiDescriptions,
          metadata: {
            user_id: userId,
            academic_year: 1,
            degree: 'BA',
            specialization: 'PSYCHOLOGY',
            computed_at: new Date().toISOString(),
            duration_ms: duration,
          },
        };
      },
      7200 // 2 hours TTL
    );
    
    return NextResponse.json(result);
    
  } catch (error) {
    logger.error('[BA Psychology Y1 Analytics] Unexpected error', error instanceof Error ? error : new Error(String(error)));
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

