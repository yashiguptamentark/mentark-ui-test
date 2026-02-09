/**
 * COMMERCE AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for AI prompts from Commerce analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { CommerceAnalytics, CommerceSignals } from '../analytics/commerce-analytics';
import { CommerceY2Analytics, CommerceY2Signals } from '../analytics/commerce-y2-analytics';
import { CommerceY1Analytics, CommerceY1Signals } from '../analytics/commerce-y1-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface CommerceAIContext {
  preparation_profile: {
    execution_band: 'low' | 'moderate' | 'high';
    direction_band: 'low' | 'moderate' | 'high';
    confidence_band: 'low' | 'moderate' | 'high';
    risk_band: 'low' | 'moderate' | 'high';
  };
  decision_patterns: {
    commitment_readiness: 'low' | 'moderate' | 'high';
    risk_tolerance: 'low' | 'moderate' | 'high';
    clarity_level: 'low' | 'moderate' | 'high';
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    family_influence: 'low' | 'moderate' | 'high';
    location_flexibility: 'low' | 'moderate' | 'high';
  };
  career_alignment: {
    commercial_orientation: 'low' | 'moderate' | 'high';
    analytical_operational_balance: 'analytical' | 'balanced' | 'operational';
    top_clusters: string[];
  };
  year_context: {
    year: 2 | 3;
    emphasis: string;
    key_question: string;
  };
  confidence_score: number;
}

export interface CommerceY2AIContext {
  preparation_profile: {
    execution_band: 'low' | 'moderate' | 'high';
    direction_band: 'low' | 'moderate' | 'high';
    confidence_band: 'low' | 'moderate' | 'high';
    risk_band: 'low' | 'moderate' | 'high';
  };
  decision_patterns: {
    commitment_readiness: 'low' | 'moderate' | 'high';
    risk_tolerance: 'low' | 'moderate' | 'high';
    clarity_level: 'low' | 'moderate' | 'high';
    primary_insight_type: string;
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    family_influence: 'low' | 'moderate' | 'high';
    comparison_pressure: 'low' | 'moderate' | 'high';
  };
  career_alignment: {
    commercial_orientation: 'low' | 'moderate' | 'high';
    analytical_operational_balance: 'analytical' | 'balanced' | 'operational';
    top_clusters: string[];
  };
  year_context: {
    year: 2;
    emphasis: 'Decision Readiness & Commitment Analytics';
    key_question: 'Am I delaying decisions due to lack of clarity — or fear of commitment?';
  };
  confidence_score: number;
}

export interface CommerceY1AIContext {
  preparation_profile: {
    commercial_band: 'low' | 'moderate' | 'high';
    motivation_band: 'low' | 'moderate' | 'high';
    awareness_band: 'low' | 'moderate' | 'high';
    confidence_band: 'low' | 'moderate' | 'high';
    execution_band: 'low' | 'moderate' | 'high';
  };
  orientation_patterns: {
    commercial_fit: 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
    thinking_style: 'analytical' | 'operational' | 'balanced' | 'unclear';
    energy_pattern: 'sustainable' | 'fragile' | 'moderate';
    awareness_level: 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
    confidence_pattern: 'stable' | 'comparison_driven' | 'moderate';
    primary_insight_type: string;
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    family_influence: 'low' | 'moderate' | 'high';
    comparison_pressure: 'low' | 'moderate' | 'high';
  };
  career_alignment: {
    commercial_orientation: 'low' | 'moderate' | 'high';
    analytical_operational_balance: 'analytical' | 'balanced' | 'operational';
    top_clusters: string[];
  };
  year_context: {
    year: 1;
    emphasis: 'Orientation & Belonging Analytics';
    key_question: 'Am I drifting, or am I just early in the process?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

function getAnalyticalOperationalBalance(
  analyticalFit: number,
  operationalFit: number
): 'analytical' | 'balanced' | 'operational' {
  const diff = analyticalFit - operationalFit;
  if (diff > 0.2) return 'analytical';
  if (diff < -0.2) return 'operational';
  return 'balanced';
}

function getFinancialBand(constraintSensitivity: number): 'low' | 'moderate' | 'high' {
  // Higher constraint sensitivity = higher financial pressure
  if (constraintSensitivity < 0.33) return 'low';
  if (constraintSensitivity < 0.67) return 'moderate';
  return 'high';
}

function getFamilyInfluence(motivationSource: number, constraintSensitivity: number): 'low' | 'moderate' | 'high' {
  // Higher motivation source + constraint sensitivity = higher family influence
  const combined = (motivationSource + constraintSensitivity) / 2;
  if (combined < 0.33) return 'low';
  if (combined < 0.67) return 'moderate';
  return 'high';
}

function getComparisonPressure(confidenceStability: number): 'low' | 'moderate' | 'high' {
  // Lower confidence stability = higher comparison pressure
  if (confidenceStability > 0.67) return 'low';
  if (confidenceStability > 0.33) return 'moderate';
  return 'high';
}

// =====================================================
// CONTEXT BUILDERS
// =====================================================

/**
 * Build rich context for Year 2 Commerce analytics
 */
