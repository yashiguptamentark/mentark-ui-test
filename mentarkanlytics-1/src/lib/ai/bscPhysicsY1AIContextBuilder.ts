/**
 * B.Sc Physics Year 1 AI Context Builder
 * Prepares structured context for AI language generation
 */

import type { BScPhysicsY1Analytics } from '../analytics/bsc-physics-y1-analytics';

export interface BScPhysicsY1AIContext {
  degree: string;
  stream: string;
  year: number;

  // Primary Analytics (8 cards)
  identity_clarity: string;
  physics_triangle_position: string;
  mathematical_foundation: string;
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

  // Physics-specific insights
  physics_archetype: string;
  math_readiness_band: string;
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
export function buildBScPhysicsY1AIContext(
  analytics: BScPhysicsY1Analytics,
  intentState?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScPhysicsY1AIContext {
  const { indices, learning_recommendations, career_clusters_preview } = analytics;

  return {
    degree: 'B.Sc Physics',
    stream: 'Physics',
    year: 1,

    // Primary analytics
    identity_clarity: analytics.identity_clarity,
    physics_triangle_position: analytics.physics_triangle_position,
    mathematical_foundation: analytics.mathematical_foundation,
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

    // Physics-specific
    physics_archetype: indices.physics_archetype,
    math_readiness_band: indices.math_readiness_band,
    financial_pressure_band: indices.financial_pressure_band,
    motivation_band: indices.motivation_band,

    // Profile data for personalization
    profile,

    // Optional intent
    intent_state: intentState,
  };
}

/**
 * Format context for AI prompts (JSON string)
 */
export function formatBScPhysicsY1AIContext(context: BScPhysicsY1AIContext): string {
  return JSON.stringify(context, null, 2);
}

