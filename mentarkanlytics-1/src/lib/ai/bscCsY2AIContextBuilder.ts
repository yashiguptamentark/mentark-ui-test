/**
 * B.Sc Computer Science Year 2 AI Context Builder
 * Structures analytics data for AI model consumption
 */

import type {
  BScCsY2Analytics,
  BScCsY2Signals,
  BScCsY2Indices,
} from "../analytics/bsc-cs-y2-analytics";

export interface BScCsY2AIContext {
  // Student Profile
  year: number;
  degree: string;

  // Primary Analytics (AI-friendly format)
  specialization_profile: {
    systems: number;
    ai_ml: number;
    web: number;
    data_science: number;
    security: number;
    archetype: string;
    dominant_tendency: string;
  };

  advanced_foundations: {
    score: number;
    band: string;
    cs_strengths: string[];
    cs_gaps: string[];
  };

  research_readiness: {
    score: number;
    band: string;
    open_source_active: boolean;
    github_activity_level: string;
    paper_reading_frequency: string;
    technical_writing_comfort: string;
  };

  skill_gaps: {
    for_mtech: string[];
    for_job_backend: string[];
    for_job_frontend: string[];
    for_job_fullstack: string[];
    for_job_ml: string[];
  };

  trajectory_health: {
    status: string;
    commitment_level: string;
    performance_trend: string;
    engagement_trend: string;
  };

  competitive_positioning: {
    percentile_estimate: number;
    tier: string;
    interview_readiness: string;
    preparation_status: string;
  };

  skill_building_momentum: {
    momentum_level: string;
    active_skills: string[];
    portfolio_status: string;
    interview_readiness_level: string;
  };

  career_decision_matrix: {
    mtech_score: number;
    job_score: number;
    recommended_path: string;
    financial_pressure_level: string;
  };

  // Context Signals (for nuanced AI generation)
  signals: {
    financial_pressure: number;
    family_expectations: string;
    imposter_syndrome_level: string;
    pivot_consideration_active: boolean;
    cs_commitment_strong: boolean;
    specialization_clarity_level: string;
  };

  // Confidence Score
  confidence_score: number;
}

/**
 * Build AI Context from Analytics
 */
