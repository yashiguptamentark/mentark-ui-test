/**
 * COMMERCE ANALYTICS ENGINE
 * 
 * Computes Year-3 transition & positioning analytics for B.Com students.
 * All logic is deterministic - no AI, no inference, no interpretation.
 */

import { careerClusters, geographicCategories, mastersVsJobStates, primaryRisks, specialisationReadinessStates } from '../data/commerce-content';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface CommerceSignals {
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

export interface CommerceIndices {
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

export interface CareerClusterFit {
  cluster_id: string;
  score: number;
  rank: number;
}

export interface CommerceAnalytics {
  indices: CommerceIndices;
  transition_readiness_score: number;
  transition_readiness_band: 'low' | 'moderate' | 'high';
  career_clusters: CareerClusterFit[];
  top_clusters: string[]; // Top 2-3 cluster IDs
  specialisation_readiness: 'ready_now' | 'generalist_first' | 'avoid_for_now';
  masters_vs_job: 'masters_accelerator' | 'masters_escape_risk' | 'job_first_masters_later' | 'job_only_optimal';
  geographic_leverage: 'metro_heavy' | 'tier1_balanced' | 'tier2_compounding' | 'stay_local';
  primary_risk: 'confidence_drift' | 'execution_fatigue' | 'direction_confusion' | 'constraint_pressure' | 'opportunity_blindness';
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

/**
 * Normalize signals to 0-1 scale
 * Assumes signals come in as raw scores (can be negative)
 */
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute commerce indices from signals
 */
export function computeCommerceIndices(signals: CommerceSignals): CommerceIndices {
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
 * Compute transition readiness score (0-100)
 */
export function computeTransitionReadiness(indices: CommerceIndices): {
  score: number;
  band: 'low' | 'moderate' | 'high';
} {
  // Weighted average of key indices
  const score = Math.round(
    (indices.execution_consistency * 0.3 +
      indices.directional_clarity * 0.3 +
      indices.confidence_stability * 0.25 +
      indices.opportunity_awareness * 0.15) *
      100
  );

  let band: 'low' | 'moderate' | 'high';
  if (score < 40) band = 'low';
  else if (score < 70) band = 'moderate';
  else band = 'high';

  return { score, band };
}

/**
 * Determine career cluster fit scores
 */
export function computeCareerClusterFit(indices: CommerceIndices): CareerClusterFit[] {
  const clusters: CareerClusterFit[] = [];

  // Finance & Accounting Track
  clusters.push({
    cluster_id: 'finance_accounting',
    score:
      indices.execution_consistency * 0.35 +
      indices.analytical_operational_fit * 0.3 +
      (1 - indices.risk_appetite) * 0.2 + // Lower risk appetite fits
      indices.confidence_stability * 0.15,
    rank: 0,
  });

  // Operations & Business Support
  clusters.push({
    cluster_id: 'operations_support',
    score:
      indices.execution_consistency * 0.4 +
      indices.analytical_operational_fit * 0.25 +
      (1 - indices.risk_appetite) * 0.2 +
      indices.confidence_stability * 0.15,
    rank: 0,
  });

  // Sales, Growth & Client Roles
  clusters.push({
    cluster_id: 'sales_growth',
    score:
      indices.confidence_stability * 0.35 +
      indices.risk_appetite * 0.3 +
      indices.commercial_orientation * 0.25 +
      indices.execution_consistency * 0.1,
    rank: 0,
  });

  // Analytics & Data-Adjacent Roles
  clusters.push({
    cluster_id: 'analytics_data',
    score:
      indices.analytical_operational_fit * 0.4 +
      indices.execution_consistency * 0.25 +
      indices.confidence_stability * 0.2 +
      indices.opportunity_awareness * 0.15,
    rank: 0,
  });

  // Entrepreneurial / Family Business
  clusters.push({
    cluster_id: 'entrepreneurial',
    score:
      indices.risk_appetite * 0.4 +
      indices.execution_consistency * 0.25 +
      indices.confidence_stability * 0.2 +
      (1 - indices.constraint_sensitivity) * 0.15,
    rank: 0,
  });

  // Safe Corporate / Back-Office
  clusters.push({
    cluster_id: 'safe_corporate',
    score:
      (1 - indices.risk_appetite) * 0.4 +
      indices.constraint_sensitivity * 0.3 +
      indices.execution_consistency * 0.2 +
      indices.confidence_stability * 0.1,
    rank: 0,
  });

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:183',message:'Before: Sorting clusters array',data:{clustersLength:clusters?.length,clustersType:typeof clusters,clustersUndefined:clusters===undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'D'})}).catch(()=>{});
  }
  // #endregion

  // Sort by score descending and assign ranks
  if (!clusters || !Array.isArray(clusters)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:189',message:'Error: clusters is not an array',data:{clusters},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'D'})}).catch(()=>{});
    }
    // #endregion
    return [];
  }
  clusters.sort((a, b) => b.score - a.score);
  clusters.forEach((cluster, index) => {
    cluster.rank = index + 1;
  });

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:197',message:'After: Sorted clusters array',data:{clustersLength:clusters.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'D'})}).catch(()=>{});
  }
  // #endregion

  return clusters;
}

/**
 * Get top 2-3 career clusters
 */
export function getTopClusters(clusterFits: CareerClusterFit[]): string[] {
  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:195',message:'Before: getTopClusters - checking clusterFits',data:{clusterFitsUndefined:clusterFits===undefined,clusterFitsType:typeof clusterFits,clusterFitsIsArray:Array.isArray(clusterFits),clusterFitsLength:clusterFits?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'B'})}).catch(()=>{});
  }
  // #endregion

  if (!clusterFits || !Array.isArray(clusterFits)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:202',message:'Error: clusterFits is not an array',data:{clusterFits},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'B'})}).catch(()=>{});
    }
    // #endregion
    return [];
  }

  // Return top 2-3 clusters with score > 0.5
  const topClusters = clusterFits
    .filter(c => c.score > 0.5)
    .slice(0, 3)
    .map(c => c.cluster_id);

  // Ensure at least 2 clusters
  if (topClusters.length < 2) {
    return clusterFits.slice(0, 2).map(c => c.cluster_id);
  }

  return topClusters;
}

