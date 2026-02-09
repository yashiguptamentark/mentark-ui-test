/**
 * JEE REPEATER RANK GROWTH SIMULATION
 * 
 * Simulates rank improvement scenarios based on chapter-level improvements for JEE Main
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { JEEChapterAnalysis, getTopPriorityJEERepeaterChapters, analyzeJEERepeaterChapters } from './jeeRepeaterChapterAnalysis';

export interface JEERankGrowthScenario {
  name: string;
  description: string;
  chaptersToImprove: number;
  improvementPercentage: number;
  predictedScore: number; // JEE Main score (0-300)
  predictedRank: string;
  probability: number;
  timeRequired: string;
}

export interface JEERankGrowthAnalysis {
  currentRank: string;
  targetRank: string;
  rankGap: string;
  currentScore: number; // JEE Main score (0-300)
  targetScore: number;
  requiredScoreImprovement: number;
  feasibility: 'highly_achievable' | 'achievable' | 'challenging' | 'unrealistic';
  scenarios: JEERankGrowthScenario[];
  recommendedScenario: JEERankGrowthScenario | null;
}

/**
 * JEE Main Score to Rank mapping (approximate, based on historical data)
 */
function scoreToRank(score: number): string {
  // Approximate mapping based on JEE Main 2023-2024 data
  if (score >= 280) return '1-100';
  if (score >= 260) return '100-1,000';
  if (score >= 240) return '1,000-5,000';
  if (score >= 220) return '5,000-10,000';
  if (score >= 200) return '10,000-25,000';
  if (score >= 180) return '25,000-50,000';
  if (score >= 160) return '50,000-1,00,000';
  if (score >= 140) return '1,00,000-2,00,000';
  if (score >= 120) return '2,00,000-3,00,000';
  if (score >= 100) return '3,00,000-5,00,000';
  return '5,00,000+';
}

/**
 * Rank to Score mapping (reverse)
 */
function rankToScore(rank: string): number {
  // Extract numeric rank from string like "10,000-25,000"
  const match = rank.match(/(\d+)[,\d]*/);
  if (!match) return 150; // Default
  
  const rankNum = parseInt(match[1].replace(/,/g, ''));
  
  // Approximate score needed for this rank (JEE Main: 0-300)
  if (rankNum <= 100) return 280;
  if (rankNum <= 1000) return 260;
  if (rankNum <= 5000) return 240;
  if (rankNum <= 10000) return 220;
  if (rankNum <= 25000) return 200;
  if (rankNum <= 50000) return 180;
  if (rankNum <= 100000) return 160;
  if (rankNum <= 200000) return 140;
  if (rankNum <= 300000) return 120;
  if (rankNum <= 500000) return 100;
  return 80;
}

/**
 * Calculate score improvement from chapter improvements
 */
function calculateScoreFromChapters(
  chapters: JEEChapterAnalysis[],
  improvementPercentage: number
): number {
  let totalImprovement = 0;
  
  for (const chapter of chapters) {
    // Calculate marks gained from improving this chapter (JEE Main: 1-4 marks per chapter)
    const currentMarks = (chapter.currentReadiness / 100) * chapter.jeeWeightage;
    const improvedMarks = Math.min(
      chapter.jeeWeightage,
      currentMarks + (chapter.improvementPotential / 100) * chapter.jeeWeightage * (improvementPercentage / 100)
    );
    totalImprovement += improvedMarks - currentMarks;
  }
  
  return Math.round(totalImprovement * 10) / 10;
}

/**
 * Estimate time required for scenario
 */
function estimateTimeRequired(chapters: JEEChapterAnalysis[], improvementPercentage: number): string {
  const timeMap: Record<string, number> = {
    '1 week': 1,
    '2 weeks': 2,
    '3 weeks': 3,
    '4 weeks': 4
  };
  
  let totalWeeks = 0;
  for (const chapter of chapters) {
    totalWeeks += timeMap[chapter.timeRequired] || 2;
  }
  
  // Adjust for improvement percentage (partial improvement takes less time)
  totalWeeks = Math.ceil(totalWeeks * (improvementPercentage / 100));
  
  if (totalWeeks <= 4) return `${totalWeeks} weeks`;
  if (totalWeeks <= 12) return `${Math.ceil(totalWeeks / 4)} months`;
  return `${Math.ceil(totalWeeks / 12)} months`;
}

/**
 * Calculate probability of success
 */
function calculateProbability(
  currentScore: number,
  targetScore: number,
  improvementPercentage: number,
  scoreStability: number
): number {
  const scoreGap = targetScore - currentScore;
  const improvementNeeded = scoreGap / (300 - currentScore); // Normalized for JEE Main (0-300)
  
  // Base probability from improvement percentage
  let probability = improvementPercentage;
  
  // Adjust for score stability (higher stability = higher probability)
  probability *= (scoreStability / 100);
  
  // Adjust for gap size (smaller gap = higher probability)
  if (improvementNeeded < 0.1) probability *= 1.2;
  else if (improvementNeeded < 0.2) probability *= 1.0;
  else if (improvementNeeded < 0.3) probability *= 0.8;
  else probability *= 0.6;
  
  return Math.min(95, Math.max(5, Math.round(probability)));
}

