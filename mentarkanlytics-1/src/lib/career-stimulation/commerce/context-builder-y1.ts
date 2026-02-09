/**
 * Context Builder for Commerce Year 1 Path Stimulation
 * 
 * Maps Commerce Year 1 analytics data to template variables for AI generation
 */

import { CommerceY1Analytics, CommerceY1Signals, CommerceY1Indices } from '@/lib/analytics/commerce-y1-analytics';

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
  
  // Commerce Year 1-specific analytics
  orientationSnapshot: {
    commercial_fit: 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
    thinking_style: 'analytical' | 'operational' | 'balanced' | 'unclear';
    energy_pattern: 'sustainable' | 'fragile' | 'moderate';
    awareness_level: 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
    confidence_pattern: 'stable' | 'comparison_driven' | 'moderate';
  };
  primaryInsight: 'orientation_gap' | 'confidence_instability' | 'motivation_fragility' | 'passive_drift' | 'healthy_early_stage';
  keyTension: string;
  confidenceScore: number; // 0-1
  
  // Analytics signals (human-readable summary)
  analyticsSignals: string;
}

/**
 * Build student profile context from Commerce Year 1 analytics
 */
export function buildStudentProfileContextY1(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals,
  age: number = 18
): StudentProfileContext {
  // Financial signals (Year 1 typically has low financial pressure)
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
    year: 1,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness,
    executionReliability,
    topClusters,
    orientationSnapshot: analytics.orientation_snapshot,
    primaryInsight: analytics.primary_insight,
    keyTension: analytics.key_tension,
    confidenceScore: analytics.confidence_score,
    analyticsSignals,
  };
}

/**
 * Get financial pressure level from analytics
 */
function getFinancialPressureLevel(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): 'high' | 'medium' | 'low' {
  // Year 1 typically has low financial pressure (exploration phase)
  // High constraint sensitivity = medium pressure
  if (analytics.indices.constraint_sensitivity > 0.7) {
    return 'medium';
  }
  
  // Very low commercial fit + high constraint = medium pressure
  if (analytics.orientation_snapshot.commercial_fit === 'very_low' && analytics.indices.constraint_sensitivity > 0.6) {
    return 'medium';
  }
  
  return 'low';
}

/**
 * Get income urgency level
 */
function getIncomeUrgencyLevel(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): 'high' | 'medium' | 'low' {
  // Year 1 typically has low income urgency (exploration phase)
  // High constraint sensitivity = medium urgency
  if (analytics.indices.constraint_sensitivity > 0.7) {
    return 'medium';
  }
  
  return 'low';
}

/**
 * Get family support level
 */
function getFamilySupportLevel(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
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
function getFinancialReadinessLevel(analytics: CommerceY1Analytics): 'high' | 'medium' | 'low' {
  // Year 1: High commercial fit + low constraint sensitivity = high financial readiness
  if (analytics.orientation_snapshot.commercial_fit === 'high' || analytics.orientation_snapshot.commercial_fit === 'very_high') {
    if (analytics.indices.constraint_sensitivity < 0.4) {
      return 'high';
    }
  }
  
  // Low commercial fit or high constraint sensitivity = low financial readiness
  if (analytics.orientation_snapshot.commercial_fit === 'very_low' || analytics.orientation_snapshot.commercial_fit === 'low') {
    return 'low';
  }
  
  if (analytics.indices.constraint_sensitivity > 0.7) {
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
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): string {
  const parts: string[] = [];
  
  // Orientation snapshot
  if (analytics.orientation_snapshot.commercial_fit === 'high' || analytics.orientation_snapshot.commercial_fit === 'very_high') {
    parts.push('strong commercial orientation');
  } else if (analytics.orientation_snapshot.commercial_fit === 'very_low' || analytics.orientation_snapshot.commercial_fit === 'low') {
    parts.push('low commercial orientation');
  }
  
  // Thinking style
  if (analytics.orientation_snapshot.thinking_style === 'analytical') {
    parts.push('analytical thinking style');
  } else if (analytics.orientation_snapshot.thinking_style === 'operational') {
    parts.push('operational thinking style');
  } else if (analytics.orientation_snapshot.thinking_style === 'unclear') {
    parts.push('unclear thinking style');
  }
  
  // Energy pattern
  if (analytics.orientation_snapshot.energy_pattern === 'sustainable') {
    parts.push('sustainable energy pattern');
  } else if (analytics.orientation_snapshot.energy_pattern === 'fragile') {
    parts.push('fragile energy pattern');
  }
  
  // Awareness level
  if (analytics.orientation_snapshot.awareness_level === 'high' || analytics.orientation_snapshot.awareness_level === 'very_high') {
    parts.push('high awareness level');
  } else if (analytics.orientation_snapshot.awareness_level === 'very_low' || analytics.orientation_snapshot.awareness_level === 'low') {
    parts.push('low awareness level');
  }
  
  // Primary insight
  if (analytics.primary_insight === 'orientation_gap') {
    parts.push('showing orientation gap');
  } else if (analytics.primary_insight === 'confidence_instability') {
    parts.push('experiencing confidence instability');
  } else if (analytics.primary_insight === 'healthy_early_stage') {
    parts.push('in healthy early stage');
  } else if (analytics.primary_insight === 'passive_drift') {
    parts.push('tending to passive drift');
  }
  
  return parts.length > 0 
    ? `A B.Com Year 1 student with ${parts.join(', ')}.`
    : 'A B.Com Year 1 student exploring career options.';
}

/**
 * Build analytics signals summary
 */
function buildAnalyticsSignalsSummary(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals
): string {
  const signalParts: string[] = [];
  
  signalParts.push(`Commercial fit: ${analytics.orientation_snapshot.commercial_fit}`);
  signalParts.push(`Thinking style: ${analytics.orientation_snapshot.thinking_style}`);
  signalParts.push(`Energy pattern: ${analytics.orientation_snapshot.energy_pattern}`);
  signalParts.push(`Awareness level: ${analytics.orientation_snapshot.awareness_level}`);
  signalParts.push(`Confidence pattern: ${analytics.orientation_snapshot.confidence_pattern}`);
  signalParts.push(`Execution consistency: ${Math.round(analytics.indices.execution_consistency * 100)}%`);
  signalParts.push(`Directional clarity: ${Math.round(analytics.indices.directional_clarity * 100)}%`);
  signalParts.push(`Commercial orientation: ${Math.round(analytics.indices.commercial_orientation * 100)}%`);
  signalParts.push(`Risk appetite: ${Math.round(analytics.indices.risk_appetite * 100)}%`);
  signalParts.push(`Primary insight: ${analytics.primary_insight}`);
  signalParts.push(`Key tension: ${analytics.key_tension}`);
  
  if (analytics.top_clusters.length > 0) {
    signalParts.push(`Top clusters: ${analytics.top_clusters.join(', ')}`);
  }
  
  return signalParts.join(' | ');
}



