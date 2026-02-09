/**
 * BCA YEAR-3 ANALYTICS ENGINE
 * 
 * Computes Year-3 transition readiness & career positioning analytics for BCA students.
 * Focus: Career clusters, job readiness, specialization depth, transition planning.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

import { BCAY2Signals, BCAY2Indices } from './bca-y2-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BCAY3Signals extends BCAY2Signals {
  transition_readiness?: number; // May be available from signals
}

export interface BCAY3Indices {
  specialization_depth: number;
  industry_readiness: number;
  portfolio_strength: number;
  transition_readiness: number;
  systems_expertise: number;
  execution_maturity: number;
  career_clarity: number;
  competitive_positioning: number;
}

export type CareerCluster =
  | 'software_development'
  | 'web_mobile_development'
  | 'data_science_analytics'
  | 'cloud_devops'
  | 'cybersecurity'
  | 'database_administration'
  | 'systems_administration'
  | 'further_studies'
  | 'entrepreneurship';

export interface CareerClusterFit {
  cluster_id: CareerCluster;
  name: string;
  fit_score: number; // 0-1
  access_friction: 'low' | 'medium' | 'high';
  why_fit: string[];
  evidence: string[];
}

export interface JobReadiness {
  overall_score: number; // 0-100
  band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
  resume_readiness: number; // 0-100
  interview_readiness: number; // 0-100
  portfolio_readiness: number; // 0-100
  technical_skills_readiness: number; // 0-100
  gaps: string[];
}

export interface BCAY3Analytics {
  indices: BCAY3Indices;
  career_clusters: CareerClusterFit[];
  job_readiness: JobReadiness;
  specialization_strength: {
    primary_area: string;
    depth_score: number; // 0-100
    breadth_score: number; // 0-100
  };
  transition_planning: {
    readiness_score: number; // 0-100
    timeline: 'immediate' | '3_months' | '6_months' | '1_year' | 'uncertain';
    primary_path: CareerCluster | 'further_studies' | 'exploring';
  };
  competitive_advantages: Array<{
    advantage: string;
    evidence: string[];
    relevance: string[];
  }>;
  focus_areas: Array<{
    area: string;
    priority: 'high' | 'medium' | 'low';
    reason: string;
  }>;
  primary_insight: string;
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-3 indices from signals
 */
export function computeBCAY3Indices(signals: BCAY3Signals): BCAY3Indices {
  // Specialization Depth: Based on analytical handling, application reasoning, and systems thinking
  const specializationDepth = (
    (signals.analytical_handling || 0) * 0.4 +
    (signals.application_reasoning || 0) * 0.3 +
    (signals.systems_thinking || 0) * 0.3
  );
  
  // Industry Readiness: Based on execution endurance, systems thinking, and application reasoning
  const industryReadiness = (
    (signals.execution_endurance || 0) * 0.4 +
    (signals.systems_thinking || 0) * 0.3 +
    (signals.application_reasoning || 0) * 0.3
  );
  
  // Portfolio Strength: Based on execution endurance and problem decomposition
  const portfolioStrength = (
    (signals.execution_endurance || 0) * 0.5 +
    (signals.problem_decomposition || 0) * 0.3 +
    (signals.academic_execution_consistency || 0) * 0.2
  );
  
  // Transition Readiness: Based on confidence, risk appetite, and transition readiness signal
  const transitionReadiness = (
    (signals.transition_readiness || 0) * 0.4 +
    (signals.academic_confidence_stability || 0) * 0.3 +
    (signals.academic_risk_appetite || 0) * 0.3
  );
  
  // Systems Expertise: Based on systems thinking
  const systemsExpertise = signals.systems_thinking || 0;
  
  // Execution Maturity: Based on execution endurance and consistency
  const executionMaturity = (
    (signals.execution_endurance || 0) * 0.6 +
    (signals.academic_execution_consistency || 0) * 0.4
  );
  
  // Career Clarity: Based on directional clarity and opportunity awareness
  const careerClarity = (
    (signals.academic_directional_clarity || 0) * 0.5 +
    (signals.academic_opportunity_awareness || 0) * 0.5
  );
  
  // Competitive Positioning: Based on all technical signals
  const competitivePositioning = (
    (signals.problem_decomposition || 0) * 0.2 +
    (signals.programming_logic_entry || 0) * 0.2 +
    (signals.analytical_handling || 0) * 0.2 +
    (signals.application_reasoning || 0) * 0.2 +
    (signals.systems_thinking || 0) * 0.1 +
    (signals.execution_endurance || 0) * 0.1
  );
  
  return {
    specialization_depth: normalizeSignal(specializationDepth),
    industry_readiness: normalizeSignal(industryReadiness),
    portfolio_strength: normalizeSignal(portfolioStrength),
    transition_readiness: normalizeSignal(transitionReadiness),
    systems_expertise: normalizeSignal(systemsExpertise),
    execution_maturity: normalizeSignal(executionMaturity),
    career_clarity: normalizeSignal(careerClarity),
    competitive_positioning: normalizeSignal(competitivePositioning),
  };
}

