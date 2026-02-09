/**
 * COMMERCE YEAR 2 PATH GENERATOR
 * 
 * Generates personalized career paths with AI-enhanced slides
 * Uses modular slide templates and path definitions
 */

import { CommerceY2Analytics, CommerceY2Signals } from '@/lib/analytics/commerce-y2-analytics';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { AIGatewayRequest } from '@/lib/orchestration/types';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from '../bpharm/cost-calculator';
import { commerceY2Paths, CommerceY2Path } from './path-definitions/year2-paths';
import { buildStudentProfileContextY2, StudentProfileContext } from './context-builder-y2';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  financialRealitySlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  challengesTradeoffsSlideTemplate,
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
  path: CommerceY2Path,
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): number {
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    let signalValue = 0;
    
    // Check if it's a cluster match (Year 2 uses different cluster names)
    if (signalName === 'finance_accounting' || signalName === 'operations_supply_chain' || 
        signalName === 'marketing_sales' || signalName === 'consulting' || 
        signalName === 'entrepreneurship' || signalName === 'hr_organizational') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch ? clusterMatch.score : 0;
    }
    // Check if it's decision_readiness_score
    else if (signalName === 'decision_readiness_score') {
      signalValue = analytics.decision_readiness_score / 100;
    }
    // Check if it's a primary_insight match
    else if (signalName === 'decision_avoidance' || signalName === 'execution_gap' || 
             signalName === 'over_generalization' || signalName === 'comparison_paralysis' || 
             signalName === 'healthy_commitment') {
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
    
    // Check if it's a cluster match (Year 2 uses different cluster names)
    if (signalName === 'finance_accounting' || signalName === 'operations_supply_chain' || 
        signalName === 'marketing_sales' || signalName === 'consulting' || 
        signalName === 'entrepreneurship' || signalName === 'hr_organizational') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch ? clusterMatch.score : 0;
    }
    // Check if it's decision_readiness_score
    else if (signalName === 'decision_readiness_score') {
      signalValue = analytics.decision_readiness_score / 100;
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
    if (signalName === 'decision_avoidance' || signalName === 'execution_gap' || 
        signalName === 'over_generalization' || signalName === 'comparison_paralysis' || 
        signalName === 'healthy_commitment') {
      signalValue = analytics.primary_insight === signalName ? 1 : 0;
    }
    // Check if it's a cluster match (negative)
    else if (signalName === 'marketing_sales' || signalName === 'consulting' || 
             signalName === 'entrepreneurship') {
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
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): CommerceY2Path[] {
  const scoredPaths = commerceY2Paths.map(path => ({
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
 * Year 2: Mixed (50% GPT-4o, 50% Gemini) - CA reality check, decision support
 */
function selectAIModel(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  // Year 2: Mixed (decision support, CA reality check)
  // High financial pressure → always GPT-4o
  if (context.financialPressure === 'high') {
    return 'gpt4o';
  }
  
  // Critical slides → GPT-4o
  const criticalSlides: SlideType[] = [
    'reality_check',
    'financial_reality',
    'challenges_tradeoffs',
    'how_better'
  ];
  
  if (criticalSlides.includes(slideType)) {
    return 'gpt4o';
  }
  
  // Use Gemini for informational slides
  if (slideType === 'what_learn' || slideType === 'career_progression') {
    return 'gemini';
  }
  
  // Default to Gemini for Year 2 (exploration-focused)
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
  path: CommerceY2Path,
  context: StudentProfileContext,
  analytics: CommerceY2Analytics,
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
    // Commerce Year 2-specific context
    decisionReadiness: context.decisionReadiness,
    decisionReadinessBand: context.decisionReadinessBand,
    primaryInsight: context.primaryInsight,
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
    logger.error(`[CommercePathGenY2] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[CommercePathGenY2] Slide generated`, {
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
  path: CommerceY2Path,
  context: StudentProfileContext,
  analytics: CommerceY2Analytics,
  topPaths: CommerceY2Path[]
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
      logger.error(`[CommercePathGenY2] Failed to generate slide ${i + 1} for path ${path.id}`, {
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
export async function generateCommerceY2Paths(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals,
  age: number = 19
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[CommercePathGenY2] Starting path generation', {
    year: 2
  });
  
  // Build student context
  const context = buildStudentProfileContextY2(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPaths(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[CommercePathGenY2] No paths selected, using fallback');
    // Fallback to first path
    return [];
  }
  
  logger.info('[CommercePathGenY2] Selected paths', {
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
      
      logger.info('[CommercePathGenY2] Path generated', {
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
      logger.error(`[CommercePathGenY2] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const generatedPaths = await Promise.all(pathPromises);
  const validPaths = generatedPaths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[CommercePathGenY2] Path generation complete', {
    paths_generated: validPaths.length,
    total_cost_usd: totalCost.toFixed(3),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

/**
 * Get top 3 path options (without generating slides) - for selection page
 */
export function getCommerceY2PathOptions(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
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
export async function generateSingleCommerceY2Path(
  pathId: string,
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals,
  age: number = 19
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  logger.info('[CommercePathGenY2] Generating single path', {
    path_id: pathId,
    year: 2
  });
  
  // Build student context
  const context = buildStudentProfileContextY2(analytics, signals, age);
  
  // Get all top paths for context
  const topPaths = selectTopPaths(analytics, signals);
  
  // Find the selected path
  const selectedPath = commerceY2Paths.find(p => p.id === pathId);
  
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
        logger.error(`[CommercePathGenY2] Failed to generate slide ${index + 1}`, {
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
  
  logger.info('[CommercePathGenY2] Single path generated', {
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


