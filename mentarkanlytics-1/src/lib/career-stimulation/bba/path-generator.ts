/**
 * BBA YEAR 2 & 3 PATH GENERATOR
 * 
 * Generates personalized career paths with AI-enhanced slides
 * Uses modular slide templates and path definitions
 * Reuses BPharm slide templates and cost calculator
 */

import { BBAY3Analytics, BBAY3Signals } from '@/lib/analytics/bba-y3-analytics';
import { BBAY2Analytics, BBAY2Signals } from '@/lib/analytics/bba-y2-analytics';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { bbaY3Paths, BBAY3Path } from './path-definitions/year3-paths';
import { bbaY2Paths, BBAY2Path } from './path-definitions/year2-paths';
import { bbaY1Paths, BBAY1Path } from './path-definitions/year1-paths';
import { buildStudentProfileContextBBAY3 } from './context-builder-y3';
import { buildStudentProfileContextBBAY2 } from './context-builder-y2';
import { buildStudentProfileContextBBAY1 } from './context-builder-y1';
import { StudentProfileContext } from '../bpharm/context-builder';
import { calculateCostFromResponse } from '../bpharm/cost-calculator';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  financialRealitySlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  challengesTradeoffsSlideTemplate,
  nextStepsSlideTemplate,
  type SlideType,
  type SlideTemplate
} from '../bpharm/slide-templates';

// Re-export types for convenience
export type { GeneratedSlide, GeneratedPath } from '../bpharm/path-generator';

const aiGateway = new AIGateway();

// ==============================================================================
// PATH SCORING
// ==============================================================================

/**
 * Score a BBA Year 3 path based on analytics signals
 */
