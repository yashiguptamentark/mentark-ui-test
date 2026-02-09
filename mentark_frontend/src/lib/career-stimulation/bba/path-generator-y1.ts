/**
 * BBA YEAR 1 PATH GENERATION FUNCTIONS
 * 
 * Separate file to avoid conflicts with Year 2/3 functions
 */

import { BBAY1Analytics, BBAY1Signals } from '@/lib/analytics/bba-y1-analytics';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { bbaY1Paths, BBAY1Path } from './path-definitions/year1-paths';
import { buildStudentProfileContextBBAY1 } from './context-builder-y1';
import { StudentProfileContext } from '../bpharm/context-builder';
import { calculateCostFromResponse } from '../bpharm/cost-calculator';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  nextStepsSlideTemplate,
  type SlideType,
  type SlideTemplate
} from '../bpharm/slide-templates';

const aiGateway = new AIGateway();

// Get slide template by type
function getSlideTemplate(slideType: SlideType): SlideTemplate {
  switch (slideType) {
    case 'reality_check':
      return realityCheckSlideTemplate;
    case 'why_fits':
      return whyFitsSlideTemplate;
    case 'what_learn':
      return whatLearnSlideTemplate;
    case 'career_progression':
      return careerProgressionSlideTemplate;
    case 'how_better':
      return howBetterSlideTemplate;
    case 'next_steps':
      return nextStepsSlideTemplate;
    default:
      throw new Error(`Unknown slide type: ${slideType}`);
  }
}

/**
 * Score a BBA Year 1 path based on analytics signals
 */
