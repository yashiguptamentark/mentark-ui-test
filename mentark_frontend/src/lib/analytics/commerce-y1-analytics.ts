/**
 * COMMERCE YEAR-1 ANALYTICS ENGINE
 * 
 * Computes Year-1 orientation & belonging analytics for B.Com students.
 * Focus: Orientation snapshot, identity grounding, early-stage patterns.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Core Question: "Am I drifting, or am I just early in the process?"
 */

import { careerClusters } from '../data/commerce-content';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface CommerceY1Signals {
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

export interface CommerceY1Indices {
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

export interface CommerceY1Analytics {
  indices: CommerceY1Indices;
  orientation_snapshot: {
    commercial_fit: 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
    thinking_style: 'analytical' | 'operational' | 'balanced' | 'unclear';
    energy_pattern: 'sustainable' | 'fragile' | 'moderate';
    awareness_level: 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
    confidence_pattern: 'stable' | 'comparison_driven' | 'moderate';
  };
  primary_insight: 'orientation_gap' | 'confidence_instability' | 'motivation_fragility' | 'passive_drift' | 'healthy_early_stage';
  supporting_insights: string[];
  career_clusters: Array<{ cluster_id: string; score: number; rank: number }>;
  top_clusters: string[];
  confidence_score: number; // Meta-signal: reliability of diagnosis (0.0-1.0)
  key_tension: string; // One-line summary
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
 * Compute Year-1 indices from signals
 * Year-1 weights: Commercial Orientation (4), Motivation Source (4), Opportunity Awareness (4),
 * Confidence Stability (3), Execution Consistency (3), Analytical vs Operational (2),
 * Directional Clarity (2), Risk Appetite (1), Constraint Sensitivity (1)
 */
export function computeCommerceY1Indices(signals: CommerceY1Signals): CommerceY1Indices {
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
 * Convert index value to band
 */
function indexToBand(value: number): 'very_low' | 'low' | 'moderate' | 'high' | 'very_high' {
  if (value < 0.2) return 'very_low';
  if (value < 0.4) return 'low';
  if (value < 0.6) return 'moderate';
  if (value < 0.8) return 'high';
  return 'very_high';
}

/**
 * Compute orientation snapshot (no scores, bands only)
 */
function computeOrientationSnapshot(indices: CommerceY1Indices): CommerceY1Analytics['orientation_snapshot'] {
  return {
    commercial_fit: indexToBand(indices.commercial_orientation),
    thinking_style: indices.analytical_operational_fit < 0.3 
      ? 'unclear' 
      : indices.analytical_operational_fit > 0.7 
      ? 'analytical' 
      : indices.analytical_operational_fit < 0.3 
      ? 'operational' 
      : 'balanced',
    energy_pattern: indices.motivation_source >= 0.5 && indices.execution_consistency >= 0.5
      ? 'sustainable'
      : indices.motivation_source < 0.3 || indices.execution_consistency < 0.3
      ? 'fragile'
      : 'moderate',
    awareness_level: indexToBand(indices.opportunity_awareness),
    confidence_pattern: indices.confidence_stability >= 0.6
      ? 'stable'
      : indices.confidence_stability < 0.3
      ? 'comparison_driven'
      : 'moderate',
  };
}

/**
 * Compute confidence score (meta-signal: reliability of diagnosis)
 * Factors: Answer consistency (30%), Contradiction density (30%), 
 * Extremity bias (20%), Execution-Motivation alignment (20%)
 */
export function computeConfidenceScore(
  indices: CommerceY1Indices,
  rawResponses?: any // Optional: for answer consistency check
): number {
  // Factor 1: Execution-Motivation Alignment (20%)
  const executionMotivationAlignment = 1 - Math.abs(indices.motivation_source - indices.execution_consistency);
  
  // Factor 2: Contradiction Density (30%)
  // High confidence + high comparison anxiety = contradiction
  // High motivation + zero execution = contradiction
  let contradictionScore = 1.0;
  if (indices.confidence_stability < 0.3 && indices.constraint_sensitivity > 0.7) {
    contradictionScore -= 0.3; // High comparison anxiety with low confidence
  }
  if (indices.motivation_source > 0.7 && indices.execution_consistency < 0.3) {
    contradictionScore -= 0.3; // High motivation, zero execution
  }
  if (indices.directional_clarity > 0.7 && indices.risk_appetite < 0.2) {
    contradictionScore -= 0.2; // Claims clarity but avoids decisions
  }
  contradictionScore = Math.max(0, contradictionScore);
  
  // Factor 3: Extremity Bias (20%)
  // Too many extreme values (very high or very low) indicates emotional answering
  const extremeCount = [
    indices.commercial_orientation < 0.2 || indices.commercial_orientation > 0.8,
    indices.motivation_source < 0.2 || indices.motivation_source > 0.8,
    indices.opportunity_awareness < 0.2 || indices.opportunity_awareness > 0.8,
    indices.confidence_stability < 0.2 || indices.confidence_stability > 0.8,
  ].filter(Boolean).length;
  const extremityBias = 1 - (extremeCount / 4) * 0.5; // Max 50% penalty
  
  // Factor 4: Answer Consistency (30%) - simplified (would need raw responses)
  // For now, use signal stability as proxy
  const answerConsistency = (indices.confidence_stability + indices.execution_consistency) / 2;
  
  // Weighted combination
  const confidence = (
    answerConsistency * 0.3 +
    contradictionScore * 0.3 +
    extremityBias * 0.2 +
    executionMotivationAlignment * 0.2
  );
  
  return Math.max(0, Math.min(1, confidence));
}

/**
 * Determine primary insight based on Year-1 patterns
 * Priority: Orientation Gap → Confidence Instability → Motivation Fragility → Passive Drift → Healthy Early Stage
 */
export function computePrimaryInsight(indices: CommerceY1Indices): CommerceY1Analytics['primary_insight'] {
  // Priority 1: Orientation Gap
  if (indices.commercial_orientation <= 0.5 && indices.opportunity_awareness <= 0.5) {
    return 'orientation_gap';
  }
  
  // Priority 2: Confidence Instability
  if (indices.confidence_stability <= 0.3) {
    return 'confidence_instability';
  }
  
  // Priority 3: Motivation Fragility
  if (indices.motivation_source <= 0.3 && indices.execution_consistency <= 0.4) {
    return 'motivation_fragility';
  }
  
  // Priority 4: Passive Drift
  if (indices.directional_clarity <= 0.3 && indices.execution_consistency <= 0.3) {
    return 'passive_drift';
  }
  
  // Priority 5: Healthy Early Stage
  if (
    indices.commercial_orientation >= 0.5 &&
    indices.motivation_source >= 0.5 &&
    indices.opportunity_awareness >= 0.5 &&
    indices.confidence_stability >= 0.5
  ) {
    return 'healthy_early_stage';
  }
  
  // Default to orientation gap if unclear
  return 'orientation_gap';
}

/**
 * Generate supporting insights (2 additional insights)
 */
function generateSupportingInsights(
  primaryInsight: CommerceY1Analytics['primary_insight'],
  indices: CommerceY1Indices
): string[] {
  const insights: string[] = [];
  
  // Generate 2 supporting insights based on remaining patterns
  if (primaryInsight !== 'confidence_instability' && indices.confidence_stability <= 0.4) {
    insights.push('confidence_instability');
  }
  if (primaryInsight !== 'motivation_fragility' && indices.motivation_source <= 0.4 && indices.execution_consistency <= 0.4) {
    insights.push('motivation_fragility');
  }
  if (primaryInsight !== 'passive_drift' && indices.directional_clarity <= 0.4 && indices.execution_consistency <= 0.4) {
    insights.push('passive_drift');
  }
  if (primaryInsight !== 'orientation_gap' && indices.commercial_orientation <= 0.4 && indices.opportunity_awareness <= 0.4) {
    insights.push('orientation_gap');
  }
  
  // If we don't have 2, add based on other patterns
  if (insights.length < 2) {
    if (indices.risk_appetite <= 0.3 && insights.length < 2) {
      insights.push('low_risk_appetite');
    }
    if (indices.constraint_sensitivity >= 0.7 && insights.length < 2) {
      insights.push('high_constraint_sensitivity');
    }
  }
  
  return insights.slice(0, 2);
}

/**
 * Generate key tension (one-line summary)
 */
function generateKeyTension(
  primaryInsight: CommerceY1Analytics['primary_insight'],
  indices: CommerceY1Indices
): string {
  const tensions: Record<CommerceY1Analytics['primary_insight'], string> = {
    orientation_gap: 'You are curious but held back by low confidence and limited exposure.',
    confidence_instability: 'You have potential but comparison with peers creates constant self-doubt.',
    motivation_fragility: 'You want to grow but external pressure and inconsistent effort limit progress.',
    passive_drift: 'You feel comfortable now but uncertainty will increase if clarity doesn\'t build.',
    healthy_early_stage: 'You are building awareness and confidence at a natural pace.',
  };
  
  return tensions[primaryInsight] || 'You are in an early stage of orientation and exploration.';
}

/**
 * Compute career cluster alignment
 */
function computeCareerClusters(indices: CommerceY1Indices): Array<{ cluster_id: string; score: number; rank: number }> {
  const clusterScores: Record<string, number> = {};
  
  // Score each cluster based on indices
  clusterScores['finance_accounting'] = 
    (indices.commercial_orientation * 0.4 + 
     indices.analytical_operational_fit * 0.3 + 
     (1 - indices.risk_appetite) * 0.3);
  
  clusterScores['operations_support'] = 
    (indices.execution_consistency * 0.4 + 
     (1 - indices.analytical_operational_fit) * 0.3 + 
     (1 - indices.risk_appetite) * 0.3);
  
  clusterScores['sales_growth'] = 
    (indices.commercial_orientation * 0.3 + 
     indices.risk_appetite * 0.4 + 
     indices.confidence_stability * 0.3);
  
  clusterScores['analytics_data'] = 
    (indices.analytical_operational_fit * 0.5 + 
     indices.opportunity_awareness * 0.3 + 
     indices.execution_consistency * 0.2);
  
  clusterScores['entrepreneurial'] = 
    (indices.risk_appetite * 0.4 + 
     indices.motivation_source * 0.3 + 
     (1 - indices.constraint_sensitivity) * 0.3);
  
  clusterScores['safe_corporate'] = 
    ((1 - indices.risk_appetite) * 0.4 + 
     indices.execution_consistency * 0.3 + 
     indices.constraint_sensitivity * 0.3);
  
  // Sort by score and assign ranks
  const sorted = Object.entries(clusterScores)
    .map(([cluster_id, score]) => ({ cluster_id, score }))
    .sort((a, b) => b.score - a.score)
    .map((item, index) => ({ ...item, rank: index + 1 }));
  
  return sorted;
}

/**
 * Main function: Compute Year-1 Commerce analytics
 */
export function computeCommerceY1Analytics(signals: CommerceY1Signals): CommerceY1Analytics {
  const indices = computeCommerceY1Indices(signals);
  const orientationSnapshot = computeOrientationSnapshot(indices);
  const primaryInsight = computePrimaryInsight(indices);
  const supportingInsights = generateSupportingInsights(primaryInsight, indices);
  const careerClusters = computeCareerClusters(indices);
  const confidenceScore = computeConfidenceScore(indices);
  const keyTension = generateKeyTension(primaryInsight, indices);
  
  return {
    indices,
    orientation_snapshot: orientationSnapshot,
    primary_insight: primaryInsight,
    supporting_insights: supportingInsights,
    career_clusters: careerClusters,
    top_clusters: careerClusters.slice(0, 3).map(c => c.cluster_id),
    confidence_score: confidenceScore,
    key_tension: keyTension,
  };
}

