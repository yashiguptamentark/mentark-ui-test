/**
 * BA POLITICAL SCIENCE YEAR 2 - ANALYTICS ENGINE
 *
 * Year 2: clarity development + foundation strength + path narrowing.
 */

import {
  BAPolSciY2Analytics,
  BAPolSciY2ClarityDevelopment,
  BAPolSciY2DomainScores,
  BAPolSciY2FoundationStrength,
  BAPolSciY2Indices,
  BAPolSciY2InterestDiscovery,
  BAPolSciY2PathNarrowing,
} from './types';
import { computeCategories } from './categories';

export interface SignalScores {
  // From PolSci migrations + shared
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
  identity_clarity?: number;
  transition_readiness?: number;

  // PolSci-specific academic signals
  academic_conceptual_understanding?: number;
  abstraction_tolerance?: number;
  institutional_reasoning?: number;
  constitutional_application?: number;
  policy_reasoning_depth?: number;
  high_order_reasoning?: number;

  [key: string]: number | undefined;
}

const normalize = (value: number | undefined, defaultValue = 50): number => {
  if (value === undefined || Number.isNaN(value)) return defaultValue;
  return Math.min(100, Math.max(0, ((value + 10) / 20) * 100));
};

const invertNormalized = (value: number | undefined, defaultValue = 50): number => 100 - normalize(value, defaultValue);

function computeDomainScores(signals: SignalScores): BAPolSciY2DomainScores {
  const conceptual_clarity = normalize(
    ((signals.academic_conceptual_understanding ?? 0) +
      (signals.abstraction_tolerance ?? 0) +
      (signals.conceptual_integration ?? 0)) /
      3
  );

  const institutional_reasoning = normalize(
    ((signals.institutional_reasoning ?? 0) +
      (signals.constitutional_application ?? 0) +
      (signals.theory_to_event_translation ?? 0)) /
      3
  );

  const analytical_comparison = normalize(
    ((signals.comparative_reasoning_strength ?? 0) +
      (signals.policy_reasoning_depth ?? 0) +
      (signals.high_order_reasoning ?? 0)) /
      3
  );

  const academic_endurance = normalize(
    ((signals.intellectual_endurance ?? 0) +
      (signals.effort_sustainability ?? 0) +
      (signals.academic_subject_persistence ?? 0)) /
      3
  );

  const decision_readiness = normalize(
    ((signals.decision_containment ?? 0) +
      (signals.identity_clarity ?? 0) +
      (signals.transition_readiness ?? 0)) /
      3
  );

  const pressure_management = Math.round(
    invertNormalized(signals.pressure_sensitivity) * 0.6 + invertNormalized(signals.stress_response_pattern) * 0.4
  );

  const ambiguity_tolerance = normalize(signals.ambiguity_tolerance);
  const engagement_stability = invertNormalized(signals.engagement_drop);
  const feedback_utilization = normalize(signals.academic_feedback_utilization);

  return {
    conceptual_clarity: Math.round(conceptual_clarity),
    institutional_reasoning: Math.round(institutional_reasoning),
    analytical_comparison: Math.round(analytical_comparison),
    academic_endurance: Math.round(academic_endurance),
    decision_readiness: Math.round(decision_readiness),
    pressure_management: Math.round(pressure_management),
    ambiguity_tolerance: Math.round(ambiguity_tolerance),
    engagement_stability: Math.round(engagement_stability),
    feedback_utilization: Math.round(feedback_utilization),
  };
}