export function buildBScCsY2AIContext(
  analytics: BScCsY2Analytics,
  signals: BScCsY2Signals
): BScCsY2AIContext {
  const { indices, primary_analytics } = analytics;

  return {
    year: 2,
    degree: "B.Sc Computer Science",

    specialization_profile: {
      systems: indices.systems_score,
      ai_ml: indices.ai_ml_score,
      web: indices.web_score,
      data_science: indices.data_science_score,
      security: indices.security_score,
      archetype: indices.specialization_archetype,
      dominant_tendency: getDominantTendency(indices),
    },

    advanced_foundations: {
      score: indices.advanced_foundations_score,
      band: indices.advanced_foundations_band,
      cs_strengths: primary_analytics.advanced_foundations.strengths,
      cs_gaps: primary_analytics.advanced_foundations.gaps,
    },

    research_readiness: {
      score: indices.research_readiness,
      band: indices.research_readiness_band,
      open_source_active: signals.open_source_contribution > 0.6,
      github_activity_level: getActivityLevel(signals.github_activity_level),
      paper_reading_frequency: getReadingFrequency(signals.academic_paper_reading),
      technical_writing_comfort: getComfortLevel(signals.technical_writing_comfort),
    },

    skill_gaps: {
      for_mtech: analytics.enhanced_analytics.skill_gap_analysis.for_mtech,
      for_job_backend: analytics.enhanced_analytics.skill_gap_analysis.for_job_backend,
      for_job_frontend: analytics.enhanced_analytics.skill_gap_analysis.for_job_frontend,
      for_job_fullstack: analytics.enhanced_analytics.skill_gap_analysis.for_job_fullstack,
      for_job_ml: analytics.enhanced_analytics.skill_gap_analysis.for_job_ml,
    },

    trajectory_health: {
      status: indices.trajectory_status,
      commitment_level: primary_analytics.trajectory_health.commitment_level,
      performance_trend: primary_analytics.trajectory_health.performance_trend,
      engagement_trend: signals.academic_disengagement > 0.6 ? "decreasing" : signals.academic_disengagement < 0.3 ? "increasing" : "stable",
    },

    competitive_positioning: {
      percentile_estimate: indices.competitive_percentile_estimate,
      tier: indices.competitive_positioning_band,
      interview_readiness: primary_analytics.competitive_positioning.interview_readiness,
      preparation_status: getPreparationStatus(signals.coding_interview_readiness, signals.strategic_planning),
    },

    skill_building_momentum: {
      momentum_level: indices.skill_building_momentum_band,
      active_skills: primary_analytics.skill_building_momentum.active_skills,
      portfolio_status: primary_analytics.skill_building_momentum.portfolio_status,
      interview_readiness_level: primary_analytics.skill_building_momentum.interview_readiness,
    },

    career_decision_matrix: {
      mtech_score: indices.mtech_score,
      job_score: indices.job_score,
      recommended_path: indices.recommended_path,
      financial_pressure_level: getFinancialPressureLevel(signals.financial_pressure),
    },

    signals: {
      financial_pressure: signals.financial_pressure,
      family_expectations: getFamilyExpectations(signals.family_job_expectation),
      imposter_syndrome_level: getImposterSyndromeLevel(signals.imposter_syndrome_impact),
      pivot_consideration_active: signals.pivot_consideration_cs > 0.6,
      cs_commitment_strong: signals.cs_commitment > 0.7,
      specialization_clarity_level: getClarityLevel(signals.specialization_clarity),
    },

    confidence_score: analytics.confidence_score,
  };
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getDominantTendency(indices: BScCsY2Indices): string {
  const { systems_score, ai_ml_score, web_score, data_science_score, security_score, specialization_archetype } = indices;
  
  if (specialization_archetype === "systems") return "systems software and infrastructure";
  if (specialization_archetype === "ai_ml") return "artificial intelligence and machine learning";
  if (specialization_archetype === "web") return "web and mobile development";
  if (specialization_archetype === "data") return "data science and analytics";
  if (specialization_archetype === "security") return "cybersecurity and security engineering";
  if (specialization_archetype === "theory") return "theoretical computer science and research";
  
  // Find max for balanced
  const max = Math.max(systems_score, ai_ml_score, web_score, data_science_score, security_score);
  if (systems_score === max) return "systems software";
  if (ai_ml_score === max) return "AI/ML";
  if (web_score === max) return "web development";
  if (data_science_score === max) return "data science";
  if (security_score === max) return "security";
  return "multiple CS domains";
}

function getActivityLevel(score: number): string {
  if (score > 0.7) return "very active";
  if (score > 0.4) return "moderately active";
  if (score > 0.2) return "minimal";
  return "inactive";
}

function getReadingFrequency(score: number): string {
  if (score > 0.7) return "regularly (weekly or more)";
  if (score > 0.4) return "occasionally (monthly)";
  if (score > 0.2) return "rarely";
  return "never";
}

function getComfortLevel(score: number): string {
  if (score > 0.7) return "comfortable";
  if (score > 0.4) return "moderately comfortable";
  if (score > 0.2) return "somewhat uncomfortable";
  return "very uncomfortable";
}

function getPreparationStatus(interviewReadiness: number, strategicPlanning: number): string {
  const combined = (interviewReadiness + strategicPlanning) / 2;
  if (combined > 0.7) return "actively preparing with clear strategy";
  if (combined > 0.4) return "started preparation";
  if (combined > 0.2) return "planning to start";
  return "not yet started";
}

function getFinancialPressureLevel(pressure: number): string {
  if (pressure > 0.7) return "high - urgent to earn";
  if (pressure > 0.4) return "moderate - wants financial independence";
  return "low - family supportive";
}

function getFamilyExpectations(expectation: number): string {
  if (expectation > 0.7) return "family expects job after B.Sc";
  if (expectation > 0.4) return "family open to both job and M.Tech";
  return "family supports higher education";
}

function getImposterSyndromeLevel(impact: number): string {
  if (impact > 0.7) return "constantly - major challenge";
  if (impact > 0.4) return "frequently - affects confidence";
  if (impact > 0.2) return "occasionally - manageable";
  return "not at all - confident";
}

function getClarityLevel(clarity: number): string {
  if (clarity > 0.7) return "very clear - know exactly what they want";
  if (clarity > 0.4) return "somewhat clear - narrowed down to 2-3 areas";
  if (clarity > 0.2) return "uncertain - still exploring";
  return "not clear at all";
}

