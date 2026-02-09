/**
 * ENGINEERING PATH GENERATOR
 * 
 * Generates personalized career paths with AI-enhanced slides for engineering branches
 * Uses modular slide templates and path definitions
 */

import { EngineeringAnalytics, EngineeringSignals, EngineeringBranch } from './types';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from './cost-calculator';
import { buildStudentProfileContext, StudentProfileContext } from './context-builder';
import {
  realityCheckSlideTemplate,
  whyFitsSlideTemplate,
  whatLearnSlideTemplate,
  financialRealitySlideTemplate,
  careerProgressionSlideTemplate,
  howBetterSlideTemplate,
  challengesTradeoffsSlideTemplate,
  nextStepsSlideTemplate,
  comparisonSlideTemplate,
  techStackSlideTemplate,
  projectPortfolioSlideTemplate,
  interviewPrepSlideTemplate,
  mastersVsJobSlideTemplate,
  startupVsFaangSlideTemplate,
  specializationSlideTemplate,
  type SlideType
} from './slide-templates';

// Import path definitions
import { cseY4Paths, CSEY4Path } from './path-definitions/cse/year4-paths';
import { cseY3Paths, CSEY3Path } from './path-definitions/cse/year3-paths';
import { cseY2Paths, CSEY2Path } from './path-definitions/cse/year2-paths';
import { cseY1Paths, CSEY1Path } from './path-definitions/cse/year1-paths';
import { electronicsY4Paths, ElectronicsY4Path } from './path-definitions/electronics/year4-paths';
import { electronicsY3Paths, ElectronicsY3Path } from './path-definitions/electronics/year3-paths';
import { electronicsY2Paths, ElectronicsY2Path } from './path-definitions/electronics/year2-paths';
import { electronicsY1Paths, ElectronicsY1Path } from './path-definitions/electronics/year1-paths';
import { mechanicalY4Paths, MechanicalY4Path } from './path-definitions/mechanical/year4-paths';
import { mechanicalY3Paths, MechanicalY3Path } from './path-definitions/mechanical/year3-paths';
import { mechanicalY2Paths, MechanicalY2Path } from './path-definitions/mechanical/year2-paths';
import { mechanicalY1Paths, MechanicalY1Path } from './path-definitions/mechanical/year1-paths';
import { electricalY4Paths, ElectricalY4Path } from './path-definitions/electrical/year4-paths';
import { electricalY3Paths, ElectricalY3Path } from './path-definitions/electrical/year3-paths';
import { electricalY2Paths, ElectricalY2Path } from './path-definitions/electrical/year2-paths';
import { electricalY1Paths, ElectricalY1Path } from './path-definitions/electrical/year1-paths';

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

type EngineeringPath = CSEY1Path | CSEY2Path | CSEY3Path | CSEY4Path | 
                       ElectronicsY1Path | ElectronicsY2Path | ElectronicsY3Path | ElectronicsY4Path |
                       MechanicalY1Path | MechanicalY2Path | MechanicalY3Path | MechanicalY4Path |
                       ElectricalY1Path | ElectricalY2Path | ElectricalY3Path | ElectricalY4Path;

// ==============================================================================
// PATH SCORING
// ==============================================================================

/**
 * Score a path based on analytics signals
 */