/**
 * Generate rank growth scenarios
 */
export function generateJEERankGrowthScenarios(
  finalSignals: FinalSignals,
  targetRank?: string
): JEERankGrowthAnalysis {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  const currentScore = signals.currentMockAverage || 150; // JEE Main score (0-300)
  const currentRank = scoreToRank(currentScore);
  
  // Determine target rank
  let target = targetRank;
  if (!target) {
    // Infer from responses or use default
    const targetTags = finalSignals.tagExtractions?.find(t => t.tag.includes('target_rank'));
    if (targetTags) {
      // Map tag to rank
      if (targetTags.tag.includes('top_100')) target = '1-100';
      else if (targetTags.tag.includes('top_1k')) target = '1,000-5,000';
      else if (targetTags.tag.includes('top_10k')) target = '10,000-25,000';
      else if (targetTags.tag.includes('top_50k')) target = '50,000-1,00,000';
      else target = '1,00,000-2,00,000';
    } else {
      target = '50,000-1,00,000'; // Default
    }
  }
  
  const targetScore = rankToScore(target);
  const requiredImprovement = targetScore - currentScore;
  
  // Analyze chapters
  const chapterAnalyses = analyzeJEERepeaterChapters(finalSignals);
  const topChapters = getTopPriorityJEERepeaterChapters(chapterAnalyses, 15);
  
  // Generate scenarios
  const scenarios: JEERankGrowthScenario[] = [];
  
  // Scenario 1: Conservative (improve 5 chapters by 20%)
  const conservativeChapters = topChapters.slice(0, 5);
  const conservativeScore = currentScore + calculateScoreFromChapters(conservativeChapters, 20);
  scenarios.push({
    name: 'Conservative Improvement',
    description: 'Focus on 5 high-priority chapters with moderate improvement',
    chaptersToImprove: 5,
    improvementPercentage: 20,
    predictedScore: Math.round(conservativeScore),
    predictedRank: scoreToRank(conservativeScore),
    probability: calculateProbability(currentScore, conservativeScore, 20, signals.scoreStability || 50),
    timeRequired: estimateTimeRequired(conservativeChapters, 20)
  });
  
  // Scenario 2: Moderate (improve 8 chapters by 40%)
  const moderateChapters = topChapters.slice(0, 8);
  const moderateScore = currentScore + calculateScoreFromChapters(moderateChapters, 40);
  scenarios.push({
    name: 'Moderate Improvement',
    description: 'Focus on 8 high-priority chapters with significant improvement',
    chaptersToImprove: 8,
    improvementPercentage: 40,
    predictedScore: Math.round(moderateScore),
    predictedRank: scoreToRank(moderateScore),
    probability: calculateProbability(currentScore, moderateScore, 40, signals.scoreStability || 50),
    timeRequired: estimateTimeRequired(moderateChapters, 40)
  });
  
  // Scenario 3: Aggressive (improve 12 chapters by 60%)
  const aggressiveChapters = topChapters.slice(0, 12);
  const aggressiveScore = currentScore + calculateScoreFromChapters(aggressiveChapters, 60);
  scenarios.push({
    name: 'Aggressive Improvement',
    description: 'Focus on 12 high-priority chapters with maximum improvement',
    chaptersToImprove: 12,
    improvementPercentage: 60,
    predictedScore: Math.round(aggressiveScore),
    predictedRank: scoreToRank(aggressiveScore),
    probability: calculateProbability(currentScore, aggressiveScore, 60, signals.scoreStability || 50),
    timeRequired: estimateTimeRequired(aggressiveChapters, 60)
  });
  
  // Determine feasibility
  let feasibility: 'highly_achievable' | 'achievable' | 'challenging' | 'unrealistic' = 'achievable';
  if (requiredImprovement <= 20 && scenarios[0].probability >= 70) {
    feasibility = 'highly_achievable';
  } else if (requiredImprovement <= 40 && scenarios[1].probability >= 60) {
    feasibility = 'achievable';
  } else if (requiredImprovement <= 60 && scenarios[2].probability >= 50) {
    feasibility = 'challenging';
  } else {
    feasibility = 'unrealistic';
  }
  
  // Select recommended scenario (moderate is usually best balance)
  const recommendedScenario = scenarios[1] || scenarios[0] || null;
  
  return {
    currentRank,
    targetRank: target,
    rankGap: `${currentRank} → ${target}`,
    currentScore: Math.round(currentScore),
    targetScore: Math.round(targetScore),
    requiredScoreImprovement: Math.round(requiredImprovement),
    feasibility,
    scenarios,
    recommendedScenario,
  };
}

