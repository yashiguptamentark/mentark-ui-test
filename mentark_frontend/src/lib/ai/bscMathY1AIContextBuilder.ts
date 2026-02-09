/**
 * B.Sc Mathematics Year 1 AI Context Builder
 * Prepares structured context for AI language generation
 */

import type { BScMathY1Analytics } from '../analytics/bsc-math-y1-analytics';

export interface BScMathY1AIContext {
  degree: string;
  stream: string;
  year: number;

  // Primary Analytics (6 cards)
  abstraction_readiness_assessment: string;
  proof_comfort_level: string;
  learning_stability_pattern: string;
  mathematical_thinking_style: string;
  foundation_strength: string;
  transition_readiness: string;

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

  // Mathematics-specific insights
  thinking_style: string;
  dominant_approach: string;
  abstraction_readiness_band: string;
  proof_comfort_band: string;
  learning_stability_band: string;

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
export function buildBScMathY1AIContext(
  analytics: BScMathY1Analytics,
  intentState?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScMathY1AIContext {
  const { indices, learning_recommendations, career_clusters_preview } = analytics;

  return {
    degree: 'B.Sc Mathematics',
    stream: 'Mathematics',
    year: 1,

    // Primary analytics
    abstraction_readiness_assessment: analytics.abstraction_readiness_assessment,
    proof_comfort_level: analytics.proof_comfort_level,
    learning_stability_pattern: analytics.learning_stability_pattern,
    mathematical_thinking_style: analytics.mathematical_thinking_style,
    foundation_strength: analytics.foundation_strength,
    transition_readiness: analytics.transition_readiness,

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

    // Mathematics-specific
    thinking_style: indices.thinking_style,
    dominant_approach: indices.dominant_approach,
    abstraction_readiness_band: indices.abstraction_readiness_band,
    proof_comfort_band: indices.proof_comfort_band,
    learning_stability_band: indices.learning_stability_band,

    // Profile data for personalization
    profile,

    // Optional intent
    intent_state: intentState,
  };
}

/**
 * Format context for AI prompts (JSON string)
 */
export function formatBScMathY1AIContext(context: BScMathY1AIContext): string {
  return JSON.stringify(context, null, 2);
}

