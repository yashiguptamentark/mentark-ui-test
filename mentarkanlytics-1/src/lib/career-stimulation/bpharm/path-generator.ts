/**
 * B.PHARM YEAR 4 PATH GENERATOR
 * 
 * Generates personalized career paths with AI-enhanced slides
 * Uses modular slide templates and path definitions
 */

import { BPharmY4Analytics, BPharmY4Signals, InsightCard } from '@/lib/analytics/bpharm-y4-analytics';
import { BPharmY3Analytics, BPharmY3Signals } from '@/lib/analytics/bpharm-y3-analytics';
import { BPharmY2Analytics, BPharmY2Signals } from '@/lib/analytics/bpharm-y2-analytics';
import { BPharmY1Analytics, BPharmY1Signals } from '@/lib/analytics/bpharm-y1-analytics';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from './cost-calculator';
import { bpharmY4Paths, BPharmY4Path } from './path-definitions/year4-paths';
import { bpharmY3Paths, BPharmY3Path } from './path-definitions/year3-paths';
import { bpharmY2Paths, BPharmY2Path } from './path-definitions/year2-paths';
import { bpharmY1Paths, BPharmY1Path } from './path-definitions/year1-paths';
import { buildStudentProfileContext, StudentProfileContext } from './context-builder';
import { buildStudentProfileContextY3 } from './context-builder-y3';
import { buildStudentProfileContextY2 } from './context-builder-y2';
import { buildStudentProfileContextY1 } from './context-builder-y1';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  financialRealitySlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  challengesTradeoffsSlideTemplate,
  nextStepsSlideTemplate,
  mpharmVsJobSlideTemplate,
  comparisonSlideTemplate,
  type SlideType
} from './slide-templates';

// ==============================================================================
// TYPES
// ==============================================================================

export interface GeneratedSlide {
  id: number;
  type: SlideType;
  title: string;
  emoji: string;
  heading: string;
  subheading?: string;
  body: string;
  stats?: Array<{ label: string; value: string; icon: string }>;
  callout?: { type: 'warning' | 'info' | 'success'; text: string };
  model_used: 'gemini' | 'gpt4o';
  cost_usd: number;
}

export interface GeneratedPath {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  score: number;
  slides: GeneratedSlide[];
  metadata: {
    generated_at: string;
    ai_models_used: Array<{ slide: number; model: string }>;
    total_cost_usd: number;
    generation_time_ms: number;
  };
}

// ==============================================================================
// PATH SCORING
// ==============================================================================

/**
 * Score a path based on analytics signals
 */
function scorePath(
  path: BPharmY4Path,
  analytics: BPharmY4Analytics,
  signals: BPharmY4Signals
): number {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card.score]));
  
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.4;
      totalWeight += 0.4;
    } else {
      // Try direct signal access
      const signalValue = (signals as any)[`bpharm_${signalName}`] || 0;
      score += signalValue * 0.4;
      totalWeight += 0.4;
    }
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.3;
      totalWeight += 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_${signalName}`] || 0;
      score += signalValue * 0.3;
      totalWeight += 0.3;
    }
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    const card = cardMap.get(signalName);
    if (card && card > 0.5) {
      // High negative signal reduces score
      score -= (card - 0.5) * 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_${signalName}`] || 0;
      if (signalValue > 0.5) {
        score -= (signalValue - 0.5) * 0.3;
      }
    }
  }
  
  // Normalize score
  if (totalWeight > 0) {
    score = score / totalWeight;
  }
  
  // Ensure score is between 0 and 1
  return Math.max(0, Math.min(1, score));
}

/**
 * Score all paths and select top 3
 */
function selectTopPaths(
  analytics: BPharmY4Analytics,
  signals: BPharmY4Signals
): BPharmY4Path[] {
  const scoredPaths = bpharmY4Paths.map(path => ({
    path,
    score: scorePath(path, analytics, signals)
  }));
  
  // Sort by score descending
  scoredPaths.sort((a, b) => b.score - a.score);
  
  // Return top 3 paths with score > 0
  return scoredPaths
    .filter(sp => sp.score > 0)
    .slice(0, 3)
    .map(sp => sp.path);
}

