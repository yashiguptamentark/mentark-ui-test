/**
 * COMMERCE YEAR-2 ANALYTICS ENGINE
 * 
 * Computes Year-2 decision readiness analytics for B.Com students.
 * Focus: Decision pressure, commitment readiness, avoidance patterns.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

import { careerClusters } from '../data/commerce-content';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface CommerceY2Signals {
  academic_execution_consistency: number;
  academic_directional_clarity: number;
  academic_commercial_orientation: number;
  academic_opportunity_awareness: number;
  academic_confidence_stability: number;
  academic_risk_appetite: number;
  academic_constraint_sensitivity: number;
  academic_motivation_source: number;
  academic_analytical_operational_fit: number;
}

export interface CommerceY2Indices {
  execution_consistency: number;
  directional_clarity: number;
  commercial_orientation: number;
  opportunity_awareness: number;
  confidence_stability: number;
  risk_appetite: number;
  constraint_sensitivity: number;
  motivation_source: number;
  analytical_operational_fit: number;
}

export interface CommerceY2Analytics {
  indices: CommerceY2Indices;
  decision_readiness_score: number;
  decision_readiness_band: 'low' | 'moderate' | 'high';
  primary_insight: 'decision_avoidance' | 'execution_gap' | 'over_generalization' | 'comparison_paralysis' | 'healthy_commitment';
  career_clusters: Array<{ cluster_id: string; score: number; rank: number }>;
  top_clusters: string[];
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

/**
 * Normalize signals to 0-1 scale
 */
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-2 indices from signals
 * Year-2 weights: Directional Clarity (4), Execution Consistency (4), Risk Appetite (4),
 * Opportunity Awareness (3), Motivation Source (3), Analytical vs Operational (3),
 * Commercial Orientation (2), Confidence Stability (2), Constraint Sensitivity (1)
 */
export function computeCommerceY2Indices(signals: CommerceY2Signals): CommerceY2Indices {
  return {
    execution_consistency: normalizeSignal(signals.academic_execution_consistency),
    directional_clarity: normalizeSignal(signals.academic_directional_clarity),
    commercial_orientation: normalizeSignal(signals.academic_commercial_orientation),
    opportunity_awareness: normalizeSignal(signals.academic_opportunity_awareness),
    confidence_stability: normalizeSignal(signals.academic_confidence_stability),
    risk_appetite: normalizeSignal(signals.academic_risk_appetite),
    constraint_sensitivity: normalizeSignal(signals.academic_constraint_sensitivity),
    motivation_source: normalizeSignal(signals.academic_motivation_source),
    analytical_operational_fit: normalizeSignal(signals.academic_analytical_operational_fit),
  };
}

/**
 * Compute decision readiness score (0-100)
 * Year-2 focus: Directional Clarity, Execution Consistency, Risk Appetite
 */
export function computeDecisionReadiness(indices: CommerceY2Indices): {
  score: number;
  band: 'low' | 'moderate' | 'high';
} {
  // Weighted average with Year-2 weights
  const score = Math.round(
    (indices.directional_clarity * 0.35 +
      indices.execution_consistency * 0.30 +
      indices.risk_appetite * 0.20 +
      indices.confidence_stability * 0.15) *
      100
  );

  let band: 'low' | 'moderate' | 'high';
  if (score < 40) {
    band = 'low';
  } else if (score < 70) {
    band = 'moderate';
  } else {
    band = 'high';
  }

  return { score, band };
}

/**
 * Determine primary insight based on Year-2 patterns
 */
export function computePrimaryInsight(indices: CommerceY2Indices): CommerceY2Analytics['primary_insight'] {
  // Priority 1: Decision Avoidance
  if (indices.directional_clarity <= 0.3 && indices.risk_appetite <= 0.3) {
    return 'decision_avoidance';
  }

  // Priority 2: Execution Gap
  if (indices.motivation_source >= 0.5 && indices.execution_consistency <= 0.3) {
    return 'execution_gap';
  }

  // Priority 3: Over-Generalization
  if (indices.opportunity_awareness >= 0.5 && indices.directional_clarity <= 0.3) {
    return 'over_generalization';
  }

  // Priority 4: Comparison-Driven Paralysis
  if (indices.confidence_stability <= 0.3) {
    return 'comparison_paralysis';
  }

  // Priority 5: Healthy Commitment Readiness
  if (
    indices.directional_clarity >= 0.5 &&
    indices.execution_consistency >= 0.5 &&
    indices.risk_appetite >= 0.4
  ) {
    return 'healthy_commitment';
  }

  // Default to decision avoidance if unclear
  return 'decision_avoidance';
}

/**
 * Compute career cluster fits (reuse Year-3 logic)
 */
export function computeCareerClusters(indices: CommerceY2Indices): Array<{
  cluster_id: string;
  score: number;
  rank: number;
}> {
  const clusters = [
    {
      cluster_id: 'finance_accounting',
      score:
        indices.analytical_operational_fit * 0.4 +
        indices.commercial_orientation * 0.3 +
        indices.execution_consistency * 0.3,
    },
    {
      cluster_id: 'marketing_sales',
      score:
        indices.commercial_orientation * 0.5 +
        indices.opportunity_awareness * 0.3 +
        indices.confidence_stability * 0.2,
    },
    {
      cluster_id: 'operations_supply_chain',
      score:
        indices.analytical_operational_fit * 0.5 +
        indices.execution_consistency * 0.3 +
        indices.commercial_orientation * 0.2,
    },
    {
      cluster_id: 'entrepreneurship',
      score:
        indices.risk_appetite * 0.4 +
        indices.execution_consistency * 0.3 +
        indices.opportunity_awareness * 0.3,
    },
    {
      cluster_id: 'consulting',
      score:
        indices.analytical_operational_fit * 0.4 +
        indices.directional_clarity * 0.3 +
        indices.confidence_stability * 0.3,
    },
    {
      cluster_id: 'hr_organizational',
      score:
        indices.commercial_orientation * 0.4 +
        indices.confidence_stability * 0.3 +
        indices.opportunity_awareness * 0.3,
    },
  ];

  // Sort by score descending
  clusters.sort((a, b) => b.score - a.score);

  // Add rank
  return clusters.map((cluster, index) => ({
    ...cluster,
    rank: index + 1,
  }));
}

/**
 * Main Year-2 analytics computation
 */
export function computeCommerceY2Analytics(signals: CommerceY2Signals): CommerceY2Analytics {
  const indices = computeCommerceY2Indices(signals);
  const decisionReadiness = computeDecisionReadiness(indices);
  const primaryInsight = computePrimaryInsight(indices);
  const careerClusters = computeCareerClusters(indices);
  const topClusters = careerClusters.slice(0, 3).map((c) => c.cluster_id);

  return {
    indices,
    decision_readiness_score: decisionReadiness.score,
    decision_readiness_band: decisionReadiness.band,
    primary_insight: primaryInsight,
    career_clusters: careerClusters,
    top_clusters: topClusters,
  };
}