/**
 * Compute career clusters with fit scores
 */
export function computeCareerClusters(
  indices: BCAY3Indices,
  signals: BCAY3Signals
): CareerClusterFit[] {
  const clusters: CareerClusterFit[] = [];
  
  // Software Development
  const softwareDevFit = (
    indices.specialization_depth * 0.3 +
    indices.execution_maturity * 0.3 +
    (signals.problem_decomposition || 0) * 0.2 +
    (signals.programming_logic_entry || 0) * 0.2
  );
  clusters.push({
    cluster_id: 'software_development',
    name: 'Software Development',
    fit_score: softwareDevFit,
    access_friction: 'medium',
    why_fit: [
      softwareDevFit >= 0.6 ? 'Strong technical depth' : '',
      indices.execution_maturity >= 0.6 ? 'Mature execution' : '',
    ].filter(Boolean),
    evidence: [],
  });
  
  // Web & Mobile Development
  const webMobileFit = (
    indices.specialization_depth * 0.3 +
    indices.industry_readiness * 0.3 +
    (signals.application_reasoning || 0) * 0.2 +
    (signals.programming_logic_entry || 0) * 0.2
  );
  clusters.push({
    cluster_id: 'web_mobile_development',
    name: 'Web & Mobile Development',
    fit_score: webMobileFit,
    access_friction: 'low',
    why_fit: [
      webMobileFit >= 0.6 ? 'Good application reasoning' : '',
      indices.industry_readiness >= 0.6 ? 'Industry ready' : '',
    ].filter(Boolean),
    evidence: [],
  });
  
  // Data Science & Analytics
  const dataScienceFit = (
    indices.specialization_depth * 0.4 +
    (signals.analytical_handling || 0) * 0.3 +
    (signals.problem_decomposition || 0) * 0.3
  );
  clusters.push({
    cluster_id: 'data_science_analytics',
    name: 'Data Science & Analytics',
    fit_score: dataScienceFit,
    access_friction: 'medium',
    why_fit: [
      dataScienceFit >= 0.6 ? 'Strong analytical skills' : '',
      indices.specialization_depth >= 0.6 ? 'Deep specialization' : '',
    ].filter(Boolean),
    evidence: [],
  });
  
  // Cloud & DevOps
  const cloudDevOpsFit = (
    indices.systems_expertise * 0.4 +
    indices.execution_maturity * 0.3 +
    (signals.systems_thinking || 0) * 0.3
  );
  clusters.push({
    cluster_id: 'cloud_devops',
    name: 'Cloud & DevOps',
    fit_score: cloudDevOpsFit,
    access_friction: 'medium',
    why_fit: [
      cloudDevOpsFit >= 0.6 ? 'Strong systems expertise' : '',
      indices.systems_expertise >= 0.6 ? 'Systems thinking strength' : '',
    ].filter(Boolean),
    evidence: [],
  });
  
  // Further Studies
  const furtherStudiesFit = (
    indices.specialization_depth * 0.4 +
    indices.career_clarity * 0.3 +
    (signals.academic_motivation_source || 0) * 0.3
  );
  clusters.push({
    cluster_id: 'further_studies',
    name: 'Further Studies (M.Tech/MCA)',
    fit_score: furtherStudiesFit,
    access_friction: 'low',
    why_fit: [
      furtherStudiesFit >= 0.6 ? 'Strong specialization depth' : '',
      indices.career_clarity >= 0.6 ? 'Clear career direction' : '',
    ].filter(Boolean),
    evidence: [],
  });
  
  // Sort by fit score
  clusters.sort((a, b) => b.fit_score - a.fit_score);
  
  return clusters;
}

/**
 * Compute job readiness
 */
