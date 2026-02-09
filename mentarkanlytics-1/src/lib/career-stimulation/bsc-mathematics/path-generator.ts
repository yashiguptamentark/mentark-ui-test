/**
 * B.Sc Mathematics Path Generator
 * Enhanced with: Parallel execution, State container, Consensus mechanism
 */

import { BScMathAnalytics, BScMathSignals } from './analytics-builder';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from '../bsc/cost-calculator';
import { bscMathY1Paths, BScMathY1Path } from './path-definitions/year1-paths';
import { bscMathY2Paths, BScMathY2Path } from './path-definitions/year2-paths';
import { bscMathY3Paths, BScMathY3Path } from './path-definitions/year3-paths';
import { buildStudentProfileContextY1 } from './context-builder-y1';
import { buildStudentProfileContextY2 } from './context-builder-y2';
import { buildStudentProfileContextY3 } from './context-builder-y3';
import {
  realityCheckSlideTemplate, whyFitsSlideTemplate, whatLearnSlideTemplate,
  financialRealitySlideTemplate, careerProgressionSlideTemplate, howBetterSlideTemplate,
  challengesTradeoffsSlideTemplate, nextStepsSlideTemplate, mastersVsJobSlideTemplate,
  comparisonSlideTemplate, type SlideType
} from '../bsc/slide-templates';
import { executeParallel, type ParallelTask } from '@/lib/ai/parallelExecution';
import { getSimulationState, saveSimulationState, createInitialState, updateStateWithChoice } from '@/lib/ai/stateContainer';
import { SlideBodySchema } from '@/lib/ai/schemas/simulation-schemas';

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

type BScMathPath = BScMathY1Path | BScMathY2Path | BScMathY3Path;

function scorePath(path: BScMathPath, analytics: BScMathAnalytics, signals: BScMathSignals): number {
  let score = 0;
  let totalWeight = 0;
  for (const signalName of path.scoringSignals.primary) {
    const signalValue = signals[signalName] || 0;
    score += signalValue * 0.4;
    totalWeight += 0.4;
  }
  for (const signalName of path.scoringSignals.secondary) {
    const signalValue = signals[signalName] || 0;
    score += signalValue * 0.3;
    totalWeight += 0.3;
  }
  for (const signalName of path.scoringSignals.negative) {
    const signalValue = signals[signalName] || 0;
    if (signalValue > 0.5) {
      score -= (signalValue - 0.5) * 0.3;
    }
  }
  if (totalWeight > 0) score = score / totalWeight;
  return Math.max(0, Math.min(1, score));
}

function selectTopPaths(analytics: BScMathAnalytics, signals: BScMathSignals, year: 1 | 2 | 3): BScMathPath[] {
  const paths = year === 1 ? bscMathY1Paths : year === 2 ? bscMathY2Paths : bscMathY3Paths;
  const scoredPaths = paths.map(path => ({ path, score: scorePath(path, analytics, signals) }));
  scoredPaths.sort((a, b) => b.score - a.score);
  return scoredPaths.filter(sp => sp.score > 0).slice(0, 3).map(sp => sp.path);
}

/**
 * Select AI models for slide generation
 * Returns array of models for parallel execution
 */