// ==============================================================================
// AI MODEL SELECTION
// ==============================================================================

/**
 * Select AI model based on slide type, student profile, and YEAR
 * Year 1: Gemini-heavy (exploration, awareness, low pressure)
 * Year 2: Gemini-majority (capability testing, exposure)
 * Year 3: Mixed (direction decisions, some critical)
 * Year 4: GPT-4o-heavy (critical decisions, placement, high pressure)
 */
function selectAIModel(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  const year = context.year;
  
  // YEAR 1: Gemini-heavy (exploration, awareness, no pressure)
  if (year === 1) {
    // Only use GPT-4o for reality check (needs some honesty even in Year 1)
    if (slideType === 'reality_check') {
      return 'gpt4o';
    }
    // Everything else: Gemini (exploration-focused, low cost)
    return 'gemini';
  }
  
  // YEAR 2: Gemini-majority (capability testing, exposure)
  if (year === 2) {
    // Use GPT-4o for reality check and how_better (needs some depth)
    if (slideType === 'reality_check' || slideType === 'how_better') {
      return 'gpt4o';
    }
    // Everything else: Gemini (exploration-focused)
    return 'gemini';
  }
  
  // YEAR 3: Mixed (direction decisions, some critical)
  if (year === 3) {
    // Critical slides → GPT-4o
    const criticalSlides: SlideType[] = [
      'reality_check',
      'financial_reality',
      'challenges_tradeoffs',
      'mpharm_vs_job',
      'how_better'
    ];
    if (criticalSlides.includes(slideType)) {
      return 'gpt4o';
    }
    // High financial pressure → use GPT-4o for empathy
    if (context.financialPressure === 'high') {
      return 'gpt4o';
    }
    // Everything else: Gemini
    return 'gemini';
  }
  
  // YEAR 4: GPT-4o-heavy (critical decisions, placement, high pressure)
  if (year === 4) {
    // High financial pressure → always GPT-4o
    if (context.financialPressure === 'high') {
      return 'gpt4o';
    }
    
    // Critical slides → GPT-4o
    const criticalSlides: SlideType[] = [
      'reality_check',
      'financial_reality',
      'challenges_tradeoffs',
      'mpharm_vs_job',
      'how_better'
    ];
    
    if (criticalSlides.includes(slideType)) {
      return 'gpt4o';
    }
    
    // Even factual slides in Year 4 can benefit from GPT-4o for placement context
    // But use Gemini for pure informational slides
    if (slideType === 'what_learn' || slideType === 'career_progression') {
      return 'gemini';
    }
    
    // Default to GPT-4o for Year 4 (critical decision phase)
    return 'gpt4o';
  }
  
  // Fallback: Gemini for unknown years
  return 'gemini';
}

// ==============================================================================
// SLIDE GENERATION
// ==============================================================================

const aiGateway = new AIGateway();

/**
 * Get slide template by type
 */
function getSlideTemplate(slideType: SlideType) {
  switch (slideType) {
    case 'reality_check':
      return realityCheckSlideTemplate;
    case 'why_fits':
      return whyFitsSlideTemplate;
    case 'what_learn':
      return whatLearnSlideTemplate;
    case 'financial_reality':
      return financialRealitySlideTemplate;
    case 'career_progression':
      return careerProgressionSlideTemplate;
    case 'how_better':
      return howBetterSlideTemplate;
    case 'challenges_tradeoffs':
      return challengesTradeoffsSlideTemplate;
    case 'next_steps':
      return nextStepsSlideTemplate;
    case 'mpharm_vs_job':
      return mpharmVsJobSlideTemplate;
    case 'comparison':
      return comparisonSlideTemplate;
    default:
      throw new Error(`Unknown slide type: ${slideType}`);
  }
}

/**
 * Generate a single slide
 */