export function computeJobReadiness(
  indices: BCAY3Indices,
  signals: BCAY3Signals
): JobReadiness {
  // Base scores from indices
  const resumeScore = Math.round(indices.portfolio_strength * 100);
  const interviewScore = Math.round(
    (indices.career_clarity * 0.4 + indices.competitive_positioning * 0.6) * 100
  );
  const portfolioScore = Math.round(indices.portfolio_strength * 100);
  const technicalSkillsScore = Math.round(
    (indices.specialization_depth * 0.5 + indices.industry_readiness * 0.5) * 100
  );
  
  // Overall score
  const overallScore = Math.round(
    (resumeScore * 0.2 +
      interviewScore * 0.3 +
      portfolioScore * 0.25 +
      technicalSkillsScore * 0.25)
  );
  
  let band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
  if (overallScore >= 75) {
    band = 'ready';
  } else if (overallScore >= 60) {
    band = 'almost_ready';
  } else if (overallScore >= 40) {
    band = 'needs_work';
  } else {
    band = 'early_stage';
  }
  
  const gaps: string[] = [];
  if (indices.portfolio_strength < 0.6) {
    gaps.push('Portfolio development');
  }
  if (indices.specialization_depth < 0.6) {
    gaps.push('Technical skills depth');
  }
  if (indices.career_clarity < 0.5) {
    gaps.push('Career clarity');
  }
  
  return {
    overall_score: overallScore,
    band,
    resume_readiness: resumeScore,
    interview_readiness: interviewScore,
    portfolio_readiness: portfolioScore,
    technical_skills_readiness: technicalSkillsScore,
    gaps,
  };
}

/**
 * Main analytics computation function
 */
export function computeBCAY3Analytics(
  signals: BCAY3Signals,
  userResponses?: Record<string, string | string[]>
): BCAY3Analytics {
  const indices = computeBCAY3Indices(signals);
  const careerClusters = computeCareerClusters(indices, signals);
  const jobReadiness = computeJobReadiness(indices, signals);
  
  // Compute specialization strength
  const specializationStrength = {
    primary_area: careerClusters[0]?.cluster_id || 'exploring',
    depth_score: Math.round(indices.specialization_depth * 100),
    breadth_score: Math.round(indices.competitive_positioning * 100),
  };
  
  // Compute transition planning
  const transitionPlanning = {
    readiness_score: Math.round(indices.transition_readiness * 100),
    timeline: indices.transition_readiness >= 0.7 ? 'immediate' as const :
              indices.transition_readiness >= 0.5 ? '3_months' as const :
              indices.transition_readiness >= 0.3 ? '6_months' as const : '1_year' as const,
    primary_path: careerClusters[0]?.cluster_id || 'exploring',
  };
  
  // Compute competitive advantages
  const competitiveAdvantages: Array<{ advantage: string; evidence: string[]; relevance: string[] }> = [];
  if (indices.specialization_depth >= 0.7) {
    competitiveAdvantages.push({
      advantage: 'Deep Technical Specialization',
      evidence: ['Strong specialization depth'],
      relevance: ['All technical roles'],
    });
  }
  if (indices.execution_maturity >= 0.7) {
    competitiveAdvantages.push({
      advantage: 'Mature Execution',
      evidence: ['Consistent project execution'],
      relevance: ['Software Development', 'Systems Administration'],
    });
  }
  if (indices.systems_expertise >= 0.7) {
    competitiveAdvantages.push({
      advantage: 'Systems Expertise',
      evidence: ['Strong systems thinking'],
      relevance: ['Cloud & DevOps', 'Systems Administration'],
    });
  }
  
  // Compute focus areas
  const focusAreas: Array<{ area: string; priority: 'high' | 'medium' | 'low'; reason: string }> = [];
  if (indices.portfolio_strength < 0.6) {
    focusAreas.push({ area: 'Portfolio Development', priority: 'high', reason: 'Portfolio needs strengthening' });
  }
  if (indices.industry_readiness < 0.6) {
    focusAreas.push({ area: 'Industry Readiness', priority: 'high', reason: 'Industry skills need development' });
  }
  if (indices.transition_readiness < 0.5) {
    focusAreas.push({ area: 'Transition Planning', priority: 'medium', reason: 'Transition readiness needs work' });
  }
  
  // Compute primary insight
  let primaryInsight = 'transition_planning';
  if (indices.transition_readiness >= 0.7 && jobReadiness.band === 'ready') {
    primaryInsight = 'ready_for_transition';
  } else if (indices.specialization_depth >= 0.7) {
    primaryInsight = 'strong_specialization';
  } else if (indices.industry_readiness < 0.5) {
    primaryInsight = 'industry_readiness_gap';
  }
  
  return {
    indices,
    career_clusters: careerClusters,
    job_readiness: jobReadiness,
    specialization_strength: specializationStrength,
    transition_planning: transitionPlanning,
    competitive_advantages: competitiveAdvantages,
    focus_areas: focusAreas,
    primary_insight: primaryInsight,
  };
}

