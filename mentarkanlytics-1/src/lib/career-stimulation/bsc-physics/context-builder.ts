/**
 * Context Builder for B.Sc Physics
 */

import { BScPhysicsAnalyticsStructured, BScPhysicsSignals, InsightCard } from './analytics-builder';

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
  analytics: BScPhysicsAnalyticsStructured,
  signals: BScPhysicsSignals,
  age: number = 19,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): StudentProfileContext {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  // Extract financial pressure from signals
  const financialPressureValue = (signals as any).financial_pressure || 0;
  const financialPressure = financialPressureValue > 0.67 ? 'high' : financialPressureValue > 0.33 ? 'medium' : 'low';
  const incomeUrgency = financialPressure;
  const familySupport = (signals as any).family_support ? 
    ((signals as any).family_support > 0.67 ? 'high' : (signals as any).family_support > 0.33 ? 'medium' : 'low') : 'medium';
  
  const executionCard = cardMap.get('experimental_affinity') || cardMap.get('research_interest');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  
  return {
    age,
    year: analytics.year,
    studentProfile: buildProfileSummary(analytics, signals),
    financialPressure,
    incomeUrgency,
    familySupport,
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

function buildProfileSummary(analytics: BScPhysicsAnalyticsStructured, signals: BScPhysicsSignals): string {
  const parts: string[] = [];
  const researchCard = analytics.insight_cards.find(c => c.card_id === 'research_interest');
  if (researchCard) parts.push(`${researchCard.band} research interest`);
  const mathCard = analytics.insight_cards.find(c => c.card_id === 'mathematical_readiness');
  if (mathCard) parts.push(`${mathCard.band} mathematical readiness`);
  return parts.length > 0 ? `Student with ${parts.join(', ')}` : 'B.Sc Physics student building foundational skills';
}

