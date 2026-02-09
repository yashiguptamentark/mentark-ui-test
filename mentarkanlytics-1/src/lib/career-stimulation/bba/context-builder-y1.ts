/**
 * Context Builder for BBA Year 1 Path Stimulation
 * 
 * Maps Year 1 analytics data to template variables for AI generation
 * Year 1 Focus: Exploration & Foundation - Discovering interests, building awareness, no pressure
 */

import { BBAY1Analytics, BBAY1Signals } from '@/lib/analytics/bba-y1-analytics';
import { StudentProfileContext } from '../bpharm/context-builder';

/**
 * Build student profile context from Year 1 analytics
 */
export function buildStudentProfileContextBBAY1(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals,
  age: number = 18,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): StudentProfileContext {
  // Financial signals (Year 1 has low financial pressure - exploration phase)
  const financialPressure = getFinancialPressureLevelBBAY1(analytics, signals);
  const incomeUrgency = 'low' as const; // Year 1: No income urgency
  const familySupport = getFamilySupportLevelBBAY1(analytics, signals);
  
  // Execution signals
  const executionReliability = scoreToLevel(analytics.indices.consistency_seed);
  
  // Top clusters (from career_path_signals, sorted by score)
  const topClusters = Object.entries(analytics.career_path_signals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([path]) => path);
  
  // Strengths and weaknesses from indices
  const sortedIndices = Object.entries(analytics.indices).sort((a, b) => b[1] - a[1]);
  const topStrengths = sortedIndices.slice(0, 3).map(([key]) => key.replace(/_/g, ' '));
  const topWeaknesses = sortedIndices.slice(-3).map(([key]) => key.replace(/_/g, ' '));
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummaryBBAY1(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummaryBBAY1(analytics, signals);
  
  // Create insight cards from indices (for compatibility with slide templates)
  const insightCards = Object.entries(analytics.indices).map(([key, value]) => ({
    card_id: key,
    score: value,
    band: value >= 0.67 ? 'high' as const : value >= 0.33 ? 'moderate' as const : 'low' as const,
    description: `${key.replace(/_/g, ' ')}: ${value}`
  }));
  
  return {
    age,
    year: 1,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(analytics.indices.confidence_formation), // Confidence as proxy
    executionReliability,
    topClusters,
    insightCards,
    topStrengths,
    topWeaknesses,
    analyticsSignals,
    // Add profile data for personalization in slides
    profileName: profile?.full_name,
    profileGender: profile?.gender,
    profileLocation: profile?.city_name && profile?.city_state ? `${profile.city_name}, ${profile.city_state}` : undefined,
    profileCollege: profile?.college_name || profile?.institution_name,
  } as StudentProfileContext & {
    profileName?: string;
    profileGender?: string;
    profileLocation?: string;
    profileCollege?: string;
  };
}

/**
 * Get financial pressure level from Year 1 analytics
 */
function getFinancialPressureLevelBBAY1(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals
): 'high' | 'medium' | 'low' {
  // Year 1: Low pressure by default (exploration phase)
  // Only high if constraint sensitivity is very high AND adjustment is overwhelmed
  const constraintSensitivity = signals.academic_constraint_sensitivity;
  const isOverwhelmed = analytics.adjustment_rhythm === 'overwhelmed';
  
  if (constraintSensitivity >= 0.8 && isOverwhelmed) {
    return 'high';
  } else if (constraintSensitivity >= 0.6) {
    return 'medium';
  }
  return 'low';
}

/**
 * Get family support level from Year 1 analytics
 */
function getFamilySupportLevelBBAY1(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals
): 'high' | 'medium' | 'low' {
  // Year 1: Support is high if constraint sensitivity is low (can afford to explore)
  const constraintSensitivity = signals.academic_constraint_sensitivity;
  const supportScore = 1 - constraintSensitivity;
  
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
 * Build human-readable profile summary for Year 1
 */
function buildProfileSummaryBBAY1(analytics: BBAY1Analytics, signals: BBAY1Signals): string {
  const parts: string[] = [];
  
  // Adjustment rhythm
  if (analytics.adjustment_rhythm === 'settling_in') {
    parts.push('settling in well');
  } else if (analytics.adjustment_rhythm === 'still_adjusting') {
    parts.push('still adjusting');
  } else if (analytics.adjustment_rhythm === 'overwhelmed') {
    parts.push('feeling overwhelmed');
  }
  
  // Learning orientation
  if (analytics.learning_orientation === 'active') {
    parts.push('active learner');
  } else if (analytics.learning_orientation === 'passive') {
    parts.push('developing learning habits');
  }
  
  // Exploration readiness
  const explorationLevel = scoreToLevel(analytics.indices.exploration_readiness);
  parts.push(`${explorationLevel} exploration readiness`);
  
  // Confidence formation
  const confidenceLevel = scoreToLevel(analytics.indices.confidence_formation);
  parts.push(`${confidenceLevel} confidence formation`);
  
  // Top career path signal
  const topPath = Object.entries(analytics.career_path_signals)
    .sort((a, b) => b[1] - a[1])[0];
  if (topPath && topPath[1] > 0.5) {
    parts.push(`early interest in ${topPath[0].replace(/_/g, ' ')}`);
  }
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'developing profile with early exploration';
}

/**
 * Build analytics signals summary for Year 1
 */
function buildAnalyticsSignalsSummaryBBAY1(analytics: BBAY1Analytics, signals: BBAY1Signals): string {
  const parts: string[] = [];
  
  // Adjustment rhythm
  parts.push(`Adjustment: ${analytics.adjustment_rhythm.replace(/_/g, ' ')}`);
  
  // Learning orientation
  parts.push(`Learning: ${analytics.learning_orientation}`);
  
  // Top career path signals
  const topPaths = Object.entries(analytics.career_path_signals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([path, score]) => `${path.replace(/_/g, ' ')} (${(score * 100).toFixed(0)}%)`)
    .join(', ');
  
  if (topPaths) {
    parts.push(`Early interests: ${topPaths}`);
  }
  
  // Top indices
  const topIndices = Object.entries(analytics.indices)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key, value]) => `${key.replace(/_/g, ' ')} (${(value * 100).toFixed(0)}%)`)
    .join(', ');
  
  if (topIndices) {
    parts.push(`Top strengths: ${topIndices}`);
  }
  
  // Exploration comfort
  parts.push(`Exploration comfort: ${analytics.exploration_comfort}`);
  
  // Confidence formation
  parts.push(`Confidence: ${analytics.confidence_formation}`);
  
  return parts.join('. ');
}


