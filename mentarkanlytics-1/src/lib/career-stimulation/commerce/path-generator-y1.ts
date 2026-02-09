/**
 * COMMERCE YEAR 1 PATH GENERATOR
 * 
 * Generates personalized career paths with AI-enhanced slides
 * Uses modular slide templates and path definitions
 */

import { CommerceY1Analytics, CommerceY1Signals } from '@/lib/analytics/commerce-y1-analytics';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { AIGatewayRequest } from '@/lib/orchestration/types';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from '../bpharm/cost-calculator';
import { commerceY1Paths, CommerceY1Path } from './path-definitions/year1-paths';
import { buildStudentProfileContextY1, StudentProfileContext } from './context-builder-y1';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  nextStepsSlideTemplate,
  type SlideType
} from '../bpharm/slide-templates';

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
  path: CommerceY1Path,
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): number {
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    let signalValue = 0;
    
    // Check if it's a cluster match (Year 1 uses same cluster names as Year 3)
    if (signalName === 'finance_accounting' || signalName === 'operations_support' || 
        signalName === 'sales_growth' || signalName === 'analytics_data' || 
        signalName === 'entrepreneurial' || signalName === 'safe_corporate') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch ? clusterMatch.score : 0;
    }
    // Check if it's a primary_insight match
    else if (signalName === 'orientation_gap' || signalName === 'confidence_instability' || 
             signalName === 'motivation_fragility' || signalName === 'passive_drift' || 
             signalName === 'healthy_early_stage') {
      signalValue = analytics.primary_insight === signalName ? 1 : 0;
    }
    // Otherwise, try to get from indices
    else {
      const indexKey = signalName as keyof typeof analytics.indices;
      if (indexKey in analytics.indices) {
        signalValue = analytics.indices[indexKey];
      }
    }
    
    score += signalValue * 0.4;
    totalWeight += 0.4;
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    let signalValue = 0;
    
    // Check if it's a cluster match
    if (signalName === 'finance_accounting' || signalName === 'operations_support' || 
        signalName === 'sales_growth' || signalName === 'analytics_data' || 
        signalName === 'entrepreneurial' || signalName === 'safe_corporate') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch ? clusterMatch.score : 0;
    }
    // Otherwise, try to get from indices
    else {
      const indexKey = signalName as keyof typeof analytics.indices;
      if (indexKey in analytics.indices) {
        signalValue = analytics.indices[indexKey];
      }
    }
    
    score += signalValue * 0.3;
    totalWeight += 0.3;
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    let signalValue = 0;
    
    // Check if it's a primary_insight match
    if (signalName === 'orientation_gap' || signalName === 'confidence_instability' || 
        signalName === 'motivation_fragility' || signalName === 'passive_drift' || 
        signalName === 'healthy_early_stage') {
      signalValue = analytics.primary_insight === signalName ? 1 : 0;
    }
    // Check if it's a cluster match (negative)
    else if (signalName === 'sales_growth' || signalName === 'analytics_data' || 
             signalName === 'entrepreneurial') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch && clusterMatch.score > 0.6 ? 1 : 0;
    }
    // Check if it's a risk_appetite (high risk appetite is negative for some paths)
    else if (signalName === 'risk_appetite') {
      signalValue = analytics.indices.risk_appetite > 0.7 ? 1 : 0;
    }
    // Check if it's directional_clarity (high clarity is negative for exploration paths)
    else if (signalName === 'directional_clarity') {
      signalValue = analytics.indices.directional_clarity > 0.7 ? 1 : 0;
    }
    // Otherwise, try to get from indices
    else {
      const indexKey = signalName as keyof typeof analytics.indices;
      if (indexKey in analytics.indices) {
        signalValue = analytics.indices[indexKey];
      }
    }
    
    if (signalValue > 0.5) {
      score -= (signalValue - 0.5) * 0.3;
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
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): CommerceY1Path[] {
  const scoredPaths = commerceY1Paths.map(path => ({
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
 * Select AI model based on slide type and student profile
 * Year 1: Gemini-heavy (90% Gemini, 10% GPT-4o) - exploration, awareness, low pressure
 */
function selectAIModel(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  // Year 1: Gemini-heavy (exploration, awareness, no pressure)
  // Only use GPT-4o for reality check (needs some honesty even in Year 1)
  if (slideType === 'reality_check') {
    return 'gpt4o';
  }
  
  // Everything else: Gemini (exploration-focused, low cost)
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
 * Generate a single slide
 */
async function generateSlide(
  slideType: SlideType,
  slideIndex: number,
  path: CommerceY1Path,
  context: StudentProfileContext,
  analytics: CommerceY1Analytics,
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
    analyticsSignals: context.analyticsSignals,
    pathDescription: path.description,
    financialReadiness: context.financialReadiness,
    incomeUrgency: context.incomeUrgency,
    familySupport: context.familySupport,
    isCAPath: path.isCAPath,
    alternativePaths: alternativePaths || [],
    // Commerce Year 1-specific context
    orientationSnapshot: context.orientationSnapshot,
    primaryInsight: context.primaryInsight,
    keyTension: context.keyTension,
    confidenceScore: context.confidenceScore,
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const aiRequest: AIGatewayRequest & { model?: string } = {
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    // Pass model name explicitly for correct cost calculation
    model: aiModel === 'gpt4o' ? 'gpt-4o' : 'gemini-2.5-flash'
  };
  const response = await aiGateway.callAI(aiRequest);
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[CommercePathGenY1] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[CommercePathGenY1] Slide generated`, {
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
  path: CommerceY1Path,
  context: StudentProfileContext,
  analytics: CommerceY1Analytics,
  topPaths: CommerceY1Path[]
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
      logger.error(`[CommercePathGenY1] Failed to generate slide ${i + 1} for path ${path.id}`, {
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
export async function generateCommerceY1Paths(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals,
  age: number = 18
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[CommercePathGenY1] Starting path generation', {
    year: 1
  });
  
  // Build student context
  const context = buildStudentProfileContextY1(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPaths(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[CommercePathGenY1] No paths selected, using fallback');
    // Fallback to first path
    return [];
  }
  
  logger.info('[CommercePathGenY1] Selected paths', {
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
      
      logger.info('[CommercePathGenY1] Path generated', {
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
      logger.error(`[CommercePathGenY1] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const generatedPaths = await Promise.all(pathPromises);
  const validPaths = generatedPaths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[CommercePathGenY1] Path generation complete', {
    paths_generated: validPaths.length,
    total_cost_usd: totalCost.toFixed(3),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

/**
 * Get top 3 path options (without generating slides) - for selection page
 */
export function getCommerceY1PathOptions(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): any[] {
  const topPaths = selectTopPaths(analytics, signals);
  
  return topPaths.map(path => ({
    pathId: path.id,
    title: path.name,
    icon: path.icon,
    gradient: path.gradient,
    description: path.description,
    score: scorePath(path, analytics, signals),
  }));
}

/**
 * Generate a single selected path with slides
 */
export async function generateSingleCommerceY1Path(
  pathId: string,
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals,
  age: number = 18
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  logger.info('[CommercePathGenY1] Generating single path', {
    path_id: pathId,
    year: 1
  });
  
  // Build student context
  const context = buildStudentProfileContextY1(analytics, signals, age);
  
  // Get all top paths for context
  const topPaths = selectTopPaths(analytics, signals);
  
  // Find the selected path
  const selectedPath = commerceY1Paths.find(p => p.id === pathId);
  
  if (!selectedPath) {
    throw new Error(`Path not found: ${pathId}`);
  }
  
  // Generate slides in parallel
  const slides = await Promise.all(
    selectedPath.slideSequence.map(async (slideType, index) => {
      const alternativePaths = topPaths
        .filter(p => p.id !== selectedPath.id)
        .map(p => p.name)
        .slice(0, 2);
      
      try {
        return await generateSlide(
          slideType,
          index,
          selectedPath,
          context,
          analytics,
          alternativePaths
        );
      } catch (error) {
        logger.error(`[CommercePathGenY1] Failed to generate slide ${index + 1}`, {
          error: (error as Error).message,
          slideType
        });
        throw error;
      }
    })
  );
  
  const pathScore = scorePath(selectedPath, analytics, signals);
  const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
  const modelsUsed = slides.map(slide => ({
    slide: slide.id,
    model: slide.model_used
  }));
  
  const pathGenerationTime = Date.now() - startTime;
  
  logger.info('[CommercePathGenY1] Single path generated', {
    path_id: pathId,
    slides_count: slides.length,
    cost_usd: totalCost.toFixed(3),
    time_ms: pathGenerationTime
  });
  
  return {
    pathId: selectedPath.id,
    title: selectedPath.name,
    icon: selectedPath.icon,
    gradient: selectedPath.gradient,
    description: selectedPath.description,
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



