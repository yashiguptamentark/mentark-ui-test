/**
 * Context Builder for B.Sc Biotechnology Path Stimulation
 */

import { BScBiotechAnalytics, BScBiotechSignals, InsightCard } from './analytics-builder';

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

export function buildStudentProfileContext(
  analytics: BScBiotechAnalytics,
  signals: BScBiotechSignals,
  age: number = 19
): StudentProfileContext {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  const financialPressure = getFinancialPressureLevel(signals);
  const incomeUrgency = getIncomeUrgencyLevel(signals);
  const familySupport = 'medium' as const;
  
  const executionCard = cardMap.get('research_capability');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  
  const topClusters = analytics.top_clusters || [];
  
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  const studentProfile = buildProfileSummary(analytics, signals);
  
  return {
    age,
    year: analytics.year,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(0.5),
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

function getFinancialPressureLevel(signals: BScBiotechSignals): 'high' | 'medium' | 'low' {
  return 'medium';
}

function getIncomeUrgencyLevel(signals: BScBiotechSignals): 'high' | 'medium' | 'low' {
  return 'medium';
}

function buildProfileSummary(analytics: BScBiotechAnalytics, signals: BScBiotechSignals): string {
  const parts: string[] = [];
  
  const labCard = analytics.insight_cards.find(c => c.card_id === 'lab_research_readiness');
  if (labCard) {
    parts.push(`${labCard.band} lab readiness`);
  }
  
  const researchCard = analytics.insight_cards.find(c => c.card_id === 'research_capability');
  if (researchCard) {
    parts.push(`${researchCard.band} research capability`);
  }
  
  return parts.length > 0 
    ? `Student with ${parts.join(', ')}`
    : 'B.Sc Biotechnology student building foundational skills';
}

