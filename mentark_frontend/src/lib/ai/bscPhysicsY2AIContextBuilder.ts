/**
 * B.Sc Physics Year 2 AI Context Builder
 * Structures analytics data for AI model consumption
 */

import type {
  BScPhysicsY2Analytics,
  BScPhysicsY2Signals,
  BScPhysicsY2Indices,
} from "../analytics/bsc-physics-y2-analytics";

export interface BScPhysicsY2AIContext {
  // Student Profile
  year: number;
  degree: string;

  // Profile data for personalization
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };

  // Primary Analytics (AI-friendly format)
  specialization_profile: {
    theoretical: number;
    experimental: number;
    computational: number;
    archetype: string;
    dominant_tendency: string;
  };

  advanced_foundations: {
    score: number;
    band: string;
    math_strengths: string[];
    math_gaps: string[];
  };

  research_readiness: {
    score: number;
    band: string;
    paper_reading_active: boolean;
    project_engagement_level: string;
    scientific_writing_comfort: string;
  };

  skill_gaps: {
    for_msc: string[];
    for_mtech: string[];
    for_data_science: string[];
    for_industry: string[];
  };

  trajectory_health: {
    status: string;
    commitment_trend: string;
    performance_trend: string;
    clarity_trend: string;
  };

  competitive_standing: {
    percentile_estimate: number;
    tier: string;
    exam_readiness: string;
    preparation_status: string;
  };

  pivot_assessment: {
    feasibility_score: number;
    timeline: string;
    readiness: string;
    tech_skills_current: string;
  };

  career_decision_matrix: {
    msc_score: number;
    mtech_score: number;
    job_score: number;
    recommended_path: string;
    financial_pressure_level: string;
  };

  // Context Signals (for nuanced AI generation)
  signals: {
    financial_pressure: number;
    family_expectations: string;
    exam_stress_level: number;
    pivot_consideration_active: boolean;
    physics_commitment_strong: boolean;
    quantum_mechanics_comfort: string;
  };

  // Confidence Score
  confidence_score: number;
}

/**
 * Build AI Context from Analytics
 */
export function buildBScPhysicsY2AIContext(
  analytics: BScPhysicsY2Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScPhysicsY2AIContext {
  const { indices, primary_analytics, signals } = analytics;

  return {
    year: 2,
    degree: "B.Sc Physics",

    // Profile data for personalization
    profile,

    specialization_profile: {
      theoretical: indices.theoretical_score,
      experimental: indices.experimental_score,
      computational: indices.computational_score,
      archetype: indices.specialization_archetype,
      dominant_tendency: getDominantTendency(indices),
    },

    advanced_foundations: {
      score: indices.advanced_foundations_score,
      band: indices.advanced_foundations_band,
      math_strengths: primary_analytics.advanced_foundations.strengths,
      math_gaps: primary_analytics.advanced_foundations.gaps,
    },

    research_readiness: {
      score: indices.research_readiness,
      band: indices.research_readiness_band,
      paper_reading_active: signals.research_engagement > 0.6,
      project_engagement_level: getEngagementLevel(signals.project_enthusiasm),
      scientific_writing_comfort: getComfortLevel(signals.scientific_writing_affinity),
    },

    skill_gaps: {
      for_msc: primary_analytics.skill_gap_analysis.for_msc,
      for_mtech: primary_analytics.skill_gap_analysis.for_mtech,
      for_data_science: primary_analytics.skill_gap_analysis.for_data_science,
      for_industry: primary_analytics.skill_gap_analysis.for_industry,
    },

    trajectory_health: {
      status: indices.trajectory_status,
      commitment_trend: primary_analytics.trajectory_health.year1_vs_year2.commitment_change,
      performance_trend: primary_analytics.trajectory_health.year1_vs_year2.performance_change,
      clarity_trend: primary_analytics.trajectory_health.year1_vs_year2.clarity_change,
    },

    competitive_standing: {
      percentile_estimate: indices.competitive_percentile_estimate,
      tier: indices.competitive_tier,
      exam_readiness: primary_analytics.competitive_standing.exam_readiness,
      preparation_status: getPreparationStatus(signals.exam_preparation_intensity),
    },

    pivot_assessment: {
      feasibility_score: indices.pivot_feasibility,
      timeline: indices.pivot_timeline,
      readiness: primary_analytics.pivot_feasibility.readiness,
      tech_skills_current: getTechSkillLevel(signals.coding_proficiency),
    },

    career_decision_matrix: {
      msc_score: indices.msc_score,
      mtech_score: indices.mtech_score,
      job_score: indices.job_score,
      recommended_path: indices.recommended_path,
      financial_pressure_level: getFinancialPressureLevel(signals.financial_pressure),
    },

    signals: {
      financial_pressure: signals.financial_pressure,
      family_expectations: getFamilyExpectations(signals.family_job_expectation),
      exam_stress_level: signals.comparison_anxiety,
      pivot_consideration_active: signals.pivot_consideration > 0.6,
      physics_commitment_strong: signals.physics_commitment > 0.7,
      quantum_mechanics_comfort: getQMComfort(signals.quantum_affinity),
    },

    confidence_score: analytics.confidence_score,
  };
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getDominantTendency(indices: BScPhysicsY2Indices): string {
  const { theoretical_score, experimental_score, computational_score } = indices;
  const max = Math.max(theoretical_score, experimental_score, computational_score);
  
  if (theoretical_score === max) return "theoretical physics and abstract concepts";
  if (experimental_score === max) return "hands-on experiments and practical work";
  return "computational methods and coding";
}

function getEngagementLevel(score: number): string {
  if (score > 0.7) return "high";
  if (score > 0.4) return "moderate";
  return "low";
}

function getComfortLevel(score: number): string {
  if (score > 0.7) return "comfortable";
  if (score > 0.4) return "developing";
  return "uncomfortable";
}

function getPreparationStatus(intensity: number): string {
  if (intensity > 0.7) return "actively preparing";
  if (intensity > 0.4) return "started preparation";
  if (intensity > 0.2) return "planning to start";
  return "not yet started";
}

function getTechSkillLevel(proficiency: number): string {
  if (proficiency > 0.7) return "good - can code independently";
  if (proficiency > 0.4) return "basic - learning in progress";
  if (proficiency > 0.2) return "very basic - just starting";
  return "none - never coded";
}

function getFinancialPressureLevel(pressure: number): string {
  if (pressure > 0.7) return "high - urgent to earn";
  if (pressure > 0.4) return "moderate - wants independence";
  return "low - family supportive";
}

function getFamilyExpectations(expectation: number): string {
  if (expectation > 0.7) return "family expects job after B.Sc";
  if (expectation > 0.4) return "family open to both job and masters";
  return "family supports higher education";
}

function getQMComfort(affinity: number): string {
  if (affinity > 0.7) return "loves QM - excelling";
  if (affinity > 0.4) return "okay with QM - managing";
  return "struggling with QM";
}