/**
 * Assess specialisation readiness
 */
export function assessSpecialisationReadiness(indices: CommerceIndices): 'ready_now' | 'generalist_first' | 'avoid_for_now' {
  const readinessScore =
    indices.execution_consistency * 0.4 +
    indices.directional_clarity * 0.35 +
    indices.confidence_stability * 0.25;

  if (readinessScore > 0.7) return 'ready_now';
  if (readinessScore > 0.4) return 'generalist_first';
  return 'avoid_for_now';
}

/**
 * Assess masters vs job positioning
 */
export function assessMastersVsJob(
  indices: CommerceIndices
): 'masters_accelerator' | 'masters_escape_risk' | 'job_first_masters_later' | 'job_only_optimal' {
  const clarity = indices.directional_clarity;
  const execution = indices.execution_consistency;
  const confidence = indices.confidence_stability;
  const constraints = indices.constraint_sensitivity;

  // Masters as Escape Risk: Low clarity + High pressure
  if (clarity < 0.4 && (confidence < 0.4 || constraints > 0.7)) {
    return 'masters_escape_risk';
  }

  // Masters as Accelerator: High clarity + Strong base
  if (clarity > 0.7 && execution > 0.6 && confidence > 0.6) {
    return 'masters_accelerator';
  }

  // Job-Only Optimal: Low academic stamina / Practical learner
  if (execution > 0.6 && clarity < 0.5) {
    return 'job_only_optimal';
  }

  // Default: Job-First, Masters Later
  return 'job_first_masters_later';
}

/**
 * Assess geographic leverage
 */
export function assessGeographicLeverage(
  indices: CommerceIndices
): 'metro_heavy' | 'tier1_balanced' | 'tier2_compounding' | 'stay_local' {
  const risk = indices.risk_appetite;
  const constraints = indices.constraint_sensitivity;
  const opportunity = indices.opportunity_awareness;

  // Stay-Local: High constraints
  if (constraints > 0.7) {
    return 'stay_local';
  }

  // Metro-Heavy: High risk + Low constraints + High opportunity
  if (risk > 0.7 && constraints < 0.3 && opportunity > 0.6) {
    return 'metro_heavy';
  }

  // Tier-2 Compounding: Low risk + Moderate constraints
  if (risk < 0.4 && constraints > 0.4 && constraints < 0.7) {
    return 'tier2_compounding';
  }

  // Default: Tier-1 Balanced
  return 'tier1_balanced';
}

