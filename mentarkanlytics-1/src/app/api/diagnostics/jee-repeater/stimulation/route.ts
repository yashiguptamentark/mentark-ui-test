/**
 * JEE REPEATER STIMULATION API ROUTE
 * 
 * Generates complete stimulation roadmap for JEE repeater students including:
 * - Psychology profile
 * - Indian context
 * - Study pattern
 * - Subject improvement plan
 * - Score roadmap
 * - AI-enhanced stimulation path
 */

import { NextRequest, NextResponse } from 'next/server';
import { FinalSignals } from '@/lib/types/signals';
import { analyzeRepeaterPsychology } from '@/lib/utils/jeeRepeaterPsychologyAnalyzer';
import { buildIndianContext } from '@/lib/utils/jeeRepeaterContextBuilder';
import { generateRepeaterStudyPattern } from '@/lib/utils/jeeRepeaterStudyPatternAnalyzer';
import { generateRepeaterSubjectImprovementPlan } from '@/lib/utils/jeeRepeaterSubjectImprovementPlan';
import { generateRepeaterScoreRoadmap } from '@/lib/utils/jeeRepeaterScoreRoadmap';
import { generateRepeaterStimulationPath, generateSingleJEERepeaterPath } from '@/lib/utils/jeeRepeaterAISimulationGenerator';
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
    
    logger.info('[JEE Repeater Stimulation] Request received', { user_id });
    
    // Parse finalSignals if it's a string
    const signals: FinalSignals = typeof finalSignals === 'string' 
      ? JSON.parse(finalSignals) 
      : finalSignals;
    
    // Step 1: Analyze psychology
    logger.info('[JEE Repeater Stimulation] Analyzing psychology...');
    const psychology = analyzeRepeaterPsychology(signals, responses || {});
    
    // Step 2: Build Indian context
    logger.info('[JEE Repeater Stimulation] Building Indian context...');
    const indianContext = buildIndianContext(signals, psychology);
    
    // Step 3: Generate study pattern
    logger.info('[JEE Repeater Stimulation] Generating study pattern...');
    const studyPattern = generateRepeaterStudyPattern(signals, psychology, indianContext, 6); // 6 months default
    
    // Step 4: Generate subject improvement plan
    logger.info('[JEE Repeater Stimulation] Generating subject improvement plan...');
    const subjectPlan = generateRepeaterSubjectImprovementPlan(signals, psychology);
    
    // Step 5: Generate score roadmap
    logger.info('[JEE Repeater Stimulation] Generating score roadmap...');
    const roadmap = generateRepeaterScoreRoadmap(signals, psychology, subjectPlan, 6);
    
    // Step 6: Generate AI stimulation path
    logger.info('[JEE Repeater Stimulation] Generating AI stimulation path...', { path_id });
    const age = 19; // Default age, could be extracted from user profile

    // If path_id is provided, generate only that specific path
    let stimulationPath;
    if (path_id) {
      stimulationPath = await generateSingleJEERepeaterPath(
        path_id,
        signals,
        psychology,
        indianContext,
        studyPattern,
        subjectPlan,
        roadmap,
        age
      );
    } else {
      // Fallback to legacy function (should not happen if coming from selection page)
      stimulationPath = await generateRepeaterStimulationPath(
        signals,
        psychology,
        indianContext,
        studyPattern,
        subjectPlan,
        roadmap,
        age
      );
    }
    
    const duration = Date.now() - startTime;
    logger.info('[JEE Repeater Stimulation] Generation complete', { duration });
    
    return NextResponse.json({
      success: true,
      data: {
        psychologyProfile: psychology,
        indianContext,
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
    logger.error('[JEE Repeater Stimulation] Error', { error: error instanceof Error ? error.message : String(error) });
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate stimulation roadmap'
      },
      { status: 500 }
    );
  }
}