async function generateSlide(
  slideType: SlideType,
  slideIndex: number,
  path: BPharmY4Path,
  context: StudentProfileContext,
  analytics: BPharmY4Analytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context);
  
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
    isMPharmPath: path.isMPharmPath,
    alternativePaths: alternativePaths || []
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    // Pass model name explicitly for correct cost calculation
    ...(aiModel === 'gpt4o' ? { model: 'gpt-4o' } as any : { model: 'gemini-2.5-flash' } as any)
  });
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[BPharmPathGen] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BPharmPathGen] Slide generated`, {
    slideType,
    model: response.model_used,
    tokens: response.token_usage ? `${response.token_usage.input_tokens} in + ${response.token_usage.output_tokens} out` : 'unknown',
    cost_usd: cost.toFixed(6),
    time_ms: generationTime
  });
  
  // Generate stats and callout
  const stats = (template as any).generateStats?.(slideContext);
  const callout = (template as any).generateCallout?.(slideContext);
  
  // Get subheading (handle function case)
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
 * Generate all slides for a path
 */
async function generatePathSlides(
  path: BPharmY4Path,
  context: StudentProfileContext,
  analytics: BPharmY4Analytics,
  topPaths: BPharmY4Path[]
): Promise<GeneratedSlide[]> {
  // Get alternative paths for comparison slide
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: GeneratedSlide[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlide(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BPharmPathGen] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
      // Continue with other slides
    }
  }
  
  return slides;
}

// ==============================================================================
// MAIN PATH GENERATION
// ==============================================================================

/**
 * Generate all paths for a student
 */
export async function generateBPharmY4Paths(
  analytics: BPharmY4Analytics,
  signals: BPharmY4Signals,
  age: number = 20
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[BPharmPathGen] Starting path generation', {
    user_id: (analytics as any).user_id,
    year: 4
  });
  
  // Build student context
  const context = buildStudentProfileContext(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPaths(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BPharmPathGen] No paths selected, using fallback');
    // Fallback to first path
    return [];
  }
  
  logger.info('[BPharmPathGen] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BPharmPathGen] Path generated', {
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
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[BPharmPathGen] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BPharmPathGen] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

// ==============================================================================
// YEAR 3 PATH GENERATION
// ==============================================================================

/**
 * Score a Year 3 path based on analytics signals
 */
function scorePathY3(
  path: BPharmY3Path,
  analytics: BPharmY3Analytics,
  signals: BPharmY3Signals
): number {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card.score]));
  
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.4;
      totalWeight += 0.4;
    } else {
      // Try direct signal access
      const signalValue = (signals as any)[`bpharm_${signalName}`] || 0;
      score += signalValue * 0.4;
      totalWeight += 0.4;
    }
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.3;
      totalWeight += 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_${signalName}`] || 0;
      score += signalValue * 0.3;
      totalWeight += 0.3;
    }
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    const card = cardMap.get(signalName);
    if (card && card > 0.5) {
      score -= (card - 0.5) * 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_${signalName}`] || 0;
      if (signalValue > 0.5) {
        score -= (signalValue - 0.5) * 0.3;
      }
    }
  }
  
  // Normalize score
  if (totalWeight > 0) {
    score = score / totalWeight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Select top 3 Year 3 paths
 */
function selectTopPathsY3(
  analytics: BPharmY3Analytics,
  signals: BPharmY3Signals
): BPharmY3Path[] {
  const scoredPaths = bpharmY3Paths.map(path => ({
    path,
    score: scorePathY3(path, analytics, signals)
  }));
  
  scoredPaths.sort((a, b) => b.score - a.score);
  
  return scoredPaths
    .filter(sp => sp.score > 0)
    .slice(0, 3)
    .map(sp => sp.path);
}

/**
 * Generate slides for a Year 3 path
 */
async function generatePathSlidesY3(
  path: BPharmY3Path,
  context: StudentProfileContext,
  analytics: BPharmY3Analytics,
  topPaths: BPharmY3Path[]
): Promise<GeneratedSlide[]> {
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: GeneratedSlide[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlideY3(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BPharmPathGenY3] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
    }
  }
  
  return slides;
}

/**
 * Generate a single slide for Year 3
 */
async function generateSlideY3(
  slideType: SlideType,
  slideIndex: number,
  path: BPharmY3Path,
  context: StudentProfileContext,
  analytics: BPharmY3Analytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context);
  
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
    isMPharmPath: path.isMPharmPath,
    alternativePaths: alternativePaths || [],
    isInternshipFocused: path.isInternshipFocused
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    // Pass model name explicitly for correct cost calculation
    ...(aiModel === 'gpt4o' ? { model: 'gpt-4o' } as any : { model: 'gemini-2.5-flash' } as any)
  });
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[BPharmPathGenY3] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BPharmPathGenY3] Slide generated`, {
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
 * Generate all Year 3 paths for a student
 */
export async function generateBPharmY3Paths(
  analytics: BPharmY3Analytics,
  signals: BPharmY3Signals,
  age: number = 19
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[BPharmPathGenY3] Starting path generation', {
    user_id: (analytics as any).user_id,
    year: 3
  });
  
  // Build student context
  const context = buildStudentProfileContextY3(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPathsY3(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BPharmPathGenY3] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[BPharmPathGenY3] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlidesY3(path, context, analytics, topPaths);
      const pathScore = scorePathY3(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BPharmPathGenY3] Path generated', {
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
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[BPharmPathGenY3] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BPharmPathGenY3] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

// ==============================================================================
// YEAR 2 PATH GENERATION
// ==============================================================================

/**
 * Score a Year 2 path based on analytics signals
 */
function scorePathY2(
  path: BPharmY2Path,
  analytics: BPharmY2Analytics,
  signals: BPharmY2Signals
): number {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card.score]));
  
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.4;
      totalWeight += 0.4;
    } else {
      const signalValue = (signals as any)[`bpharm_y2_${signalName}`] || 0;
      score += signalValue * 0.4;
      totalWeight += 0.4;
    }
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.3;
      totalWeight += 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_y2_${signalName}`] || 0;
      score += signalValue * 0.3;
      totalWeight += 0.3;
    }
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    const card = cardMap.get(signalName);
    if (card && card > 0.5) {
      score -= (card - 0.5) * 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_y2_${signalName}`] || 0;
      if (signalValue > 0.5) {
        score -= (signalValue - 0.5) * 0.3;
      }
    }
  }
  
  // Normalize score
  if (totalWeight > 0) {
    score = score / totalWeight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Select top 3 Year 2 paths
 */
function selectTopPathsY2(
  analytics: BPharmY2Analytics,
  signals: BPharmY2Signals
): BPharmY2Path[] {
  const scoredPaths = bpharmY2Paths.map(path => ({
    path,
    score: scorePathY2(path, analytics, signals)
  }));
  
  scoredPaths.sort((a, b) => b.score - a.score);
  
  return scoredPaths
    .filter(sp => sp.score > 0)
    .slice(0, 3)
    .map(sp => sp.path);
}

/**
 * Generate slides for a Year 2 path
 */
async function generatePathSlidesY2(
  path: BPharmY2Path,
  context: StudentProfileContext,
  analytics: BPharmY2Analytics,
  topPaths: BPharmY2Path[]
): Promise<GeneratedSlide[]> {
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: GeneratedSlide[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlideY2(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BPharmPathGenY2] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
    }
  }
  
  return slides;
}