function scorePathBBAY1(
  path: BBAY1Path,
  analytics: BBAY1Analytics,
  signals: BBAY1Signals
): number {
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    let signalValue = 0;
    
    // Check if it's a career path signal
    if (analytics.career_path_signals[signalName] !== undefined) {
      signalValue = analytics.career_path_signals[signalName];
    }
    // Check if it's an index
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    // Check adjustment rhythm
    else if (signalName === 'adjustment_rhythm') {
      if (path.id === 'flexible_exploration') {
        signalValue = analytics.adjustment_rhythm === 'still_adjusting' ? 0.7 :
                     analytics.adjustment_rhythm === 'settling_in' ? 0.5 : 0.3;
      } else {
        signalValue = analytics.adjustment_rhythm === 'settling_in' ? 0.8 :
                     analytics.adjustment_rhythm === 'still_adjusting' ? 0.5 : 0.2;
      }
    }
    
    score += signalValue * 0.4;
    totalWeight += 0.4;
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    let signalValue = 0;
    
    if (analytics.career_path_signals[signalName] !== undefined) {
      signalValue = analytics.career_path_signals[signalName];
    }
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    else if (signalName === 'adjustment_rhythm') {
      signalValue = analytics.adjustment_rhythm === 'settling_in' ? 0.8 : 0.5;
    }
    else if (signalName === 'learning_orientation') {
      signalValue = analytics.learning_orientation === 'active' ? 0.8 :
                   analytics.learning_orientation === 'mixed' ? 0.5 : 0.2;
    }
    else if (signalName === 'opportunity_awareness') {
      signalValue = signals.academic_opportunity_awareness;
    }
    else if (signalName === 'interest_diversity') {
      if (analytics.interest_diversity.includes('high')) signalValue = 0.8;
      else if (analytics.interest_diversity.includes('moderate')) signalValue = 0.5;
      else signalValue = 0.2;
    }
    
    score += signalValue * 0.3;
    totalWeight += 0.3;
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    let signalValue = 0;
    
    if (analytics.career_path_signals[signalName] !== undefined) {
      signalValue = analytics.career_path_signals[signalName];
    }
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    else if (signalName === 'directional_clarity') {
      signalValue = signals.academic_directional_clarity;
    }
    else if (signalName === 'risk_appetite') {
      signalValue = signals.academic_risk_appetite;
    }
    else if (signalName === 'exploration_readiness') {
      signalValue = analytics.indices.exploration_readiness;
    }
    else if (signalName === 'constraint_sensitivity') {
      signalValue = signals.academic_constraint_sensitivity;
    }
    else if (signalName === 'routine_formation') {
      signalValue = analytics.indices.routine_formation;
    }
    else if (signalName === 'analytical_operational_fit') {
      signalValue = signals.academic_analytical_operational_fit;
    }
    
    if (signalValue > 0.5) {
      score -= (signalValue - 0.5) * 0.3;
    }
  }
  
  // Normalize score
  if (totalWeight > 0) {
    score = score / totalWeight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Select top 3 BBA Year 1 paths
 */
function selectTopPathsBBAY1(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals
): BBAY1Path[] {
  const scoredPaths = bbaY1Paths.map(path => ({
    path,
    score: scorePathBBAY1(path, analytics, signals)
  }));
  
  scoredPaths.sort((a, b) => b.score - a.score);
  
  return scoredPaths
    .filter(sp => sp.score > 0)
    .slice(0, 3)
    .map(sp => sp.path);
}

/**
 * Select AI model based on slide type and student profile
 * Year 1: Gemini-heavy (80% Gemini, 20% GPT-4o) - exploration, no pressure
 */
function selectAIModelBBAY1(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  // Only use GPT-4o for reality_check (gentle but honest)
  if (slideType === 'reality_check') {
    return 'gpt4o';
  }
  
  // Everything else → Gemini (factual, exploratory)
  return 'gemini';
}

/**
 * Generate a single slide for BBA Year 1
 */
async function generateSlideBBAY1(
  slideType: SlideType,
  slideIndex: number,
  path: BBAY1Path,
  context: StudentProfileContext,
  analytics: BBAY1Analytics,
  alternativePaths?: string[]
): Promise<any> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModelBBAY1(slideType, context);
  
  // Build context for this specific slide
  let slideContext: any = {
    pathName: path.name,
    year: context.year,
    studentProfile: context.studentProfile,
    financialPressure: context.financialPressure,
    executionReliability: context.executionReliability,
    topClusters: context.topClusters,
    age: context.age,
    insightCards: (context.insightCards && Array.isArray(context.insightCards)) ? context.insightCards : [],
    topStrengths: context.topStrengths,
    topWeaknesses: context.topWeaknesses,
    analyticsSignals: context.analyticsSignals,
    pathDescription: path.description,
    financialReadiness: context.financialReadiness,
    incomeUrgency: context.incomeUrgency,
    familySupport: context.familySupport,
    alternativePaths: alternativePaths || [],
    isExplorationPath: path.isExplorationPath,
    // Profile data for personalization
    studentName: (context as any).profileName,
    studentGender: (context as any).profileGender,
    studentLocation: (context as any).profileLocation,
    studentCollege: (context as any).profileCollege,
    // BBA Year 1 specific
    adjustmentRhythm: analytics.adjustment_rhythm,
    learningOrientation: analytics.learning_orientation,
    careerPathSignals: analytics.career_path_signals,
    explorationComfort: analytics.exploration_comfort,
    confidenceFormation: analytics.confidence_formation,
    interestDiversity: analytics.interest_diversity,
    engagementReadiness: analytics.engagement_readiness
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    ...(aiModel === 'gpt4o' ? { model: 'gpt-4o' } as any : { model: 'gemini-2.5-flash' } as any)
  });
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[BBAPathGenY1] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BBAPathGenY1] Slide generated`, {
    slideType,
    model: response.model_used,
    tokens: response.token_usage ? `${response.token_usage.input_tokens} in + ${response.token_usage.output_tokens} out` : 'unknown',
    cost_usd: cost.toFixed(6),
    time_ms: generationTime
  });
  
  // Generate stats and callout
  const stats = (template as any).generateStats?.(slideContext);
  const callout = (template as any).generateCallout?.(slideContext);
  
  // Get subheading
  const subheading = typeof template.subheading === 'function' 
    ? template.subheading(slideContext)
    : template.subheading;
  
  return {
    id: slideIndex + 1,
    type: slideType,
    title: template.heading,
    emoji: template.emoji,
    heading: template.heading,
    subheading,
    body: response.content,
    stats,
    callout,
    model_used: aiModel,
    cost_usd: cost
  };
}

/**
 * Generate slides for a BBA Year 1 path
 */
async function generatePathSlidesBBAY1(
  path: BBAY1Path,
  context: StudentProfileContext,
  analytics: BBAY1Analytics,
  topPaths: BBAY1Path[]
): Promise<any[]> {
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: any[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlideBBAY1(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BBAPathGenY1] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
    }
  }
  
  return slides;
}

/**
 * Get top 3 path options (without generating slides) - for selection page
 */
export function getBBAY1PathOptions(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals
): any[] {
  const topPaths = selectTopPathsBBAY1(analytics, signals);
  
  return topPaths.map(path => ({
    pathId: path.id,
    title: path.name,
    icon: path.icon,
    gradient: path.gradient,
    description: path.description,
    score: scorePathBBAY1(path, analytics, signals),
  }));
}

/**
 * Generate a single selected path with slides
 */
export async function generateSingleBBAY1Path(
  pathId: string,
  analytics: BBAY1Analytics,
  signals: BBAY1Signals,
  age: number = 18,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<any> {
  const startTime = Date.now();
  
  // Find the path by ID
  const path = bbaY1Paths.find(p => p.id === pathId);
  if (!path) {
    throw new Error(`Path not found: ${pathId}`);
  }
  
  // Build student context with profile data
  const context = buildStudentProfileContextBBAY1(analytics, signals, age, profile);
  
  // Get all top paths for context
  const topPaths = selectTopPathsBBAY1(analytics, signals);
  
  // Generate slides for this path
  const slides = await generatePathSlidesBBAY1(path, context, analytics, topPaths);
  const pathScore = scorePathBBAY1(path, analytics, signals);
  
  const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
  const modelsUsed = slides.map(slide => ({
    slide: slide.id,
    model: slide.model_used
  }));
  
  const pathGenerationTime = Date.now() - startTime;
  
  logger.info('[BBAPathGenY1] Single path generated', {
    path_id: path.id,
    slides_count: slides.length,
    cost_usd: totalCost.toFixed(3),
    time_ms: pathGenerationTime
  });
  
  return {
    pathId: path.id,
    title: path.name,
    icon: path.icon,
    gradient: path.gradient,
    description: path.description,
    score: pathScore,
    slides,
    metadata: {
      generated_at: new Date().toISOString(),
      ai_models_used: modelsUsed,
      total_cost_usd: parseFloat(totalCost.toFixed(3)),
      generation_time_ms: pathGenerationTime
    }
  };
}

/**
 * Generate all BBA Year 1 paths for a student
 */
export async function generateBBAY1Paths(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals,
  age: number = 18,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): Promise<any[]> {
  const startTime = Date.now();
  
  logger.info('[BBAPathGenY1] Starting path generation', {
    year: 1
  });
  
  // Build student context with profile data
  const context = buildStudentProfileContextBBAY1(analytics, signals, age, profile);
  
  // Select top 3 paths
  const topPaths = selectTopPathsBBAY1(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BBAPathGenY1] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[BBAPathGenY1] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlidesBBAY1(path, context, analytics, topPaths);
      const pathScore = scorePathBBAY1(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BBAPathGenY1] Path generated', {
        path_id: path.id,
        slides_count: slides.length,
        cost_usd: totalCost.toFixed(3),
        time_ms: pathGenerationTime
      });
      
      return {
        pathId: path.id,
        title: path.name,
        icon: path.icon,
        gradient: path.gradient,
        description: path.description,
        score: pathScore,
        slides,
        metadata: {
          generated_at: new Date().toISOString(),
          ai_models_used: modelsUsed,
          total_cost_usd: parseFloat(totalCost.toFixed(3)),
          generation_time_ms: pathGenerationTime
        }
      };
    } catch (error) {
      logger.error(`[BBAPathGenY1] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is any => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BBAPathGenY1] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}


