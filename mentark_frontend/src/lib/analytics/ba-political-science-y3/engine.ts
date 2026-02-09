/**
 * BA POLITICAL SCIENCE YEAR 3 - ANALYTICS ENGINE
 *
 * Deterministic analytics:
 * - Domain scores (0-100)
 * - Indices for Year 3 decision support + transition readiness
 * - Category fit scoring + blockers
 */

import {
  BAPolSciY3ActionPlan,
  BAPolSciY3Analytics,
  BAPolSciY3CategoryId,
  BAPolSciY3DecisionSupport,
  BAPolSciY3DomainScores,
  BAPolSciY3Indices,
  BAPolSciY3InterestDiscovery,
  BAPolSciY3TransitionReadiness,
} from './types';
import { computeCategories, getParentConversationPoints } from './categories';

export interface SignalScores {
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

  academic_conceptual_understanding?: number;
  abstraction_tolerance?: number;
  institutional_reasoning?: number;
  constitutional_application?: number;
  policy_reasoning_depth?: number;
  high_order_reasoning?: number;

  // common execution / admissions-ish signals (may exist)
  academic_revision_effectiveness?: number;
  academic_learning_speed?: number;
  academic_exam_pressure_handling?: number;

  [key: string]: number | undefined;
}

const normalize = (value: number | undefined, defaultValue = 50): number => {
  if (value === undefined) return defaultValue;
  return Math.min(100, Math.max(0, ((value + 10) / 20) * 100));
};

const invertNormalized = (value: number | undefined, defaultValue = 50): number => 100 - normalize(value, defaultValue);

function computeDomainScores(signals: SignalScores): BAPolSciY3DomainScores {
  const conceptual_clarity = normalize(
    ((signals.academic_conceptual_understanding ?? 0) + (signals.abstraction_tolerance ?? 0) + (signals.conceptual_integration ?? 0)) / 3
  );
  const institutional_reasoning = normalize(
    ((signals.institutional_reasoning ?? 0) + (signals.constitutional_application ?? 0) + (signals.theory_to_event_translation ?? 0)) / 3
  );
  const analytical_comparison = normalize(
    ((signals.comparative_reasoning_strength ?? 0) + (signals.policy_reasoning_depth ?? 0) + (signals.high_order_reasoning ?? 0)) / 3
  );
  const academic_endurance = normalize(
    ((signals.intellectual_endurance ?? 0) + (signals.effort_sustainability ?? 0) + (signals.academic_subject_persistence ?? 0)) / 3
  );
  const decision_readiness = normalize(
    ((signals.decision_containment ?? 0) + (signals.identity_clarity ?? 0) + (signals.transition_readiness ?? 0)) / 3
  );

  const pressure_management = Math.round(invertNormalized(signals.pressure_sensitivity) * 0.6 + invertNormalized(signals.stress_response_pattern) * 0.4);
  const ambiguity_tolerance = normalize(signals.ambiguity_tolerance);
  const engagement_stability = invertNormalized(signals.engagement_drop);
  const feedback_utilization = normalize(signals.academic_feedback_utilization);

  const exam_execution = normalize(
    ((signals.academic_exam_pressure_handling ?? 0) + (signals.academic_revision_effectiveness ?? 0) + (signals.academic_subject_persistence ?? 0)) / 3
  );
  const portfolio_orientation = normalize(((signals.academic_feedback_utilization ?? 0) + (signals.effort_sustainability ?? 0) + (signals.theory_to_event_translation ?? 0)) / 3);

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
    exam_execution: Math.round(exam_execution),
    portfolio_orientation: Math.round(portfolio_orientation),
  };
}

function computeIndices(signals: SignalScores, domain: BAPolSciY3DomainScores): BAPolSciY3Indices {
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

  const clarity_development = Math.round(
    domain.decision_readiness * 0.45 +
      normalize(signals.decision_confidence) * 0.25 +
      domain.ambiguity_tolerance * 0.15 +
      domain.feedback_utilization * 0.15
  );

  const transition_readiness = Math.round(
    domain.portfolio_orientation * 0.35 + domain.exam_execution * 0.25 + domain.academic_endurance * 0.20 + domain.feedback_utilization * 0.20
  );

  const admissions_readiness = Math.round(
    domain.exam_execution * 0.55 +
      normalize(signals.academic_learning_speed) * 0.15 +
      normalize(signals.academic_revision_effectiveness) * 0.15 +
      normalize(signals.academic_subject_persistence) * 0.15
  );

  const portfolio_strength = Math.round(domain.portfolio_orientation * 0.55 + theory_to_events_translation * 0.25 + domain.feedback_utilization * 0.20);

  const risk_management = Math.round(normalize(((signals.ambiguity_tolerance ?? 0) + (signals.decision_containment ?? 0) + (signals.academic_feedback_utilization ?? 0)) / 3));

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
    transition_readiness,
    admissions_readiness,
    portfolio_strength,
    risk_management,
  };
}