/**
 * Identify primary risk (12-18 month horizon)
 */
export function identifyPrimaryRisk(indices: CommerceIndices): 'confidence_drift' | 'execution_fatigue' | 'direction_confusion' | 'constraint_pressure' | 'opportunity_blindness' {
  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:322',message:'Before: Building risks array in identifyPrimaryRisk',data:{indices},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'G'})}).catch(()=>{});
  }
  // #endregion

  // Find the weakest index - ensure all values are valid numbers
  const risks = [
    { id: 'confidence_drift' as const, score: typeof indices.confidence_stability === 'number' && !isNaN(indices.confidence_stability) ? indices.confidence_stability : 0 },
    { id: 'execution_fatigue' as const, score: typeof indices.execution_consistency === 'number' && !isNaN(indices.execution_consistency) ? indices.execution_consistency : 0 },
    { id: 'direction_confusion' as const, score: typeof indices.directional_clarity === 'number' && !isNaN(indices.directional_clarity) ? indices.directional_clarity : 0 },
    { id: 'constraint_pressure' as const, score: typeof indices.constraint_sensitivity === 'number' && !isNaN(indices.constraint_sensitivity) ? (1 - indices.constraint_sensitivity) : 1 }, // Invert: high constraint = high risk
    { id: 'opportunity_blindness' as const, score: typeof indices.opportunity_awareness === 'number' && !isNaN(indices.opportunity_awareness) ? indices.opportunity_awareness : 0 },
  ];

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:331',message:'Before: Sorting risks array',data:{risksUndefined:risks===undefined,risksType:typeof risks,risksIsArray:Array.isArray(risks),risksLength:risks?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'G'})}).catch(()=>{});
  }
  // #endregion

  // Sort by score ascending (lowest = highest risk)
  if (!risks || !Array.isArray(risks)) {
    // #region agent log
    if (typeof fetch !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:337',message:'Error: risks is not an array',data:{risks},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'G'})}).catch(()=>{});
    }
    // #endregion
    return 'confidence_drift'; // Default fallback
  }
  risks.sort((a, b) => {
    const diff = a.score - b.score;
    return isNaN(diff) || !isFinite(diff) ? 0 : diff;
  });

  // #region agent log
  if (typeof fetch !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/396bfb42-cdc0-4171-b4a3-a544c0b70833',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'commerce-analytics.ts:345',message:'After: Sorted risks array',data:{sortedLength:risks.length,firstRisk:risks[0]?.id},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'G'})}).catch(()=>{});
  }
  // #endregion

  return risks[0]?.id || 'confidence_drift';
}

/**
 * Main analytics computation function
 */
export function computeCommerceAnalytics(signals: CommerceSignals): CommerceAnalytics {
  // Step 1: Compute indices
  const indices = computeCommerceIndices(signals);

  // Step 2: Compute transition readiness
  const { score: transitionScore, band: transitionBand } = computeTransitionReadiness(indices);

  // Step 3: Compute career cluster fits
  const clusterFits = computeCareerClusterFit(indices);
  const topClusters = getTopClusters(clusterFits);

  // Step 4: Assess specialisation readiness
  const specialisationReadiness = assessSpecialisationReadiness(indices);

  // Step 5: Assess masters vs job
  const mastersVsJob = assessMastersVsJob(indices);

  // Step 6: Assess geographic leverage
  const geographicLeverage = assessGeographicLeverage(indices);

  // Step 7: Identify primary risk
  const primaryRisk = identifyPrimaryRisk(indices);

  return {
    indices,
    transition_readiness_score: transitionScore,
    transition_readiness_band: transitionBand,
    career_clusters: clusterFits,
    top_clusters: topClusters,
    specialisation_readiness: specialisationReadiness,
    masters_vs_job: mastersVsJob,
    geographic_leverage: geographicLeverage,
    primary_risk: primaryRisk,
  };
}



