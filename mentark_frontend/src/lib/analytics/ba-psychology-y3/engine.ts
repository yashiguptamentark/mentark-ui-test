/**
 * BA PSYCHOLOGY YEAR 3 - ANALYTICS ENGINE
 *
 * Deterministic analytics:
 * - Domain scores (0-100)
 * - Indices for Year 3 decision support + transition readiness
 * - Category fit scoring + blockers
 */

import {
  BAPsychY3ActionPlan,
  BAPsychY3Analytics,
  BAPsychY3CategoryId,
  BAPsychY3DomainScores,
  BAPsychY3Indices,
  BAPsychY3DecisionSupport,
  BAPsychY3InterestDiscovery,
  BAPsychY3TransitionReadiness,
} from './types';
import { computeCategories, getParentConversationPoints } from './categories';

// ============================================================================
// SIGNALS (from DB option_signal_map → signal_definitions)
// ============================================================================

interface SignalScores {
  // Academic
  academic_conceptual_understanding?: number;
  academic_abstraction_handling?: number;
  academic_problem_decomposition?: number;
  academic_revision_effectiveness?: number;
  academic_learning_speed?: number;
  academic_exam_pressure_handling?: number;
  academic_theory_application_gap?: number;
  academic_error_detection?: number;
  academic_practical_application?: number;
  academic_subject_persistence?: number;

  // Psychological / execution
  attention_sustainability?: number;
  learning_adaptability?: number;
  stress_response_pattern?: number;
  emotional_recovery_speed?: number;
  confidence_calibration?: number;
  feedback_utilization?: number;
  problem_solving_behavior?: number;
  cognitive_processing_style?: number;
  motivation_driver?: number;
  communication_expression?: number;
  risk_tolerance?: number;
  uncertainty_handling?: number;
  motivation_orientation?: number;

  [key: string]: number | undefined;
}

const normalize = (value: number | undefined, defaultValue = 50): number => {
  if (value === undefined) return defaultValue;
  // Convert from -10..10 (common mapping) to 0..100
  return Math.min(100, Math.max(0, ((value + 10) / 20) * 100));
};

// ============================================================================
// DOMAIN SCORES
// ============================================================================

function computeDomainScores(signals: SignalScores): BAPsychY3DomainScores {
  const empathy_sensitivity = normalize(((signals.emotional_recovery_speed ?? 0) + (signals.communication_expression ?? 0)) / 2);
  const analytical_thinking = normalize(((signals.academic_problem_decomposition ?? 0) + (signals.cognitive_processing_style ?? 0)) / 2);
  const communication_skills = normalize(((signals.communication_expression ?? 0) + (signals.feedback_utilization ?? 0)) / 2);
  const patience_persistence = normalize(((signals.attention_sustainability ?? 0) + (signals.learning_adaptability ?? 0)) / 2);
  const scientific_curiosity = normalize(((signals.academic_conceptual_understanding ?? 0) + (signals.academic_error_detection ?? 0)) / 2);
  const interpersonal_comfort = normalize(((signals.communication_expression ?? 0) + (signals.confidence_calibration ?? 0)) / 2);
  const self_awareness = normalize(((signals.confidence_calibration ?? 0) + (signals.feedback_utilization ?? 0)) / 2);
  const stress_tolerance = normalize(((signals.stress_response_pattern ?? 0) + (signals.emotional_recovery_speed ?? 0)) / 2);
  const practical_orientation = normalize(((signals.academic_practical_application ?? 0) + (signals.problem_solving_behavior ?? 0)) / 2);
  const research_competence = normalize(((signals.academic_error_detection ?? 0) + (signals.academic_subject_persistence ?? 0)) / 2);

  const exam_execution = normalize(
    ((signals.academic_exam_pressure_handling ?? 0) + (signals.academic_revision_effectiveness ?? 0) + (signals.academic_subject_persistence ?? 0)) / 3
  );
  const portfolio_orientation = normalize(
    ((signals.problem_solving_behavior ?? 0) + (signals.feedback_utilization ?? 0) + (signals.motivation_driver ?? 0)) / 3
  );

  return {
    empathy_sensitivity,
    analytical_thinking,
    communication_skills,
    patience_persistence,
    scientific_curiosity,
    interpersonal_comfort,
    self_awareness,
    stress_tolerance,
    practical_orientation,
    research_competence,
    exam_execution,
    portfolio_orientation,
  };
}

// ============================================================================
// INDICES
// ============================================================================

