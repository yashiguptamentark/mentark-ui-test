/**
 * MENTARK RANK PREDICTOR
 * 
 * Maps diagnostic scores to predicted rank ranges for JEE and NEET.
 * 
 * Uses score buckets, stability, mindset, and improvement potential
 * to generate realistic rank predictions.
 */

import { SignalBands } from '../types/signals';

export type ExamType = 'jee' | 'neet';

export interface RankPrediction {
  estimatedScore: number;              // JEE: 0-300, NEET: 0-720
  scoreRangeLow: number;
  scoreRangeHigh: number;
  predictedRankRange: string;         // "5000-15000"
  rankRangeLow: number;
  rankRangeHigh: number;
  stabilityIndex: number;              // 0-100
  improvementPotential: number;        // 0-100
  confidenceLevel: number;             // 0-100
  riskLevel: 'low' | 'medium' | 'high';
  bestCaseRank: string;
  worstCaseRank: string;
}

export interface RankPredictionDetails {
  basePrediction: {
    rankRange: string;
    scoreRange: string;
  };
  adjustments: {
    stability: number;
    mindset: number;
    improvement: number;
  };
  factors: {
    stabilityTags: string[];
    riskFactors: string[];
  };
}

/**
 * JEE Score to Rank Mapping
 */
const JEE_SCORE_RANK_MAP: Record<string, { scoreRange: [number, number]; rankRange: [number, number] }> = {
  '80-100': { scoreRange: [200, 300], rankRange: [1000, 10000] },
  '70-79': { scoreRange: [170, 200], rankRange: [10000, 30000] },
  '60-69': { scoreRange: [140, 170], rankRange: [30000, 60000] },
  '50-59': { scoreRange: [120, 140], rankRange: [60000, 100000] },
  '40-49': { scoreRange: [100, 120], rankRange: [100000, 150000] },
  '0-39': { scoreRange: [0, 100], rankRange: [150000, 300000] }
};

/**
 * NEET Score to Rank Mapping
 */
const NEET_SCORE_RANK_MAP: Record<string, { scoreRange: [number, number]; rankRange: [number, number] }> = {
  '80-100': { scoreRange: [650, 720], rankRange: [1000, 10000] },
  '70-79': { scoreRange: [600, 650], rankRange: [10000, 30000] },
  '60-69': { scoreRange: [550, 600], rankRange: [30000, 60000] },
  '50-59': { scoreRange: [500, 550], rankRange: [60000, 100000] },
  '40-49': { scoreRange: [450, 500], rankRange: [100000, 150000] },
  '0-39': { scoreRange: [0, 450], rankRange: [150000, 300000] }
};

/**
 * Get score range key from rank potential score
 */
function getScoreRangeKey(rankPotentialScore: number): string {
  if (rankPotentialScore >= 80) return '80-100';
  if (rankPotentialScore >= 70) return '70-79';
  if (rankPotentialScore >= 60) return '60-69';
  if (rankPotentialScore >= 50) return '50-59';
  if (rankPotentialScore >= 40) return '40-49';
  return '0-39';
}

/**
 * Calculate stability index from signal bands
 */
function calculateStabilityIndex(signalBands: SignalBands, tagExtractions: Array<{ tag: string; count: number }>): number {
  let stabilityScore = 50; // Base

  // Check for stability tags
  const stableTags = tagExtractions.filter(t => t.tag === 'stable_scores');
  const volatileTags = tagExtractions.filter(t => t.tag === 'volatile_scores');

  if (stableTags.length > 0 && stableTags[0].count > 0) {
    stabilityScore += 30;
  }

  if (volatileTags.length > 0 && volatileTags[0].count > 0) {
    stabilityScore -= 30;
  }

  // Consistency in signal bands (less variance = more stable)
  const scoreValues = [
    signalBands.academic,
    signalBands.cognitive,
    signalBands.mindset,
    signalBands.habits,
    signalBands.rank
  ];
  
  const avg = scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length;
  const variance = scoreValues.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / scoreValues.length;
  const stdDev = Math.sqrt(variance);

  // Lower std dev = higher stability
  if (stdDev < 10) stabilityScore += 20;
  else if (stdDev < 15) stabilityScore += 10;
  else if (stdDev > 25) stabilityScore -= 20;
  else if (stdDev > 20) stabilityScore -= 10;

  return Math.max(0, Math.min(100, stabilityScore));
}

