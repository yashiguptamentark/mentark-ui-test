/**
 * B.Sc Chemistry Year 1 AI Context Builder
 * Prepares structured context for AI language generation
 * Mirrors B.Sc Physics Y1 AI Context Builder pattern
 */

import type { BScChemistryY1Analytics } from '../analytics/bsc-chemistry-y1-analytics';

export interface BScChemistryY1AIContext {
  degree: string;
  stream: string;
  year: number;

  // Primary Analytics (8 cards)
  identity_clarity: string;
  chemistry_triangle_position: string;
  chemical_foundation: string;
  learning_orientation: string;
  lab_experimental_readiness: string;
  career_awareness: string;
  financial_reality: string;
  resilience_persistence: string;

  // Enhanced Analytics
  foundation_readiness: {
    score: number;
    band: string;
    priority_areas: string[];
    strengths: string[];
  };

  top_career_clusters: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    band: string;
  }>;

  learning_profile: {
    primary_style: string;
    resources: string[];
    focus_areas: string[];
  };

  // Chemistry-specific insights
  chemistry_archetype: string;
  foundation_readiness_band: string;
  financial_pressure_band: string;
  motivation_band: string;

  // Profile data for personalization
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };

  // Optional intent calibration
  intent_state?: string;
}

/**
 * Build AI context from analytics
 */
export function buildBScChemistryY1AIContext(
  analytics: BScChemistryY1Analytics,
  intentState?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScChemistryY1AIContext {
  const { indices, learning_recommendations, career_clusters_preview } = analytics;

  return {
    degree: 'B.Sc Chemistry',
    stream: 'Chemistry',
    year: 1,

    // Primary analytics
    identity_clarity: analytics.identity_clarity,
    chemistry_triangle_position: analytics.chemistry_triangle_position,
    chemical_foundation: analytics.chemical_foundation,
    learning_orientation: analytics.learning_orientation,
    lab_experimental_readiness: analytics.lab_experimental_readiness,
    career_awareness: analytics.career_awareness,
    financial_reality: analytics.financial_reality,
    resilience_persistence: analytics.resilience_persistence,

    // Enhanced analytics
    foundation_readiness: analytics.foundation_readiness,

    top_career_clusters: career_clusters_preview.slice(0, 5).map((cluster) => ({
      cluster_id: cluster.cluster_id,
      name: cluster.name,
      fit_score: cluster.fit_score,
      band: cluster.band,
    })),

    learning_profile: {
      primary_style: learning_recommendations.primary_style,
      resources: learning_recommendations.resources,
      focus_areas: learning_recommendations.focus_areas,
    },

    // Chemistry-specific
    chemistry_archetype: indices.chemistry_archetype,
    foundation_readiness_band: indices.foundation_readiness_band,
    financial_pressure_band: indices.financial_pressure_band,
    motivation_band: indices.motivation_band,

    // Profile data for personalization
    profile,

    // Optional intent
    intent_state: intentState,
  };
}

