/**
 * NEET REPEATER RANK GROWTH SIMULATION
 * 
 * Simulates rank improvement scenarios based on chapter-level improvements
 */

import { FinalSignals } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';
import { ChapterAnalysis, getTopPriorityChapters, analyzeRepeaterChapters } from './neetRepeaterChapterAnalysis';

export interface RankGrowthScenario {
  name: string;
  description: string;
  chaptersToImprove: number;
  improvementPercentage: number;
  predictedScore: number;
  predictedRank: string;
  probability: number;
  timeRequired: string;
}

export interface RankGrowthAnalysis {
  currentRank: string;
  targetRank: string;
  rankGap: string;
  currentScore: number;
  targetScore: number;
  requiredScoreImprovement: number;
  feasibility: 'highly_achievable' | 'achievable' | 'challenging' | 'unrealistic';
  scenarios: RankGrowthScenario[];
  recommendedScenario: RankGrowthScenario | null;
}

/**
 * NEET Score to Rank mapping (approximate, based on historical data)
 */
function scoreToRank(score: number): string {
  // Approximate mapping based on NEET 2023-2024 data
  if (score >= 700) return '1-100';
  if (score >= 680) return '100-1,000';
  if (score >= 650) return '1,000-5,000';
  if (score >= 620) return '5,000-10,000';
  if (score >= 590) return '10,000-25,000';
  if (score >= 560) return '25,000-50,000';
  if (score >= 530) return '50,000-1,00,000';
  if (score >= 500) return '1,00,000-2,00,000';
  if (score >= 470) return '2,00,000-3,00,000';
  if (score >= 440) return '3,00,000-5,00,000';
  return '5,00,000+';
}

/**
 * Rank to Score mapping (reverse)
 */
function rankToScore(rank: string): number {
  // Extract numeric rank from string like "10,000-25,000"
  const match = rank.match(/(\d+)[,\d]*/);
  if (!match) return 500; // Default
  
  const rankNum = parseInt(match[1].replace(/,/g, ''));
  
  // Approximate score needed for this rank
  if (rankNum <= 100) return 700;
  if (rankNum <= 1000) return 680;
  if (rankNum <= 5000) return 650;
  if (rankNum <= 10000) return 620;
  if (rankNum <= 25000) return 590;
  if (rankNum <= 50000) return 560;
  if (rankNum <= 100000) return 530;
  if (rankNum <= 200000) return 500;
  if (rankNum <= 300000) return 470;
  if (rankNum <= 500000) return 440;
  return 400;
}

/**
 * Calculate score improvement from chapter improvements
 */
function calculateScoreFromChapters(
  chapters: ChapterAnalysis[],
  improvementPercentage: number
): number {
  let totalImprovement = 0;
  
  for (const chapter of chapters) {
    // Calculate marks gained from improving this chapter
    const currentMarks = (chapter.currentReadiness / 100) * chapter.neetWeightage;
    const improvedMarks = Math.min(
      chapter.neetWeightage,
      currentMarks + (chapter.improvementPotential / 100) * chapter.neetWeightage * (improvementPercentage / 100)
    );
    totalImprovement += improvedMarks - currentMarks;
  }
  
  return Math.round(totalImprovement * 10) / 10;
}

/**
 * Estimate time required for scenario
 */