/**
 * Calculate improvement potential
 */
function calculateImprovementPotential(signalBands: SignalBands): number {
  // High habits + high cognitive = high improvement potential
  const habitsScore = signalBands.habits;
  const cognitiveScore = signalBands.cognitive;

  let potential = 50; // Base

  if (habitsScore >= 70 && cognitiveScore >= 70) {
    potential = 85; // Very high potential
  } else if (habitsScore >= 60 && cognitiveScore >= 60) {
    potential = 70; // High potential
  } else if (habitsScore >= 50 && cognitiveScore >= 50) {
    potential = 60; // Moderate potential
  } else if (habitsScore < 40 || cognitiveScore < 40) {
    potential = 35; // Low potential
  }

  // Academic score also matters
  if (signalBands.academic < 50) {
    potential += 10; // More room to improve academically
  }

  return Math.max(0, Math.min(100, potential));
}

/**
 * Calculate risk level
 */
function calculateRiskLevel(
  signalBands: SignalBands,
  tagExtractions: Array<{ tag: string; count: number }>
): 'low' | 'medium' | 'high' {
  let riskPoints = 0;

  // Check for risk tags
  const riskTags = ['volatile_scores', 'panic_prone', 'high_guessing', 'low_consistency', 'poor_revision'];
  for (const extraction of tagExtractions) {
    if (riskTags.includes(extraction.tag)) {
      riskPoints += extraction.count;
    }
  }

  // Low mindset = risk
  if (signalBands.mindset < 40) riskPoints += 2;

  // Low habits = risk
  if (signalBands.habits < 40) riskPoints += 1;

  // Low stability = risk
  const stabilityIndex = calculateStabilityIndex(signalBands, tagExtractions);
  if (stabilityIndex < 40) riskPoints += 2;

  if (riskPoints >= 5) return 'high';
  if (riskPoints >= 3) return 'medium';
  return 'low';
}

/**
 * Calculate confidence level
 */
function calculateConfidenceLevel(
  rankPotentialScore: number,
  stabilityIndex: number,
  mindsetScore: number,
  hasMockScores: boolean
): number {
  // Base confidence based on rank potential
  let confidence = 50;
  if (rankPotentialScore >= 80) confidence = 80;
  else if (rankPotentialScore >= 70) confidence = 70;
  else if (rankPotentialScore >= 60) confidence = 65;
  else if (rankPotentialScore >= 50) confidence = 55;
  else confidence = 45;

  // Adjustments
  if (stabilityIndex >= 70) confidence += 5;
  else if (stabilityIndex < 40) confidence -= 5;

  if (mindsetScore >= 70) confidence += 5;
  else if (mindsetScore < 40) confidence -= 5;

  if (hasMockScores) confidence += 5;

  return Math.max(40, Math.min(90, confidence));
}

/**
 * Predict rank for JEE or NEET
 */