function computeIndices(signals: SignalScores, domain: BAPsychY3DomainScores): BAPsychY3Indices {
  // Orientation indices
  const clinical_orientation =
    domain.empathy_sensitivity * 0.28 +
    domain.stress_tolerance * 0.22 +
    domain.interpersonal_comfort * 0.22 +
    domain.scientific_curiosity * 0.18 +
    domain.practical_orientation * 0.10;

  const organizational_orientation =
    domain.analytical_thinking * 0.30 +
    domain.communication_skills * 0.22 +
    domain.practical_orientation * 0.25 +
    domain.self_awareness * 0.13 +
    domain.research_competence * 0.10;

  const counseling_orientation =
    domain.empathy_sensitivity * 0.28 +
    domain.interpersonal_comfort * 0.26 +
    domain.communication_skills * 0.20 +
    domain.patience_persistence * 0.16 +
    domain.self_awareness * 0.10;

  const research_orientation =
    domain.scientific_curiosity * 0.32 +
    domain.analytical_thinking * 0.28 +
    domain.research_competence * 0.25 +
    domain.patience_persistence * 0.15;

  const clarity_development = normalize(((signals.confidence_calibration ?? 0) + (signals.uncertainty_handling ?? 0) + (signals.motivation_orientation ?? 0)) / 3);

  const transition_readiness = Math.round(
    domain.practical_orientation * 0.25 +
      domain.communication_skills * 0.15 +
      domain.research_competence * 0.20 +
      domain.exam_execution * 0.20 +
      domain.portfolio_orientation * 0.20
  );

  const admissions_readiness = Math.round(
    domain.exam_execution * 0.55 +
      normalize(signals.academic_learning_speed) * 0.15 +
      normalize(signals.academic_revision_effectiveness) * 0.15 +
      normalize(signals.academic_subject_persistence) * 0.15
  );

  const portfolio_strength = Math.round(domain.portfolio_orientation * 0.55 + domain.practical_orientation * 0.25 + domain.communication_skills * 0.20);

  const risk_management = normalize(((signals.risk_tolerance ?? 0) + (signals.uncertainty_handling ?? 0) + (signals.feedback_utilization ?? 0)) / 3);

  return {
    clinical_orientation: Math.round(clinical_orientation),
    organizational_orientation: Math.round(organizational_orientation),
    counseling_orientation: Math.round(counseling_orientation),
    research_orientation: Math.round(research_orientation),
    empathy_quotient: Math.round(domain.empathy_sensitivity),
    scientific_mindset: Math.round((domain.scientific_curiosity + domain.analytical_thinking + domain.research_competence) / 3),
    people_comfort: Math.round(domain.interpersonal_comfort),
    long_term_commitment: Math.round((domain.patience_persistence + domain.stress_tolerance) / 2),
    clarity_development: Math.round(clarity_development),
    transition_readiness: Math.round(transition_readiness),
    admissions_readiness: Math.round(admissions_readiness),
    portfolio_strength: Math.round(portfolio_strength),
    risk_management: Math.round(risk_management),
  };
}

// ============================================================================
// DECISION SUPPORT
// ============================================================================

function computeDecisionSupport(categories: ReturnType<typeof computeCategories>, indices: BAPsychY3Indices): BAPsychY3DecisionSupport {
  const primary = categories[0];
  const second = categories[1];
  const gap = primary.score - second.score;

  let decision_readiness: BAPsychY3DecisionSupport['decision_readiness'] = 'exploring';
  if (indices.clarity_development >= 70 && primary.score >= 70 && gap >= 15) decision_readiness = 'ready';
  else if (indices.clarity_development >= 55 && primary.score >= 55) decision_readiness = 'building';
  else if (indices.clarity_development < 40) decision_readiness = 'stuck';

  const why_primary_now = [
    `Top fit is ${primary.label} (${primary.score}%).`,
    ...primary.why_fit.slice(0, 3),
    `Your transition readiness is ${indices.transition_readiness}%.`,
  ];

  const top_risks: string[] = [];
  if (primary.blocked) top_risks.push('Primary path has blockers — address them or strengthen backup.');
  if (indices.portfolio_strength < 45) top_risks.push('Portfolio evidence is thin — execution risk is high.');
  if (indices.admissions_readiness < 45) top_risks.push('Admissions readiness is low — timeline risk this cycle.');
  if (gap < 8) top_risks.push('Primary vs secondary is close — keep both paths active for now.');
  if (!top_risks.length) top_risks.push('Main risk is execution consistency — keep weekly cadence.');

  const mitigation_steps: string[] = [
    'Pick one primary path and one backup path; define weekly actions for both.',
    'Build 2 pieces of evidence (portfolio/exposure) in the next 6–8 weeks.',
    'Create an admissions timeline and start early on SOP + references.',
  ];
  if (primary.blocked) mitigation_steps.push('Convert blockers into a 30-day plan (skills/exposure/mentorship).');

  return {
    decision_readiness,
    primary_path: primary.category_id,
    backup_path: gap >= 12 ? second.category_id : second.category_id,
    confidence_primary: primary.score,
    confidence_gap: gap,
    why_primary_now,
    top_risks,
    mitigation_steps,
  };
}

