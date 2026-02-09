/**
 * NEET REPEATER STIMULATION API ROUTE
 * 
 * Generates complete stimulation roadmap for NEET repeater students including:
 * - Psychology profile
 * - Indian context
 * - Study pattern
 * - Subject improvement plan
 * - Score roadmap
 * - AI-enhanced stimulation path
 */

import { NextRequest, NextResponse } from 'next/server';
import { FinalSignals } from '@/lib/types/signals';
import { analyzeNEETRepeaterPsychology } from '@/lib/utils/neetRepeaterPsychologyAnalyzer';
import { buildNEETRepeaterContext } from '@/lib/utils/neetRepeaterContextBuilder';
import { generateNEETRepeaterStudyPattern } from '@/lib/utils/neetRepeaterStudyPatternAnalyzer';
import { generateNEETRepeaterSubjectImprovementPlan } from '@/lib/utils/neetRepeaterSubjectImprovementPlan';
import { generateNEETRepeaterScoreRoadmap } from '@/lib/utils/neetRepeaterScoreRoadmap';
import { generateNEETRepeaterStimulationPath, generateSingleNEETRepeaterPath } from '@/lib/utils/neetRepeaterAISimulationGenerator';
import { analyzeRepeaterChapters } from '@/lib/utils/neetRepeaterChapterAnalysis';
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
    
    logger.info('[NEET Repeater Stimulation] Request received', { user_id, path_id });
    
    // Parse finalSignals if it's a string
    const signals: FinalSignals = typeof finalSignals === 'string' 
      ? JSON.parse(finalSignals) 
      : finalSignals;
    
    // Step 1: Analyze chapters (needed for subject plan)
    logger.info('[NEET Repeater Stimulation] Analyzing chapters...');
    const chapters = analyzeRepeaterChapters(signals);
    
    // Step 2: Analyze psychology
    logger.info('[NEET Repeater Stimulation] Analyzing psychology...');
    const psychology = analyzeNEETRepeaterPsychology(signals, responses || {});
    
    // Step 3: Build Indian context
    logger.info('[NEET Repeater Stimulation] Building Indian context...');
    const indianContext = buildNEETRepeaterContext(signals, psychology);
    
    // Step 4: Generate study pattern
    logger.info('[NEET Repeater Stimulation] Generating study pattern...');
    const studyPattern = generateNEETRepeaterStudyPattern(signals, psychology, indianContext, 10); // 10 months default
    
    // Step 5: Generate subject improvement plan
    logger.info('[NEET Repeater Stimulation] Generating subject improvement plan...');
    const subjectPlan = generateNEETRepeaterSubjectImprovementPlan(signals, chapters, psychology);
    
    // Step 6: Generate score roadmap
    logger.info('[NEET Repeater Stimulation] Generating score roadmap...');
    const roadmap = generateNEETRepeaterScoreRoadmap(signals, psychology, subjectPlan, 10);
    
    // Step 7: Generate AI stimulation path
    logger.info('[NEET Repeater Stimulation] Generating AI stimulation path...');
    const age = 19; // Default age, could be extracted from user profile
    
    // Generate single path if path_id is provided, otherwise use default
    const stimulationPath = path_id
      ? await generateSingleNEETRepeaterPath(
          path_id,
          signals,
          psychology,
          indianContext,
          studyPattern,
          subjectPlan,
          roadmap,
          age
        )
      : await generateNEETRepeaterStimulationPath(
          signals,
          psychology,
          indianContext,
          studyPattern,
          subjectPlan,
          roadmap,
          age
        );
    
    const duration = Date.now() - startTime;
    logger.info('[NEET Repeater Stimulation] Generation complete', { duration });
    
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
    logger.error('[NEET Repeater Stimulation] Error', { error: error instanceof Error ? error.message : String(error) });
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate stimulation roadmap'
      },
      { status: 500 }
    );
  }
}


