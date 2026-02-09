/**
 * Context Builder for B.Sc CS Path Stimulation
 * 
 * Maps analytics data to template variables for AI generation
 */

import { BScCSAnalytics, BScCSSignals, InsightCard } from './analytics-builder';

export interface StudentProfileContext {
  age: number;
  year: number;
  studentProfile: string;
  financialPressure: 'high' | 'medium' | 'low';
  incomeUrgency: 'high' | 'medium' | 'low';
  familySupport: 'high' | 'medium' | 'low';
  financialReadiness: 'high' | 'medium' | 'low';
  executionReliability: 'high' | 'medium' | 'low';
  topClusters: string[];
  insightCards: InsightCard[];
  topStrengths: string[];
  topWeaknesses: string[];
  analyticsSignals: string;
  alternativePaths?: string[];
}

/**
 * Build student profile context from analytics
 */
export function buildStudentProfileContext(
  analytics: BScCSAnalytics,
  signals: BScCSSignals,
  age: number = 19
): StudentProfileContext {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  // Financial signals (simplified - can be enhanced)
  const financialPressure = getFinancialPressureLevel(signals);
  const incomeUrgency = getIncomeUrgencyLevel(signals);
  const familySupport = 'medium' as const; // Default assumption
  
  // Execution signals
  const executionCard = cardMap.get('execution_reliability');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  
  // Top clusters
  const topClusters = analytics.top_clusters || [];
  
  // Strengths and weaknesses
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  // Build profile summary
  const studentProfile = buildProfileSummary(analytics, signals);
  
  return {
    age,
    year: analytics.year,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(0.5), // Default
    executionReliability,
    topClusters,
    insightCards: analytics.insight_cards,
    topStrengths,
    topWeaknesses,
    analyticsSignals: analytics.signals_summary
  };
}

function scoreToLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.67) return 'high';
  if (score >= 0.33) return 'medium';
  return 'low';
}

function getFinancialPressureLevel(signals: BScCSSignals): 'high' | 'medium' | 'low' {
  // Simplified - can be enhanced with actual financial signals
  return 'medium';
}

function getIncomeUrgencyLevel(signals: BScCSSignals): 'high' | 'medium' | 'low' {
  // Simplified - can be enhanced with actual financial signals
  return 'medium';
}

function buildProfileSummary(analytics: BScCSAnalytics, signals: BScCSSignals): string {
  const parts: string[] = [];
  
  const programmingCard = analytics.insight_cards.find(c => c.card_id === 'programming_logic_strength');
  if (programmingCard) {
    parts.push(`${programmingCard.band} programming logic`);
  }
  
  const systemsCard = analytics.insight_cards.find(c => c.card_id === 'systems_thinking');
  if (systemsCard) {
    parts.push(`${systemsCard.band} systems thinking`);
  }
  
  const executionCard = analytics.insight_cards.find(c => c.card_id === 'execution_reliability');
  if (executionCard) {
    parts.push(`${executionCard.band} execution reliability`);
  }
  
  return parts.length > 0 
    ? `Student with ${parts.join(', ')}`
    : 'B.Sc Computer Science student building foundational skills';
}

