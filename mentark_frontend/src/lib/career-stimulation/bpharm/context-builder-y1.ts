/**
 * Context Builder for BPharm Year 1 Path Stimulation
 * 
 * Maps Year 1 analytics data to template variables for AI generation
 * Year 1 Focus: Foundation building, early awareness, no pressure
 */

import { BPharmY1Analytics, BPharmY1Signals, InsightCard } from '@/lib/analytics/bpharm-y1-analytics';
import { StudentProfileContext } from './context-builder';

/**
 * Build student profile context from Year 1 analytics
 */
export function buildStudentProfileContextY1(
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals,
  age: number = 17
): StudentProfileContext {
  // Get insight card scores
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card.score]));
  
  // Financial signals (Year 1 has minimal financial pressure)
  const financialCard = cardMap.get('financial_psychology');
  const financialPressure = 'low' as const; // Year 1 is foundation, not urgent
  const incomeUrgency = 'low' as const; // Year 1 is exploration, not urgent
  const familySupport = 'high' as const; // Year 1 assumes family support
  
  // Execution signals (use adjustment or clarity as proxy)
  const adjustmentCard = cardMap.get('adjustment_settlement');
  const clarityCard = cardMap.get('clarity_stage');
  const executionReliability = scoreToLevel(adjustmentCard || clarityCard || 0.5);
  
  // Top clusters (Year 1 doesn't have clusters, use empty array)
  const topClusters: string[] = [];
  
  // Strengths and weaknesses from insight cards
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummaryY1(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummaryY1(analytics, signals);
  
  return {
    age,
    year: 1,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(financialCard || 0.5),
    executionReliability,
    topClusters,
    insightCards: analytics.insight_cards,
    topStrengths,
    topWeaknesses,
    analyticsSignals
  };
}

/**
 * Convert score to level
 */
function scoreToLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.67) return 'high';
  if (score >= 0.33) return 'medium';
  return 'low';
}

/**
 * Build human-readable profile summary for Year 1
 */
function buildProfileSummaryY1(analytics: BPharmY1Analytics, signals: BPharmY1Signals): string {
  const parts: string[] = [];
  
  // Adjustment settlement (Year 1 key signal)
  const adjustmentCard = analytics.insight_cards.find(c => c.card_id === 'adjustment_settlement');
  if (adjustmentCard) {
    const level = scoreToLevel(adjustmentCard.score);
    parts.push(`${level} adjustment to college`);
  }
  
  // Lab comfort (Year 1 key signal)
  const labComfortCard = analytics.insight_cards.find(c => c.card_id === 'lab_comfort');
  if (labComfortCard) {
    const level = scoreToLevel(labComfortCard.score);
    parts.push(`${level} lab and practical comfort`);
  }
  
  // Learning style (Year 1 key signal)
  const learningStyleCard = analytics.insight_cards.find(c => c.card_id === 'learning_style');
  if (learningStyleCard) {
    const level = scoreToLevel(learningStyleCard.score);
    parts.push(`${level} learning style awareness`);
  }
  
  // Clarity stage (Year 1 specific)
  const clarityCard = analytics.insight_cards.find(c => c.card_id === 'clarity_stage');
  if (clarityCard) {
    const level = scoreToLevel(clarityCard.score);
    parts.push(`${level} clarity stage`);
  }
  
  // Year 1 doesn't have top_clusters, skip this
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'building foundation and exploring interests';
}

/**
 * Build analytics signals summary for Year 1
 */
function buildAnalyticsSignalsSummaryY1(analytics: BPharmY1Analytics, signals: BPharmY1Signals): string {
  const parts: string[] = [];
  
  // Top insight cards
  const topCards = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(card => `${card.card_id.replace(/_/g, ' ')} (${card.band})`);
  
  if (topCards.length > 0) {
    parts.push(`Top insights: ${topCards.join(', ')}`);
  }
  
  // Career awareness (Year 1 specific signals)
  const awareness: string[] = [];
  if (signals.bpharm_y1_career_awareness_manufacturing && signals.bpharm_y1_career_awareness_manufacturing > 0.4) {
    awareness.push('manufacturing');
  }
  if (signals.bpharm_y1_career_awareness_clinical && signals.bpharm_y1_career_awareness_clinical > 0.4) {
    awareness.push('clinical');
  }
  if (signals.bpharm_y1_career_awareness_regulatory && signals.bpharm_y1_career_awareness_regulatory > 0.4) {
    awareness.push('regulatory');
  }
  if (signals.bpharm_y1_career_awareness_commercial && signals.bpharm_y1_career_awareness_commercial > 0.4) {
    awareness.push('commercial');
  }
  if (signals.bpharm_y1_career_awareness_academic && signals.bpharm_y1_career_awareness_academic > 0.4) {
    awareness.push('academic');
  }
  
  if (awareness.length > 0) {
    parts.push(`Career awareness: ${awareness.join(', ')}`);
  }
  
  // Skill interests (Year 1 specific)
  const skillInterests: string[] = [];
  if (signals.bpharm_y1_skill_interest_writing && signals.bpharm_y1_skill_interest_writing > 0.4) {
    skillInterests.push('writing');
  }
  if (signals.bpharm_y1_skill_interest_data && signals.bpharm_y1_skill_interest_data > 0.4) {
    skillInterests.push('data');
  }
  if (signals.bpharm_y1_skill_interest_communication && signals.bpharm_y1_skill_interest_communication > 0.4) {
    skillInterests.push('communication');
  }
  
  if (skillInterests.length > 0) {
    parts.push(`Skill interests: ${skillInterests.join(', ')}`);
  }
  
  return parts.join('. ');
}


