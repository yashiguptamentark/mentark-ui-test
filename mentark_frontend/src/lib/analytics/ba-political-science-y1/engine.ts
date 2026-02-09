/**
 * BA POLITICAL SCIENCE YEAR 1 - ANALYTICS ENGINE
 *
 * Computes PolSci-specific indices and category fit from user signal scores.
 * Signals are expected in a roughly -10..10 space (as produced by aggregate_and_normalize_user_signals).
 */

import {
  BAPolSciY1Analytics,
  BAPolSciY1DomainScores,
  BAPolSciY1Indices,
  BAPolSciY1ExplorationSnapshot,
  BAPolSciY1InterestDiscovery,
  BAPolSciY1FoundationReadiness,
} from './types';
import { computeCategories } from './categories';

export interface SignalScores {
  // From political science mapping + shared psychological/academic signals
  cognitive_structure_preference?: number;
  decision_containment?: number;
  ambiguity_tolerance?: number;
  stress_response_pattern?: number;
  pressure_sensitivity?: number;
  academic_subject_persistence?: number;
  effort_sustainability?: number;
  intellectual_endurance?: number;
  conceptual_integration?: number;
  comparative_reasoning_strength?: number;
  theory_to_event_translation?: number;
  engagement_drop?: number;
  decision_confidence?: number;
  academic_feedback_utilization?: number;

  // PolSci-specific academic signals (from 050_add_political_science_signals.sql)
  academic_conceptual_understanding?: number;
  abstraction_tolerance?: number;
  institutional_reasoning?: number;
  constitutional_application?: number;
  policy_reasoning_depth?: number;
  high_order_reasoning?: number;
  contextual_application?: number;
  identity_clarity?: number;
  transition_readiness?: number;

  // Allow extra signals without breaking
  [key: string]: number | undefined;
}

// ============================================================================
// HELPERS
// ============================================================================

const normalize = (value: number | undefined, defaultValue = 50): number => {
  if (value === undefined || Number.isNaN(value)) return defaultValue;
  // Convert from -10..10 to 0..100
  return Math.min(100, Math.max(0, ((value + 10) / 20) * 100));
};

const invertNormalized = (value: number | undefined, defaultValue = 50): number => {
  const n = normalize(value, defaultValue);
  return 100 - n;
};

// ============================================================================
// DOMAIN SCORES
// ============================================================================

function computeDomainScores(signals: SignalScores): BAPolSciY1DomainScores {
  const conceptual_clarity = normalize(
    ((signals.academic_conceptual_understanding ?? 0) +
      (signals.abstraction_tolerance ?? 0) +
      (signals.conceptual_integration ?? 0)) / 3
  );

  const institutional_reasoning = normalize(
    ((signals.institutional_reasoning ?? 0) +
      (signals.constitutional_application ?? 0) +
      (signals.theory_to_event_translation ?? 0)) / 3
  );

  const analytical_comparison = normalize(
    ((signals.comparative_reasoning_strength ?? 0) +
      (signals.policy_reasoning_depth ?? 0) +
      (signals.high_order_reasoning ?? 0)) / 3
  );

  const academic_endurance = normalize(
    ((signals.intellectual_endurance ?? 0) +
      (signals.effort_sustainability ?? 0) +
      (signals.academic_subject_persistence ?? 0)) / 3
  );

  const decision_readiness = normalize(
    ((signals.decision_containment ?? 0) +
      (signals.identity_clarity ?? 0) +
      (signals.transition_readiness ?? 0)) / 3
  );

  const pressure_management = Math.round(
    (invertNormalized(signals.pressure_sensitivity) * 0.6 +
      invertNormalized(signals.stress_response_pattern) * 0.4)
  );

  const ambiguity_tolerance = normalize(signals.ambiguity_tolerance);

  const engagement_stability = invertNormalized(signals.engagement_drop);

  return {
    conceptual_clarity: Math.round(conceptual_clarity),
    institutional_reasoning: Math.round(institutional_reasoning),
    analytical_comparison: Math.round(analytical_comparison),
    academic_endurance: Math.round(academic_endurance),
    decision_readiness: Math.round(decision_readiness),
    pressure_management: Math.round(pressure_management),
    ambiguity_tolerance: Math.round(ambiguity_tolerance),
    engagement_stability: Math.round(engagement_stability),
  };
}

// ============================================================================
// INDICES
// ============================================================================

