/**
 * Context Builder for BBA Year 3 Path Stimulation
 * 
 * Maps Year 3 analytics data to template variables for AI generation
 * Year 3 Focus: Placement & Decision - Job vs MBA, salary reality, critical decisions
 */

import { BBAY3Analytics, BBAY3Signals } from '@/lib/analytics/bba-y3-analytics';
import { StudentProfileContext } from '../bpharm/context-builder';

/**
 * Build student profile context from Year 3 analytics
 */
export function buildStudentProfileContextBBAY3(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals,
  age: number = 20,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): StudentProfileContext {
  // Financial signals (Year 3 has high financial pressure due to placement)
  const financialPressure = getFinancialPressureLevelBBAY3(analytics, signals);
  const incomeUrgency = getIncomeUrgencyLevelBBAY3(analytics);
  const familySupport = getFamilySupportLevelBBAY3(analytics);
  
  // Execution signals
  const executionReliability = scoreToLevel(analytics.indices.execution_consistency);
  
  // Top clusters (from career_clusters, sorted by fit_score)
  const topClusters = analytics.career_clusters
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3)
    .map(cluster => cluster.cluster_id);
  
  // Strengths and weaknesses from strengths array
  const sortedStrengths = [...analytics.strengths].sort((a, b) => b.confidence - a.confidence);
  const topStrengths = sortedStrengths.slice(0, 3).map(s => s.name);
  const topWeaknesses = sortedStrengths.slice(-3).map(s => s.name);
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummaryBBAY3(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummaryBBAY3(analytics, signals);
  
  // Create insight cards from strengths (for compatibility with slide templates)
  const insightCards = analytics.strengths.map((strength, idx) => ({
    card_id: `strength_${idx}`,
    score: strength.confidence,
    band: strength.confidence >= 0.67 ? 'high' as const : strength.confidence >= 0.33 ? 'moderate' as const : 'low' as const,
    description: `${strength.name} (confidence: ${strength.confidence})`
  }));
  
  return {
    age,
    year: 3,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(analytics.indices.constraint_sensitivity), // Constraint sensitivity as proxy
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
 * Get financial pressure level from Year 3 analytics
 */
function getFinancialPressureLevelBBAY3(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals
): 'high' | 'medium' | 'low' {
  // Year 3: High pressure if MBA dependence is high OR access reality is poor
  const mbaDependenceScore = analytics.mba_dependence_risk.score / 100;
  const accessFriction = analytics.career_clusters.some(c => c.access_friction === 'high');
  const constraintSensitivity = analytics.indices.constraint_sensitivity;
  
  // High pressure if: high MBA dependence OR high access friction OR high constraint sensitivity
  const pressureScore = (mbaDependenceScore * 0.4) + (accessFriction ? 0.3 : 0) + (constraintSensitivity * 0.3);
  
  if (pressureScore >= 0.67) return 'high';
  if (pressureScore >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get income urgency level from Year 3 analytics
 */
function getIncomeUrgencyLevelBBAY3(analytics: BBAY3Analytics): 'high' | 'medium' | 'low' {
  // Year 3: High urgency if MBA dependence is high (needs income) OR constraint sensitivity is high
  const mbaDependenceScore = analytics.mba_dependence_risk.score / 100;
  const constraintSensitivity = analytics.indices.constraint_sensitivity;
  
  const urgencyScore = (mbaDependenceScore * 0.6) + (constraintSensitivity * 0.4);
  
  if (urgencyScore >= 0.67) return 'high';
  if (urgencyScore >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get family support level from Year 3 analytics
 */
function getFamilySupportLevelBBAY3(analytics: BBAY3Analytics): 'high' | 'medium' | 'low' {
  // Year 3: Support is high if MBA dependence is low (can afford MBA) OR constraint sensitivity is low
  const mbaDependenceScore = analytics.mba_dependence_risk.score / 100;
  const constraintSensitivity = analytics.indices.constraint_sensitivity;
  
  // Inverse: low dependence = high support
  const supportScore = (1 - mbaDependenceScore) * 0.6 + (1 - constraintSensitivity) * 0.4;
  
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
function buildProfileSummaryBBAY3(analytics: BBAY3Analytics, signals: BBAY3Signals): string {
  const parts: string[] = [];
  
  // Financial pressure
  const financialPressure = getFinancialPressureLevelBBAY3(analytics, signals);
  if (financialPressure === 'high') {
    parts.push('high financial pressure');
  }
  
  // Execution consistency
  const executionLevel = scoreToLevel(analytics.indices.execution_consistency);
  parts.push(`${executionLevel} execution consistency`);
  
  // Directional clarity
  const clarityLevel = scoreToLevel(analytics.indices.directional_clarity);
  parts.push(`${clarityLevel} directional clarity`);
  
  // MBA dependence
  if (analytics.mba_dependence_risk.band === 'high') {
    parts.push('high MBA dependence risk');
  } else if (analytics.mba_dependence_risk.band === 'low') {
    parts.push('low MBA dependence (strategic choice)');
  }
  
  // Access reality
  if (analytics.access_reality.recruiter_exposure === 'strong') {
    parts.push('strong recruiter exposure');
  } else if (analytics.access_reality.recruiter_exposure === 'none' || analytics.access_reality.recruiter_exposure === 'weak') {
    parts.push('limited recruiter exposure');
  }
  
  // Top clusters
  if (analytics.career_clusters.length > 0) {
    const topCluster = analytics.career_clusters[0];
    parts.push(`strong alignment with ${topCluster.name}`);
  }
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'developing profile with placement season decisions';
}

/**
 * Build analytics signals summary for Year 3
 */
function buildAnalyticsSignalsSummaryBBAY3(analytics: BBAY3Analytics, signals: BBAY3Signals): string {
  const parts: string[] = [];
  
  // Top career clusters
  const topClusters = analytics.career_clusters
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3)
    .map(cluster => `${cluster.name} (${(cluster.fit_score * 100).toFixed(0)}% fit)`);
  
  if (topClusters.length > 0) {
    parts.push(`Top clusters: ${topClusters.join(', ')}`);
  }
  
  // Subject interests
  if (analytics.subject_interests.length > 0) {
    const interests = analytics.subject_interests.slice(0, 3).join(', ');
    parts.push(`Subject interests: ${interests}`);
  }
  
  // Strengths
  if (analytics.strengths.length > 0) {
    const topStrengths = analytics.strengths
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3)
      .map(s => s.name)
      .join(', ');
    parts.push(`Top strengths: ${topStrengths}`);
  }
  
  // Access reality
  const accessParts: string[] = [];
  if (analytics.access_reality.campus_leverage !== 'low') {
    accessParts.push(`${analytics.access_reality.campus_leverage} campus leverage`);
  }
  if (analytics.access_reality.recruiter_exposure !== 'none' && analytics.access_reality.recruiter_exposure !== 'weak') {
    accessParts.push(`${analytics.access_reality.recruiter_exposure} recruiter exposure`);
  }
  if (accessParts.length > 0) {
    parts.push(`Access: ${accessParts.join(', ')}`);
  }
  
  // MBA dependence
  if (analytics.mba_dependence_risk.band !== 'low') {
    parts.push(`MBA dependence: ${analytics.mba_dependence_risk.band} (${analytics.mba_dependence_risk.reason})`);
  }
  
  // City leverage
  if (analytics.city_leverage.potential !== 'low' && analytics.city_leverage.recommended_cities.length > 0) {
    parts.push(`City leverage: ${analytics.city_leverage.recommended_cities.join(', ')}`);
  }
  
  return parts.join('. ');
}


