/**
 * Context Builder for BPharm Path Stimulation
 * 
 * Maps analytics data to template variables for AI generation
 */

import { BPharmY4Analytics, BPharmY4Signals, InsightCard } from '@/lib/analytics/bpharm-y4-analytics';

export interface StudentProfileContext {
  // Basic info
  age: number;
  year: number;
  
  // Profile summary (human-readable)
  studentProfile: string;
  
  // Financial
  financialPressure: 'high' | 'medium' | 'low';
  incomeUrgency: 'high' | 'medium' | 'low';
  familySupport: 'high' | 'medium' | 'low';
  financialReadiness: 'high' | 'medium' | 'low';
  
  // Execution
  executionReliability: 'high' | 'medium' | 'low';
  
  // Career clusters
  topClusters: string[];
  
  // Insight cards
  insightCards: InsightCard[];
  
  // Strengths and weaknesses
  topStrengths: string[];
  topWeaknesses: string[];
  
  // Analytics signals (human-readable summary)
  analyticsSignals: string;
  
  // Alternative paths (for comparison)
  alternativePaths?: string[];
}

/**
 * Build student profile context from analytics
 */
export function buildStudentProfileContext(
  analytics: BPharmY4Analytics,
  signals: BPharmY4Signals,
  age: number = 20
): StudentProfileContext {
  // Get insight card scores
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  // Financial signals
  const financialReadinessCard = cardMap.get('financial_readiness');
  const financialPressure = getFinancialPressureLevel(signals);
  const incomeUrgency = getIncomeUrgencyLevel(signals);
  const familySupport = getFamilySupportLevel(signals);
  
  // Execution signals
  const executionCard = cardMap.get('execution_reliability');
  const executionReliability = scoreToLevel(executionCard?.score || 0.5);
  
  // Top clusters
  const topClusters = analytics.top_clusters || [];
  
  // Strengths and weaknesses from insight cards
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummary(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummary(analytics, signals);
  
  return {
    age,
    year: 4,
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
    analyticsSignals
  };
}

/**
 * Get financial pressure level from signals
 */
function getFinancialPressureLevel(signals: BPharmY4Signals): 'high' | 'medium' | 'low' {
  // Map from signals - adjust based on actual signal names
  const pressure = signals.bpharm_financial_pressure || 0;
  if (pressure >= 0.67) return 'high';
  if (pressure >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get income urgency level from signals
 */
function getIncomeUrgencyLevel(signals: BPharmY4Signals): 'high' | 'medium' | 'low' {
  const urgency = signals.bpharm_income_urgency || 0;
  if (urgency >= 0.67) return 'high';
  if (urgency >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get family support level from signals
 */
function getFamilySupportLevel(signals: BPharmY4Signals): 'high' | 'medium' | 'low' {
  const support = signals.bpharm_family_support || 0;
  if (support >= 0.67) return 'high';
  if (support >= 0.33) return 'medium';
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
 * Build human-readable profile summary
 */
function buildProfileSummary(analytics: BPharmY4Analytics, signals: BPharmY4Signals): string {
  const parts: string[] = [];
  
  // Financial
  const financialPressure = getFinancialPressureLevel(signals);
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
  
  // Work structure
  const workStructureCard = analytics.insight_cards.find(c => c.card_id === 'work_structure');
  if (workStructureCard) {
    const level = scoreToLevel(workStructureCard.score);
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
 * Build analytics signals summary
 */
function buildAnalyticsSignalsSummary(analytics: BPharmY4Analytics, signals: BPharmY4Signals): string {
  const parts: string[] = [];
  
  // Top insight cards
  const topCards = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(card => `${card.card_id.replace(/_/g, ' ')} (${card.band})`);
  
  if (topCards.length > 0) {
    parts.push(`Top insights: ${topCards.join(', ')}`);
  }
  
  // Career interests
  const interests: string[] = [];
  if (signals.bpharm_industry_path_interest && signals.bpharm_industry_path_interest > 0.6) {
    interests.push('industry');
  }
  if (signals.bpharm_clinical_path_interest && signals.bpharm_clinical_path_interest > 0.6) {
    interests.push('clinical');
  }
  if (signals.bpharm_commercial_path_interest && signals.bpharm_commercial_path_interest > 0.6) {
    interests.push('commercial');
  }
  
  if (interests.length > 0) {
    parts.push(`Career interests: ${interests.join(', ')}`);
  }
  
  return parts.join('. ');
}


