/**
 * ENGINEERING YEAR 3 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for Engineering Year 3 AI prompts.
 */

import { EngineeringY3Analytics, EngineeringY3Signals } from '../analytics/engineering-y3-analytics';
import { getBand, getFinancialBand, getFamilyInfluence, getComparisonPressure } from './engineeringAIContextBuilder';

export interface EngineeringY3AIContext {
  placement_profile: {
    placement_readiness_band: 'excellent' | 'good' | 'average' | 'needs_improvement';
    technical_skills_band: 'strong' | 'good' | 'average' | 'weak';
    communication_band: 'strong' | 'good' | 'average' | 'weak';
  };
  specialization_patterns: {
    specialization_fit: {
      core_technical: number;
      applied_technical: number;
      management_technical: number;
      research_academic: number;
    };
    dominant_path: 'core_technical' | 'applied_technical' | 'management_technical' | 'research_academic' | 'mixed';
  };
  career_alignment: {
    top_clusters: Array<{ cluster_id: string; fit_score: number }>;
    cluster_diversity: 'focused' | 'moderate' | 'scattered';
    primary_risk: string;
  };
  year_context: {
    year: 3;
    emphasis: 'Placement Preparation & Career Path Clarity';
    key_question: 'What paths are realistically open to me?';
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

export function buildEngineeringY3AIContext(
  analytics: EngineeringY3Analytics,
  signals: EngineeringY3Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): EngineeringY3AIContext {
  const topClusters = analytics.career_clusters
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3);

  const clusterDiversity: 'focused' | 'moderate' | 'scattered' = 
    topClusters.length === 0 ? 'scattered' :
    topClusters[0].fit_score > 0.7 ? 'focused' :
    topClusters.length > 2 ? 'scattered' : 'moderate';

  const specializationFit = analytics.specialization_fit;
  const maxFit = Math.max(
    specializationFit.core_technical,
    specializationFit.applied_technical,
    specializationFit.management_technical,
    specializationFit.research_academic
  );
  const dominantPath: 'core_technical' | 'applied_technical' | 'management_technical' | 'research_academic' | 'mixed' = 
    maxFit === specializationFit.core_technical ? 'core_technical' :
    maxFit === specializationFit.applied_technical ? 'applied_technical' :
    maxFit === specializationFit.management_technical ? 'management_technical' :
    maxFit === specializationFit.research_academic ? 'research_academic' :
    'mixed';

  return {
    placement_profile: {
      placement_readiness_band: analytics.placement_readiness.band,
      technical_skills_band: analytics.placement_readiness.technical_skills,
      communication_band: analytics.placement_readiness.communication,
    },
    specialization_patterns: {
      specialization_fit: analytics.specialization_fit,
      dominant_path: dominantPath,
    },
    career_alignment: {
      top_clusters: topClusters.map(c => ({ cluster_id: c.cluster_id, fit_score: c.fit_score })),
      cluster_diversity: clusterDiversity,
      primary_risk: analytics.primary_risk.category,
    },
    year_context: {
      year: 3,
      emphasis: 'Placement Preparation & Career Path Clarity',
      key_question: 'What paths are realistically open to me?',
    },
    confidence_score: (
      analytics.placement_readiness.overall_score / 100 * 0.4 +
      analytics.indices.problem_solving * 0.3 +
      analytics.indices.cognitive_persistence * 0.3
    ),
    profile,
  };
}