function estimateTimeRequired(chapters: ChapterAnalysis[], improvementPercentage: number): string {
  // Sum up time required for chapters
  const timeMap: Record<string, number> = {
    '1 week': 1,
    '2 weeks': 2,
    '3 weeks': 3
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
  const improvementNeeded = scoreGap / (720 - currentScore); // Normalized
  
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
export function generateRankGrowthScenarios(
  finalSignals: FinalSignals,
  targetRank?: string
): RankGrowthAnalysis {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  const currentScore = signals.currentMockAverage || 500;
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
  const chapterAnalyses = analyzeRepeaterChapters(finalSignals);
  const topChapters = getTopPriorityChapters(chapterAnalyses, 15);
  
  // Generate scenarios
  const scenarios: RankGrowthScenario[] = [];
  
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
  
  // Scenario 2: Moderate (improve 8 chapters by 30%)
  const moderateChapters = topChapters.slice(0, 8);
  const moderateScore = currentScore + calculateScoreFromChapters(moderateChapters, 30);
  scenarios.push({
    name: 'Moderate Improvement',
    description: 'Focus on 8 high-priority chapters with good improvement',
    chaptersToImprove: 8,
    improvementPercentage: 30,
    predictedScore: Math.round(moderateScore),
    predictedRank: scoreToRank(moderateScore),
    probability: calculateProbability(currentScore, moderateScore, 30, signals.scoreStability || 50),
    timeRequired: estimateTimeRequired(moderateChapters, 30)
  });
  
  // Scenario 3: Aggressive (improve 12 chapters by 40%)
  const aggressiveChapters = topChapters.slice(0, 12);
  const aggressiveScore = currentScore + calculateScoreFromChapters(aggressiveChapters, 40);
  scenarios.push({
    name: 'Aggressive Improvement',
    description: 'Focus on 12 high-priority chapters with significant improvement',
    chaptersToImprove: 12,
    improvementPercentage: 40,
    predictedScore: Math.round(aggressiveScore),
    predictedRank: scoreToRank(aggressiveScore),
    probability: calculateProbability(currentScore, aggressiveScore, 40, signals.scoreStability || 50),
    timeRequired: estimateTimeRequired(aggressiveChapters, 40)
  });
  
  // Scenario 4: Target-focused (improve enough to reach target)
  if (requiredImprovement > 0) {
    // Find minimum chapters needed
    let chaptersNeeded = 0;
    let scoreGained = 0;
    const targetChapters: ChapterAnalysis[] = [];
    
    for (const chapter of topChapters) {
      if (scoreGained >= requiredImprovement) break;
      const improvement = calculateScoreFromChapters([chapter], 35);
      scoreGained += improvement;
      targetChapters.push(chapter);
      chaptersNeeded++;
    }
    
    if (chaptersNeeded > 0 && scoreGained >= requiredImprovement * 0.8) {
      const targetScoreFinal = currentScore + scoreGained;
      scenarios.push({
        name: 'Target-Focused',
        description: `Improve ${chaptersNeeded} chapters to reach target rank`,
        chaptersToImprove: chaptersNeeded,
        improvementPercentage: 35,
        predictedScore: Math.round(targetScoreFinal),
        predictedRank: scoreToRank(targetScoreFinal),
        probability: calculateProbability(currentScore, targetScoreFinal, 35, signals.scoreStability || 50),
        timeRequired: estimateTimeRequired(targetChapters, 35)
      });
    }
  }
  
  // Determine feasibility
  let feasibility: 'highly_achievable' | 'achievable' | 'challenging' | 'unrealistic';
  if (requiredImprovement <= 30) feasibility = 'highly_achievable';
  else if (requiredImprovement <= 60) feasibility = 'achievable';
  else if (requiredImprovement <= 100) feasibility = 'challenging';
  else feasibility = 'unrealistic';
  
  // Find recommended scenario (highest probability with reasonable effort)
  const recommendedScenario = scenarios
    .filter(s => s.probability >= 50)
    .sort((a, b) => {
      // Prefer scenarios with good probability and reasonable chapters
      const scoreA = a.probability - (a.chaptersToImprove * 2);
      const scoreB = b.probability - (b.chaptersToImprove * 2);
      return scoreB - scoreA;
    })[0] || scenarios[0] || null;
  
  return {
    currentRank,
    targetRank: target,
    rankGap: `${currentRank} → ${target}`,
    currentScore: Math.round(currentScore),
    targetScore: Math.round(targetScore),
    requiredScoreImprovement: Math.round(requiredImprovement),
    feasibility,
    scenarios,
    recommendedScenario
  };
}