function computeDecisionSupport(categories: ReturnType<typeof computeCategories>, indices: BAPolSciY3Indices): BAPolSciY3DecisionSupport {
  const primary = categories[0];
  const second = categories[1];
  const gap = primary.score - (second?.score ?? 0);

  let decision_readiness: BAPolSciY3DecisionSupport['decision_readiness'] = 'exploring';
  if (indices.clarity_development >= 70 && primary.score >= 70 && gap >= 15) decision_readiness = 'ready';
  else if (indices.clarity_development >= 55 && primary.score >= 55) decision_readiness = 'building';
  else if (indices.clarity_development < 40) decision_readiness = 'stuck';

  const why_primary_now = [
    `Top fit is ${primary.label} (${primary.score}%).`,
    ...primary.why_fit.slice(0, 3),
    `Transition readiness is ${indices.transition_readiness}%.`,
  ];

  const top_risks: string[] = [];
  if (primary.blocked) top_risks.push('Primary path has blockers — address them or strengthen backup.');
  if (indices.portfolio_strength < 45) top_risks.push('Portfolio evidence is thin — execution risk is high.');
  if (indices.admissions_readiness < 45) top_risks.push('Admissions/exam readiness is low — timeline risk this cycle.');
  if (gap < 8) top_risks.push('Primary vs secondary is close — keep both paths active for now.');
  if (!top_risks.length) top_risks.push('Main risk is execution consistency — keep weekly cadence.');

  const mitigation_steps: string[] = [
    'Pick one primary path and one backup path; define weekly actions for both.',
    'Build 2 pieces of evidence (portfolio/exposure) in the next 6–8 weeks.',
    'Create a timeline and start early on materials (SOP/references/plan).',
  ];
  if (primary.blocked) mitigation_steps.push('Convert blockers into a 30-day plan (skills/exposure/mentorship).');

  return {
    decision_readiness,
    primary_path: primary.category_id,
    backup_path: second ? second.category_id : null,
    confidence_primary: primary.score,
    confidence_gap: gap,
    why_primary_now,
    top_risks,
    mitigation_steps,
  };
}

function computeTransitionReadiness(indices: BAPolSciY3Indices): BAPolSciY3TransitionReadiness {
  const readiness_score = Math.round(indices.transition_readiness * 0.45 + indices.portfolio_strength * 0.30 + indices.admissions_readiness * 0.25);

  const readiness_band: BAPolSciY3TransitionReadiness['readiness_band'] =
    readiness_score >= 70 ? 'ready' : readiness_score >= 55 ? 'building' : readiness_score >= 40 ? 'early' : 'fragile';

  const strengths: string[] = [];
  const gaps: string[] = [];

  if (indices.portfolio_strength >= 55) strengths.push('Evidence-building capacity is good (portfolio strength).');
  else gaps.push('Portfolio is thin: prioritize outputs over planning.');

  if (indices.admissions_readiness >= 55) strengths.push('Admissions/exam execution seems feasible this cycle.');
  else gaps.push('Admissions readiness low: make a ramp plan or adjust timeline.');

  if (indices.risk_of_overwhelm < 65) strengths.push('Overwhelm risk is manageable.');
  else gaps.push('Overwhelm risk high: narrow scope and protect routine.');

  const next_3_months = ['Finalize primary + backup plan', 'Build 1–2 portfolio artifacts', 'Start timeline planning and materials'];
  const next_6_months = ['Complete 3–5 outputs', 'Secure at least one exposure/internship attempt', 'Strengthen weakest index (portfolio/admissions)'];
  const next_12_months = ['Execute application/attempt cycles', 'Keep backup lane active with evidence', 'Review plan quarterly and adjust'];

  return { readiness_band, readiness_score, strengths: strengths.length ? strengths : ['You can progress with a stable weekly cadence.'], gaps: gaps.length ? gaps : ['No major readiness gaps detected.'], next_3_months, next_6_months, next_12_months };
}