export function buildCommerceY2AIContext(
  analytics: CommerceY2Analytics,
  signals: CommerceY2Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): CommerceY2AIContext {
  const insightLabels: Record<CommerceY2Analytics['primary_insight'], string> = {
    decision_avoidance: 'Decision Avoidance',
    execution_gap: 'Execution Gap',
    over_generalization: 'Over-Generalization',
    comparison_paralysis: 'Comparison-Driven Paralysis',
    healthy_commitment: 'Healthy Commitment Readiness',
  };

  return {
    preparation_profile: {
      execution_band: getBand(analytics.indices.execution_consistency),
      direction_band: getBand(analytics.indices.directional_clarity),
      confidence_band: getBand(analytics.indices.confidence_stability),
      risk_band: getBand(analytics.indices.risk_appetite),
    },
    decision_patterns: {
      commitment_readiness: analytics.decision_readiness_band,
      risk_tolerance: getBand(analytics.indices.risk_appetite),
      clarity_level: getBand(analytics.indices.directional_clarity),
      primary_insight_type: insightLabels[analytics.primary_insight],
    },
    constraint_profile: {
      financial_band: getFinancialBand(analytics.indices.constraint_sensitivity),
      family_influence: getFamilyInfluence(
        analytics.indices.motivation_source,
        analytics.indices.constraint_sensitivity
      ),
      comparison_pressure: getComparisonPressure(analytics.indices.confidence_stability),
    },
    career_alignment: {
      commercial_orientation: getBand(analytics.indices.commercial_orientation),
      analytical_operational_balance: getAnalyticalOperationalBalance(
        analytics.indices.analytical_operational_fit,
        1 - analytics.indices.analytical_operational_fit // operational = inverse of analytical
      ),
      top_clusters: analytics.top_clusters,
    },
    year_context: {
      year: 2,
      emphasis: 'Decision Readiness & Commitment Analytics',
      key_question: 'Am I delaying decisions due to lack of clarity — or fear of commitment?',
    },
    confidence_score: analytics.decision_readiness_score / 100,
  };
}

/**
 * Build rich context for Year 1 Commerce analytics
 */
export function buildCommerceY1AIContext(
  analytics: CommerceY1Analytics,
  signals: CommerceY1Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): CommerceY1AIContext {
  const insightLabels: Record<CommerceY1Analytics['primary_insight'], string> = {
    orientation_gap: 'Orientation Gap',
    confidence_instability: 'Confidence Instability',
    motivation_fragility: 'Motivation Fragility',
    passive_drift: 'Passive Drift',
    healthy_early_stage: 'Healthy Early Stage',
  };

  return {
    preparation_profile: {
      commercial_band: getBand(analytics.indices.commercial_orientation),
      motivation_band: getBand(analytics.indices.motivation_source),
      awareness_band: getBand(analytics.indices.opportunity_awareness),
      confidence_band: getBand(analytics.indices.confidence_stability),
      execution_band: getBand(analytics.indices.execution_consistency),
    },
    orientation_patterns: {
      commercial_fit: analytics.orientation_snapshot.commercial_fit,
      thinking_style: analytics.orientation_snapshot.thinking_style,
      energy_pattern: analytics.orientation_snapshot.energy_pattern,
      awareness_level: analytics.orientation_snapshot.awareness_level,
      confidence_pattern: analytics.orientation_snapshot.confidence_pattern,
      primary_insight_type: insightLabels[analytics.primary_insight],
    },
    constraint_profile: {
      financial_band: getFinancialBand(analytics.indices.constraint_sensitivity),
      family_influence: getFamilyInfluence(
        analytics.indices.motivation_source,
        analytics.indices.constraint_sensitivity
      ),
      comparison_pressure: getComparisonPressure(analytics.indices.confidence_stability),
    },
    career_alignment: {
      commercial_orientation: getBand(analytics.indices.commercial_orientation),
      analytical_operational_balance: getAnalyticalOperationalBalance(
        analytics.indices.analytical_operational_fit,
        1 - analytics.indices.analytical_operational_fit
      ),
      top_clusters: analytics.top_clusters,
    },
    year_context: {
      year: 1,
      emphasis: 'Orientation & Belonging Analytics',
      key_question: 'Am I drifting, or am I just early in the process?',
    },
    confidence_score: analytics.confidence_score, // Meta-signal: reliability of diagnosis
  };
}

/**
 * Build rich context for Year 3 Commerce analytics
 */
export function buildCommerceAIContext(
  analytics: CommerceAnalytics,
  signals: CommerceSignals
): CommerceAIContext {
  return {
    preparation_profile: {
      execution_band: getBand(analytics.indices.execution_consistency),
      direction_band: getBand(analytics.indices.directional_clarity),
      confidence_band: getBand(analytics.indices.confidence_stability),
      risk_band: getBand(analytics.indices.risk_appetite),
    },
    decision_patterns: {
      commitment_readiness: analytics.transition_readiness_band,
      risk_tolerance: getBand(analytics.indices.risk_appetite),
      clarity_level: getBand(analytics.indices.directional_clarity),
    },
    constraint_profile: {
      financial_band: getFinancialBand(analytics.indices.constraint_sensitivity),
      family_influence: getFamilyInfluence(
        analytics.indices.motivation_source,
        analytics.indices.constraint_sensitivity
      ),
      location_flexibility: getBand(1 - analytics.indices.constraint_sensitivity), // inverse
    },
    career_alignment: {
      commercial_orientation: getBand(analytics.indices.commercial_orientation),
      analytical_operational_balance: getAnalyticalOperationalBalance(
        analytics.indices.analytical_operational_fit,
        1 - analytics.indices.analytical_operational_fit
      ),
      top_clusters: analytics.top_clusters,
    },
    year_context: {
      year: 3,
      emphasis: 'Transition, Positioning & Consequence Analytics',
      key_question: 'How ready am I for the transition from B.Com to career or further studies?',
    },
    confidence_score: analytics.transition_readiness_score / 100,
  };
}