/**
 * Generate a single slide for Year 2
 */
async function generateSlideY2(
  slideType: SlideType,
  slideIndex: number,
  path: BPharmY2Path,
  context: StudentProfileContext,
  analytics: BPharmY2Analytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context);
  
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
    isExplorationFocused: path.isExplorationFocused,
    requiresProjectWork: path.requiresProjectWork
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    // Pass model name explicitly for correct cost calculation
    ...(aiModel === 'gpt4o' ? { model: 'gpt-4o' } as any : { model: 'gemini-2.5-flash' } as any)
  });
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[BPharmPathGenY2] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BPharmPathGenY2] Slide generated`, {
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
 * Generate all Year 2 paths for a student
 */
export async function generateBPharmY2Paths(
  analytics: BPharmY2Analytics,
  signals: BPharmY2Signals,
  age: number = 18
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[BPharmPathGenY2] Starting path generation', {
    user_id: (analytics as any).user_id,
    year: 2
  });
  
  // Build student context
  const context = buildStudentProfileContextY2(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPathsY2(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BPharmPathGenY2] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[BPharmPathGenY2] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlidesY2(path, context, analytics, topPaths);
      const pathScore = scorePathY2(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BPharmPathGenY2] Path generated', {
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
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[BPharmPathGenY2] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BPharmPathGenY2] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

// ==============================================================================
// YEAR 1 PATH GENERATION
// ==============================================================================

/**
 * Score a Year 1 path based on analytics signals
 */
function scorePathY1(
  path: BPharmY1Path,
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals
): number {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card.score]));
  
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.4;
      totalWeight += 0.4;
    } else {
      const signalValue = (signals as any)[`bpharm_y1_${signalName}`] || 0;
      score += signalValue * 0.4;
      totalWeight += 0.4;
    }
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    const card = cardMap.get(signalName);
    if (card) {
      score += card * 0.3;
      totalWeight += 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_y1_${signalName}`] || 0;
      score += signalValue * 0.3;
      totalWeight += 0.3;
    }
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    const card = cardMap.get(signalName);
    if (card && card > 0.5) {
      score -= (card - 0.5) * 0.3;
    } else {
      const signalValue = (signals as any)[`bpharm_y1_${signalName}`] || 0;
      if (signalValue > 0.5) {
        score -= (signalValue - 0.5) * 0.3;
      }
    }
  }
  
  // Normalize score
  if (totalWeight > 0) {
    score = score / totalWeight;
  }
  
  return Math.max(0, Math.min(1, score));
}

