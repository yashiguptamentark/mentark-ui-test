/**
 * ENGINEERING YEAR 1 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for Engineering Year 1 AI prompts.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { EngineeringY1Analytics, EngineeringY1Signals } from '../analytics/engineering-y1-analytics';
import { getBand, getFinancialBand, getFamilyInfluence, getComparisonPressure, getAdjustmentStress } from './engineeringAIContextBuilder';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface EngineeringY1AIContext {
  foundation_profile: {
    foundation_readiness_band: 'strong' | 'building' | 'needs_work';
    learning_adaptation_band: 'advanced' | 'developing' | 'foundational';
    exploration_readiness_band: 'high' | 'moderate' | 'low';
    adjustment_stress: 'low' | 'moderate' | 'high';
  };
  adjustment_patterns: {
    adjustment_rhythm: 'settling_in' | 'still_adjusting' | 'overwhelmed';
    learning_style: 'conceptual' | 'experimental' | 'practice_driven' | 'balanced';
    confidence_level: 'high' | 'moderate' | 'low';
    stress_management: 'effective' | 'moderate' | 'struggling';
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    family_influence: 'low' | 'moderate' | 'high';
    comparison_pressure: 'low' | 'moderate' | 'high';
  };
  career_alignment: {
    top_career_signals: Array<{ signal_id: string; score: number }>;
    signal_diversity: 'focused' | 'moderate' | 'scattered';
  };
  year_context: {
    year: 1;
    emphasis: 'Foundation & Adjustment Analytics';
    key_question: 'Are healthy foundations forming?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };
}

/**
 * Build rich context for Engineering Year 1 analytics
 */
export function buildEngineeringY1AIContext(
  analytics: EngineeringY1Analytics,
  signals: EngineeringY1Signals,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' = 'CSE',
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): EngineeringY1AIContext {
  // Get top career signals
  const careerSignals = analytics.early_career_signals
    .map(s => ({ signal_id: s.signal_id, score: s.score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // Determine signal diversity
  const signalDiversity: 'focused' | 'moderate' | 'scattered' = 
    careerSignals.length === 0 ? 'scattered' :
    careerSignals[0].score > 0.7 ? 'focused' :
    careerSignals.length > 2 ? 'scattered' : 'moderate';

  return {
    foundation_profile: {
      foundation_readiness_band: analytics.foundation_readiness.band,
      learning_adaptation_band: analytics.learning_adaptation.band,
      exploration_readiness_band: analytics.exploration_readiness.band,
      adjustment_stress: getAdjustmentStress(
        analytics.indices.learning_stability,
        analytics.indices.cognitive_persistence,
        analytics.indices.academic_readiness
      ),
    },
    adjustment_patterns: {
      adjustment_rhythm: analytics.adjustment_status.rhythm,
      learning_style: analytics.learning_adaptation.learning_style,
      confidence_level: analytics.adjustment_status.confidence_level,
      stress_management: analytics.adjustment_status.stress_management,
    },
    constraint_profile: {
      financial_band: getFinancialBand(0.5), // Default - can be enhanced with actual constraint signals
      family_influence: getFamilyInfluence(0.5, 0.5), // Default - can be enhanced
      comparison_pressure: getComparisonPressure(analytics.indices.cognitive_persistence),
    },
    career_alignment: {
      top_career_signals: careerSignals,
      signal_diversity: signalDiversity,
    },
    year_context: {
      year: 1,
      emphasis: 'Foundation & Adjustment Analytics',
      key_question: 'Are healthy foundations forming?',
    },
    confidence_score: (
      analytics.indices.academic_readiness * 0.3 +
      analytics.indices.learning_stability * 0.3 +
      analytics.indices.cognitive_persistence * 0.4
    ),
    profile,
  };
}