// ============================================================================
// TRANSITION READINESS SUMMARY
// ============================================================================

function computeTransitionReadiness(indices: BAPsychY3Indices, top: BAPsychY3CategoryId): BAPsychY3TransitionReadiness {
  const readiness_score = Math.round((indices.transition_readiness * 0.5 + indices.admissions_readiness * 0.25 + indices.portfolio_strength * 0.25));

  let readiness_band: BAPsychY3TransitionReadiness['readiness_band'] = 'fragile';
  if (readiness_score >= 70) readiness_band = 'ready';
  else if (readiness_score >= 55) readiness_band = 'building';
  else if (readiness_score >= 40) readiness_band = 'early';

  const strengths: string[] = [];
  if (indices.portfolio_strength >= 55) strengths.push('Portfolio momentum is forming.');
  if (indices.admissions_readiness >= 55) strengths.push('Admissions/exam execution looks workable.');
  if (indices.transition_readiness >= 55) strengths.push('Execution readiness is supportive.');
  if (indices.risk_management >= 55) strengths.push('You can manage uncertainty and adapt plans.');
  if (!strengths.length) strengths.push('You are building baseline readiness — focus on consistency.');

  const gaps: string[] = [];
  if (indices.portfolio_strength < 45) gaps.push('Portfolio evidence needs strengthening.');
  if (indices.admissions_readiness < 45) gaps.push('Admissions readiness needs structure (revision + mocks).');
  if (indices.transition_readiness < 45) gaps.push('Execution habits need reinforcement.');
  if (!gaps.length) gaps.push('No major gaps detected — keep the plan active.');

  const next_3_months = [
    'Finalize primary + backup path.',
    'Start weekly evidence-building (exposure/project output).',
    'Build admissions calendar + SOP draft v1.',
  ];

  const next_6_months = [
    'Complete 2 portfolio artifacts and get feedback.',
    'Secure references and submit applications (tiered strategy).',
    'Increase exposure hours in primary path setting.',
  ];

  const next_12_months = [
    'If admitted: prepare for transition (skills, finance, logistics).',
    'If not: strengthen portfolio + reapply or enter aligned role.',
    'Keep backup path credible with active steps.',
  ];

  // small top-specific nudge
  if (top === 'clinical_psychology') next_3_months.push('Start documenting exposure hours and supervision references.');
  if (top === 'io_psychology') next_3_months.push('Ship one HR analytics mini-project end-to-end.');
  if (top === 'counseling_psychology') next_3_months.push('Join a structured helping role with supervision and reflection logs.');
  if (top === 'research_academia') next_3_months.push('Secure RA work and produce one mini-proposal for feedback.');

  return { readiness_band, readiness_score, strengths, gaps, next_3_months, next_6_months, next_12_months };
}

// ============================================================================
// ACTION PLAN (primary + backup)
// ============================================================================

function buildActionPlan(primary: BAPsychY3CategoryId, backup: BAPsychY3CategoryId | null): BAPsychY3ActionPlan {
  const portfolioBase = {
    projects: ['One visible artifact you can share (report/deck/summary).', 'One reflective log series (weekly entries).'],
    exposure_hours: ['Weekly commitment (2–4 hours) to a relevant setting.'],
    artifacts: ['SOP draft', 'Updated CV', 'Reference list'],
  };

  const admissionsBase = {
    exams_to_consider: ['Program-specific entrance exams (as applicable)'],
    timeline: ['Shortlist programs', 'Map dates', 'Prepare SOP + docs', 'Submit applications', 'Interview prep'],
    materials: ['SOP', 'CV', 'Transcripts', 'References', 'Certificates (if any)'],
  };

  const backupPlan = {
    backup_path: backup ? backup.replace('_', ' ') : 'Not yet selected',
    what_to_keep_ready: [
      'A minimal portfolio that is valid for both primary and backup.',
      '1 exposure activity aligned to backup path.',
      'A realistic application/job list for backup.',
    ],
  };

  switch (primary) {
    case 'clinical_psychology':
      return {
        portfolio: {
          projects: [...portfolioBase.projects, 'Exposure log: 100+ hours with reflections (no client identifiers).'],
          exposure_hours: [...portfolioBase.exposure_hours, 'Helpline/NGO/hospital observation hours documented.'],
          artifacts: [...portfolioBase.artifacts, 'Ethics workshop certificate (optional but helpful).'],
        },
        admissions: {
          exams_to_consider: ['M.A Psychology entrances (college-specific)'],
          timeline: [...admissionsBase.timeline],
          materials: [...admissionsBase.materials],
        },
        backup_plan: backupPlan,
      };
    case 'io_psychology':
      return {
        portfolio: {
          projects: [...portfolioBase.projects, 'HR analytics project (survey → analysis → recommendation deck).'],
          exposure_hours: [...portfolioBase.exposure_hours, 'Internship/industry exposure documented.'],
          artifacts: [...portfolioBase.artifacts, 'LinkedIn profile + 10 networking notes.'],
        },
        admissions: {
          exams_to_consider: ['CAT/XAT (if MBA)', 'M.A I/O program tests/interviews'],
          timeline: [...admissionsBase.timeline],
          materials: [...admissionsBase.materials],
        },
        backup_plan: backupPlan,
      };
    case 'counseling_psychology':
      return {
        portfolio: {
          projects: [...portfolioBase.projects, 'Resource pack for your niche (school/career/youth).'],
          exposure_hours: [...portfolioBase.exposure_hours, 'Structured helping exposure with supervision where possible.'],
          artifacts: [...portfolioBase.artifacts, 'Reflection log series (12 entries).'],
        },
        admissions: {
          exams_to_consider: ['M.A Counseling program tests/interviews'],
          timeline: [...admissionsBase.timeline],
          materials: [...admissionsBase.materials],
        },
        backup_plan: backupPlan,
      };
    case 'research_academia':
      return {
        portfolio: {
          projects: [...portfolioBase.projects, 'One mini-study proposal + paper summaries (12).'],
          exposure_hours: [...portfolioBase.exposure_hours, 'RA work (4–6 hours/week) with mentor.'],
          artifacts: [...portfolioBase.artifacts, 'Poster/report draft.'],
        },
        admissions: {
          exams_to_consider: ['Research M.A program tests/interviews'],
          timeline: [...admissionsBase.timeline],
          materials: [...admissionsBase.materials],
        },
        backup_plan: backupPlan,
      };
  }
}

