/**
 * JEE 11TH STIMULATION API ROUTE
 * 
 * Generates complete stimulation roadmap for JEE 11th students including:
 * - Psychology profile
 * - Context (time, foundation, progress, early advantage, career)
 * - Study pattern
 * - Foundation improvement plan
 * - Long-term roadmap
 * - AI-enhanced stimulation path
 */

import { NextRequest, NextResponse } from 'next/server';
import { FinalSignals } from '@/lib/types/signals';
import { analyzeJEE11thPsychology } from '@/lib/utils/jee11thPsychologyAnalyzer';
import { buildJEE11thContext } from '@/lib/utils/jee11thContextBuilder';
import { generateJEE11thStudyPattern } from '@/lib/utils/jee11thStudyPatternAnalyzer';
import { generateJEE11thFoundationPlan } from '@/lib/utils/jee11thFoundationImprovementPlan';
import { generateJEE11thLongTermRoadmap } from '@/lib/utils/jee11thLongTermRoadmap';
import { generateJEE11thStimulationPath, generateSingleJEE11thPath } from '@/lib/utils/jee11thAISimulationGenerator';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const maxDuration = 120; // 120 seconds for AI generation

export async function POST(req: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['diagnostics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'diagnostics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }
  const startTime = Date.now();
  
  try {
    const body = await req.json();
    const { user_id, finalSignals, responses, path_id } = body;
    
    if (!finalSignals) {
      return NextResponse.json(
        { success: false, error: 'finalSignals is required' },
        { status: 400 }
      );
    }
    
    logger.info('[JEE 11th Stimulation] Request received', { user_id });
    
    // Parse finalSignals if it's a string
    const signals: FinalSignals = typeof finalSignals === 'string' 
      ? JSON.parse(finalSignals) 
      : finalSignals;
    
    // Step 1: Analyze psychology
    logger.info('[JEE 11th Stimulation] Analyzing psychology...');
    const psychology = analyzeJEE11thPsychology(signals, responses || {});
    
    // Step 2: Build context
    logger.info('[JEE 11th Stimulation] Building context...');
    const context = buildJEE11thContext(signals, psychology);
    
    // Step 3: Generate study pattern
    logger.info('[JEE 11th Stimulation] Generating study pattern...');
    const studyPattern = generateJEE11thStudyPattern(signals, psychology, context);
    
    // Step 4: Generate foundation improvement plan
    logger.info('[JEE 11th Stimulation] Generating foundation improvement plan...');
    const foundationPlan = generateJEE11thFoundationPlan(signals, psychology, context);
    
    // Step 5: Generate long-term roadmap
    logger.info('[JEE 11th Stimulation] Generating long-term roadmap...');
    const roadmap = generateJEE11thLongTermRoadmap(signals, psychology, context, foundationPlan);
    
    // Step 6: Generate AI stimulation path
    logger.info('[JEE 11th Stimulation] Generating AI stimulation path...', { path_id });
    const age = 17; // Default age, could be extracted from user profile

    // If path_id is provided, generate only that specific path
    let stimulationPath;
    if (path_id) {
      stimulationPath = await generateSingleJEE11thPath(
        path_id,
        signals,
        psychology,
        context,
        studyPattern,
        foundationPlan,
        roadmap,
        age
      );
    } else {
      // Fallback to legacy function (should not happen if coming from selection page)
      stimulationPath = await generateJEE11thStimulationPath(
        signals,
        psychology,
        context,
        studyPattern,
        foundationPlan,
        roadmap,
        age
      );
    }
    
    const duration = Date.now() - startTime;
    logger.info('[JEE 11th Stimulation] Generation complete', { duration });
    
    return NextResponse.json({
      success: true,
      data: {
        psychologyProfile: psychology,
        context,
        studyPattern,
        foundationPlan,
        roadmap,
        stimulationPath
      },
      metadata: {
        generated_at: new Date().toISOString(),
        duration_ms: duration
      }
    });
    
  } catch (error) {
    logger.error('[JEE 11th Stimulation] Error', { error: error instanceof Error ? error.message : String(error) });
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate stimulation roadmap'
      },
      { status: 500 }
    );
  }
}