export function predictRank(
  signalBands: SignalBands,
  examType: ExamType,
  tagExtractions: Array<{ tag: string; count: number }>,
  hasMockScores: boolean = false
): RankPrediction {
  const rankPotentialScore = signalBands.rank;
  const scoreRangeKey = getScoreRangeKey(rankPotentialScore);
  
  // Get base mapping
  const mapping = examType === 'jee' ? JEE_SCORE_RANK_MAP[scoreRangeKey] : NEET_SCORE_RANK_MAP[scoreRangeKey];
  
  if (!mapping) {
    throw new Error(`Invalid score range key: ${scoreRangeKey} for exam type: ${examType}`);
  }
  
  const [scoreLow, scoreHigh] = mapping.scoreRange;
  let [rankLow, rankHigh] = mapping.rankRange;

  // Calculate stability and improvement potential
  const stabilityIndex = calculateStabilityIndex(signalBands, tagExtractions);
  const improvementPotential = calculateImprovementPotential(signalBands);
  const riskLevel = calculateRiskLevel(signalBands, tagExtractions);
  const confidenceLevel = calculateConfidenceLevel(
    rankPotentialScore,
    stabilityIndex,
    signalBands.mindset,
    hasMockScores
  );

  // Adjust rank range based on stability
  if (stabilityIndex >= 70) {
    // High stability: narrow the range
    const range = rankHigh - rankLow;
    const newRankLow = rankLow + (range * 0.1);
    const newRankHigh = rankHigh - (range * 0.1);
    // Ensure rankHigh >= rankLow after adjustment
    if (newRankHigh >= newRankLow) {
      rankLow = newRankLow;
      rankHigh = newRankHigh;
    }
    // If adjustment would invert range, skip it
  } else if (stabilityIndex < 40) {
    // Low stability: widen the range
    const range = rankHigh - rankLow;
    rankLow = Math.max(1, rankLow - (range * 0.2));
    rankHigh = rankHigh + (range * 0.2);
  }

  // Adjust based on mindset
  if (signalBands.mindset >= 70) {
    // High mindset: can perform better
    const adjustment = (rankHigh - rankLow) * 0.15;
    const newRankLow = Math.max(1, rankLow - adjustment);
    const newRankHigh = Math.max(newRankLow + 1, rankHigh - adjustment); // Ensure rankHigh > rankLow
    rankLow = newRankLow;
    rankHigh = newRankHigh;
  } else if (signalBands.mindset < 40) {
    // Low mindset: may perform worse
    const adjustment = (rankHigh - rankLow) * 0.15;
    rankLow = rankLow + adjustment;
    rankHigh = rankHigh + adjustment;
  }

  // Calculate best case and worst case
  // Ensure rankHigh >= rankLow (safety check)
  if (rankHigh < rankLow) {
    // Fix inverted range by swapping if needed
    const temp = rankLow;
    rankLow = Math.min(rankLow, rankHigh);
    rankHigh = Math.max(temp, rankHigh);
  }
  const range = Math.max(0, rankHigh - rankLow); // Ensure non-negative range
  const bestCaseLow = Math.max(1, rankLow - (range * 0.3));
  const bestCaseHigh = Math.max(1, rankLow);
  const worstCaseLow = rankHigh;
  const worstCaseHigh = rankHigh + (range * 0.3);

  // Calculate estimated score (middle of range)
  const estimatedScore = Math.round((scoreLow + scoreHigh) / 2);

  return {
    estimatedScore,
    scoreRangeLow: scoreLow,
    scoreRangeHigh: scoreHigh,
    predictedRankRange: `${Math.round(rankLow).toLocaleString()}-${Math.round(rankHigh).toLocaleString()}`,
    rankRangeLow: Math.round(rankLow),
    rankRangeHigh: Math.round(rankHigh),
    stabilityIndex,
    improvementPotential,
    confidenceLevel,
    riskLevel,
    bestCaseRank: `${Math.round(bestCaseLow).toLocaleString()}-${Math.round(bestCaseHigh).toLocaleString()}`,
    worstCaseRank: `${Math.round(worstCaseLow).toLocaleString()}-${Math.round(worstCaseHigh).toLocaleString()}`
  };
}

/**
 * Format rank prediction for display
 */
export function formatRankPrediction(prediction: RankPrediction): {
  mainPrediction: string;
  confidence: string;
  risk: string;
  scenarios: {
    best: string;
    realistic: string;
    worst: string;
  };
} {
  const riskColors = {
    low: '🟢',
    medium: '🟡',
    high: '🔴'
  };

  return {
    mainPrediction: `Rank ${prediction.predictedRankRange}`,
    confidence: `${prediction.confidenceLevel}% confidence`,
    risk: `${riskColors[prediction.riskLevel]} ${prediction.riskLevel.toUpperCase()} RISK`,
    scenarios: {
      best: `Best Case: Rank ${prediction.bestCaseRank}`,
      realistic: `Realistic: Rank ${prediction.predictedRankRange}`,
      worst: `Worst Case: Rank ${prediction.worstCaseRank}`
    }
  };
}

