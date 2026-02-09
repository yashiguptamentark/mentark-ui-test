/**
 * Context Builder for Commerce Year 2 Path Stimulation
 * 
 * Maps Commerce Year 2 analytics data to template variables for AI generation
 */

import { CommerceY2Analytics, CommerceY2Signals, CommerceY2Indices } from '@/lib/analytics/commerce-y2-analytics';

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
  
  // Commerce Year 2-specific analytics
  decisionReadiness: number; // 0-100
  decisionReadinessBand: 'low' | 'moderate' | 'high';
  primaryInsight: 'decision_avoidance' | 'execution_gap' | 'over_generalization' | 'comparison_paralysis' | 'healthy_commitment';
  
  // Analytics signals (human-readable summary)
  analyticsSignals: string;
}

/**
 * Build student profile context from Commerce Year 2 analytics
 */
export function buildStudentProfileContextY2(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals,
  age: number = 19
): StudentProfileContext {
  // Financial signals
  const financialPressure = getFinancialPressureLevel(analytics, signals);
  const incomeUrgency = getIncomeUrgencyLevel(analytics, signals);
  const familySupport = getFamilySupportLevel(analytics, signals);
  const financialReadiness = getFinancialReadinessLevel(analytics);
  
  // Execution signals
  const executionReliability = scoreToLevel(analytics.indices.execution_consistency);
  
  // Top clusters
  const topClusters = analytics.top_clusters || [];
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummary(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummary(analytics, signals);
  
  return {
    age,
    year: 2,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness,
    executionReliability,
    topClusters,
    decisionReadiness: analytics.decision_readiness_score,
    decisionReadinessBand: analytics.decision_readiness_band,
    primaryInsight: analytics.primary_insight,
    analyticsSignals,
  };
}

/**
 * Get financial pressure level from analytics
 */
function getFinancialPressureLevel(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): 'high' | 'medium' | 'low' {
  // High constraint sensitivity + low decision readiness = high pressure
  if (analytics.indices.constraint_sensitivity > 0.7 && analytics.decision_readiness_score < 50) {
    return 'high';
  }
  
  // Decision avoidance + high constraint = high pressure
  if (analytics.primary_insight === 'decision_avoidance' && analytics.indices.constraint_sensitivity > 0.6) {
    return 'high';
  }
  
  // Moderate pressure
  if (analytics.indices.constraint_sensitivity > 0.5 || analytics.decision_readiness_score < 70) {
    return 'medium';
  }
  
  return 'low';
}

/**
 * Get income urgency level
 */
function getIncomeUrgencyLevel(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): 'high' | 'medium' | 'low' {
  // High financial pressure = high income urgency
  const financialPressure = getFinancialPressureLevel(analytics, signals);
  if (financialPressure === 'high') {
    return 'high';
  }
  
  // Low decision readiness = medium income urgency
  if (analytics.decision_readiness_score < 50) {
    return 'medium';
  }
  
  return 'low';
}

/**
 * Get family support level
 */
function getFamilySupportLevel(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): 'high' | 'medium' | 'low' {
  // Low constraint sensitivity = high family support
  if (analytics.indices.constraint_sensitivity < 0.3) {
    return 'high';
  }
  
  // High constraint sensitivity = low family support
  if (analytics.indices.constraint_sensitivity > 0.7) {
    return 'low';
  }
  
  return 'medium';
}

/**
 * Get financial readiness level
 */
function getFinancialReadinessLevel(analytics: CommerceY2Analytics): 'high' | 'medium' | 'low' {
  // High decision readiness + low constraint sensitivity = high financial readiness
  if (analytics.decision_readiness_score > 70 && analytics.indices.constraint_sensitivity < 0.4) {
    return 'high';
  }
  
  // Low decision readiness or high constraint sensitivity = low financial readiness
  if (analytics.decision_readiness_score < 50 || analytics.indices.constraint_sensitivity > 0.7) {
    return 'low';
  }
  
  return 'medium';
}

/**
 * Convert score (0-1) to level
 */
function scoreToLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.7) return 'high';
  if (score >= 0.4) return 'medium';
  return 'low';
}

/**
 * Build human-readable profile summary
 */
function buildProfileSummary(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): string {
  const parts: string[] = [];
  
  // Decision readiness
  if (analytics.decision_readiness_band === 'high') {
    parts.push('high decision readiness');
  } else if (analytics.decision_readiness_band === 'low') {
    parts.push('low decision readiness');
  } else {
    parts.push('moderate decision readiness');
  }
  
  // Execution consistency
  if (analytics.indices.execution_consistency > 0.7) {
    parts.push('strong execution consistency');
  } else if (analytics.indices.execution_consistency < 0.4) {
    parts.push('inconsistent execution');
  }
  
  // Directional clarity
  if (analytics.indices.directional_clarity > 0.7) {
    parts.push('clear direction');
  } else if (analytics.indices.directional_clarity < 0.4) {
    parts.push('unclear direction');
  }
  
  // Primary insight
  if (analytics.primary_insight === 'decision_avoidance') {
    parts.push('tending to avoid decisions');
  } else if (analytics.primary_insight === 'execution_gap') {
    parts.push('showing execution gaps');
  } else if (analytics.primary_insight === 'healthy_commitment') {
    parts.push('ready for healthy commitment');
  } else if (analytics.primary_insight === 'comparison_paralysis') {
    parts.push('experiencing comparison paralysis');
  }
  
  return parts.length > 0 
    ? `A B.Com Year 2 student with ${parts.join(', ')}.`
    : 'A B.Com Year 2 student exploring career options.';
}

/**
 * Build analytics signals summary
 */
function buildAnalyticsSignalsSummary(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals
): string {
  const signalParts: string[] = [];
  
  signalParts.push(`Decision readiness: ${analytics.decision_readiness_score}/100 (${analytics.decision_readiness_band})`);
  signalParts.push(`Execution consistency: ${Math.round(analytics.indices.execution_consistency * 100)}%`);
  signalParts.push(`Directional clarity: ${Math.round(analytics.indices.directional_clarity * 100)}%`);
  signalParts.push(`Commercial orientation: ${Math.round(analytics.indices.commercial_orientation * 100)}%`);
  signalParts.push(`Risk appetite: ${Math.round(analytics.indices.risk_appetite * 100)}%`);
  signalParts.push(`Constraint sensitivity: ${Math.round(analytics.indices.constraint_sensitivity * 100)}%`);
  signalParts.push(`Primary insight: ${analytics.primary_insight}`);
  
  if (analytics.top_clusters.length > 0) {
    signalParts.push(`Top clusters: ${analytics.top_clusters.join(', ')}`);
  }
  
  return signalParts.join(' | ');
}