function selectAIModels(slideType: SlideType, year: number): Array<{provider: 'openai' | 'gemini', model: string}> {
  const criticalSlides: SlideType[] = ['reality_check', 'financial_reality', 'how_better', 'challenges_tradeoffs'];
  const isCritical = criticalSlides.includes(slideType);
  
  if (year === 1) {
    if (isCritical) {
      // Critical slides: parallel with gpt-4o + gemini-2.5-pro
      return [
        { provider: 'openai', model: 'gpt-4o' },
        { provider: 'gemini', model: 'gemini-2.5-pro' },
      ];
    }
    // Factual slides: parallel with gemini-2.5-flash + gpt-4o-mini
    return [
      { provider: 'gemini', model: 'gemini-2.5-flash' },
      { provider: 'openai', model: 'gpt-4o-mini' },
    ];
  }
  
  if (year === 2) {
    if (isCritical) {
      // Critical slides: parallel with consensus
      return [
        { provider: 'openai', model: 'gpt-4o' },
        { provider: 'gemini', model: 'gemini-2.5-pro' },
      ];
    }
    // Factual slides: parallel race
    return [
      { provider: 'gemini', model: 'gemini-2.5-flash' },
      { provider: 'openai', model: 'gpt-4o-mini' },
    ];
  }
  
  if (year === 3) {
    // Year 3: Always parallel, consensus for critical
    if (isCritical) {
      return [
        { provider: 'openai', model: 'gpt-4o' },
        { provider: 'gemini', model: 'gemini-2.5-pro' },
      ];
    }
    return [
      { provider: 'gemini', model: 'gemini-2.5-flash' },
      { provider: 'openai', model: 'gpt-4o-mini' },
    ];
  }
  
  return [{ provider: 'gemini', model: 'gemini-2.5-flash' }];
}

const aiGateway = new AIGateway();

function getSlideTemplate(slideType: SlideType) {
  switch (slideType) {
    case 'reality_check': return realityCheckSlideTemplate;
    case 'why_fits': return whyFitsSlideTemplate;
    case 'what_learn': return whatLearnSlideTemplate;
    case 'financial_reality': return financialRealitySlideTemplate;
    case 'career_progression': return careerProgressionSlideTemplate;
    case 'how_better': return howBetterSlideTemplate;
    case 'challenges_tradeoffs': return challengesTradeoffsSlideTemplate;
    case 'next_steps': return nextStepsSlideTemplate;
    case 'masters_vs_job': return mastersVsJobSlideTemplate;
    case 'comparison': return comparisonSlideTemplate;
    default: throw new Error(`Unknown slide type: ${slideType}`);
  }
}

async function generateSlide(
  slideType: SlideType,
  slideIndex: number,
  path: BScMathPath,
  context: any,
  analytics: BScMathAnalytics,
  alternativePaths?: string[],
  userId?: string
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const models = selectAIModels(slideType, context.year);
  const criticalSlides: SlideType[] = ['reality_check', 'financial_reality', 'how_better', 'challenges_tradeoffs'];
  const isCritical = criticalSlides.includes(slideType);
  
  // Load state if userId provided
  let state = null;
  if (userId) {
    state = await getSimulationState(userId);
    if (!state) {
      state = createInitialState(userId, 'mathematics', context.year, analytics);
      await saveSimulationState(userId, state);
    }
  }
  
  const slideContext: any = {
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
    isMastersPath: (path as BScMathY3Path).isMastersPath,
    mastersType: (path as BScMathY3Path).mastersType,
    degreeType: 'mathematics',
    alternativePaths: alternativePaths || [],
    otherPaths: alternativePaths || [],
    // Include state for continuity
    previousChoices: state?.previous_choices || [],
    emotionalState: state?.emotional_state || 'neutral',
  };
  
  // Math injection: Add calculated data as immutable facts
  const calculatedData = {
    pathScore: scorePath(path, analytics, context.analyticsSignals),
    financialReadiness: context.financialReadiness,
    incomeUrgency: context.incomeUrgency,
  };
  
  const basePrompt = template.buildPrompt(slideContext);
  const prompt = `${basePrompt}

**CRITICAL: Math Injection - DO NOT RECALCULATE**
The following data has been CALCULATED in the backend. You are FORBIDDEN from recalculating any numbers.
You must ONLY explain what these numbers mean:

Calculated Data (IMMUTABLE FACTS):
${JSON.stringify(calculatedData, null, 2)}`;
  
  // Parallel execution
  const tasks: Array<ParallelTask<{content: string, model_used: string, token_usage?: any}>> = models.map(model => ({
    name: `${model.provider}-${model.model}`,
    execute: async () => {
      const response = await aiGateway.callAI({
        prompt,
        role: 'narrative',
        provider: model.provider,
        model: model.model,
      });
      
      if (!response.success || !response.content) {
        throw new Error(`Failed: ${response.error}`);
      }
      
      return {
        content: response.content,
        model_used: response.model_used || model.model,
        token_usage: response.token_usage,
      };
    },
  }));
  
  // Use consensus for critical slides, race for others
  const strategy = isCritical ? 'consensus' : 'race';
  const result = await executeParallel(tasks, strategy);
  
  if (!result.success || !result.data) {
    throw new Error(`Failed to generate slide: ${result.errors?.map(e => e.error).join(', ')}`);
  }
  
  // Validate body content
  const bodyValidation = SlideBodySchema.safeParse(result.data.content);
  if (!bodyValidation.success) {
    logger.warn(`[BScMathPathGen] Slide body validation failed, using content anyway`, {
      slideType,
      length: result.data.content.length,
    });
  }
  
  // Update state
  if (userId && state) {
    await updateStateWithChoice(userId, path.id, slideType);
  }
  
  const cost = calculateCostFromResponse(result.data.model_used, result.data.token_usage);
  const stats = (template as any).generateStats?.(slideContext);
  const callout = (template as any).generateCallout?.(slideContext);
  const subheading = typeof template.subheading === 'function' ? template.subheading(slideContext) : template.subheading;
  
  // Determine which model was used (for metadata)
  const modelUsed = result.data.model_used.includes('gpt') ? 'gpt4o' : 'gemini';
  
  return {
    id: slideIndex + 1,
    type: slideType,
    title: template.heading,
    emoji: template.emoji,
    heading: template.heading,
    subheading,
    body: result.data.content,
    stats,
    callout,
    model_used: modelUsed,
    cost_usd: cost
  };
}