function computeIndices(signals: SignalScores, domain: BAPolSciY2DomainScores): BAPolSciY2Indices {
  const theory_to_events_translation = normalize(signals.theory_to_event_translation);
  const decision_containment = normalize(signals.decision_containment);

  const long_reading_endurance = Math.round(domain.academic_endurance * 0.7 + domain.engagement_stability * 0.3);

  const risk_of_overwhelm = Math.round(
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

  const foundation_strength = Math.round(
    domain.conceptual_clarity * 0.18 +
      domain.institutional_reasoning * 0.18 +
      domain.analytical_comparison * 0.20 +
      domain.academic_endurance * 0.18 +
      theory_to_events_translation * 0.16 +
      domain.feedback_utilization * 0.10
  );

  const clarity_development = Math.round(
    domain.decision_readiness * 0.45 +
      normalize(signals.decision_confidence) * 0.25 +
      domain.ambiguity_tolerance * 0.15 +
      domain.feedback_utilization * 0.15
  );

  const path_commitment = Math.round(
    normalize(signals.effort_sustainability) * 0.30 +
      normalize(signals.academic_subject_persistence) * 0.25 +
      decision_containment * 0.25 +
      domain.engagement_stability * 0.20 -
      (risk_of_overwhelm * 0.10)
  );

  const exploration_completion_fixed = Math.round(
    domain.feedback_utilization * 0.30 +
      domain.ambiguity_tolerance * 0.25 +
      theory_to_events_translation * 0.25 +
      normalize(signals.transition_readiness) * 0.20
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
    risk_of_overwhelm,
    clarity_development,
    foundation_strength,
    path_commitment: Math.min(100, Math.max(0, path_commitment)),
    exploration_completion: Math.min(100, Math.max(0, exploration_completion_fixed)),
  };
}

function computeClarityDevelopment(
  indices: BAPolSciY2Indices,
  categories: ReturnType<typeof computeCategories>
): BAPolSciY2ClarityDevelopment {
  const top = categories[0];
  const second = categories[1];
  const gap = Math.max(0, top.score - (second?.score ?? 0));

  let clarity_level: BAPolSciY2ClarityDevelopment['clarity_level'] = 'unclear';
  if (indices.clarity_development >= 70 && gap >= 12) clarity_level = 'clear';
  else if (indices.clarity_development >= 55) clarity_level = 'forming';
  else if (indices.clarity_development >= 40) clarity_level = 'mixed';

  let decision_readiness: BAPolSciY2ClarityDevelopment['decision_readiness'] = 'drifting';
  if (indices.path_commitment >= 65 && indices.risk_of_overwhelm < 65) decision_readiness = 'ready';
  else if (indices.path_commitment >= 50) decision_readiness = 'building';
  else if (indices.exploration_completion >= 50) decision_readiness = 'exploring';

  const blockers: string[] = [];
  if (indices.risk_of_overwhelm >= 70) blockers.push('Overwhelm risk is high, which reduces clarity');
  if (indices.foundation_strength < 50) blockers.push('Foundation gaps create uncertainty about direction');
  if (gap < 8) blockers.push('Top directions are close — you need proof tasks to narrow');

  const accelerators: string[] = [
    'Pick one 6-week theme/beat and go deep (reduces noise)',
    'Weekly outputs + feedback loop (clarity comes from iteration)',
  ];
  if (indices.theory_to_events_translation < 50) accelerators.push('Practice concept→event mapping weekly (improves output confidence)');
  if (indices.path_commitment < 50) accelerators.push('Use an 8-week proof sprint: small weekly commitments, not big decisions');

  return {
    clarity_level,
    top_path_confidence: top.score,
    second_path_gap: gap,
    decision_readiness,
    clarity_blockers: blockers,
    clarity_accelerators: accelerators,
  };
}

function computeFoundationStrength(domain: BAPolSciY2DomainScores, indices: BAPolSciY2Indices): BAPolSciY2FoundationStrength {
  const academic_foundation = Math.round(domain.conceptual_clarity * 0.35 + domain.analytical_comparison * 0.35 + domain.academic_endurance * 0.30);
  const writing_reasoning = Math.round(domain.analytical_comparison * 0.45 + indices.theory_to_events_translation * 0.35 + domain.feedback_utilization * 0.20);
  const institutional_literacy = Math.round(domain.institutional_reasoning * 0.70 + indices.theory_to_events_translation * 0.30);
  const output_discipline = Math.round(domain.engagement_stability * 0.45 + domain.academic_endurance * 0.35 + indices.path_commitment * 0.20);

  const score = indices.foundation_strength;
  const overall_strength: BAPolSciY2FoundationStrength['overall_strength'] =
    score >= 70 ? 'strong' : score >= 55 ? 'building' : score >= 40 ? 'early' : 'gaps';

  const strengths: string[] = [];
  const gaps: string[] = [];

  if (academic_foundation >= 60) strengths.push('Good conceptual + analytical base');
  else gaps.push('Academic base: prioritize weekly reading + structured summaries');

  if (writing_reasoning >= 60) strengths.push('Writing/reasoning is stabilizing');
  else gaps.push('Writing: build 1 weekly output + revision loop');

  if (institutional_literacy >= 60) strengths.push('Strong institution/governance understanding');
  else gaps.push('Institutions: systematically study polity/governance basics');

  if (output_discipline >= 60) strengths.push('You can sustain habits');
  else gaps.push('Habits: reduce load and prove consistency for 6–8 weeks');

  const recommended_activities: string[] = [
    'Weekly: one structured write-up (500–900 words) + revision',
    'Weekly: concept→event mapping (1 page)',
    'Monthly: one deeper reading (article/chapter) + summary',
  ];
  if (indices.risk_of_overwhelm >= 65) recommended_activities.push('Reduce sources: choose fewer inputs to protect consistency');

  return {
    academic_foundation,
    writing_reasoning,
    institutional_literacy,
    output_discipline,
    overall_strength,
    strengths: strengths.length ? strengths : ['Your base is usable — consistency will unlock clarity'],
    gaps: gaps.length ? gaps : ['No major foundation gaps detected — keep building steadily'],
    recommended_activities,
  };
}

function computePathNarrowing(
  categories: ReturnType<typeof computeCategories>,
  indices: BAPolSciY2Indices
): BAPolSciY2PathNarrowing {
  const primary = categories[0];
  const secondary = categories[1];
  const gap = Math.max(0, primary.score - (secondary?.score ?? 0));
  const narrowing_confidence = Math.round(primary.score * 0.55 + gap * 2.0 + indices.clarity_development * 0.25);

  let narrowing_status: BAPolSciY2PathNarrowing['narrowing_status'] = 'scattered';
  if (indices.clarity_development >= 70 && gap >= 12) narrowing_status = 'narrowed';
  else if (indices.clarity_development >= 55) narrowing_status = 'narrowing';
  else if (indices.exploration_completion >= 45) narrowing_status = 'exploring';

  const paths_explored = categories.slice(0, 3).map((c) => c.category_id);
  const paths_eliminated = categories.slice(3).map((c) => c.category_id);

  const proof_tasks_next_6_weeks: string[] = [
    'Pick ONE primary lane + ONE secondary lane for 6 weeks',
    'Deliver 6 weekly outputs (writing + mapping) and review quality trend',
    'Get feedback twice (faculty/senior/mentor/editor)',
  ];
  if (primary.category_id === 'policy_governance') proof_tasks_next_6_weeks.push('Write 2 policy memos (1 page each) and collect critique');
  if (primary.category_id === 'political_communication') proof_tasks_next_6_weeks.push('Publish 6 explainers with sources and track feedback');
  if (primary.category_id === 'civil_services_upsc') proof_tasks_next_6_weeks.push('Do 6 mini answer-writing sessions + revision');
  if (primary.category_id === 'research_academia') proof_tasks_next_6_weeks.push('Read 6 articles/chapters and write 2 cited essays');
  if (primary.category_id === 'law_public_affairs') proof_tasks_next_6_weeks.push('Do weekly reasoning drills and 2 structured argument essays');

  return {
    narrowing_status,
    primary_path: primary.category_id,
    secondary_path: secondary && secondary.score >= 45 ? secondary.category_id : null,
    narrowing_confidence: Math.min(100, Math.max(0, narrowing_confidence)),
    paths_explored,
    paths_eliminated,
    proof_tasks_next_6_weeks,
  };
}

function computeInterestDiscovery(categories: ReturnType<typeof computeCategories>, indices: BAPolSciY2Indices): BAPolSciY2InterestDiscovery {
  const top = categories[0];

  let strongest_pull = 'Direction still forming — use proof tasks to narrow';
  if (top.score >= 60) strongest_pull = `A stronger pull towards: ${top.label}`;

  const curiosity_areas: string[] = [];
  if (indices.policy_governance_fit >= 50) curiosity_areas.push('Policy briefs and governance issues');
  if (indices.political_communication_fit >= 50) curiosity_areas.push('Explainers, journalism, campaigns');
  if (indices.law_public_affairs_fit >= 50) curiosity_areas.push('Legal reasoning and argument structures');
  if (indices.research_academia_fit >= 50) curiosity_areas.push('Theory, IR frameworks, academic writing');
  if (indices.upsc_foundation_fit >= 50) curiosity_areas.push('UPSC routines and answer writing');

  const emerging_preferences: string[] = [];
  if (indices.theory_to_events_translation >= 60) emerging_preferences.push('You do well translating frameworks into real issues');
  if (indices.long_reading_endurance >= 60) emerging_preferences.push('You can sustain long-form reading cycles');
  if (indices.foundation_strength >= 60) emerging_preferences.push('Your base is stabilizing — good time to narrow');

  const hesitation_areas: string[] = [];
  if (indices.risk_of_overwhelm >= 65) hesitation_areas.push('Overwhelm risk under high expectations');
  if (indices.path_commitment < 45) hesitation_areas.push('Consistency/commitment feels difficult right now');
  if (indices.foundation_strength < 50) hesitation_areas.push('Foundation gaps reduce confidence');

  const exploration_suggestions: string[] = [
    'Pick 1 primary + 1 secondary lane for 6 weeks (avoid scattered exploration)',
    'Weekly output + revision (clarity comes from iteration)',
    'Two feedback loops (faculty/senior/mentor/editor)',
  ];

  return { strongest_pull, curiosity_areas, emerging_preferences, hesitation_areas, exploration_suggestions };
}

export function computeBAPolSciY2Analytics(userId: string, signals: SignalScores): BAPolSciY2Analytics {
  const domain_scores = computeDomainScores(signals);
  const indices = computeIndices(signals, domain_scores);
  const categories = computeCategories(indices);

  const clarity_development = computeClarityDevelopment(indices, categories);
  const foundation_strength = computeFoundationStrength(domain_scores, indices);
  const path_narrowing = computePathNarrowing(categories, indices);
  const interest_discovery = computeInterestDiscovery(categories, indices);

  return {
    user_id: userId,
    academic_year: 2,
    domain_scores,
    indices,
    categories,
    clarity_development,
    foundation_strength,
    path_narrowing,
    interest_discovery,
  };
}


