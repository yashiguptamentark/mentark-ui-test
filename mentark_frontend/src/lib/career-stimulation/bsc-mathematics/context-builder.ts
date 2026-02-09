/**
 * Context Builder for B.Sc Mathematics
 */

import { BScMathAnalytics, BScMathSignals, InsightCard } from './analytics-builder';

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
  analytics: BScMathAnalytics, 
  signals: BScMathSignals, 
  age: number = 19,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): StudentProfileContext {
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  const executionCard = cardMap.get('proof_capability') || cardMap.get('mathematical_reasoning');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  
  return {
    age,
    year: analytics.year,
    studentProfile: buildProfileSummary(analytics, signals, profile),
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

function buildProfileSummary(
  analytics: BScMathAnalytics, 
  signals: BScMathSignals,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): string {
  const parts: string[] = [];
  
  // Add profile information if available
  if (profile?.full_name) {
    parts.push(profile.full_name);
  }
  if (profile?.college_name || profile?.institution_name) {
    const institution = profile.college_name || profile.institution_name;
    if (institution) parts.push(`from ${institution}`);
  }
  if (profile?.city_name || profile?.city_state) {
    const location = profile.city_state ? `${profile.city_name}, ${profile.city_state}` : profile.city_name;
    if (location) parts.push(`in ${location}`);
  }
  
  const mathCard = analytics.insight_cards.find(c => c.card_id === 'mathematical_reasoning');
  if (mathCard) parts.push(`${mathCard.band} mathematical reasoning`);
  const proofCard = analytics.insight_cards.find(c => c.card_id === 'proof_capability');
  if (proofCard) parts.push(`${proofCard.band} proof capability`);
  
  if (parts.length > 0) {
    return parts.join(' - ');
  }
  return 'B.Sc Mathematics student building foundational skills';
}

