/**
 * BBA AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for AI prompts from BBA analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BBAY1Analytics, BBAY1Signals } from '../analytics/bba-y1-analytics';
import { BBAY2Analytics, BBAY2Signals } from '../analytics/bba-y2-analytics';
import { BBAY3Analytics, BBAY3Signals } from '../analytics/bba-y3-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BBAY1AIContext {
  foundation_profile: {
    routine_formation_band: 'low' | 'moderate' | 'high';
    learning_engagement_band: 'low' | 'moderate' | 'high';
    confidence_formation_band: 'low' | 'moderate' | 'high';
    exploration_readiness_band: 'low' | 'moderate' | 'high';
    adjustment_stress: 'low' | 'moderate' | 'high';
  };
  adjustment_patterns: {
    adjustment_rhythm: 'settling_in' | 'still_adjusting' | 'overwhelmed';
    learning_orientation: 'active' | 'mixed' | 'passive';
    habit_formation: 'strong' | 'forming' | 'early';
    exploration_level: 'high' | 'moderate' | 'low';
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    family_influence: 'low' | 'moderate' | 'high';
    comparison_pressure: 'low' | 'moderate' | 'high';
  };
  career_alignment: {
    top_path_signals: Array<{ path_id: string; score: number }>;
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

export interface BBAY2AIContext {
  trajectory_profile: {
    execution_band: 'low' | 'moderate' | 'high';
    direction_band: 'low' | 'moderate' | 'high';
    confidence_band: 'low' | 'moderate' | 'high';
    opportunity_band: 'low' | 'moderate' | 'high';
  };
  career_readiness: {
    path_clarity_band: 'clear' | 'forming' | 'scattered' | 'unclear';
    job_readiness_band: 'ready' | 'almost_ready' | 'needs_work' | 'early_stage';
    skill_gap_count: number;
    primary_path?: string;
  };
  momentum_patterns: {
    positioning_momentum: 'compounding' | 'neutral' | 'drifting';
    exposure_gap: 'ahead' | 'on_track' | 'lagging';
    initiative_pattern: 'self_driven' | 'mixed' | 'passive';
    skill_direction_health: 'focused' | 'broad' | 'scattered';
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    family_influence: 'low' | 'moderate' | 'high';
    comparison_pressure: 'low' | 'moderate' | 'high';
  };
  year_context: {
    year: 2;
    emphasis: 'Trajectory Formation Analytics';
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

export interface BBAY3AIContext {
  positioning_profile: {
    execution_band: 'low' | 'moderate' | 'high';
    direction_band: 'low' | 'moderate' | 'high';
    confidence_band: 'low' | 'moderate' | 'high';
    access_band: 'high' | 'moderate' | 'low';
    // Numeric values for filtering and calculations
    execution_consistency: number;
    directional_clarity: number;
    confidence_stability: number;
    constraint_sensitivity: number;
    risk_appetite: number;
    opportunity_awareness: number;
  };
  access_reality: {
    campus_leverage: 'high' | 'moderate' | 'low';
    network_density: 'high' | 'moderate' | 'low';
    recruiter_exposure: 'strong' | 'moderate' | 'weak' | 'none';
    self_initiative_dependency: 'high' | 'moderate' | 'low';
  };
  risk_profile: {
    mba_dependence_risk: 'low' | 'moderate' | 'high';
    primary_risk_severity: 'low' | 'moderate' | 'high';
    city_leverage: 'high' | 'moderate' | 'low';
  };
  mba_profile: {
    mba_dependence_risk: number; // Numeric value (0-1) for filtering
  };
  career_alignment: {
    top_clusters: Array<{ cluster_id: string; fit_score: number }>;
    cluster_diversity: 'focused' | 'moderate' | 'scattered';
  };
  year_context: {
    year: 3;
    emphasis: 'Positioning & Access Analytics';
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

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

function getFinancialBand(constraintSensitivity: number): 'low' | 'moderate' | 'high' {
  if (constraintSensitivity < 0.33) return 'low';
  if (constraintSensitivity < 0.67) return 'moderate';
  return 'high';
}

function getFamilyInfluence(motivationSource: number, constraintSensitivity: number): 'low' | 'moderate' | 'high' {
  const combined = (motivationSource + constraintSensitivity) / 2;
  if (combined < 0.33) return 'low';
  if (combined < 0.67) return 'moderate';
  return 'high';
}

function getComparisonPressure(confidenceStability: number): 'low' | 'moderate' | 'high' {
  if (confidenceStability > 0.67) return 'low';
  if (confidenceStability > 0.33) return 'moderate';
  return 'high';
}

function getAdjustmentStress(
  routineFormation: number,
  confidenceFormation: number,
  learningEngagement: number
): 'low' | 'moderate' | 'high' {
  const avgScore = (routineFormation + confidenceFormation + learningEngagement) / 3;
  if (avgScore >= 0.67) return 'low';
  if (avgScore >= 0.33) return 'moderate';
  return 'high';
}

// =====================================================
// CONTEXT BUILDERS
// =====================================================

/**
 * Build rich context for Year 1 BBA analytics
 */
