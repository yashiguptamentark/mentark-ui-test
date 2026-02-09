/**
 * Context Builder for BBA Year 2 Path Stimulation
 * 
 * Maps Year 2 analytics data to template variables for AI generation
 * Year 2 Focus: Internship & Exposure - Testing fit, building skills, exploring options
 */

import { BBAY2Analytics, BBAY2Signals } from '@/lib/analytics/bba-y2-analytics';
import { StudentProfileContext } from '../bpharm/context-builder';

/**
 * Build student profile context from Year 2 analytics
 */
export function buildStudentProfileContextBBAY2(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals,
  age: number = 19,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): StudentProfileContext {
  // Financial signals (Year 2 has medium financial pressure - internship season)
  const financialPressure = getFinancialPressureLevelBBAY2(analytics, signals);
  const incomeUrgency = getIncomeUrgencyLevelBBAY2(analytics);
  const familySupport = getFamilySupportLevelBBAY2(analytics);
  
  // Execution signals
  const executionReliability = scoreToLevel(analytics.indices.execution_consistency);
  
  // Top clusters (from career intentions - map to cluster-like structure)
  const topClusters = analytics.career_intentions
    .filter(intention => intention !== 'exploring' && intention !== 'unsure')
    .slice(0, 3);
  
  // If no clear intentions, use skill-based clusters
  if (topClusters.length === 0) {
    if (analytics.current_skills.includes('financial_modeling') || analytics.current_skills.includes('excel_data')) {
      topClusters.push('job' as any);
    }
    if (analytics.current_skills.includes('digital_marketing') || analytics.current_skills.includes('presentation')) {
      topClusters.push('job' as any);
    }
    if (analytics.current_skills.includes('programming') || analytics.current_skills.includes('design')) {
      topClusters.push('job' as any);
    }
  }
  
  // Strengths and weaknesses from skills and job readiness
  const topStrengths: string[] = [];
  const topWeaknesses: string[] = [];
  
  // Add skills as strengths
  analytics.current_skills.slice(0, 3).forEach(skill => {
    topStrengths.push(skill.replace(/_/g, ' '));
  });
  
  // Add skill gaps as weaknesses
  analytics.skill_gaps
    .filter(gap => gap.priority === 'high')
    .slice(0, 3)
    .forEach(gap => {
      topWeaknesses.push(gap.skill_name);
    });
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummaryBBAY2(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummaryBBAY2(analytics, signals);
  
  // Create insight cards from job readiness and career clarity (for compatibility)
  const insightCards = [
    {
      card_id: 'job_readiness',
      score: analytics.job_readiness.overall_score / 100,
      band: analytics.job_readiness.band === 'ready' ? 'high' as const :
            analytics.job_readiness.band === 'almost_ready' ? 'moderate' as const : 'low' as const,
      description: `Job readiness: ${analytics.job_readiness.band}`
    },
    {
      card_id: 'career_clarity',
      score: analytics.career_path_clarity.score / 100,
      band: analytics.career_path_clarity.band === 'clear' ? 'high' as const :
            analytics.career_path_clarity.band === 'forming' ? 'moderate' as const : 'low' as const,
      description: `Career clarity: ${analytics.career_path_clarity.band}`
    },
    {
      card_id: 'execution_consistency',
      score: analytics.indices.execution_consistency,
      band: analytics.indices.execution_consistency >= 0.67 ? 'high' as const :
            analytics.indices.execution_consistency >= 0.33 ? 'moderate' as const : 'low' as const,
      description: `Execution consistency: ${analytics.indices.execution_consistency}`
    }
  ];
  
  return {
    age,
    year: 2,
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
 * Get financial pressure level from Year 2 analytics
 */
function getFinancialPressureLevelBBAY2(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals
): 'high' | 'medium' | 'low' {
  // Year 2: Medium pressure if constraint sensitivity is high OR exposure gap is lagging
  const constraintSensitivity = analytics.indices.constraint_sensitivity;
  const exposureGap = analytics.exposure_gap === 'lagging' ? 0.6 : analytics.exposure_gap === 'on_track' ? 0.3 : 0;
  
  const pressureScore = (constraintSensitivity * 0.6) + (exposureGap * 0.4);
  
  if (pressureScore >= 0.67) return 'high';
  if (pressureScore >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get income urgency level from Year 2 analytics
 */
function getIncomeUrgencyLevelBBAY2(analytics: BBAY2Analytics): 'high' | 'medium' | 'low' {
  // Year 2: Medium urgency if constraint sensitivity is high OR job readiness is low
  const constraintSensitivity = analytics.indices.constraint_sensitivity;
  const jobReadiness = analytics.job_readiness.overall_score / 100;
  
  const urgencyScore = (constraintSensitivity * 0.6) + ((1 - jobReadiness) * 0.4);
  
  if (urgencyScore >= 0.67) return 'high';
  if (urgencyScore >= 0.33) return 'medium';
  return 'low';
}

/**
 * Get family support level from Year 2 analytics
 */
function getFamilySupportLevelBBAY2(analytics: BBAY2Analytics): 'high' | 'medium' | 'low' {
  // Year 2: Support is high if constraint sensitivity is low (can afford to explore)
  const constraintSensitivity = analytics.indices.constraint_sensitivity;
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
 * Build human-readable profile summary for Year 2
 */
function buildProfileSummaryBBAY2(analytics: BBAY2Analytics, signals: BBAY2Signals): string {
  const parts: string[] = [];
  
  // Financial pressure
  const financialPressure = getFinancialPressureLevelBBAY2(analytics, signals);
  if (financialPressure === 'high') {
    parts.push('high financial pressure');
  } else if (financialPressure === 'medium') {
    parts.push('moderate financial pressure');
  }
  
  // Execution consistency
  const executionLevel = scoreToLevel(analytics.indices.execution_consistency);
  parts.push(`${executionLevel} execution consistency`);
  
  // Career clarity
  const clarityLevel = scoreToLevel(analytics.career_path_clarity.score / 100);
  parts.push(`${clarityLevel} career path clarity`);
  
  // Job readiness
  if (analytics.job_readiness.band === 'ready' || analytics.job_readiness.band === 'almost_ready') {
    parts.push('good job readiness');
  } else {
    parts.push('developing job readiness');
  }
  
  // Career intentions
  if (analytics.career_intentions.length > 0 && !analytics.career_intentions.includes('exploring')) {
    parts.push(`interested in ${analytics.career_intentions[0]}`);
  }
  
  // Positioning momentum
  if (analytics.positioning_momentum === 'compounding') {
    parts.push('compounding momentum');
  } else if (analytics.positioning_momentum === 'drifting') {
    parts.push('needs direction');
  }
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'developing profile with internship exploration';
}

/**
 * Build analytics signals summary for Year 2
 */
function buildAnalyticsSignalsSummaryBBAY2(analytics: BBAY2Analytics, signals: BBAY2Signals): string {
  const parts: string[] = [];
  
  // Career intentions
  if (analytics.career_intentions.length > 0) {
    const intentions = analytics.career_intentions
      .filter(i => i !== 'exploring' && i !== 'unsure')
      .join(', ');
    if (intentions) {
      parts.push(`Career intentions: ${intentions}`);
    }
  }
  
  // Current skills
  if (analytics.current_skills.length > 0) {
    const skills = analytics.current_skills.slice(0, 5).join(', ');
    parts.push(`Current skills: ${skills}`);
  }
  
  // Job readiness
  parts.push(`Job readiness: ${analytics.job_readiness.band} (${analytics.job_readiness.overall_score}%)`);
  
  // Skill gaps
  if (analytics.skill_gaps.length > 0) {
    const highPriorityGaps = analytics.skill_gaps
      .filter(gap => gap.priority === 'high')
      .slice(0, 3)
      .map(gap => gap.skill_name)
      .join(', ');
    if (highPriorityGaps) {
      parts.push(`Skill gaps: ${highPriorityGaps}`);
    }
  }
  
  // Positioning momentum
  parts.push(`Positioning momentum: ${analytics.positioning_momentum}`);
  
  // Exposure gap
  parts.push(`Exposure: ${analytics.exposure_gap}`);
  
  return parts.join('. ');
}


