/**
 * Context Builder for BCA
 */

import { BCAAnalytics, BCASignals, InsightCard } from './analytics-builder';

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

export function buildStudentProfileContext(analytics: BCAAnalytics, signals: BCASignals, age: number = 19): StudentProfileContext {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  const executionCard = cardMap.get('execution_reliability');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  
  return {
    age,
    year: analytics.year,
    studentProfile: buildProfileSummary(analytics, signals),
    financialPressure: 'medium',
    incomeUrgency: 'medium',
    familySupport: 'medium',
    financialReadiness: scoreToLevel(0.5),
    executionReliability,
    topClusters: analytics.top_clusters || [],
    insightCards: analytics.insight_cards,
    topStrengths: sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' ')),
    topWeaknesses: sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' ')),
    analyticsSignals: analytics.signals_summary
  };
}

function scoreToLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.67) return 'high';
  if (score >= 0.33) return 'medium';
  return 'low';
}

function buildProfileSummary(analytics: BCAAnalytics, signals: BCASignals): string {
  const parts: string[] = [];
  const progCard = analytics.insight_cards.find(c => c.card_id === 'programming_logic');
  if (progCard) parts.push(`${progCard.band} programming logic`);
  const sysCard = analytics.insight_cards.find(c => c.card_id === 'systems_thinking');
  if (sysCard) parts.push(`${sysCard.band} systems thinking`);
  return parts.length > 0 ? `Student with ${parts.join(', ')}` : 'BCA student building foundational skills';
}