async function generatePathSlides(
  path: BScMathPath, 
  context: any, 
  analytics: BScMathAnalytics, 
  topPaths: BScMathPath[],
  userId?: string
): Promise<GeneratedSlide[]> {
  const alternativePaths = topPaths.filter(p => p.id !== path.id).map(p => p.name).slice(0, 2);
  const slides: GeneratedSlide[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    try {
      const slide = await generateSlide(slideType, i, path, context, analytics, alternativePaths, userId);
      slides.push(slide);
    } catch (error) {
      logger.error(`[BScMathPathGen] Failed to generate slide ${i + 1}`, { error: (error as Error).message });
      // Continue with next slide instead of failing entire path
    }
  }
  
  return slides;
}

async function generatePaths(
  analytics: BScMathAnalytics,
  signals: BScMathSignals,
  age: number,
  year: 1 | 2 | 3,
  buildContext: (analytics: BScMathAnalytics, signals: BScMathSignals, age: number, profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }) => any,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  const context = buildContext(analytics, signals, age, profile);
  const topPaths = selectTopPaths(analytics, signals, year);
  
  if (topPaths.length === 0) return [];
  
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths, userId);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      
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
          generation_time_ms: Date.now() - startTime
        }
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[BScMathPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  return paths.filter((p): p is GeneratedPath => p !== null);
}

export async function generateBScMathY1Paths(
  analytics: BScMathAnalytics, 
  signals: BScMathSignals, 
  age: number = 17,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath[]> {
  return generatePaths(analytics, signals, age, 1, buildStudentProfileContextY1, userId, profile);
}

export async function generateBScMathY2Paths(
  analytics: BScMathAnalytics, 
  signals: BScMathSignals, 
  age: number = 18,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath[]> {
  return generatePaths(analytics, signals, age, 2, buildStudentProfileContextY2, userId, profile);
}

export async function generateBScMathY3Paths(
  analytics: BScMathAnalytics, 
  signals: BScMathSignals, 
  age: number = 19,
  userId?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): Promise<GeneratedPath[]> {
  return generatePaths(analytics, signals, age, 3, buildStudentProfileContextY3, userId, profile);
}

