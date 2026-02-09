/**
 * JEE 12TH STIMULATION API ROUTE
 * 
 * Generates complete stimulation roadmap for JEE 12th students including:
 * - Psychology profile
 * - Context (board-JEE balance, time constraints, career clarity)
 * - Study pattern
 * - Subject improvement plan
 * - Score roadmap
 * - AI-enhanced stimulation path
 */

import { NextRequest, NextResponse } from 'next/server';
import { FinalSignals } from '@/lib/types/signals';
import { analyzeJEE12thPsychology } from '@/lib/utils/jee12thPsychologyAnalyzer';
import { buildJEE12thContext } from '@/lib/utils/jee12thContextBuilder';
import { generateJEE12thStudyPattern } from '@/lib/utils/jee12thStudyPatternAnalyzer';
import { generateJEE12thSubjectImprovementPlan } from '@/lib/utils/jee12thSubjectImprovementPlan';
import { generateJEE12thScoreRoadmap } from '@/lib/utils/jee12thScoreRoadmap';
import { generateJEE12thStimulationPath, generateSingleJEE12thPath } from '@/lib/utils/jee12thAISimulationGenerator';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { logger } from '@/lib/utils/logger';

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
    
    logger.info('[JEE 12th Stimulation] Request received', { user_id });
    
    // Parse finalSignals if it's a string
    const signals: FinalSignals = typeof finalSignals === 'string' 
      ? JSON.parse(finalSignals) 
      : finalSignals;
    
    // Step 1: Analyze psychology
    logger.info('[JEE 12th Stimulation] Analyzing psychology...');
    const psychology = analyzeJEE12thPsychology(signals, responses || {});
    
    // Step 2: Build context
    logger.info('[JEE 12th Stimulation] Building context...');
    const context = buildJEE12thContext(signals, psychology);
    
    // Step 3: Generate study pattern
    logger.info('[JEE 12th Stimulation] Generating study pattern...');
    const studyPattern = generateJEE12thStudyPattern(signals, psychology, context);
    
    // Step 4: Generate subject improvement plan
    logger.info('[JEE 12th Stimulation] Generating subject improvement plan...');
    const subjectPlan = generateJEE12thSubjectImprovementPlan(signals, psychology, context);
    
    // Step 5: Generate score roadmap
    logger.info('[JEE 12th Stimulation] Generating score roadmap...');
    const roadmap = generateJEE12thScoreRoadmap(signals, psychology, context, subjectPlan);
    
    // Step 6: Generate AI stimulation path
    logger.info('[JEE 12th Stimulation] Generating AI stimulation path...', { path_id });
    const age = 18; // Default age, could be extracted from user profile

    // If path_id is provided, generate only that specific path
    let stimulationPath;
    if (path_id) {
      stimulationPath = await generateSingleJEE12thPath(
        path_id,
        signals,
        psychology,
        context,
        studyPattern,
        subjectPlan,
        roadmap,
        age
      );
    } else {
      // Fallback to legacy function (should not happen if coming from selection page)
      stimulationPath = await generateJEE12thStimulationPath(
        signals,
        psychology,
        context,
        studyPattern,
        subjectPlan,
        roadmap,
        age
      );
    }
    
    const duration = Date.now() - startTime;
    logger.info('[JEE 12th Stimulation] Generation complete', { duration });
    
    return NextResponse.json({
      success: true,
      data: {
        psychologyProfile: psychology,
        context,
        studyPattern,
        subjectPlan,
        roadmap,
        stimulationPath
      },
      metadata: {
        generated_at: new Date().toISOString(),
        duration_ms: duration
      }
    });
    
  } catch (error) {
    logger.error('[JEE 12th Stimulation] Error', { error: error instanceof Error ? error.message : String(error) });
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate stimulation roadmap'
      },
      { status: 500 }
    );
  }
}