/**
 * Select top 3 Year 1 paths
 */
function selectTopPathsY1(
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals
): BPharmY1Path[] {
  const scoredPaths = bpharmY1Paths.map(path => ({
    path,
    score: scorePathY1(path, analytics, signals)
  }));
  
  scoredPaths.sort((a, b) => b.score - a.score);
  
  return scoredPaths
    .filter(sp => sp.score > 0)
    .slice(0, 3)
    .map(sp => sp.path);
}

/**
 * Get B.Pharm Year 1 path options only (no AI slide generation).
 * Used by path-selection page to show top 3 paths for user to choose from.
 */
export function getBPharmY1PathOptions(
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals
): Array<{ pathId: string; title: string; icon: string; gradient: string; description: string; score: number }> {
  const topPaths = selectTopPathsY1(analytics, signals);
  if (topPaths.length === 0) {
    return [];
  }
  return topPaths.map(path => ({
    pathId: path.id,
    title: path.name,
    icon: path.icon,
    gradient: path.gradient,
    description: path.description,
    score: scorePathY1(path, analytics, signals)
  }));
}

/**
 * Generate slides for a Year 1 path
 */
async function generatePathSlidesY1(
  path: BPharmY1Path,
  context: StudentProfileContext,
  analytics: BPharmY1Analytics,
  topPaths: BPharmY1Path[]
): Promise<GeneratedSlide[]> {
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: GeneratedSlide[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlideY1(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BPharmPathGenY1] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
    }
  }
  
  return slides;
}

/**
 * Generate a single slide for Year 1
 */
async function generateSlideY1(
  slideType: SlideType,
  slideIndex: number,
  path: BPharmY1Path,
  context: StudentProfileContext,
  analytics: BPharmY1Analytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context);
  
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
    isFoundationFocused: path.isFoundationFocused,
    requiresEarlyExposure: path.requiresEarlyExposure
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    // Pass model name explicitly for correct cost calculation
    ...(aiModel === 'gpt4o' ? { model: 'gpt-4o' } as any : { model: 'gemini-2.5-flash' } as any)
  });
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[BPharmPathGenY1] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BPharmPathGenY1] Slide generated`, {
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
 * Generate all Year 1 paths for a student
 */
export async function generateBPharmY1Paths(
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals,
  age: number = 17
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[BPharmPathGenY1] Starting path generation', {
    user_id: (analytics as any).user_id,
    year: 1
  });
  
  // Build student context
  const context = buildStudentProfileContextY1(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPathsY1(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BPharmPathGenY1] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[BPharmPathGenY1] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlidesY1(path, context, analytics, topPaths);
      const pathScore = scorePathY1(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BPharmPathGenY1] Path generated', {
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
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[BPharmPathGenY1] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BPharmPathGenY1] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}


