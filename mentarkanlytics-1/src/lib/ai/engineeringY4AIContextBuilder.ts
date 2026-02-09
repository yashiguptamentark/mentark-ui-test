/**
 * ENGINEERING YEAR 4 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for Engineering Year 4 AI prompts.
 */

import { EngineeringY4Analytics, EngineeringY4Signals } from '../analytics/engineering-y4-analytics';
import { getBand, getFinancialBand, getFamilyInfluence, getComparisonPressure } from './engineeringAIContextBuilder';

export interface EngineeringY4AIContext {
  launch_profile: {
    placement_readiness_band: 'excellent' | 'good' | 'average' | 'needs_improvement';
    career_launch_band: 'ready' | 'preparing' | 'not_ready';
    specialization_confidence_band: 'confident' | 'moderate' | 'uncertain';
  };
  professional_readiness: {
    technical_mastery: number;
    communication_effectiveness: number;
    leadership_potential: number;
    interview_readiness: 'ready' | 'preparing' | 'needs_work';
  };
  career_alignment: {
    top_clusters: Array<{ cluster_id: string; fit_score: number }>;
    cluster_diversity: 'focused' | 'moderate' | 'scattered';
    company_type_preference: 'startup' | 'midsize' | 'large' | 'mixed' | 'unclear';
  };
  year_context: {
    year: 4;
    emphasis: 'Placement Readiness & Career Launch';
    key_question: 'Am I ready to launch my engineering career?';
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

export function buildEngineeringY4AIContext(
  analytics: EngineeringY4Analytics,
  signals: EngineeringY4Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): EngineeringY4AIContext {
  const topClusters = analytics.career_clusters
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3);

  const clusterDiversity: 'focused' | 'moderate' | 'scattered' = 
    topClusters.length === 0 ? 'scattered' :
    topClusters[0].fit_score > 0.7 ? 'focused' :
    topClusters.length > 2 ? 'scattered' : 'moderate';

  return {
    launch_profile: {
      placement_readiness_band: analytics.placement_readiness.band,
      career_launch_band: analytics.career_launch_readiness.band,
      specialization_confidence_band: analytics.specialization_confidence.band,
    },
    professional_readiness: {
      technical_mastery: analytics.professional_skills.technical_mastery,
      communication_effectiveness: analytics.professional_skills.communication_effectiveness,
      leadership_potential: analytics.professional_skills.leadership_potential,
      interview_readiness: analytics.placement_readiness.interview_readiness,
    },
    career_alignment: {
      top_clusters: topClusters.map(c => ({ cluster_id: c.cluster_id, fit_score: c.fit_score })),
      cluster_diversity: clusterDiversity,
      company_type_preference: analytics.career_launch_readiness.company_type_preference,
    },
    year_context: {
      year: 4,
      emphasis: 'Placement Readiness & Career Launch',
      key_question: 'Am I ready to launch my engineering career?',
    },
    confidence_score: (
      analytics.placement_readiness.overall_score / 100 * 0.4 +
      analytics.career_launch_readiness.score * 0.3 +
      analytics.specialization_confidence.score * 0.3
    ),
    profile,
  };
}
