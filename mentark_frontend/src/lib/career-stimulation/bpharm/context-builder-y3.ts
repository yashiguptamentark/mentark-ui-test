/**
 * Context Builder for BPharm Year 3 Path Stimulation
 * 
 * Maps Year 3 analytics data to template variables for AI generation
 */

import { BPharmY3Analytics, BPharmY3Signals, InsightCard } from '@/lib/analytics/bpharm-y3-analytics';
import { StudentProfileContext } from './context-builder';

/**
 * Build student profile context from Year 3 analytics
 */
export function buildStudentProfileContextY3(
  analytics: BPharmY3Analytics,
  signals: BPharmY3Signals,
  age: number = 19
): StudentProfileContext {
  // Get insight card scores
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  // Financial signals
  const financialReadinessCard = cardMap.get('financial_readiness');
  const financialPressure = getFinancialPressureLevelY3(signals);
  const incomeUrgency = getIncomeUrgencyLevelY3(signals);
  const familySupport = getFamilySupportLevelY3(signals);
  
  // Execution signals
  const executionCard = cardMap.get('execution_reliability');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  
  // Decision confidence
  const decisionConfidenceCard = cardMap.get('decision_confidence');
  const decisionConfidence = scoreToLevel(decisionConfidenceCard?.score || 0.5);
  
  // Top clusters
  const topClusters = analytics.top_clusters || [];
  
  // Strengths and weaknesses from insight cards
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummaryY3(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummaryY3(analytics, signals);
  
  return {
    age,
    year: 3,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(financialReadinessCard?.score || 0.5),
    executionReliability,
    topClusters,
    insightCards: analytics.insight_cards,
    topStrengths,
    topWeaknesses,
    analyticsSignals,
    decisionConfidence // Add Year 3 specific field
  } as StudentProfileContext & { decisionConfidence: 'high' | 'medium' | 'low' };
}

/**
 * Get financial pressure level from Year 3 signals
 */
function getFinancialPressureLevelY3(signals: BPharmY3Signals): 'high' | 'medium' | 'low' {
  // Year 3 specific: early_income_priority, pg_support, finance_anxiety
  const earlyIncome = signals.bpharm_early_income_priority || 0;
  const financeAnxiety = signals.bpharm_finance_anxiety || 0;
  const pgSupport = (signals.bpharm_pg_support_high || 0) * 2 + (signals.bpharm_pg_support_medium || 0);
  
  // High pressure if: high early income priority OR high finance anxiety OR low PG support
  const pressureScore = (earlyIncome * 0.4) + (financeAnxiety * 0.3) + ((1 - pgSupport) * 0.3);
  
  if (pressureScore >= 0.67) return 'high';
  if (pressureScore >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get income urgency level from Year 3 signals
 */
function getIncomeUrgencyLevelY3(signals: BPharmY3Signals): 'high' | 'medium' | 'low' {
  const urgency = signals.bpharm_early_income_priority || 0;
  if (urgency >= 0.67) return 'high';
  if (urgency >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get family support level from Year 3 signals
 */
function getFamilySupportLevelY3(signals: BPharmY3Signals): 'high' | 'medium' | 'low' {
  const supportHigh = signals.bpharm_pg_support_high || 0;
  const supportMedium = signals.bpharm_pg_support_medium || 0;
  const supportScore = (supportHigh * 2 + supportMedium) / 3;
  
  if (supportScore >= 0.67) return 'high';
  if (supportScore >= 0.33) return 'medium';
  return 'low';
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
 * Build human-readable profile summary for Year 3
 */
function buildProfileSummaryY3(analytics: BPharmY3Analytics, signals: BPharmY3Signals): string {
  const parts: string[] = [];
  
  // Financial
  const financialPressure = getFinancialPressureLevelY3(signals);
  if (financialPressure === 'high') {
    parts.push('high financial pressure');
  } else if (financialPressure === 'medium') {
    parts.push('moderate financial pressure');
  }
  
  // Execution
  const executionCard = analytics.insight_cards.find(c => c.card_id === 'execution_reliability');
  if (executionCard) {
    const level = scoreToLevel(executionCard.score);
    parts.push(`${level} execution reliability`);
  }
  
  // Decision confidence (Year 3 specific)
  const decisionCard = analytics.insight_cards.find(c => c.card_id === 'decision_confidence');
  if (decisionCard) {
    const level = scoreToLevel(decisionCard.score);
    parts.push(`${level} decision confidence`);
  }
  
  // Structure need
  const structureCard = analytics.insight_cards.find(c => c.card_id === 'structure_need');
  if (structureCard) {
    const level = scoreToLevel(structureCard.score);
    parts.push(`${level} preference for structured work`);
  }
  
  // Top clusters
  if (analytics.top_clusters.length > 0) {
    parts.push(`strong alignment with ${analytics.top_clusters[0]} cluster`);
  }
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'developing profile with emerging preferences';
}

/**
 * Build analytics signals summary for Year 3
 */
function buildAnalyticsSignalsSummaryY3(analytics: BPharmY3Analytics, signals: BPharmY3Signals): string {
  const parts: string[] = [];
  
  // Top insight cards
  const topCards = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(card => `${card.card_id.replace(/_/g, ' ')} (${card.band})`);
  
  if (topCards.length > 0) {
    parts.push(`Top insights: ${topCards.join(', ')}`);
  }
  
  // Career interests (Year 3 specific signals)
  const interests: string[] = [];
  if (signals.bpharm_industry_alignment && signals.bpharm_industry_alignment > 0.6) {
    interests.push('industry');
  }
  if (signals.bpharm_clinical_alignment && signals.bpharm_clinical_alignment > 0.6) {
    interests.push('clinical');
  }
  if ((signals.bpharm_research_drive_high || 0) > 0.6 || (signals.bpharm_research_drive_medium || 0) > 0.5) {
    interests.push('research');
  }
  if (signals.bpharm_commercial_alignment && signals.bpharm_commercial_alignment > 0.6) {
    interests.push('commercial');
  }
  if (signals.bpharm_mpharm_interest && signals.bpharm_mpharm_interest > 0.6) {
    interests.push('M.Pharm');
  }
  
  if (interests.length > 0) {
    parts.push(`Career interests: ${interests.join(', ')}`);
  }
  
  // Year 3 specific: M.Pharm consideration
  if (signals.bpharm_mpharm_interest && signals.bpharm_mpharm_interest > 0.5) {
    parts.push('considering M.Pharm');
  }
  
  return parts.join('. ');
}


