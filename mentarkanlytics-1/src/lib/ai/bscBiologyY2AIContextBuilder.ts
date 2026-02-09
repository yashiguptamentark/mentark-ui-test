/**
 * B.Sc Biology Year 2 AI Context Builder
 * Structures analytics data for AI model consumption
 */

import type {
  BScBiologyY2Analytics,
  BScBiologyY2Signals,
  BScBiologyY2Indices,
} from "../analytics/bsc-biology-y2-analytics";

export interface BScBiologyY2AIContext {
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
    molecular_biology: number;
    genetics: number;
    ecology: number;
    microbiology: number;
    archetype: string;
    dominant_tendency: string;
  };

  advanced_foundations: {
    score: number;
    band: string;
    biology_strengths: string[];
    biology_gaps: string[];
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

  // Additional context
  financial_pressure_band: string;

  // Context Signals (for nuanced AI generation)
  signals: {
    financial_pressure: number;
    family_expectations: string;
    research_interest: number;
    industry_interest: number;
    teaching_interest: number;
    competitive_exam_interest: number;
    specialization_clarity: number;
    biology_commitment: number;
  };

  // Top Career Clusters (for AI descriptions)
  top_career_clusters: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    band: 'high' | 'moderate' | 'low';
  }>;

  // Confidence Score
  confidence_score: number;
}

/**
 * Build AI Context from Analytics
 */
export function buildBScBiologyY2AIContext(
  analytics: BScBiologyY2Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScBiologyY2AIContext {
  const { indices, primary_analytics, signals } = analytics;

  // Determine top career clusters based on scores
  const careerClusters = [
    { cluster_id: 'research_academia', name: 'Research & Academia', fit_score: indices.msc_score, band: indices.msc_score >= 70 ? 'high' as const : indices.msc_score >= 50 ? 'moderate' as const : 'low' as const },
    { cluster_id: 'biotech_pharma', name: 'Biotechnology & Pharma Industry', fit_score: indices.mtech_score, band: indices.mtech_score >= 70 ? 'high' as const : indices.mtech_score >= 50 ? 'moderate' as const : 'low' as const },
    { cluster_id: 'industry_job', name: 'Industry Job', fit_score: indices.job_score, band: indices.job_score >= 70 ? 'high' as const : indices.job_score >= 50 ? 'moderate' as const : 'low' as const },
    { cluster_id: 'teaching_education', name: 'Teaching & Education', fit_score: 40, band: 'low' as const },
  ].sort((a, b) => b.fit_score - a.fit_score).slice(0, 4);

  return {
    year: 2,
    degree: "B.Sc Biology",
    
    // Profile data for personalization
    profile,

    specialization_profile: {
      molecular_biology: indices.molecular_biology_score,
      genetics: indices.genetics_score,
      ecology: indices.ecology_score,
      microbiology: indices.microbiology_score,
      archetype: indices.specialization_archetype,
      dominant_tendency: getDominantTendency(indices),
    },

    advanced_foundations: {
      score: indices.advanced_foundations_score,
      band: indices.advanced_foundations_band,
      biology_strengths: primary_analytics.advanced_foundations.strengths,
      biology_gaps: primary_analytics.advanced_foundations.gaps,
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

    financial_pressure_band: getFinancialPressureBand(signals.financial_pressure),

    signals: {
      financial_pressure: signals.financial_pressure,
      family_expectations: getFamilyExpectations(signals.family_job_expectation),
      research_interest: signals.research_engagement,
      industry_interest: signals.industrial_orientation,
      teaching_interest: 0, // Not tracked for BSc Biology students
      competitive_exam_interest: signals.exam_preparation_intensity,
      specialization_clarity: signals.specialization_clarity,
      biology_commitment: signals.biology_commitment,
    },

    top_career_clusters: careerClusters,

    confidence_score: analytics.confidence_score,
  };
}

/**
 * Format context as JSON string (for AI prompts)
 */
export function formatBScBiologyY2AIContext(context: BScBiologyY2AIContext): string {
  return JSON.stringify(context, null, 2);
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getDominantTendency(indices: BScBiologyY2Indices): string {
  const { molecular_biology_score, genetics_score, ecology_score, microbiology_score, specialization_archetype } = indices;
  
  if (specialization_archetype === 'molecular_biology') {
    return "molecular biology and cellular processes";
  }
  if (specialization_archetype === 'genetics') {
    return "genetics and genomics";
  }
  if (specialization_archetype === 'ecology') {
    return "ecology and environmental biology";
  }
  if (specialization_archetype === 'microbiology') {
    return "microbiology and immunology";
  }
  if (specialization_archetype === 'industrial') {
    return "applied biology and biotechnology";
  }
  return "balanced biology knowledge across domains";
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

function getFinancialPressureBand(pressure: number): string {
  if (pressure > 0.7) return "high";
  if (pressure > 0.4) return "moderate";
  return "low";
}

function getFamilyExpectations(expectation: number): string {
  if (expectation > 0.7) return "family expects job after B.Sc";
  if (expectation > 0.4) return "family open to both job and masters";
  return "family supports higher education";
}