function computeIndices(signals: SignalScores, domain: BAPolSciY1DomainScores): BAPolSciY1Indices {
  const theory_to_events_translation = normalize(signals.theory_to_event_translation);
  const decision_containment = normalize(signals.decision_containment);
  const long_reading_endurance = Math.round(domain.academic_endurance * 0.7 + domain.engagement_stability * 0.3);

  // Overwhelm risk: high pressure sensitivity + stress pattern + low endurance + low containment
  const overwhelm = Math.round(
    normalize(signals.pressure_sensitivity) * 0.35 +
      normalize(signals.stress_response_pattern) * 0.25 +
      (100 - domain.academic_endurance) * 0.20 +
      (100 - domain.decision_readiness) * 0.20
  );

  const upsc_foundation_fit = Math.round(
    domain.conceptual_clarity * 0.25 +
      domain.institutional_reasoning * 0.25 +
      domain.analytical_comparison * 0.20 +
      long_reading_endurance * 0.20 +
      domain.pressure_management * 0.10
  );

  const policy_governance_fit = Math.round(
    domain.institutional_reasoning * 0.35 +
      domain.analytical_comparison * 0.30 +
      theory_to_events_translation * 0.20 +
      domain.conceptual_clarity * 0.15
  );

  const law_public_affairs_fit = Math.round(
    domain.analytical_comparison * 0.35 +
      domain.conceptual_clarity * 0.25 +
      long_reading_endurance * 0.25 +
      domain.pressure_management * 0.15
  );

  const political_communication_fit = Math.round(
    theory_to_events_translation * 0.45 +
      domain.analytical_comparison * 0.25 +
      domain.conceptual_clarity * 0.15 +
      domain.pressure_management * 0.15
  );

  const research_academia_fit = Math.round(
    domain.conceptual_clarity * 0.35 +
      domain.analytical_comparison * 0.30 +
      long_reading_endurance * 0.25 +
      domain.ambiguity_tolerance * 0.10
  );

  return {
    upsc_foundation_fit,
    policy_governance_fit,
    law_public_affairs_fit,
    political_communication_fit,
    research_academia_fit,
    long_reading_endurance,
    theory_to_events_translation: Math.round(theory_to_events_translation),
    decision_containment: Math.round(decision_containment),
    risk_of_overwhelm: Math.round(overwhelm),
  };
}

// ============================================================================
// SNAPSHOTS
// ============================================================================

function computeExplorationSnapshot(
  indices: BAPolSciY1Indices,
  categories: ReturnType<typeof computeCategories>
): BAPolSciY1ExplorationSnapshot {
  const sorted = [...categories].sort((a, b) => b.score - a.score);
  const primary = sorted[0];
  const secondary = sorted[1];

  const avgFit =
    (indices.upsc_foundation_fit +
      indices.policy_governance_fit +
      indices.law_public_affairs_fit +
      indices.political_communication_fit +
      indices.research_academia_fit) /
    5;

  let exploration_readiness: 'high' | 'moderate' | 'developing' = 'developing';
  if (avgFit >= 60 && indices.risk_of_overwhelm < 65) exploration_readiness = 'high';
  else if (avgFit >= 45) exploration_readiness = 'moderate';

  const key_interests: string[] = [];
  if (indices.policy_governance_fit >= 55) key_interests.push('Institutions, governance, and policy questions');
  if (indices.political_communication_fit >= 55) key_interests.push('Explaining current affairs and narratives');
  if (indices.research_academia_fit >= 55) key_interests.push('Theory depth and long-form reading');
  if (indices.law_public_affairs_fit >= 55) key_interests.push('Argumentation and structured reasoning');
  if (indices.upsc_foundation_fit >= 55) key_interests.push('Structured long-horizon preparation');

  const areas_to_explore: string[] = [];
  if (indices.theory_to_events_translation < 50) areas_to_explore.push('Practice concept → event mapping weekly');
  if (indices.long_reading_endurance < 50) areas_to_explore.push('Build reading stamina with smaller blocks and revision loops');
  if (indices.decision_containment < 45) areas_to_explore.push('Reduce pressure: use experiments instead of commitments');

  return {
    primary_orientation: primary.category_id,
    secondary_orientation: secondary.score >= 45 ? secondary.category_id : null,
    exploration_readiness,
    key_interests: key_interests.length ? key_interests : ['Still discovering what pulls you most'],
    areas_to_explore: areas_to_explore.length ? areas_to_explore : ['Continue exploring all directions with small experiments'],
  };
}

