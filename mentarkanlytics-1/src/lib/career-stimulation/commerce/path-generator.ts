/**
 * COMMERCE YEAR 3 PATH GENERATOR
 * 
 * Generates personalized career paths with AI-enhanced slides
 * Uses modular slide templates and path definitions
 */

import { CommerceAnalytics, CommerceSignals } from '@/lib/analytics/commerce-analytics';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { logger } from '@/lib/utils/logger';
import { calculateCostFromResponse } from '../bpharm/cost-calculator';
import { commerceY3Paths, CommerceY3Path } from './path-definitions/year3-paths';
import { buildStudentProfileContextY3, StudentProfileContext } from './context-builder-y3';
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
  path: CommerceY3Path,
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): number {
  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:67',message:'Entry: scorePath function',data:{pathId:path.id,hasScoringSignals:!!path.scoringSignals,hasCareerClusters:!!analytics.career_clusters,careerClustersType:typeof analytics.career_clusters,careerClustersIsArray:Array.isArray(analytics.career_clusters)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'H'})}).catch(()=>{});
  }
  // #endregion

  if (!path.scoringSignals || !analytics.career_clusters || !Array.isArray(analytics.career_clusters)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:74',message:'Error: Missing required data in scorePath',data:{hasScoringSignals:!!path.scoringSignals,hasCareerClusters:!!analytics.career_clusters,careerClustersIsArray:Array.isArray(analytics.career_clusters)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'H'})}).catch(()=>{});
    }
    // #endregion
    return 0; // Return 0 score if data is missing
  }

  let score = 0;
  let totalWeight = 0;
  
  // Primary signals (high weight: 0.4)
  const primarySignals = path.scoringSignals.primary || [];
  for (const signalName of primarySignals) {
    let signalValue = 0;
    
    // Check if it's a cluster match
    if (signalName === 'finance_accounting' || signalName === 'operations_support' || 
        signalName === 'sales_growth' || signalName === 'analytics_data' || 
        signalName === 'entrepreneurial' || signalName === 'safe_corporate') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch ? clusterMatch.score : 0;
    }
    // Check if it's a masters_vs_job match
    else if (signalName === 'masters_accelerator' || signalName === 'masters_escape_risk' || 
             signalName === 'job_first_masters_later' || signalName === 'job_only_optimal') {
      signalValue = analytics.masters_vs_job === signalName ? 1 : 0;
    }
    // Check if it's a geographic_leverage match
    else if (signalName === 'metro_heavy' || signalName === 'tier1_balanced' || 
             signalName === 'tier2_compounding' || signalName === 'stay_local') {
      signalValue = analytics.geographic_leverage === signalName ? 1 : 0;
    }
    // Check if it's a primary_risk match
    else if (signalName === 'execution_fatigue' || signalName === 'direction_confusion' || 
             signalName === 'constraint_pressure' || signalName === 'confidence_drift' || 
             signalName === 'opportunity_blindness') {
      signalValue = analytics.primary_risk === signalName ? 0 : 1; // Invert: risk = negative
    }
    // Check if it's transition_readiness_score
    else if (signalName === 'transition_readiness_score') {
      signalValue = analytics.transition_readiness_score / 100;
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
  const secondarySignals = path.scoringSignals.secondary || [];
  for (const signalName of secondarySignals) {
    let signalValue = 0;
    
    // Check if it's a cluster match
    if (signalName === 'finance_accounting' || signalName === 'operations_support' || 
        signalName === 'sales_growth' || signalName === 'analytics_data' || 
        signalName === 'entrepreneurial' || signalName === 'safe_corporate') {
      const clusterMatch = analytics.career_clusters.find(c => c.cluster_id === signalName);
      signalValue = clusterMatch ? clusterMatch.score : 0;
    }
    // Check if it's a specialisation_readiness match
    else if (signalName === 'specialisation_readiness') {
      if (analytics.specialisation_readiness === 'ready_now') signalValue = 1;
      else if (analytics.specialisation_readiness === 'generalist_first') signalValue = 0.5;
      else signalValue = 0;
    }
    // Check if it's transition_readiness_score
    else if (signalName === 'transition_readiness_score') {
      signalValue = analytics.transition_readiness_score / 100;
    }
    // Check if it's geographic_leverage
    else if (signalName === 'geographic_leverage') {
      // Use the geographic leverage as a signal
      signalValue = 0.5; // Neutral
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
  const negativeSignals = path.scoringSignals.negative || [];
  for (const signalName of negativeSignals) {
    let signalValue = 0;
    
    // Check if it's a primary_risk match
    if (signalName === 'execution_fatigue' || signalName === 'direction_confusion' || 
        signalName === 'constraint_pressure' || signalName === 'confidence_drift' || 
        signalName === 'opportunity_blindness') {
      signalValue = analytics.primary_risk === signalName ? 1 : 0;
    }
    // Check if it's a masters_vs_job match
    else if (signalName === 'masters_escape_risk' || signalName === 'masters_accelerator' || 
             signalName === 'job_only_optimal') {
      signalValue = analytics.masters_vs_job === signalName ? 1 : 0;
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
  } else {
    score = 0; // Default to 0 if no weights
  }
  
  // Ensure score is between 0 and 1 and is a valid number
  const finalScore = Math.max(0, Math.min(1, isNaN(score) ? 0 : score));

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:204',message:'Exit: scorePath function',data:{pathId:path.id,finalScore,scoreType:typeof finalScore,scoreIsNaN:isNaN(finalScore)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'H'})}).catch(()=>{});
  }
  // #endregion

  return finalScore;
}

/**
 * Score all paths and select top 3
 */
function selectTopPaths(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): CommerceY3Path[] {
  // Validate inputs first
  if (!analytics || !signals) {
    logger.error('[CommercePathGen] selectTopPaths called with invalid inputs', { analytics: !!analytics, signals: !!signals });
    return [];
  }

  // Validate analytics structure
  if (!analytics.career_clusters || !Array.isArray(analytics.career_clusters)) {
    logger.error('[CommercePathGen] selectTopPaths called with invalid analytics.career_clusters', { 
      hasCareerClusters: !!analytics.career_clusters,
      isArray: Array.isArray(analytics.career_clusters)
    });
    return [];
  }

  try {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:246',message:'Before: selectTopPaths - checking commerceY3Paths',data:{commerceY3PathsUndefined:commerceY3Paths===undefined,commerceY3PathsType:typeof commerceY3Paths,commerceY3PathsIsArray:Array.isArray(commerceY3Paths),commerceY3PathsLength:commerceY3Paths?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
    }
    // #endregion

    if (!commerceY3Paths || !Array.isArray(commerceY3Paths)) {
      // #region agent log
      if (typeof fetch !== 'undefined') {
        fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:254',message:'Error: commerceY3Paths is not an array',data:{commerceY3Paths},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'A'})}).catch(()=>{});
      }
      // #endregion
      logger.error('[CommercePathGen] commerceY3Paths is not available or not an array');
      return [];
    }

    // Filter out any undefined/null paths and ensure all paths are valid
    const validPaths = commerceY3Paths.filter((path): path is CommerceY3Path => 
      path !== undefined && 
      path !== null && 
      path.id !== undefined && 
      path.scoringSignals !== undefined
    );

    if (validPaths.length === 0) {
      logger.warn('[CommercePathGen] No valid paths found in commerceY3Paths');
      return [];
    }

    const scoredPaths = validPaths.map(path => {
      try {
        const score = scorePath(path, analytics, signals);
        // #region agent log
        if (typeof fetch !== 'undefined') {
          fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:262',message:'Scoring path',data:{pathId:path.id,score,scoreType:typeof score,scoreIsNaN:isNaN(score),scoreUndefined:score===undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
        }
        // #endregion
        return {
          path,
          score: typeof score === 'number' && !isNaN(score) ? score : 0
        };
      } catch (scoreError) {
        logger.error(`[CommercePathGen] Failed to score path ${path.id}`, scoreError instanceof Error ? scoreError : new Error(String(scoreError)));
        return {
          path,
          score: 0
        };
      }
    });
  
  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:230',message:'Before: Sorting scoredPaths',data:{scoredPathsUndefined:scoredPaths===undefined,scoredPathsType:typeof scoredPaths,scoredPathsIsArray:Array.isArray(scoredPaths),scoredPathsLength:scoredPaths?.length,hasUndefinedScores:scoredPaths?.some(sp=>sp.score===undefined),hasNaNScore:scoredPaths?.some(sp=>isNaN(sp.score))},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
  }
  // #endregion

  // Sort by score descending
  if (!scoredPaths || !Array.isArray(scoredPaths)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:237',message:'Error: scoredPaths is not an array before sort',data:{scoredPaths},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
    }
    // #endregion
    return [];
  }

  // Ensure all scores are valid numbers before sorting
  const validScoredPaths = scoredPaths.map(sp => {
    const safeScore = typeof sp?.score === 'number' && !isNaN(sp.score) ? sp.score : 0;
    return {
      ...sp,
      score: safeScore
    };
  });

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:289',message:'Before: Calling sort on validScoredPaths',data:{validScoredPathsLength:validScoredPaths?.length,validScoredPathsUndefined:validScoredPaths===undefined,validScoredPathsType:typeof validScoredPaths,validScoredPathsIsArray:Array.isArray(validScoredPaths)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
  }
  // #endregion

  // Sort by score descending with error handling
  try {
    if (!validScoredPaths || !Array.isArray(validScoredPaths)) {
      // #region agent log
      if (typeof fetch !== 'undefined') {
        fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:295',message:'Error: validScoredPaths is not an array before sort',data:{validScoredPaths},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
      }
      // #endregion
      return []; // Return empty array if validScoredPaths is invalid
    }

    validScoredPaths.sort((a, b) => {
      const aScore = typeof a?.score === 'number' && !isNaN(a.score) ? a.score : 0;
      const bScore = typeof b?.score === 'number' && !isNaN(b.score) ? b.score : 0;
      const diff = bScore - aScore;
      // #region agent log
      if (typeof fetch !== 'undefined' && (isNaN(diff) || !isFinite(diff))) {
        fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:302',message:'Error: Invalid score difference in sort comparator',data:{aScore:a?.score,bScore:b?.score,diff,aUndefined:a===undefined,bUndefined:b===undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
      }
      // #endregion
      return isNaN(diff) || !isFinite(diff) ? 0 : diff;
    });
  } catch (sortError) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:310',message:'Error: Exception during sort',data:{error:sortError instanceof Error ? sortError.message : String(sortError),validScoredPathsUndefined:validScoredPaths===undefined,validScoredPathsType:typeof validScoredPaths,validScoredPathsIsArray:Array.isArray(validScoredPaths)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
    }
    // #endregion
    logger.error('[CommercePathGen] Failed to sort paths', sortError instanceof Error ? sortError : new Error(String(sortError)));
    return []; // Return empty array on error
  }

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:333',message:'After: Sorted validScoredPaths',data:{sortedLength:validScoredPaths?.length,validScoredPathsUndefined:validScoredPaths===undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
  }
  // #endregion
  
  // Ensure validScoredPaths is still defined after sort
  if (!validScoredPaths || !Array.isArray(validScoredPaths)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:340',message:'Error: validScoredPaths undefined after sort',data:{validScoredPaths},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'F'})}).catch(()=>{});
    }
    // #endregion
    return [];
  }
  
  // Return top 3 paths with score > 0 - ensure all paths are valid
  const topPathsResult = validScoredPaths
    .filter((sp): sp is { path: CommerceY3Path; score: number } => 
      sp !== undefined && 
      sp !== null && 
      typeof sp.score === 'number' && 
      sp.score > 0 && 
      sp.path !== undefined && 
      sp.path !== null
    )
    .slice(0, 3)
    .map(sp => sp.path)
    .filter((path): path is CommerceY3Path => path !== undefined && path !== null);

    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:363',message:'Exit: selectTopPaths returning result',data:{topPathsResultLength:topPathsResult.length,topPathsResultUndefined:topPathsResult===undefined,topPathsResultIsArray:Array.isArray(topPathsResult)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'A'})}).catch(()=>{});
    }
    // #endregion

    // Ensure we always return an array
    return Array.isArray(topPathsResult) ? topPathsResult : [];
  } catch (error) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:370',message:'Error: selectTopPaths exception',data:{error:error instanceof Error ? error.message : String(error)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'A'})}).catch(()=>{});
    }
    // #endregion
    logger.error('[CommercePathGen] selectTopPaths failed with exception', error instanceof Error ? error : new Error(String(error)));
    return []; // Always return an array, never undefined
  }
}

