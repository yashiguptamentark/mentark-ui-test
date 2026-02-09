/**
 * Context Builder for BPharm Year 2 Path Stimulation
 * 
 * Maps Year 2 analytics data to template variables for AI generation
 * Year 2 Focus: Exploration, not decisions
 */

import { BPharmY2Analytics, BPharmY2Signals, InsightCard } from '@/lib/analytics/bpharm-y2-analytics';
import { StudentProfileContext } from './context-builder';

/**
 * Build student profile context from Year 2 analytics
 */
export function buildStudentProfileContextY2(
  analytics: BPharmY2Analytics,
  signals: BPharmY2Signals,
  age: number = 18
): StudentProfileContext {
  // Get insight card scores
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  // Financial signals (Year 2 is light on financial pressure)
  const financialPsychologyCard = cardMap.get('financial_psychology');
  const financialPressure = getFinancialPressureLevelY2(signals);
  const incomeUrgency = 'low' as const; // Year 2 is exploration, not urgent
  const familySupport = 'high' as const; // Year 2 assumes family support for exploration
  
  // Execution signals
  const explorationReadinessCard = cardMap.get('exploration_readiness');
  const executionReliability = scoreToLevel(explorationReadinessCard?.score || 0.5);
  
  // Top clusters
  const topClusters = analytics.top_clusters || [];
  
  // Strengths and weaknesses from insight cards
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummaryY2(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummaryY2(analytics, signals);
  
  return {
    age,
    year: 2,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(financialPsychologyCard?.score || 0.5),
    executionReliability,
    topClusters,
    insightCards: analytics.insight_cards,
    topStrengths,
    topWeaknesses,
    analyticsSignals
  };
}

/**
 * Get financial pressure level from Year 2 signals (Year 2 is light)
 */
function getFinancialPressureLevelY2(signals: BPharmY2Signals): 'high' | 'medium' | 'low' {
  // Year 2: Financial psychology is light, mostly exploration-focused
  const financialUrgency = signals.bpharm_y2_financial_urgency_high || 0;
  const financialUrgencyMedium = signals.bpharm_y2_financial_urgency_medium || 0;
  
  // Year 2 students typically have low financial pressure (exploration phase)
  const pressureScore = (financialUrgency * 0.6) + (financialUrgencyMedium * 0.3);
  
  if (pressureScore >= 0.5) return 'medium';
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
 * Build human-readable profile summary for Year 2
 */
function buildProfileSummaryY2(analytics: BPharmY2Analytics, signals: BPharmY2Signals): string {
  const parts: string[] = [];
  
  // Subject affinity (Year 2 key signal)
  const subjectAffinityCard = analytics.insight_cards.find(c => c.card_id === 'subject_affinity');
  if (subjectAffinityCard) {
    const level = scoreToLevel(subjectAffinityCard.score);
    parts.push(`${level} subject affinity`);
  }
  
  // Lab comfort (Year 2 key signal)
  const labComfortCard = analytics.insight_cards.find(c => c.card_id === 'lab_practical_comfort');
  if (labComfortCard) {
    const level = scoreToLevel(labComfortCard.score);
    parts.push(`${level} lab and practical comfort`);
  }
  
  // Exploration readiness (Year 2 specific)
  const explorationCard = analytics.insight_cards.find(c => c.card_id === 'exploration_readiness');
  if (explorationCard) {
    const level = scoreToLevel(explorationCard.score);
    parts.push(`${level} exploration readiness`);
  }
  
  // Skill curiosity (Year 2 key signal)
  const skillCuriosityCard = analytics.insight_cards.find(c => c.card_id === 'skill_curiosity');
  if (skillCuriosityCard) {
    const level = scoreToLevel(skillCuriosityCard.score);
    parts.push(`${level} skill curiosity`);
  }
  
  // Top clusters
  if (analytics.top_clusters.length > 0) {
    parts.push(`curious about ${analytics.top_clusters[0]} cluster`);
  }
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'exploring and discovering interests';
}

/**
 * Build analytics signals summary for Year 2
 */
function buildAnalyticsSignalsSummaryY2(analytics: BPharmY2Analytics, signals: BPharmY2Signals): string {
  const parts: string[] = [];
  
  // Top insight cards
  const topCards = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(card => `${card.card_id.replace(/_/g, ' ')} (${card.band})`);
  
  if (topCards.length > 0) {
    parts.push(`Top insights: ${topCards.join(', ')}`);
  }
  
  // Career curiosities (Year 2 specific signals)
  const curiosities: string[] = [];
  if (signals.bpharm_y2_career_curiosity_manufacturing && signals.bpharm_y2_career_curiosity_manufacturing > 0.5) {
    curiosities.push('manufacturing');
  }
  if (signals.bpharm_y2_career_curiosity_clinical && signals.bpharm_y2_career_curiosity_clinical > 0.5) {
    curiosities.push('clinical');
  }
  if (signals.bpharm_y2_career_curiosity_regulatory && signals.bpharm_y2_career_curiosity_regulatory > 0.5) {
    curiosities.push('regulatory');
  }
  if (signals.bpharm_y2_career_curiosity_commercial && signals.bpharm_y2_career_curiosity_commercial > 0.5) {
    curiosities.push('commercial');
  }
  if (signals.bpharm_y2_career_curiosity_academic && signals.bpharm_y2_career_curiosity_academic > 0.5) {
    curiosities.push('academic');
  }
  
  if (curiosities.length > 0) {
    parts.push(`Career curiosities: ${curiosities.join(', ')}`);
  }
  
  // Skill interests (Year 2 specific)
  const skillInterests: string[] = [];
  if (signals.bpharm_y2_skill_interest_regulatory_writing && signals.bpharm_y2_skill_interest_regulatory_writing > 0.5) {
    skillInterests.push('regulatory writing');
  }
  if (signals.bpharm_y2_skill_interest_data && signals.bpharm_y2_skill_interest_data > 0.5) {
    skillInterests.push('data analysis');
  }
  if (signals.bpharm_y2_skill_interest_communication && signals.bpharm_y2_skill_interest_communication > 0.5) {
    skillInterests.push('communication');
  }
  
  if (skillInterests.length > 0) {
    parts.push(`Skill interests: ${skillInterests.join(', ')}`);
  }
  
  return parts.join('. ');
}


