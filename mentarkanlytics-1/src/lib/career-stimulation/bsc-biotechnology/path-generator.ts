/**
 * B.Sc Biotechnology Path Generator
 */

import { BScBiotechAnalytics, BScBiotechSignals } from './analytics-builder';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from '../bsc/cost-calculator';
import { bscBiotechY1Paths, BScBiotechY1Path } from './path-definitions/year1-paths';
import { bscBiotechY2Paths, BScBiotechY2Path } from './path-definitions/year2-paths';
import { bscBiotechY3Paths, BScBiotechY3Path } from './path-definitions/year3-paths';
import { buildStudentProfileContextY1 } from './context-builder-y1';
import { buildStudentProfileContextY2 } from './context-builder-y2';
import { buildStudentProfileContextY3 } from './context-builder-y3';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  financialRealitySlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  challengesTradeoffsSlideTemplate,
  nextStepsSlideTemplate,
  mastersVsJobSlideTemplate,
  comparisonSlideTemplate,
  type SlideType
} from '../bsc/slide-templates';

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

type BScBiotechPath = BScBiotechY1Path | BScBiotechY2Path | BScBiotechY3Path;

function scorePath(path: BScBiotechPath, analytics: BScBiotechAnalytics, signals: BScBiotechSignals): number {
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
  
  if (totalWeight > 0) {
    score = score / totalWeight;
  }
  
  return Math.max(0, Math.min(1, score));
}

function selectTopPaths(analytics: BScBiotechAnalytics, signals: BScBiotechSignals, year: 1 | 2 | 3): BScBiotechPath[] {
  const paths = year === 1 ? bscBiotechY1Paths : year === 2 ? bscBiotechY2Paths : bscBiotechY3Paths;
  const scoredPaths = paths.map(path => ({ path, score: scorePath(path, analytics, signals) }));
  scoredPaths.sort((a, b) => b.score - a.score);
  return scoredPaths.filter(sp => sp.score > 0).slice(0, 3).map(sp => sp.path);
}

function selectAIModel(slideType: SlideType, year: number): 'gemini' | 'gpt4o' {
  if (year === 1) return slideType === 'reality_check' ? 'gpt4o' : 'gemini';
  if (year === 2) {
    const criticalSlides: SlideType[] = ['reality_check', 'how_better'];
    return criticalSlides.includes(slideType) ? 'gpt4o' : 'gemini';
  }
  if (year === 3) {
    const geminiSlides: SlideType[] = ['what_learn', 'career_progression'];
    return geminiSlides.includes(slideType) ? 'gemini' : 'gpt4o';
  }
  return 'gemini';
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
  path: BScBiotechPath,
  context: any,
  analytics: BScBiotechAnalytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context.year);
  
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
    isMastersPath: (path as BScBiotechY3Path).isMastersPath,
    mastersType: (path as BScBiotechY3Path).mastersType,
    degreeType: 'biotechnology',
    alternativePaths: alternativePaths || [],
    otherPaths: alternativePaths || []
  };
  
  const prompt = template.buildPrompt(slideContext);
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: aiModel === 'gpt4o' ? 'openai' : 'gemini',
    ...(aiModel === 'gpt4o' ? { model: 'gpt-4o' } as any : { model: 'gemini-2.5-flash' } as any)
  });
  
  if (!response.success || !response.content) {
    throw new Error(`Failed to generate slide: ${response.error}`);
  }
  
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  const stats = (template as any).generateStats?.(slideContext);
  const callout = (template as any).generateCallout?.(slideContext);
  const subheading = typeof template.subheading === 'function' ? template.subheading(slideContext) : template.subheading;
  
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

async function generatePathSlides(
  path: BScBiotechPath,
  context: any,
  analytics: BScBiotechAnalytics,
  topPaths: BScBiotechPath[]
): Promise<GeneratedSlide[]> {
  const alternativePaths = topPaths.filter(p => p.id !== path.id).map(p => p.name).slice(0, 2);
  const slides: GeneratedSlide[] = [];
  
  for (let i = 0; i < path.slideSequence.length; i++) {
    const slideType = path.slideSequence[i];
    try {
      const slide = await generateSlide(slideType, i, path, context, analytics, alternativePaths);
      slides.push(slide);
    } catch (error) {
      logger.error(`[BScBiotechPathGen] Failed to generate slide ${i + 1}`, { error: (error as Error).message });
    }
  }
  
  return slides;
}

async function generatePaths(
  analytics: BScBiotechAnalytics,
  signals: BScBiotechSignals,
  age: number,
  year: 1 | 2 | 3,
  buildContext: (analytics: BScBiotechAnalytics, signals: BScBiotechSignals, age: number) => any
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  const context = buildContext(analytics, signals, age);
  const topPaths = selectTopPaths(analytics, signals, year);
  
  if (topPaths.length === 0) return [];
  
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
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
      logger.error(`[BScBiotechPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  return paths.filter((p): p is GeneratedPath => p !== null);
}

export async function generateBScBiotechY1Paths(analytics: BScBiotechAnalytics, signals: BScBiotechSignals, age: number = 17): Promise<GeneratedPath[]> {
  return generatePaths(analytics, signals, age, 1, buildStudentProfileContextY1);
}

export async function generateBScBiotechY2Paths(analytics: BScBiotechAnalytics, signals: BScBiotechSignals, age: number = 18): Promise<GeneratedPath[]> {
  return generatePaths(analytics, signals, age, 2, buildStudentProfileContextY2);
}

export async function generateBScBiotechY3Paths(analytics: BScBiotechAnalytics, signals: BScBiotechSignals, age: number = 19): Promise<GeneratedPath[]> {
  return generatePaths(analytics, signals, age, 3, buildStudentProfileContextY3);
}