function scorePath(
  path: EngineeringPath,
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals
): number {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card.score]));
  
  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  for (const signalName of path.scoringSignals.primary) {
    // Try to get from insight cards first
    const card = cardMap.get(signalName);
    if (card !== undefined) {
      score += card * 0.4;
      totalWeight += 0.4;
    } else {
      // Try direct signal access (with branch prefix or without)
      const signalValue = signals[signalName as keyof EngineeringSignals] || 
                         signals[`cse_${signalName}` as keyof EngineeringSignals] ||
                         getSignalFromIndices(signalName, analytics) || 0;
      score += signalValue * 0.4;
      totalWeight += 0.4;
    }
  }
  
  // Secondary signals (medium weight: 0.3)
  for (const signalName of path.scoringSignals.secondary) {
    const card = cardMap.get(signalName);
    if (card !== undefined) {
      score += card * 0.3;
      totalWeight += 0.3;
    } else {
      const signalValue = signals[signalName as keyof EngineeringSignals] || 
                         signals[`cse_${signalName}` as keyof EngineeringSignals] ||
                         getSignalFromIndices(signalName, analytics) || 0;
      score += signalValue * 0.3;
      totalWeight += 0.3;
    }
  }
  
  // Negative signals (reduce score: -0.3)
  for (const signalName of path.scoringSignals.negative) {
    const card = cardMap.get(signalName);
    if (card !== undefined && card > 0.5) {
      // High negative signal reduces score
      score -= (card - 0.5) * 0.3;
    } else {
      const signalValue = signals[signalName as keyof EngineeringSignals] || 
                         signals[`cse_${signalName}` as keyof EngineeringSignals] ||
                         getSignalFromIndices(signalName, analytics) || 0;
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
 * Get signal value from indices if not in signals object
 */
function getSignalFromIndices(signalName: string, analytics: EngineeringAnalytics): number | undefined {
  // Map common signal names to indices
  const indexMap: Record<string, keyof EngineeringAnalytics['cognitive_indices'] | keyof EngineeringAnalytics['academic_indices']> = {
    'academic_problem_solving_readiness_index': 'academic_problem_solving_readiness_index',
    'academic_conceptual_readiness_index': 'academic_conceptual_readiness_index',
    'academic_practical_application_index': 'academic_practical_application_index',
    'academic_learning_stability_index': 'academic_learning_stability_index',
    'academic_feedback_adaptability_index': 'academic_feedback_adaptability_index',
    'cognitive_structuring_index': 'cognitive_structuring_index',
    'exploratory_thinking_index': 'exploratory_thinking_index',
    'problem_solving_index': 'problem_solving_index',
    'pattern_recognition_index': 'pattern_recognition_index',
    'abstract_reasoning_index': 'abstract_reasoning_index',
    'analytical_thinking_index': 'analytical_thinking_index',
    'decision_confidence_index': 'decision_confidence_index',
  };
  
  const mappedKey = indexMap[signalName];
  if (mappedKey) {
    if (mappedKey.startsWith('academic_')) {
      return analytics.academic_indices[mappedKey as keyof EngineeringAnalytics['academic_indices']];
    } else {
      return analytics.cognitive_indices[mappedKey as keyof EngineeringAnalytics['cognitive_indices']];
    }
  }
  
  return undefined;
}

/**
 * Score all paths and select top 3
 */
function selectTopPaths(
  paths: EngineeringPath[],
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals
): EngineeringPath[] {
  const scoredPaths = paths.map(path => ({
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
 * 
 * Perplexity: Used for factual/role-specific content that needs accurate research
 * GPT-4o: Used for critical/emotional/personalized content
 * Gemini: Used for exploratory/structured content
 */
function selectAIModel(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' | 'perplexity' {
  const year = context.year;
  
  // Factual/informational slides → Perplexity (needs accurate research and branch-specificity)
  const factualSlides: SlideType[] = [
    'career_progression',  // Needs accurate job role research
    'what_learn',          // Factual skill/tech information
    'tech_stack',          // Factual technology lists
    'project_portfolio',   // Factual project examples
    'specialization'       // Factual specialization info
  ];
  
  if (factualSlides.includes(slideType)) {
    return 'perplexity';
  }
  
  // Critical/emotional slides → GPT-4o
  const criticalSlides: SlideType[] = [
    'reality_check',
    'financial_reality',
    'challenges_tradeoffs',
    'masters_vs_job',
    'startup_vs_faang',
    'interview_prep',
    'how_better'
  ];
  
  if (criticalSlides.includes(slideType)) {
    return 'gpt4o';
  }
  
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
    // Critical slides already handled above → GPT-4o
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
    
    // Critical slides already handled above → GPT-4o
    // Even factual slides in Year 4 use Perplexity (handled above)
    // Default to GPT-4o for Year 4 (critical decision phase)
    return 'gpt4o';
  }
  
  // Fallback: Gemini for unknown years
  return 'gemini';
}

// ==============================================================================
// BRANCH SPECIFICITY VALIDATION
// =============================================================================

/**
 * Get forbidden keywords for a branch
 */
function getForbiddenKeywords(branch: EngineeringBranch): string[] {
  const forbidden: Record<EngineeringBranch, string[]> = {
    'CSE': [
      'design engineer (cad)', 'manufacturing engineer', 'automotive engineer',
      'power systems engineer', 'control systems engineer', 'thermal engineer',
      'materials engineer', 'quality engineer (manufacturing)'
    ],
    'Mechanical': [
      'backend engineer', 'frontend engineer', 'full-stack developer', 'full stack developer',
      'software engineer', 'web developer', 'mobile app developer', 'data scientist',
      'ml engineer', 'machine learning engineer', 'devops engineer', 'system administrator',
      'data engineer', 'cloud engineer', 'react developer', 'node.js developer',
      'python developer (web)', 'javascript developer', 'java developer (web)'
    ],
    'Electrical': [
      'backend engineer', 'frontend engineer', 'full-stack developer', 'full stack developer',
      'web developer', 'mobile app developer', 'react developer', 'node.js developer',
      'python developer (web)', 'javascript developer', 'java developer (web)'
    ],
    'Electronics': [
      'backend engineer', 'frontend engineer', 'full-stack developer', 'full stack developer',
      'web developer', 'mobile app developer', 'react developer', 'node.js developer',
      'python developer (web)', 'javascript developer', 'java developer (web)'
    ]
  };
  
  return forbidden[branch] || [];
}

/**
 * Validate branch specificity of generated content
 */
function validateBranchSpecificity(
  content: string,
  branch: EngineeringBranch,
  slideType: SlideType
): { valid: boolean; violations: string[] } {
  const forbiddenKeywords = getForbiddenKeywords(branch);
  const violations: string[] = [];
  
  const lowerContent = content.toLowerCase();
  for (const keyword of forbiddenKeywords) {
    if (lowerContent.includes(keyword.toLowerCase())) {
      violations.push(keyword);
    }
  }
  
  return {
    valid: violations.length === 0,
    violations
  };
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
    case 'comparison':
      return comparisonSlideTemplate;
    case 'tech_stack':
      return techStackSlideTemplate;
    case 'project_portfolio':
      return projectPortfolioSlideTemplate;
    case 'interview_prep':
      return interviewPrepSlideTemplate;
    case 'masters_vs_job':
      return mastersVsJobSlideTemplate;
    case 'startup_vs_faang':
      return startupVsFaangSlideTemplate;
    case 'specialization':
      return specializationSlideTemplate;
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
  path: EngineeringPath,
  context: StudentProfileContext,
  analytics: EngineeringAnalytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context);
  
  // Build context for this specific slide
  let slideContext: any = {
    pathName: path.name,
    branch: context.branch,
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
    subjectScores: context.subjectScores,
    currentTechSkills: context.currentTechSkills,
    // Path-specific metadata
    isMastersPath: (path as any).isMastersPath,
    isStartupPath: (path as any).isStartupPath,
    requiresHighTechSkills: (path as any).requiresHighTechSkills,
    isFoundationFocused: (path as any).isFoundationFocused,
    requiresEarlyExposure: (path as any).requiresEarlyExposure,
    isExplorationFocused: (path as any).isExplorationFocused,
    requiresProjectWork: (path as any).requiresProjectWork,
    isInternshipFocused: (path as any).isInternshipFocused,
  };
  
  // Build prompt
  const prompt = template.buildPrompt(slideContext);
  
  // Generate content
  const startTime = Date.now();
  const modelPreference = aiModel === 'gpt4o' ? 'openai' : aiModel === 'perplexity' ? 'perplexity' : 'gemini';
  const modelName = aiModel === 'gpt4o' ? 'gpt-4o' : aiModel === 'perplexity' ? 'sonar-pro' : 'gemini-2.5-flash';
  
  const response = await aiGateway.callAI({
    prompt,
    role: 'narrative',
    model_preference: modelPreference,
    // Pass model name explicitly for correct cost calculation
    ...(aiModel === 'perplexity' ? { model: modelName } as any : aiModel === 'gpt4o' ? { model: modelName } as any : { model: modelName } as any)
  });
  
  const generationTime = Date.now() - startTime;
  
  if (!response.success || !response.content) {
    logger.error(`[EngineeringPathGen] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  // Validate branch specificity
  const validation = validateBranchSpecificity(response.content, context.branch, slideType);
  
  if (!validation.valid) {
    logger.warn(`[EngineeringPathGen] Branch specificity validation failed for ${slideType}`, {
      branch: context.branch,
      violations: validation.violations,
      path: path.name
    });
    
    // Regenerate with explicit correction prompt
    const correctionPrompt = `${prompt}

CRITICAL CORRECTION REQUIRED:
The previous response contained FORBIDDEN job roles for ${context.branch} Engineering: ${validation.violations.join(', ')}.
You MUST regenerate the content with ONLY ${context.branch}-specific job roles. Remove all mentions of the forbidden roles.`;

    try {
      const retryResponse = await aiGateway.callAI({
        prompt: correctionPrompt,
        role: 'narrative',
        model_preference: 'openai', // Use OpenAI for correction
        model: 'gpt-4o' as any
      });
      
      if (retryResponse.success && retryResponse.content) {
        const retryValidation = validateBranchSpecificity(retryResponse.content, context.branch, slideType);
        if (retryValidation.valid) {
          logger.info(`[EngineeringPathGen] Branch specificity corrected on retry for ${slideType}`);
          // Use corrected content
          response.content = retryResponse.content;
          response.model_used = retryResponse.model_used || 'gpt-4o';
          response.token_usage = retryResponse.token_usage;
          // Recalculate cost
          const retryCost = calculateCostFromResponse(retryResponse.model_used, retryResponse.token_usage);
          const finalCost = cost + retryCost; // Add retry cost
          
          logger.info(`[EngineeringPathGen] Slide generated (with correction)`, {
            slideType,
            model: response.model_used,
            tokens: response.token_usage ? `${response.token_usage.input_tokens} in + ${response.token_usage.output_tokens} out` : 'unknown',
            cost_usd: finalCost.toFixed(6),
            time_ms: generationTime
          });
          
          const stats = (template as any).generateStats?.(slideContext);
          
          const callout = (template as any).generateCallout?.(slideContext);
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
            model_used: 'gpt4o', // Mark as corrected
            cost_usd: finalCost
          };
        } else {
          logger.error(`[EngineeringPathGen] Branch specificity still invalid after retry for ${slideType}`, {
            branch: context.branch,
            violations: retryValidation.violations
          });
          // Continue with original content but log error
        }
      }
    } catch (retryError) {
      logger.error(`[EngineeringPathGen] Retry failed for ${slideType}`, {
        error: (retryError as Error).message
      });
      // Continue with original content
    }
  }
  
  logger.info(`[EngineeringPathGen] Slide generated`, {
    slideType,
    model: response.model_used,
    tokens: response.token_usage ? `${response.token_usage.input_tokens} in + ${response.token_usage.output_tokens} out` : 'unknown',
    cost_usd: cost.toFixed(6),
    time_ms: generationTime,
    branch_validation: validation.valid ? 'passed' : 'failed'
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
    model_used: aiModel as 'gemini' | 'gpt4o',
    cost_usd: cost
  };
}

/**
 * Generate all slides for a path
 */
async function generatePathSlides(
  path: EngineeringPath,
  context: StudentProfileContext,
  analytics: EngineeringAnalytics,
  topPaths: EngineeringPath[]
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
      logger.error(`[EngineeringPathGen] Failed to generate slide ${i + 1} for path ${path.id}`, {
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
 * Generate all paths for CSE Year 4
 */
export async function generateCSEY4Paths(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number = 21
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[EngineeringPathGen] Starting CSE Year 4 path generation', {
    user_id: analytics.user_id,
    year: 4,
    branch: analytics.branch
  });
  
  // Build student context
  const context = buildStudentProfileContext(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPaths(cseY4Paths, analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[EngineeringPathGen] No paths selected, using fallback');
    return [];
  }
  
  logger.info('[EngineeringPathGen] Selected paths', {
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
      
      logger.info('[EngineeringPathGen] Path generated', {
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
      logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[EngineeringPathGen] All paths generated', {
    paths_count: validPaths.length,
    total_cost_usd: totalCost.toFixed(2),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

/**
 * Generate all paths for CSE Year 3
 */
export async function generateCSEY3Paths(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number = 20
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[EngineeringPathGen] Starting CSE Year 3 path generation', {
    user_id: analytics.user_id,
    year: 3,
    branch: analytics.branch
  });
  
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(cseY3Paths, analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[EngineeringPathGen] No paths selected');
    return [];
  }
  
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
          generation_time_ms: Date.now() - pathStartTime
        }
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  return validPaths;
}

/**
 * Generate all paths for CSE Year 2
 */
export async function generateCSEY2Paths(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number = 19
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[EngineeringPathGen] Starting CSE Year 2 path generation', {
    user_id: analytics.user_id,
    year: 2,
    branch: analytics.branch
  });
  
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(cseY2Paths, analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[EngineeringPathGen] No paths selected');
    return [];
  }
  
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
          generation_time_ms: Date.now() - pathStartTime
        }
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  return validPaths;
}

/**
 * Generate all paths for CSE Year 1
 */
export async function generateCSEY1Paths(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number = 18
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[EngineeringPathGen] Starting CSE Year 1 path generation', {
    user_id: analytics.user_id,
    year: 1,
    branch: analytics.branch
  });
  
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(cseY1Paths, analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[EngineeringPathGen] No paths selected');
    return [];
  }
  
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
          generation_time_ms: Date.now() - pathStartTime
        }
      } as GeneratedPath;
    } catch (error) {
      logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const paths = await Promise.all(pathPromises);
  const validPaths = paths.filter((p): p is GeneratedPath => p !== null);
  
  return validPaths;
}

// ==============================================================================
// ELECTRONICS PATH GENERATION
// ==============================================================================

export async function generateElectronicsY4Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 21): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electronicsY4Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateElectronicsY3Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 20): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electronicsY3Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateElectronicsY2Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 19): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electronicsY2Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateElectronicsY1Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 18): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electronicsY1Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

// ==============================================================================
// MECHANICAL PATH GENERATION
// ==============================================================================

export async function generateMechanicalY4Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 21): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(mechanicalY4Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateMechanicalY3Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 20): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(mechanicalY3Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateMechanicalY2Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 19): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(mechanicalY2Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateMechanicalY1Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 18): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(mechanicalY1Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

// ==============================================================================
// ELECTRICAL PATH GENERATION
// ==============================================================================

export async function generateElectricalY4Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 21): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electricalY4Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateElectricalY3Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 20): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electricalY3Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateElectricalY2Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 19): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electricalY2Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

export async function generateElectricalY1Paths(analytics: EngineeringAnalytics, signals: EngineeringSignals, age: number = 18): Promise<GeneratedPath[]> {
  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(electricalY1Paths, analytics, signals);
  if (topPaths.length === 0) return [];
  const pathPromises = topPaths.map(async (path) => {
    try {
      const slides = await generatePathSlides(path, context, analytics, topPaths);
      const pathScore = scorePath(path, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({ slide: slide.id, model: slide.model_used }));
      return { pathId: path.id, title: path.name, icon: path.icon, gradient: path.gradient, description: path.description, score: pathScore, slides, metadata: { generated_at: new Date().toISOString(), ai_models_used: modelsUsed, total_cost_usd: parseFloat(totalCost.toFixed(3)), generation_time_ms: 0 } } as GeneratedPath;
    } catch (error) { logger.error(`[EngineeringPathGen] Failed to generate path ${path.id}`, { error: (error as Error).message }); return null; }
  });
  return (await Promise.all(pathPromises)).filter((p): p is GeneratedPath => p !== null);
}

/**
 * Dispatcher for Engineering Year 1 Path Options
 */
export function getEngineeringY1PathOptions(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  branch: string
): any[] {
  const branchMap: Record<string, EngineeringBranch> = {
    'CSE': 'CSE',
    'ME': 'Mechanical',
    'ECE': 'Electronics',
    'EE': 'Electrical',
    'Mechanical': 'Mechanical',
    'Electronics': 'Electronics',
    'Electrical': 'Electrical'
  };

  const mappedBranch = branchMap[branch] || 'CSE';
  let paths: any[] = [];

  switch (mappedBranch) {
    case 'CSE':
      paths = cseY1Paths;
      break;
    case 'Mechanical':
      paths = mechanicalY1Paths;
      break;
    case 'Electronics':
      paths = electronicsY1Paths;
      break;
    case 'Electrical':
      paths = electricalY1Paths;
      break;
  }

  const topPaths = selectTopPaths(paths as any, analytics, signals);
  
  return topPaths.map(p => ({
    id: p.id,
    title: p.name,
    icon: p.icon,
    gradient: p.gradient,
    description: p.description,
    score: scorePath(p as any, analytics, signals)
  }));
}

/**
 * Dispatcher for Engineering Year 2 Path Options
 */
export function getEngineeringY2PathOptions(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  branch: string
): any[] {
  const branchMap: Record<string, EngineeringBranch> = {
    'CSE': 'CSE',
    'ME': 'Mechanical',
    'ECE': 'Electronics',
    'EE': 'Electrical',
    'Mechanical': 'Mechanical',
    'Electronics': 'Electronics',
    'Electrical': 'Electrical'
  };

  const mappedBranch = branchMap[branch] || 'CSE';
  let paths: any[] = [];

  switch (mappedBranch) {
    case 'CSE':
      paths = cseY2Paths;
      break;
    case 'Mechanical':
      paths = mechanicalY2Paths;
      break;
    case 'Electronics':
      paths = electronicsY2Paths;
      break;
    case 'Electrical':
      paths = electricalY2Paths;
      break;
  }

  const topPaths = selectTopPaths(paths as any, analytics, signals);
  
  return topPaths.map(p => ({
    id: p.id,
    title: p.name,
    icon: p.icon,
    gradient: p.gradient,
    description: p.description,
    score: scorePath(p as any, analytics, signals)
  }));
}

/**
 * Dispatcher for Engineering Year 3 Path Options
 */
export function getEngineeringY3PathOptions(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  branch: string
): any[] {
  const branchMap: Record<string, EngineeringBranch> = {
    'CSE': 'CSE',
    'ME': 'Mechanical',
    'ECE': 'Electronics',
    'EE': 'Electrical',
    'Mechanical': 'Mechanical',
    'Electronics': 'Electronics',
    'Electrical': 'Electrical'
  };

  const mappedBranch = branchMap[branch] || 'CSE';
  let paths: any[] = []; // Using any[] to avoid complex union type issues

  switch (mappedBranch) {
    case 'CSE':
      paths = cseY3Paths;
      break;
    case 'Mechanical':
      paths = mechanicalY3Paths;
      break;
    case 'Electronics':
      paths = electronicsY3Paths;
      break;
    case 'Electrical':
      paths = electricalY3Paths;
      break;
  }

  const topPaths = selectTopPaths(paths as any, analytics, signals);
  
  return topPaths.map(p => ({
    id: p.id,
    title: p.name,
    icon: p.icon,
    gradient: p.gradient,
    description: p.description,
    score: scorePath(p as any, analytics, signals)
  }));
}

/**
 * Dispatcher for Engineering Year 4 Path Options
 */
export function getEngineeringY4PathOptions(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  branch: string
): any[] {
  const branchMap: Record<string, EngineeringBranch> = {
    'CSE': 'CSE',
    'ME': 'Mechanical',
    'ECE': 'Electronics',
    'EE': 'Electrical',
    'Mechanical': 'Mechanical',
    'Electronics': 'Electronics',
    'Electrical': 'Electrical'
  };

  const mappedBranch = branchMap[branch] || 'CSE';
  let paths: any[] = [];

  switch (mappedBranch) {
    case 'CSE':
      paths = cseY4Paths;
      break;
    case 'Mechanical':
      paths = mechanicalY4Paths;
      break;
    case 'Electronics':
      paths = electronicsY4Paths;
      break;
    case 'Electrical':
      paths = electricalY4Paths;
      break;
  }

  const topPaths = selectTopPaths(paths as any, analytics, signals);
  
  return topPaths.map(p => ({
    id: p.id,
    title: p.name,
    icon: p.icon,
    gradient: p.gradient,
    description: p.description,
    score: scorePath(p as any, analytics, signals)
  }));
}

/**
 * Dispatcher for Engineering Year 3 Path Generation (All)
 */
export async function generateEngineeringY3Paths(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number,
  branch: string
): Promise<GeneratedPath[]> {
  const branchMap: Record<string, EngineeringBranch> = {
    'CSE': 'CSE',
    'ME': 'Mechanical',
    'ECE': 'Electronics',
    'EE': 'Electrical',
    'Mechanical': 'Mechanical',
    'Electronics': 'Electronics',
    'Electrical': 'Electrical'
  };

  const mappedBranch = branchMap[branch] || 'CSE';

  switch (mappedBranch) {
    case 'CSE':
      return generateCSEY3Paths(analytics, signals, age);
    case 'Mechanical':
      return generateMechanicalY3Paths(analytics, signals, age);
    case 'Electronics':
      return generateElectronicsY3Paths(analytics, signals, age);
    case 'Electrical':
      return generateElectricalY3Paths(analytics, signals, age);
    default:
      return generateCSEY3Paths(analytics, signals, age);
  }
}

/**
 * Dispatcher for Engineering Year 3 Path Generation (Single)
 */
export async function generateSingleEngineeringY3Path(
  pathId: string,
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number,
  branch: string
): Promise<GeneratedPath> {
  const branchMap: Record<string, EngineeringBranch> = {
    'CSE': 'CSE',
    'ME': 'Mechanical',
    'ECE': 'Electronics',
    'EE': 'Electrical',
    'Mechanical': 'Mechanical',
    'Electronics': 'Electronics',
    'Electrical': 'Electrical'
  };

  const mappedBranch = branchMap[branch] || 'CSE';
  let allPaths: any[] = [];

  switch (mappedBranch) {
    case 'CSE':
      allPaths = cseY3Paths;
      break;
    case 'Mechanical':
      allPaths = mechanicalY3Paths;
      break;
    case 'Electronics':
      allPaths = electronicsY3Paths;
      break;
    case 'Electrical':
      allPaths = electricalY3Paths;
      break;
  }

  const path = allPaths.find(p => p.id === pathId);
  if (!path) {
    throw new Error(`Path ${pathId} not found for branch ${branch}`);
  }

  const context = buildStudentProfileContext(analytics, signals, age);
  const topPaths = selectTopPaths(allPaths as any, analytics, signals);
  
  const pathStartTime = Date.now();
  const slides = await generatePathSlides(path as any, context, analytics, topPaths as any);
  const pathScore = scorePath(path as any, analytics, signals);
      const totalCost = slides.reduce((sum, slide) => sum + slide.cost_usd, 0);
      const modelsUsed = slides.map(slide => ({
        slide: slide.id,
        model: slide.model_used
      }));
      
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
          generation_time_ms: Date.now() - pathStartTime
        }
      } as GeneratedPath;
}