function computeActionPlan(primary: BAPolSciY3CategoryId, backup: BAPolSciY3CategoryId | null): BAPolSciY3ActionPlan {
  const portfolioOutputs: Record<BAPolSciY3CategoryId, string[]> = {
    civil_services_upsc: ['Weekly answer writing samples + revisions', 'One essay-style long-form writing piece'],
    policy_governance: ['3–5 policy memos/briefs', 'Issue map (monthly)'],
    law_public_affairs: ['2 argument-style writing samples', 'Reasoning drill log'],
    political_communication: ['10–15 credible explainers with sources', 'One long-form piece'],
    research_academia: ['One cited paper/essay writing sample', 'Bibliography + notes system'],
  };

  const exposure: Record<BAPolSciY3CategoryId, string[]> = {
    civil_services_upsc: ['Mock tests / mentorship feedback', 'One backup exposure attempt (policy/comms/research)'],
    policy_governance: ['Internship/volunteer exposure', 'Mentor feedback loop'],
    law_public_affairs: ['Legal aid / civic org exposure', 'Mentor feedback'],
    political_communication: ['Internship with media/campaign/PA', 'Editor/mentor feedback'],
    research_academia: ['RA exposure attempt', 'Faculty mentorship'],
  };

  const artifacts: Record<BAPolSciY3CategoryId, string[]> = {
    civil_services_upsc: ['Study plan + revision calendar', 'Backup portfolio folder'],
    policy_governance: ['Portfolio folder + outreach tracker', 'Domain reading list'],
    law_public_affairs: ['Timeline + budget plan', 'Writing samples folder'],
    political_communication: ['Portfolio + beat statement', 'Source credibility tracker'],
    research_academia: ['Writing sample + references list', 'Methods notes'],
  };

  const admissions: Record<BAPolSciY3CategoryId, string[]> = {
    civil_services_upsc: ['UPSC calendar (prelims/mains)', 'Optional: state PSC timeline'],
    policy_governance: ['MPP/MA policy programs (optional)', 'Fellowship timelines'],
    law_public_affairs: ['CLAT/other law exams (if chosen)', 'Public affairs internship cycle'],
    political_communication: ['Internship cycles + portfolio reviews', 'Optional media fellowships'],
    research_academia: ['MA/RA applications', 'SOP + references timeline'],
  };

  const backupLabel = backup ? backup.replaceAll('_', ' ') : 'none';

  return {
    portfolio: {
      outputs: portfolioOutputs[primary],
      exposure: exposure[primary],
      artifacts: artifacts[primary],
    },
    admissions: {
      exams_to_consider: admissions[primary],
      timeline: ['Month 1: decide + plan', 'Months 2–4: build evidence', 'Months 5–8: applications/attempts', 'Months 9–12: iterate + backups'],
      materials: ['Portfolio folder', 'Resume', 'References/mentor list', 'Statement of purpose (if applicable)'],
    },
    backup_plan: {
      backup_path: backupLabel,
      what_to_keep_ready: backup ? ['One output per month in backup lane', 'One exposure attempt (if possible)', 'A simple portfolio folder'] : ['Keep at least one alternate lane lightly active'],
    },
  };
}

function computeInterestDiscovery(primary: BAPolSciY3CategoryId, indices: BAPolSciY3Indices): BAPolSciY3InterestDiscovery {
  const strongest_pull = `Primary direction: ${primary.replaceAll('_', ' ')}`;

  const commitment_signals: string[] = [];
  if (indices.clarity_development >= 60) commitment_signals.push('Clarity is reasonably high');
  if (indices.portfolio_strength >= 55) commitment_signals.push('Portfolio orientation supports evidence-building');
  if (indices.transition_readiness >= 55) commitment_signals.push('You can execute next steps');

  const hesitation_areas: string[] = [];
  if (indices.risk_of_overwhelm >= 65) hesitation_areas.push('Overwhelm risk under high load');
  if (indices.admissions_readiness < 45) hesitation_areas.push('Admissions/exam readiness is low');
  if (indices.portfolio_strength < 45) hesitation_areas.push('Portfolio evidence is thin');

  const execution_suggestions: string[] = [
    'Weekly: one output + one revision',
    'Monthly: one deeper artifact (memo/paper/long-form)',
    'Two feedback loops in the next 6–8 weeks',
  ];

  return { strongest_pull, commitment_signals, hesitation_areas, execution_suggestions };
}

export function computeBAPolSciY3Analytics(userId: string, signals: SignalScores): BAPolSciY3Analytics {
  const domain_scores = computeDomainScores(signals);
  const indices = computeIndices(signals, domain_scores);
  const categories = computeCategories(indices);
  const top_category = categories[0].category_id;

  const decision_support = computeDecisionSupport(categories, indices);
  const transition_readiness = computeTransitionReadiness(indices);
  const action_plan = computeActionPlan(decision_support.primary_path, decision_support.backup_path);
  const interest_discovery = computeInterestDiscovery(decision_support.primary_path, indices);

  const parent_conversation_points = getParentConversationPoints(decision_support.primary_path);

  return {
    user_id: userId,
    academic_year: 3,
    degree: 'BA',
    specialization: 'POLITICAL_SCIENCE',
    domain_scores,
    indices,
    categories,
    top_category,
    decision_support,
    transition_readiness,
    action_plan,
    interest_discovery,
    parent_conversation_points,
    computed_at: new Date().toISOString(),
  };
}