// ==============================================================================
// AI MODEL SELECTION
// ==============================================================================

/**
 * Select AI model based on slide type and student profile
 * Year 3: Mixed (80% GPT-4o, 20% Gemini) - critical decisions, CA exit, Masters vs Job
 */
function selectAIModel(
  slideType: SlideType,
  context: StudentProfileContext
): 'gemini' | 'gpt4o' {
  // Year 3: GPT-4o-heavy (critical decisions, placement, high pressure)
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
  
  // Even factual slides in Year 3 can benefit from GPT-4o for transition context
  // But use Gemini for pure informational slides
  if (slideType === 'what_learn' || slideType === 'career_progression') {
    return 'gemini';
  }
  
  // Default to GPT-4o for Year 3 (critical decision phase)
  return 'gpt4o';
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
  path: CommerceY3Path,
  context: StudentProfileContext,
  analytics: CommerceAnalytics,
  alternativePaths?: string[]
): Promise<GeneratedSlide> {
  const template = getSlideTemplate(slideType);
  const aiModel = selectAIModel(slideType, context);
  
  // Build context for this specific slide. Derive insightCards from career_clusters
  // so why-fits template has data (it expects insightCards; we use topClusters + this).
  // Defensive: ensure insightCards is always an array, never undefined
  let insightCards: Array<{ card_id: string; score: number; band: 'high' | 'moderate' | 'low' }> = [];
  try {
    if (analytics?.career_clusters && Array.isArray(analytics.career_clusters)) {
      insightCards = analytics.career_clusters.map((c) => ({
        card_id: c.cluster_id || '',
        score: typeof c.score === 'number' ? c.score : 0,
        band: (c.score > 0.6 ? 'high' : c.score > 0.4 ? 'moderate' : 'low') as 'high' | 'moderate' | 'low',
      })).filter(c => c.card_id !== ''); // Filter out invalid entries
    }
  } catch (err) {
    logger.warn('[CommercePathGen] Failed to build insightCards, using empty array', { error: err });
    insightCards = []; // Ensure it's always an array
  }

  let slideContext: any = {
    pathName: path.name,
    year: context.year,
    studentProfile: context.studentProfile,
    financialPressure: context.financialPressure,
    executionReliability: context.executionReliability,
    topClusters: context.topClusters,
    insightCards,
    age: context.age,
    analyticsSignals: context.analyticsSignals,
    pathDescription: path.description,
    financialReadiness: context.financialReadiness,
    incomeUrgency: context.incomeUrgency,
    familySupport: context.familySupport,
    isCAPath: path.isCAPath,
    isMastersPath: path.isMastersPath,
    alternativePaths: alternativePaths || [],
    // Commerce-specific context
    transitionReadiness: context.transitionReadiness,
    transitionReadinessBand: context.transitionReadinessBand,
    specialisationReadiness: context.specialisationReadiness,
    mastersVsJob: context.mastersVsJob,
    geographicLeverage: context.geographicLeverage,
    primaryRisk: context.primaryRisk,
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
    logger.error(`[CommercePathGen] Slide generation failed for ${slideType}`, {
      error: response.error
    });
    throw new Error(`Failed to generate slide: ${response.error}`);
  }

  // Calculate cost from actual token usage
  const cost = calculateCostFromResponse(response.model_used, response.token_usage);
  
  logger.info(`[CommercePathGen] Slide generated`, {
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
  path: CommerceY3Path,
  context: StudentProfileContext,
  analytics: CommerceAnalytics,
  topPaths: CommerceY3Path[]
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
      logger.error(`[CommercePathGen] Failed to generate slide ${i + 1} for path ${path.id}`, {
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
export async function generateCommerceY3Paths(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  age: number = 20
): Promise<GeneratedPath[]> {
  const startTime = Date.now();
  
  logger.info('[CommercePathGen] Starting path generation', {
    year: 3
  });
  
  // Build student context
  const context = buildStudentProfileContextY3(analytics, signals, age);
  
  // Select top 3 paths
  const topPaths = selectTopPaths(analytics, signals);
  
  if (topPaths.length === 0) {
    logger.warn('[CommercePathGen] No paths selected, using fallback');
    // Fallback to first path
    return [];
  }
  
  logger.info('[CommercePathGen] Selected paths', {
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
      
      logger.info('[CommercePathGen] Path generated', {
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
      logger.error(`[CommercePathGen] Failed to generate path ${path.id}`, {
        error: (error as Error).message
      });
      return null;
    }
  });
  
  const generatedPaths = await Promise.all(pathPromises);
  const validPaths = generatedPaths.filter((p): p is GeneratedPath => p !== null);
  
  const totalTime = Date.now() - startTime;
  const totalCost = validPaths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);
  
  logger.info('[CommercePathGen] Path generation complete', {
    paths_generated: validPaths.length,
    total_cost_usd: totalCost.toFixed(3),
    total_time_ms: totalTime
  });
  
  return validPaths;
}

/**
 * Get top 3 path options (without generating slides) - for selection page
 */
export function getCommerceY3PathOptions(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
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
export async function generateSingleCommerceY3Path(
  pathId: string,
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  age: number = 20
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:680',message:'Entry: generateSingleCommerceY3Path',data:{pathId,hasAnalytics:!!analytics,hasSignals:!!signals,age},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'J'})}).catch(()=>{});
  }
  // #endregion
  
  logger.info('[CommercePathGenY3] Generating single path', {
    path_id: pathId,
    year: 3
  });
  
  // Validate inputs
  if (!analytics || !signals) {
    throw new Error('Missing required analytics or signals');
  }

  // Validate analytics structure
  if (!analytics.career_clusters || !Array.isArray(analytics.career_clusters)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:696',message:'Error: Invalid analytics structure',data:{hasCareerClusters:!!analytics.career_clusters,careerClustersIsArray:Array.isArray(analytics.career_clusters)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'J'})}).catch(()=>{});
    }
    // #endregion
    throw new Error('Invalid analytics structure: career_clusters is missing or not an array');
  }

  // Build student context
  let context: StudentProfileContext;
  try {
    context = buildStudentProfileContextY3(analytics, signals, age);
  } catch (contextError) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:705',message:'Error: Failed to build context',data:{error:contextError instanceof Error ? contextError.message : String(contextError)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'J'})}).catch(()=>{});
    }
    // #endregion
    throw new Error(`Failed to build student context: ${contextError instanceof Error ? contextError.message : String(contextError)}`);
  }

  // Get all top paths for context - ensure it always returns an array
  let topPaths: CommerceY3Path[];
  try {
    topPaths = selectTopPaths(analytics, signals);
    // Ensure topPaths is always an array (defensive check)
    if (!Array.isArray(topPaths)) {
      topPaths = [];
    }
  } catch (selectError) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:718',message:'Error: selectTopPaths failed',data:{error:selectError instanceof Error ? selectError.message : String(selectError),stack:selectError instanceof Error ? selectError.stack : undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'J'})}).catch(()=>{});
    }
    // #endregion
    logger.error('[CommercePathGenY3] selectTopPaths failed', selectError instanceof Error ? selectError : new Error(String(selectError)));
    topPaths = []; // Fallback to empty array
  }

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:717',message:'After: selectTopPaths in generateSingleCommerceY3Path',data:{topPathsUndefined:topPaths===undefined,topPathsType:typeof topPaths,topPathsIsArray:Array.isArray(topPaths),topPathsLength:topPaths?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'I'})}).catch(()=>{});
  }
  // #endregion

  // Ensure topPaths is always a valid array
  const safeTopPaths = Array.isArray(topPaths) ? topPaths.filter(p => p !== undefined && p !== null) : [];

  // Find the selected path - ensure commerceY3Paths is defined
  if (!commerceY3Paths || !Array.isArray(commerceY3Paths)) {
    throw new Error('commerceY3Paths is not available');
  }

  const selectedPath = commerceY3Paths.find(p => p && p.id === pathId);

  if (!selectedPath) {
    throw new Error(`Path not found: ${pathId}`);
  }

  // Validate slideSequence exists
  if (!selectedPath.slideSequence || !Array.isArray(selectedPath.slideSequence)) {
    throw new Error(`Path ${pathId} has invalid slideSequence`);
  }

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'path-generator.ts:701',message:'Before: Generating slides in generateSingleCommerceY3Path',data:{selectedPathId:selectedPath.id,slideSequenceLength:selectedPath.slideSequence?.length,slideSequenceUndefined:selectedPath.slideSequence===undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'I'})}).catch(()=>{});
  }
  // #endregion

  // Generate slides in parallel
  const slides = await Promise.all(
    selectedPath.slideSequence.map(async (slideType, index) => {
      const alternativePaths = safeTopPaths
        .filter(p => p && p.id && p.id !== selectedPath.id)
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
        logger.error(`[CommercePathGenY3] Failed to generate slide ${index + 1}`, {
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
  
  logger.info('[CommercePathGenY3] Single path generated', {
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