function scorePathBBAY3(
  path: BBAY3Path,
  analytics: BBAY3Analytics,
  signals: BBAY3Signals
): number {
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    let signalValue = 0;
    
    // Check if it's a cluster ID
    const cluster = analytics.career_clusters.find(c => c.cluster_id === signalName);
    if (cluster) {
      signalValue = cluster.fit_score;
    }
    // Check if it's an index
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    // Check if it's in access_reality
    else if (signalName.startsWith('access_reality.')) {
      const key = signalName.replace('access_reality.', '') as keyof typeof analytics.access_reality;
      const value = analytics.access_reality[key];
      // Convert to number
      if (value === 'high' || value === 'strong') signalValue = 0.8;
      else if (value === 'moderate') signalValue = 0.5;
      else if (value === 'low' || value === 'weak' || value === 'none') signalValue = 0.2;
      else signalValue = 0.5;
    }
    // Check if it's a subject interest
    else if (analytics.subject_interests.includes(signalName as any)) {
      signalValue = 0.7;
    }
    // Check if it's in strengths
    else if (analytics.strengths.some(s => s.name === signalName || s.career_relevance.includes(signalName))) {
      signalValue = 0.7;
    }
    // Check MBA dependence risk
    else if (signalName === 'mba_dependence_risk') {
      // For MBA path: low dependence is good (strategic)
      // For other paths: low dependence is good (not escaping)
      if (path.isMBAPath) {
        signalValue = 1 - (analytics.mba_dependence_risk.score / 100); // Low dependence = high score
      } else {
        signalValue = 1 - (analytics.mba_dependence_risk.score / 100); // Low dependence = high score
      }
    }
    
    score += signalValue * 0.4;
    totalWeight += 0.4;
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    let signalValue = 0;
    
    // Same logic as primary
    const cluster = analytics.career_clusters.find(c => c.cluster_id === signalName);
    if (cluster) {
      signalValue = cluster.fit_score;
    }
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    else if (signalName.startsWith('access_reality.')) {
      const key = signalName.replace('access_reality.', '') as keyof typeof analytics.access_reality;
      const value = analytics.access_reality[key];
      if (value === 'high' || value === 'strong') signalValue = 0.8;
      else if (value === 'moderate') signalValue = 0.5;
      else signalValue = 0.2;
    }
    else if (analytics.subject_interests.includes(signalName as any)) {
      signalValue = 0.7;
    }
    else if (analytics.strengths.some(s => s.name === signalName || s.career_relevance.includes(signalName))) {
      signalValue = 0.7;
    }
    
    score += signalValue * 0.3;
    totalWeight += 0.3;
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    let signalValue = 0;
    
    // Same logic
    const cluster = analytics.career_clusters.find(c => c.cluster_id === signalName);
    if (cluster) {
      signalValue = cluster.fit_score;
    }
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    else if (signalName === 'mba_dependence_risk') {
      signalValue = analytics.mba_dependence_risk.score / 100;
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
 * Select top 3 BBA Year 3 paths
 */
function selectTopPathsBBAY3(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals
): BBAY3Path[] {
  const scoredPaths = bbaY3Paths.map(path => ({
    path,
    score: scorePathBBAY3(path, analytics, signals)
  }));
  
  scoredPaths.sort((a, b) => b.score - a.score);
  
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
 * Year 3: Mixed (70% GPT-4o, 30% Gemini) - critical decisions
 */
function selectAIModelBBAY3(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  // High financial pressure → use GPT-4o for empathy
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
  
  // Factual/structured slides → Gemini
  return 'gemini';
}

// ==============================================================================
// SLIDE GENERATION
// ==============================================================================

/**
 * Get slide template by type
 */
function getSlideTemplate(slideType: SlideType): SlideTemplate {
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
 * Generate a single slide for BBA Year 3
 */
async function generateSlideBBAY3(
  slideType: SlideType,
  slideIndex: number,
  path: BBAY3Path,
  context: StudentProfileContext,
  analytics: BBAY3Analytics,
  alternativePaths?: string[]
): Promise<any> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModelBBAY3(slideType, context);
  
  // Build context for this specific slide. Ensure insightCards is always an array
  const insightCards = (context.insightCards && Array.isArray(context.insightCards)) 
    ? context.insightCards 
    : [];

  // Extract profile data from context (if available)
  const profileName = (context as any).profileName;
  const profileGender = (context as any).profileGender;
  const profileLocation = (context as any).profileLocation;
  const profileCollege = (context as any).profileCollege;

  let slideContext: any = {
    pathName: path.name,
    year: context.year,
    studentProfile: context.studentProfile,
    financialPressure: context.financialPressure,
    executionReliability: context.executionReliability,
    topClusters: context.topClusters,
    age: context.age,
    insightCards,
    topStrengths: context.topStrengths,
    topWeaknesses: context.topWeaknesses,
    analyticsSignals: context.analyticsSignals,
    pathDescription: path.description,
    financialReadiness: context.financialReadiness,
    incomeUrgency: context.incomeUrgency,
    familySupport: context.familySupport,
    alternativePaths: alternativePaths || [],
    isMBAPath: path.isMBAPath,
    salaryRange: path.salaryRange,
    // Profile data for personalization
    studentName: profileName,
    studentGender: profileGender,
    studentLocation: profileLocation,
    studentCollege: profileCollege,
    // BBA Year 3 specific
    mbaDependenceRisk: analytics.mba_dependence_risk,
    accessReality: analytics.access_reality,
    cityLeverage: analytics.city_leverage,
    careerClusters: analytics.career_clusters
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
    logger.error(`[BBAPathGenY3] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BBAPathGenY3] Slide generated`, {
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
 * Generate slides for a BBA Year 3 path
 */
async function generatePathSlidesBBAY3(
  path: BBAY3Path,
  context: StudentProfileContext,
  analytics: BBAY3Analytics,
  topPaths: BBAY3Path[]
): Promise<any[]> {
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: any[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlideBBAY3(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BBAPathGenY3] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
    }
  }
  
  return slides;
}

/**
 * Generate all BBA Year 3 paths for a student
 */
export async function generateBBAY3Paths(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals,
  age: number = 20,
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
  
  logger.info('[BBAPathGenY3] Starting path generation', {
    year: 3
  });
  
  // Build student context with profile data
  const context = buildStudentProfileContextBBAY3(analytics, signals, age, profile);
  
  // Select top 3 paths
  const topPaths = selectTopPathsBBAY3(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BBAPathGenY3] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[BBAPathGenY3] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlidesBBAY3(path, context, analytics, topPaths);
      const pathScore = scorePathBBAY3(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BBAPathGenY3] Path generated', {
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
      logger.error(`[BBAPathGenY3] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is any => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BBAPathGenY3] All paths generated', {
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
 * Score a BBA Year 2 path based on analytics signals
 */
function scorePathBBAY2(
  path: BBAY2Path,
  analytics: BBAY2Analytics,
  signals: BBAY2Signals
): number {
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    let signalValue = 0;
    
    // Check if it's a career intention
    if (analytics.career_intentions.includes(signalName as any)) {
      signalValue = 0.8;
    }
    // Check if it's an index
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    // Check job readiness
    else if (signalName === 'job_readiness.overall_score') {
      signalValue = analytics.job_readiness.overall_score / 100;
    }
    // Check if it's a skill
    else if (analytics.current_skills.includes(signalName as any)) {
      signalValue = 0.7;
    }
    
    score += signalValue * 0.4;
    totalWeight += 0.4;
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    let signalValue = 0;
    
    if (analytics.career_intentions.includes(signalName as any)) {
      signalValue = 0.8;
    }
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    else if (signalName === 'job_readiness.overall_score') {
      signalValue = analytics.job_readiness.overall_score / 100;
    }
    else if (analytics.current_skills.includes(signalName as any)) {
      signalValue = 0.7;
    }
    else if (signalName === 'positioning_momentum') {
      signalValue = analytics.positioning_momentum === 'compounding' ? 0.8 : 
                    analytics.positioning_momentum === 'neutral' ? 0.5 : 0.2;
    }
    else if (signalName === 'exposure_gap') {
      signalValue = analytics.exposure_gap === 'ahead' ? 0.8 :
                    analytics.exposure_gap === 'on_track' ? 0.5 : 0.2;
    }
    else if (signalName === 'initiative_pattern') {
      signalValue = analytics.initiative_pattern === 'self_driven' ? 0.8 :
                    analytics.initiative_pattern === 'mixed' ? 0.5 : 0.2;
    }
    
    score += signalValue * 0.3;
    totalWeight += 0.3;
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    let signalValue = 0;
    
    if (analytics.career_intentions.includes(signalName as any)) {
      signalValue = 0.8;
    }
    else if (signalName in analytics.indices) {
      signalValue = (analytics.indices as any)[signalName];
    }
    else if (signalName === 'job_readiness.overall_score') {
      signalValue = analytics.job_readiness.overall_score / 100;
    }
    else if (signalName === 'exposure_gap') {
      signalValue = analytics.exposure_gap === 'lagging' ? 0.8 : 0.2;
    }
    else if (signalName === 'career_path_clarity.band') {
      signalValue = analytics.career_path_clarity.band === 'clear' ? 0.8 : 0.2;
    }
    else if (signalName === 'positioning_momentum') {
      signalValue = analytics.positioning_momentum === 'compounding' ? 0.8 : 0.2;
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
 * Select top 3 BBA Year 2 paths
 */
function selectTopPathsBBAY2(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals
): BBAY2Path[] {
  const scoredPaths = bbaY2Paths.map(path => ({
    path,
    score: scorePathBBAY2(path, analytics, signals)
  }));
  
  scoredPaths.sort((a, b) => b.score - a.score);
  
  return scoredPaths
    .filter(sp => sp.score > 0)
    .slice(0, 3)
    .map(sp => sp.path);
}

/**
 * Select AI model based on slide type and student profile
 * Year 2: Mixed (60% Gemini, 40% GPT-4o) - capability testing
 */
function selectAIModelBBAY2(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  // High financial pressure → use GPT-4o for empathy
  if (context.financialPressure === 'high') {
    return 'gpt4o';
  }
  
  // Critical slides → GPT-4o
  const criticalSlides: SlideType[] = [
    'reality_check',
    'challenges_tradeoffs',
    'how_better'
  ];
  
  if (criticalSlides.includes(slideType)) {
    return 'gpt4o';
  }
  
  // Factual/structured slides → Gemini
  return 'gemini';
}

/**
 * Generate a single slide for BBA Year 2
 */
async function generateSlideBBAY2(
  slideType: SlideType,
  slideIndex: number,
  path: BBAY2Path,
  context: StudentProfileContext,
  analytics: BBAY2Analytics,
  alternativePaths?: string[]
): Promise<any> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModelBBAY2(slideType, context);
  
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
    // Profile data for personalization
    studentName: (context as any).profileName,
    studentGender: (context as any).profileGender,
    studentLocation: (context as any).profileLocation,
    studentCollege: (context as any).profileCollege,
    isInternshipPath: path.isInternshipPath,
    isMBAPrep: path.isMBAPrep,
    // BBA Year 2 specific
    careerIntentions: analytics.career_intentions,
    currentSkills: analytics.current_skills,
    jobReadiness: analytics.job_readiness,
    skillGaps: analytics.skill_gaps,
    positioningMomentum: analytics.positioning_momentum,
    exposureGap: analytics.exposure_gap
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
    logger.error(`[BBAPathGenY2] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[BBAPathGenY2] Slide generated`, {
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
 * Generate slides for a BBA Year 2 path
 */
async function generatePathSlidesBBAY2(
  path: BBAY2Path,
  context: StudentProfileContext,
  analytics: BBAY2Analytics,
  topPaths: BBAY2Path[]
): Promise<any[]> {
  const alternativePaths = topPaths
    .filter(p => p.id !== path.id)
    .map(p => p.name)
    .slice(0, 2);
  
  const slides: any[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    
    try {
      const slide = await generateSlideBBAY2(
        slideType,
        i,
        path,
        context,
        analytics,
        alternativePaths
      );
      slides.push(slide);
    } catch (error) {
      logger.error(`[BBAPathGenY2] Failed to generate slide ${i + 1} for path ${path.id}`, {
        error: (error as Error).message,
        slideType
      });
    }
  }
  
  return slides;
}

/**
 * Generate all BBA Year 2 paths for a student
 */
export async function generateBBAY2Paths(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals,
  age: number = 19,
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
  
  logger.info('[BBAPathGenY2] Starting path generation', {
    year: 2
  });
  
  // Build student context with profile data
  const context = buildStudentProfileContextBBAY2(analytics, signals, age, profile);
  
  // Select top 3 paths
  const topPaths = selectTopPathsBBAY2(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[BBAPathGenY2] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[BBAPathGenY2] Selected paths', {
    paths: topPaths.map(p => p.id),
    count: topPaths.length
  });
  
  // Generate paths in parallel
  const pathPromises = topPaths.map(async (path) => {
    const pathStartTime = Date.now();
    
    try {
      const slides = await generatePathSlidesBBAY2(path, context, analytics, topPaths);
      const pathScore = scorePathBBAY2(path, analytics, signals);
      
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
      const pathGenerationTime = Date.now() - pathStartTime;
      
      logger.info('[BBAPathGenY2] Path generated', {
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
      logger.error(`[BBAPathGenY2] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is any => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[BBAPathGenY2] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

/**
 * Get top 3 path options (without generating slides) - for selection page
 */
export function getBBAY2PathOptions(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals
): any[] {
  const topPaths = selectTopPathsBBAY2(analytics, signals);
  
  return topPaths.map(path => ({
    pathId: path.id,
    title: path.name,
    icon: path.icon,
    gradient: path.gradient,
    description: path.description,
    score: scorePathBBAY2(path, analytics, signals),
  }));
}

/**
 * Generate a single selected path with slides
 */
export async function generateSingleBBAY2Path(
  pathId: string,
  analytics: BBAY2Analytics,
  signals: BBAY2Signals,
  age: number = 19,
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
  
  logger.info('[BBAPathGenY2] Generating single path', {
    path_id: pathId,
    year: 2
  });
  
  // Build student context with profile data
  const context = buildStudentProfileContextBBAY2(analytics, signals, age, profile);
  
  // Get all top paths for context
  const topPaths = selectTopPathsBBAY2(analytics, signals);
  
  // Find the selected path
  const selectedPath = bbaY2Paths.find(p => p.id === pathId);
  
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
        return await generateSlideBBAY2(
          slideType,
          index,
          selectedPath,
          context,
          analytics,
          alternativePaths
        );
      } catch (error) {
        logger.error(`[BBAPathGenY2] Failed to generate slide ${index + 1}`, {
          error: (error as Error).message,
          slideType
        });
        throw error;
      }
    })
  );
  
  const pathScore = scorePathBBAY2(selectedPath, analytics, signals);
  const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
  const modelsUsed = slides.map(slide => ({
    slide: slide.id,
    model: slide.model_used
  }));
  
  const pathGenerationTime = Date.now() - startTime;
  
  logger.info('[BBAPathGenY2] Single path generated', {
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

/**
 * Get top 3 path options (without generating slides) - for selection page
 */
export function getBBAY3PathOptions(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals
): any[] {
  const topPaths = selectTopPathsBBAY3(analytics, signals);
  
  return topPaths.map(path => ({
    pathId: path.id,
    title: path.name,
    icon: path.icon,
    gradient: path.gradient,
    description: path.description,
    score: scorePathBBAY3(path, analytics, signals),
  }));
}

/**
 * Generate a single selected path with slides
 */
export async function generateSingleBBAY3Path(
  pathId: string,
  analytics: BBAY3Analytics,
  signals: BBAY3Signals,
  age: number = 20,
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
  
  logger.info('[BBAPathGenY3] Generating single path', {
    path_id: pathId,
    year: 3
  });
  
  // Build student context with profile data
  const context = buildStudentProfileContextBBAY3(analytics, signals, age, profile);
  
  // Get all top paths for context
  const topPaths = selectTopPathsBBAY3(analytics, signals);
  
  // Find the selected path
  const selectedPath = bbaY3Paths.find(p => p.id === pathId);
  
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
        return await generateSlideBBAY3(
          slideType,
          index,
          selectedPath,
          context,
          analytics,
          alternativePaths
        );
      } catch (error) {
        logger.error(`[BBAPathGenY3] Failed to generate slide ${index + 1}`, {
          error: (error as Error).message,
          slideType
        });
        throw error;
      }
    })
  );
  
  const pathScore = scorePathBBAY3(selectedPath, analytics, signals);
  const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
  const modelsUsed = slides.map(slide => ({
    slide: slide.id,
    model: slide.model_used
  }));
  
  const pathGenerationTime = Date.now() - startTime;
  
  logger.info('[BBAPathGenY3] Single path generated', {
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


