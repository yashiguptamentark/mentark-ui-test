/**
 * Context Builder for Commerce Year 3 Path Stimulation
 * 
 * Maps Commerce Year 3 analytics data to template variables for AI generation
 */

import { CommerceAnalytics, CommerceSignals, CommerceIndices } from '@/lib/analytics/commerce-analytics';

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
  
  // Commerce-specific analytics
  transitionReadiness: number; // 0-100
  transitionReadinessBand: 'low' | 'moderate' | 'high';
  specialisationReadiness: 'ready_now' | 'generalist_first' | 'avoid_for_now';
  mastersVsJob: 'masters_accelerator' | 'masters_escape_risk' | 'job_first_masters_later' | 'job_only_optimal';
  geographicLeverage: 'metro_heavy' | 'tier1_balanced' | 'tier2_compounding' | 'stay_local';
  primaryRisk: 'confidence_drift' | 'execution_fatigue' | 'direction_confusion' | 'constraint_pressure' | 'opportunity_blindness';
  
  // Analytics signals (human-readable summary)
  analyticsSignals: string;
}

/**
 * Build student profile context from Commerce Year 3 analytics
 */
export function buildStudentProfileContextY3(
  analytics: CommerceAnalytics,
  signals: CommerceSignals,
  age: number = 20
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
    year: 3,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness,
    executionReliability,
    topClusters,
    transitionReadiness: analytics.transition_readiness_score,
    transitionReadinessBand: analytics.transition_readiness_band,
    specialisationReadiness: analytics.specialisation_readiness,
    mastersVsJob: analytics.masters_vs_job,
    geographicLeverage: analytics.geographic_leverage,
    primaryRisk: analytics.primary_risk,
    analyticsSignals,
  };
}

/**
 * Get financial pressure level from analytics
 */
function getFinancialPressureLevel(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): 'high' | 'medium' | 'low' {
  // High constraint sensitivity + low transition readiness = high pressure
  if (analytics.indices.constraint_sensitivity > 0.7 && analytics.transition_readiness_score < 50) {
    return 'high';
  }
  
  // Masters escape risk = high pressure
  if (analytics.masters_vs_job === 'masters_escape_risk') {
    return 'high';
  }
  
  // Constraint pressure as primary risk = high pressure
  if (analytics.primary_risk === 'constraint_pressure') {
    return 'high';
  }
  
  // Moderate pressure
  if (analytics.indices.constraint_sensitivity > 0.5 || analytics.transition_readiness_score < 70) {
    return 'medium';
  }
  
  return 'low';
}

/**
 * Get income urgency level
 */
function getIncomeUrgencyLevel(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): 'high' | 'medium' | 'low' {
  // High financial pressure = high income urgency
  const financialPressure = getFinancialPressureLevel(analytics, signals);
  if (financialPressure === 'high') {
    return 'high';
  }
  
  // Job-only optimal = high income urgency
  if (analytics.masters_vs_job === 'job_only_optimal') {
    return 'high';
  }
  
  // Low transition readiness = medium income urgency
  if (analytics.transition_readiness_score < 50) {
    return 'medium';
  }
  
  return 'low';
}

/**
 * Get family support level
 */
function getFamilySupportLevel(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): 'high' | 'medium' | 'low' {
  // Low constraint sensitivity = high family support
  if (analytics.indices.constraint_sensitivity < 0.3) {
    return 'high';
  }
  
  // Masters accelerator = high family support (can afford masters)
  if (analytics.masters_vs_job === 'masters_accelerator') {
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
function getFinancialReadinessLevel(analytics: CommerceAnalytics): 'high' | 'medium' | 'low' {
  // High transition readiness + low constraint sensitivity = high financial readiness
  if (analytics.transition_readiness_score > 70 && analytics.indices.constraint_sensitivity < 0.4) {
    return 'high';
  }
  
  // Low transition readiness or high constraint sensitivity = low financial readiness
  if (analytics.transition_readiness_score < 50 || analytics.indices.constraint_sensitivity > 0.7) {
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
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): string {
  const parts: string[] = [];
  
  // Transition readiness
  if (analytics.transition_readiness_band === 'high') {
    parts.push('highly ready for transition');
  } else if (analytics.transition_readiness_band === 'low') {
    parts.push('needs more preparation for transition');
  } else {
    parts.push('moderately ready for transition');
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
  
  // Masters vs Job
  if (analytics.masters_vs_job === 'masters_accelerator') {
    parts.push('masters would accelerate trajectory');
  } else if (analytics.masters_vs_job === 'masters_escape_risk') {
    parts.push('masters might be an escape mechanism');
  } else if (analytics.masters_vs_job === 'job_only_optimal') {
    parts.push('job-first approach is optimal');
  }
  
  // Primary risk
  if (analytics.primary_risk === 'execution_fatigue') {
    parts.push('at risk of execution fatigue');
  } else if (analytics.primary_risk === 'direction_confusion') {
    parts.push('at risk of direction confusion');
  } else if (analytics.primary_risk === 'constraint_pressure') {
    parts.push('facing constraint pressure');
  }
  
  return parts.length > 0 
    ? `A B.Com Year 3 student with ${parts.join(', ')}.`
    : 'A B.Com Year 3 student exploring career options.';
}

/**
 * Build analytics signals summary
 */
function buildAnalyticsSignalsSummary(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): string {
  const signalParts: string[] = [];
  
  signalParts.push(`Transition readiness: ${analytics.transition_readiness_score}/100 (${analytics.transition_readiness_band})`);
  signalParts.push(`Execution consistency: ${Math.round(analytics.indices.execution_consistency * 100)}%`);
  signalParts.push(`Directional clarity: ${Math.round(analytics.indices.directional_clarity * 100)}%`);
  signalParts.push(`Commercial orientation: ${Math.round(analytics.indices.commercial_orientation * 100)}%`);
  signalParts.push(`Risk appetite: ${Math.round(analytics.indices.risk_appetite * 100)}%`);
  signalParts.push(`Constraint sensitivity: ${Math.round(analytics.indices.constraint_sensitivity * 100)}%`);
  signalParts.push(`Masters vs Job: ${analytics.masters_vs_job}`);
  signalParts.push(`Geographic leverage: ${analytics.geographic_leverage}`);
  signalParts.push(`Primary risk: ${analytics.primary_risk}`);
  
  if (analytics.top_clusters.length > 0) {
    signalParts.push(`Top clusters: ${analytics.top_clusters.join(', ')}`);
  }
  
  return signalParts.join(' | ');
}