// ============================================================================
// INTEREST DISCOVERY (Year 3)
// ============================================================================

function computeInterestDiscovery(primary: BAPsychY3CategoryId, indices: BAPsychY3Indices): BAPsychY3InterestDiscovery {
  const strongest_pull =
    primary === 'clinical_psychology'
      ? 'Therapy / mental health support'
      : primary === 'io_psychology'
        ? 'Workplace psychology / HR systems'
        : primary === 'counseling_psychology'
          ? 'Guidance / growth conversations'
          : 'Research / teaching / knowledge building';

  const commitment_signals: string[] = [];
  if (indices.transition_readiness >= 55) commitment_signals.push('You can execute weekly actions consistently.');
  if (indices.portfolio_strength >= 55) commitment_signals.push('You tend to build evidence, not only think.');
  if (indices.long_term_commitment >= 55) commitment_signals.push('You can tolerate long runways.');
  if (!commitment_signals.length) commitment_signals.push('Commitment is still forming — make actions small and consistent.');

  const hesitation_areas: string[] = [];
  if (indices.admissions_readiness < 45) hesitation_areas.push('Admissions preparation structure is weak.');
  if (indices.portfolio_strength < 45) hesitation_areas.push('Portfolio is thin; needs quick wins.');
  if (indices.risk_management < 45) hesitation_areas.push('Uncertainty feels hard; backup plan may be underbuilt.');
  if (!hesitation_areas.length) hesitation_areas.push('No major hesitations detected — focus on execution.');

  const execution_suggestions = [
    'Define weekly cadence: 2 hours admissions + 2 hours portfolio/exposure.',
    'Pick 2 measurable outputs in the next 6–8 weeks.',
    'Get feedback from a mentor (faculty/professional) every 2–3 weeks.',
  ];

  return { strongest_pull, commitment_signals, hesitation_areas, execution_suggestions };
}

// ============================================================================
// MAIN
// ============================================================================

export function computeBAPsychY3Analytics(userId: string, signals: SignalScores): BAPsychY3Analytics {
  const domain_scores = computeDomainScores(signals);
  const indices = computeIndices(signals, domain_scores);
  const categories = computeCategories(indices);

  const decision_support = computeDecisionSupport(categories, indices);
  const transition_readiness = computeTransitionReadiness(indices, decision_support.primary_path);
  const action_plan = buildActionPlan(decision_support.primary_path, decision_support.backup_path);
  const interest_discovery = computeInterestDiscovery(decision_support.primary_path, indices);
  const parent_conversation_points = getParentConversationPoints(categories[0].category_id);

  return {
    user_id: userId,
    academic_year: 3,
    degree: 'BA',
    specialization: 'PSYCHOLOGY',
    domain_scores,
    indices,
    categories,
    top_category: categories[0].category_id,
    decision_support,
    transition_readiness,
    action_plan,
    interest_discovery,
    parent_conversation_points,
    computed_at: new Date().toISOString(),
  };
}

export type { SignalScores };



