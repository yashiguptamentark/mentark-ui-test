/**
 * ENGINEERING YEAR 2 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for Engineering Year 2 AI prompts.
 */

import { EngineeringY2Analytics, EngineeringY2Signals } from '../analytics/engineering-y2-analytics';
import { getBand, getFinancialBand, getFamilyInfluence, getComparisonPressure } from './engineeringAIContextBuilder';

export interface EngineeringY2AIContext {
  specialization_profile: {
    specialization_readiness_band: 'high' | 'moderate' | 'low';
    skill_building_band: 'strong' | 'developing' | 'needs_acceleration';
    exposure_readiness_band: 'ready' | 'preparing' | 'not_ready';
  };
  capability_patterns: {
    dominant_archetype: 'theorist' | 'practitioner' | 'analyst' | 'innovator' | 'balanced';
    theoretical_practical_balance: 'theoretical' | 'balanced' | 'practical';
  };
  career_alignment: {
    top_clusters: Array<{ cluster_id: string; fit_score: number }>;
    cluster_diversity: 'focused' | 'moderate' | 'scattered';
  };
  year_context: {
    year: 2;
    emphasis: 'Skill Building & Specialization Discovery';
    key_question: 'Is my effort today creating leverage tomorrow?';
  };
  confidence_score: number;
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };
}

export function buildEngineeringY2AIContext(
  analytics: EngineeringY2Analytics,
  signals: EngineeringY2Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): EngineeringY2AIContext {
  const topClusters = analytics.career_clusters_preview
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3);

  const clusterDiversity: 'focused' | 'moderate' | 'scattered' = 
    topClusters.length === 0 ? 'scattered' :
    topClusters[0].fit_score > 0.7 ? 'focused' :
    topClusters.length > 2 ? 'scattered' : 'moderate';

  return {
    specialization_profile: {
      specialization_readiness_band: analytics.specialization_readiness.band,
      skill_building_band: analytics.skill_building_momentum.band,
      exposure_readiness_band: analytics.exposure_readiness.band,
    },
    capability_patterns: {
      dominant_archetype: analytics.capability_profile.dominant_archetype,
      theoretical_practical_balance: analytics.capability_profile.theoretical_strength > analytics.capability_profile.practical_strength 
        ? 'theoretical' 
        : analytics.capability_profile.practical_strength > analytics.capability_profile.theoretical_strength 
        ? 'practical' 
        : 'balanced',
    },
    career_alignment: {
      top_clusters: topClusters.map(c => ({ cluster_id: c.cluster_id, fit_score: c.fit_score })),
      cluster_diversity: clusterDiversity,
    },
    year_context: {
      year: 2,
      emphasis: 'Skill Building & Specialization Discovery',
      key_question: 'Is my effort today creating leverage tomorrow?',
    },
    confidence_score: (
      analytics.indices.academic_readiness * 0.25 +
      analytics.indices.problem_solving * 0.25 +
      analytics.indices.learning_stability * 0.25 +
      analytics.indices.cognitive_persistence * 0.25
    ),
    profile,
  };
}