function computeInterestDiscovery(
  indices: BAPolSciY1Indices,
  categories: ReturnType<typeof computeCategories>
): BAPolSciY1InterestDiscovery {
  const top = categories[0];
  let strongest_pull = 'Still exploring different directions';

  if (top.score >= 60) {
    switch (top.category_id) {
      case 'civil_services_upsc':
        strongest_pull = 'Structured long-horizon preparation and governance understanding';
        break;
      case 'policy_governance':
        strongest_pull = 'Policy reasoning and institutional thinking';
        break;
      case 'law_public_affairs':
        strongest_pull = 'Arguments, structure, and public affairs reasoning';
        break;
      case 'political_communication':
        strongest_pull = 'Explaining current affairs and shaping narratives';
        break;
      case 'research_academia':
        strongest_pull = 'Theory depth and research-style thinking';
        break;
    }
  }

  const curiosity_areas: string[] = [];
  if (indices.policy_governance_fit >= 50) curiosity_areas.push('Policy briefs and governance issues');
  if (indices.political_communication_fit >= 50) curiosity_areas.push('Explainers, journalism, campaign comms');
  if (indices.law_public_affairs_fit >= 50) curiosity_areas.push('Legal reasoning, debates, case-style arguments');
  if (indices.research_academia_fit >= 50) curiosity_areas.push('Political theory, IR frameworks, academic writing');
  if (indices.upsc_foundation_fit >= 50) curiosity_areas.push('UPSC foundation routines and answer writing basics');

  const hesitation_areas: string[] = [];
  if (indices.risk_of_overwhelm >= 65) hesitation_areas.push('Overwhelm risk under high-pressure expectations');
  if (indices.long_reading_endurance < 45) hesitation_areas.push('Dense reading stamina needs strengthening');
  if (indices.decision_containment < 40) hesitation_areas.push('Decision anxiety / uncertainty containment');

  const suggested_experiments: string[] = [
    'Weekly: 1 concept → 2 current events mapping (one page)',
    'Weekly: 1 short structured write-up (250–400 words)',
    'Monthly: one deeper reading + summary (journal article / chapter)',
  ];

  if (top.category_id === 'political_communication') {
    suggested_experiments.push('Publish 1 explainer and get feedback (mentor/senior/editor)');
  }
  if (top.category_id === 'policy_governance') {
    suggested_experiments.push('Write 1 policy memo: problem → options → recommendation (1 page)');
  }
  if (top.category_id === 'civil_services_upsc') {
    suggested_experiments.push('Try 1 mini answer-writing session per week for 4 weeks (no coaching required)');
  }

  return { strongest_pull, curiosity_areas, hesitation_areas, suggested_experiments };
}

function computeFoundationReadiness(domain: BAPolSciY1DomainScores, indices: BAPolSciY1Indices): BAPolSciY1FoundationReadiness {
  const readiness_score = Math.round(
    domain.conceptual_clarity * 0.20 +
      domain.institutional_reasoning * 0.20 +
      domain.analytical_comparison * 0.20 +
      domain.academic_endurance * 0.20 +
      domain.pressure_management * 0.10 +
      domain.decision_readiness * 0.10
  );

  const readiness_band: BAPolSciY1FoundationReadiness['readiness_band'] =
    readiness_score >= 70 ? 'strong' : readiness_score >= 50 ? 'steady' : 'developing';

  const strengths: string[] = [];
  const gaps: string[] = [];

  if (domain.conceptual_clarity >= 60) strengths.push('Good comfort with concepts and abstraction');
  else gaps.push('Concept clarity: practice short summaries and concept maps');

  if (domain.institutional_reasoning >= 60) strengths.push('Strong grasp of institutions and governance systems');
  else gaps.push('Institutional reasoning: read polity/governance basics systematically');

  if (domain.analytical_comparison >= 60) strengths.push('Good analytical and comparative reasoning for essays');
  else gaps.push('Analytical depth: practice structure (claim → evidence → counter → conclusion)');

  if (domain.academic_endurance >= 60) strengths.push('Endurance supports dense reading and revision');
  else gaps.push('Endurance: build reading routine and consistency before intensity');

  if (domain.pressure_management >= 60) strengths.push('You handle pressure reasonably well');
  else gaps.push('Pressure management: build buffer routines and reduce overload');

  if (domain.decision_readiness >= 60) strengths.push('You can hold uncertainty while exploring');
  else gaps.push('Decision readiness: use experiments and check-ins, not big commitments');

  const next_30_days: string[] = [
    'Set a sustainable daily reading block (25–45 mins) + weekly revision',
    'Write 1 structured piece per week (short, sourced)',
    'Build one “concept notebook” (institutions + ideologies + frameworks)',
  ];
  if (indices.risk_of_overwhelm >= 65) next_30_days.push('Reduce load: pick fewer sources and focus on consistency');

  return {
    readiness_score,
    readiness_band,
    strengths: strengths.length ? strengths : ['You have a usable base — consistency will unlock more clarity'],
    gaps: gaps.length ? gaps : ['No major gaps detected — keep building steadily'],
    next_30_days,
  };
}

// ============================================================================
// MAIN
// ============================================================================

export function computeBAPolSciY1Analytics(userId: string, signals: SignalScores): BAPolSciY1Analytics {
  const domain_scores = computeDomainScores(signals);
  const indices = computeIndices(signals, domain_scores);
  const categories = computeCategories(indices);

  const exploration_snapshot = computeExplorationSnapshot(indices, categories);
  const interest_discovery = computeInterestDiscovery(indices, categories);
  const foundation_readiness = computeFoundationReadiness(domain_scores, indices);

  return {
    user_id: userId,
    academic_year: 1,
    domain_scores,
    indices,
    categories,
    exploration_snapshot,
    interest_discovery,
    foundation_readiness,
  };
}