export function buildBBAY1AIContext(
  analytics: BBAY1Analytics,
  signals: BBAY1Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): BBAY1AIContext {
  // Get top career path signals
  const pathSignals = Object.entries(analytics.career_path_signals)
    .map(([path_id, score]) => ({ path_id, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // Determine signal diversity
  const signalCount = Object.keys(analytics.career_path_signals).length;
  const signalDiversity: 'focused' | 'moderate' | 'scattered' = 
    pathSignals.length === 0 ? 'scattered' :
    pathSignals[0].score > 0.7 ? 'focused' :
    pathSignals.length > 2 ? 'scattered' : 'moderate';

  // Determine habit formation
  const habitFormation: 'strong' | 'forming' | 'early' = 
    analytics.habit_seeds === 'strong_habit_seeds' ? 'strong' :
    analytics.habit_seeds === 'habit_seeds_forming' ? 'forming' : 'early';

  // Determine exploration level
  const explorationLevel: 'high' | 'moderate' | 'low' = 
    analytics.exploration_comfort === 'high_exploration_comfort' ? 'high' :
    analytics.exploration_comfort === 'moderate_exploration_comfort' ? 'moderate' : 'low';

  return {
    foundation_profile: {
      routine_formation_band: getBand(analytics.indices.routine_formation),
      learning_engagement_band: getBand(analytics.indices.learning_engagement),
      confidence_formation_band: getBand(analytics.indices.confidence_formation),
      exploration_readiness_band: getBand(analytics.indices.exploration_readiness),
      adjustment_stress: getAdjustmentStress(
        analytics.indices.routine_formation,
        analytics.indices.confidence_formation,
        analytics.indices.learning_engagement
      ),
    },
    adjustment_patterns: {
      adjustment_rhythm: analytics.adjustment_rhythm,
      learning_orientation: analytics.learning_orientation,
      habit_formation: habitFormation,
      exploration_level: explorationLevel,
    },
    constraint_profile: {
      financial_band: getFinancialBand(normalizeSignal(signals.academic_constraint_sensitivity)),
      family_influence: getFamilyInfluence(
        normalizeSignal(signals.academic_motivation_source),
        normalizeSignal(signals.academic_constraint_sensitivity)
      ),
      comparison_pressure: getComparisonPressure(analytics.indices.confidence_formation),
    },
    career_alignment: {
      top_path_signals: pathSignals,
      signal_diversity: signalDiversity,
    },
    year_context: {
      year: 1,
      emphasis: 'Foundation & Adjustment Analytics',
      key_question: 'Are healthy foundations forming?',
    },
    confidence_score: (
      analytics.indices.routine_formation * 0.3 +
      analytics.indices.learning_engagement * 0.3 +
      analytics.indices.confidence_formation * 0.4
    ),
    profile,
  };
}

/**
 * Build rich context for Year 2 BBA analytics
 */
export function buildBBAY2AIContext(
  analytics: BBAY2Analytics,
  signals: BBAY2Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): BBAY2AIContext {
  return {
    trajectory_profile: {
      execution_band: getBand(analytics.indices.execution_consistency),
      direction_band: getBand(analytics.indices.directional_clarity),
      confidence_band: getBand(analytics.indices.confidence_stability),
      opportunity_band: getBand(analytics.indices.opportunity_awareness),
    },
    career_readiness: {
      path_clarity_band: analytics.career_path_clarity.band,
      job_readiness_band: analytics.job_readiness.band,
      skill_gap_count: analytics.skill_gaps.length,
      primary_path: analytics.career_path_clarity.primary_path,
    },
    momentum_patterns: {
      positioning_momentum: analytics.positioning_momentum,
      exposure_gap: analytics.exposure_gap,
      initiative_pattern: analytics.initiative_pattern,
      skill_direction_health: analytics.skill_direction_health,
    },
    constraint_profile: {
      financial_band: getFinancialBand(analytics.indices.constraint_sensitivity),
      family_influence: getFamilyInfluence(
        analytics.indices.motivation_source,
        analytics.indices.constraint_sensitivity
      ),
      comparison_pressure: getComparisonPressure(analytics.indices.confidence_stability),
    },
    year_context: {
      year: 2,
      emphasis: 'Trajectory Formation Analytics',
      key_question: 'Is my effort today creating leverage tomorrow?',
    },
    confidence_score: analytics.career_path_clarity.score / 100,
    profile,
  };
}

/**
 * Build rich context for Year 3 BBA analytics
 */
export function buildBBAY3AIContext(
  analytics: BBAY3Analytics,
  signals: BBAY3Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): BBAY3AIContext {
  // Get top career clusters
  const topClusters = analytics.career_clusters
    .sort((a, b) => b.fit_score - a.fit_score)
    .slice(0, 3)
    .map(c => ({ cluster_id: c.cluster_id, fit_score: c.fit_score }));

  // Determine cluster diversity
  const clusterDiversity: 'focused' | 'moderate' | 'scattered' = 
    topClusters.length === 0 ? 'scattered' :
    topClusters[0].fit_score > 0.7 ? 'focused' :
    topClusters.length > 2 ? 'scattered' : 'moderate';

  // Determine access band
  const accessScore = (
    (analytics.access_reality.campus_leverage === 'high' ? 0.8 : 
     analytics.access_reality.campus_leverage === 'moderate' ? 0.5 : 0.2) * 0.3 +
    (analytics.access_reality.network_density === 'high' ? 0.8 :
     analytics.access_reality.network_density === 'moderate' ? 0.5 : 0.2) * 0.3 +
    (analytics.access_reality.recruiter_exposure === 'strong' ? 0.9 :
     analytics.access_reality.recruiter_exposure === 'moderate' ? 0.6 :
     analytics.access_reality.recruiter_exposure === 'weak' ? 0.3 : 0.1) * 0.4
  );
  const accessBand: 'high' | 'moderate' | 'low' = 
    accessScore >= 0.67 ? 'high' : accessScore >= 0.33 ? 'moderate' : 'low';

  return {
    positioning_profile: {
      execution_band: getBand(analytics.indices.execution_consistency),
      direction_band: getBand(analytics.indices.directional_clarity),
      confidence_band: getBand(analytics.indices.confidence_stability),
      access_band: accessBand,
      // Include numeric values for filtering and calculations
      execution_consistency: analytics.indices.execution_consistency,
      directional_clarity: analytics.indices.directional_clarity,
      confidence_stability: analytics.indices.confidence_stability,
      constraint_sensitivity: analytics.indices.constraint_sensitivity,
      risk_appetite: analytics.indices.risk_appetite,
      opportunity_awareness: analytics.indices.opportunity_awareness,
    },
    access_reality: analytics.access_reality,
    risk_profile: {
      mba_dependence_risk: analytics.mba_dependence_risk.band,
      primary_risk_severity: analytics.primary_risk.severity,
      city_leverage: analytics.city_leverage.potential,
    },
    mba_profile: {
      mba_dependence_risk: analytics.mba_dependence_risk.score / 100, // Convert 0-100 to 0-1
    },
    career_alignment: {
      top_clusters: topClusters,
      cluster_diversity: clusterDiversity,
    },
    year_context: {
      year: 3,
      emphasis: 'Positioning & Access Analytics',
      key_question: 'What paths are realistically open to me?',
    },
    confidence_score: (
      analytics.indices.execution_consistency * 0.3 +
      analytics.indices.directional_clarity * 0.3 +
      analytics.indices.confidence_stability * 0.4
    ),
    profile,
  };
}

// Helper function for normalization (used in Year-1)
function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}
