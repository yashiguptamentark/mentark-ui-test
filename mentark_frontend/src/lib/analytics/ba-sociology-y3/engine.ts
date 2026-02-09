/**
 * BA SOCIOLOGY YEAR 3 - ANALYTICS ENGINE
 * 
 * Year 3 specific: Decision support, transition readiness, action planning.
 */

import {
  BASocY3Analytics,
  BASocY3DomainScores,
  BASocY3Indices,
  BASocY3CategoryId,
  BASocY3DecisionSupport,
  BASocY3TransitionReadiness,
  BASocY3ActionPlan,
} from './types';
import { computeCategories } from './categories';

// ============================================================================
// TYPES
// ============================================================================

export type SignalScores = Record<string, number>;

// ============================================================================
// SIGNAL → DOMAIN SCORE MAPPING
// ============================================================================

function computeDomainScores(signals: SignalScores): BASocY3DomainScores {
  const normalize = (value: number | undefined, defaultVal = 50): number => {
    if (value === undefined) return defaultVal;
    const scaled = ((value + 10) / 20) * 100;
    return Math.max(0, Math.min(100, scaled));
  };
  
  return {
    conceptual_understanding: normalize(signals['academic_conceptual_understanding']),
    theory_application: normalize(signals['academic_theory_application_gap']),
    abstraction_handling: normalize(signals['academic_abstraction_handling']),
    revision_effectiveness: normalize(signals['academic_revision_effectiveness']),
    subject_persistence: normalize(signals['academic_subject_persistence']),
    stress_response: normalize(signals['stress_response']),
    cognitive_processing: normalize(signals['cognitive_processing_style']),
    identity_clarity: normalize(signals['identity_clarity']),
    motivation_driver: normalize(signals['motivation_driver']),
    self_trust: normalize(signals['self_trust']),
    emotional_recovery: normalize(signals['emotional_recovery']),
    decision_style: normalize(signals['decision_style']),
  };
}

// ============================================================================
// DOMAIN SCORES → INDICES
// ============================================================================

function computeIndices(domains: BASocY3DomainScores): BASocY3Indices {
  return {
    // Orientation indices
    msw_orientation: Math.round(
      domains.motivation_driver * 0.30 +
      domains.identity_clarity * 0.20 +
      domains.emotional_recovery * 0.20 +
      domains.abstraction_handling * 0.15 +
      domains.stress_response * 0.15
    ),
    
    mba_hr_orientation: Math.round(
      domains.theory_application * 0.25 +
      domains.cognitive_processing * 0.25 +
      domains.stress_response * 0.20 +
      domains.decision_style * 0.15 +
      domains.self_trust * 0.15
    ),
    
    research_orientation: Math.round(
      domains.conceptual_understanding * 0.25 +
      domains.revision_effectiveness * 0.25 +
      domains.subject_persistence * 0.25 +
      domains.abstraction_handling * 0.15 +
      domains.motivation_driver * 0.10
    ),
    
    upsc_orientation: Math.round(
      domains.abstraction_handling * 0.20 +
      domains.stress_response * 0.20 +
      domains.identity_clarity * 0.20 +
      domains.revision_effectiveness * 0.20 +
      domains.subject_persistence * 0.20
    ),
    
    // Year 3 specific indices
    transition_readiness: Math.round(
      domains.decision_style * 0.25 +
      domains.self_trust * 0.25 +
      domains.identity_clarity * 0.25 +
      domains.stress_response * 0.25
    ),
    
    application_readiness: Math.round(
      domains.revision_effectiveness * 0.30 +
      domains.theory_application * 0.25 +
      domains.cognitive_processing * 0.25 +
      domains.subject_persistence * 0.20
    ),
    
    decision_confidence: Math.round(
      domains.identity_clarity * 0.35 +
      domains.self_trust * 0.30 +
      domains.decision_style * 0.20 +
      domains.motivation_driver * 0.15
    ),
    
    backup_planning: Math.round(
      domains.cognitive_processing * 0.30 +
      domains.stress_response * 0.25 +
      domains.decision_style * 0.25 +
      domains.self_trust * 0.20
    ),
    
    // General indices
    empathy_quotient: Math.round(
      domains.emotional_recovery * 0.35 +
      domains.identity_clarity * 0.25 +
      domains.motivation_driver * 0.25 +
      domains.stress_response * 0.15
    ),
    
    analytical_mindset: Math.round(
      domains.conceptual_understanding * 0.30 +
      domains.theory_application * 0.30 +
      domains.revision_effectiveness * 0.20 +
      domains.cognitive_processing * 0.20
    ),
    
    long_term_commitment: Math.round(
      domains.subject_persistence * 0.35 +
      domains.motivation_driver * 0.25 +
      domains.identity_clarity * 0.20 +
      domains.self_trust * 0.20
    ),
    
    ambiguity_tolerance: Math.round(
      domains.abstraction_handling * 0.40 +
      domains.stress_response * 0.30 +
      domains.cognitive_processing * 0.15 +
      domains.emotional_recovery * 0.15
    ),
  };
}

// ============================================================================
// DECISION SUPPORT
// ============================================================================

function generateDecisionSupport(
  categories: ReturnType<typeof computeCategories>,
  indices: BASocY3Indices
): BASocY3DecisionSupport {
  const primary = categories[0];
  const secondary = categories[1]?.score >= 50 ? categories[1] : null;
  
  // Decision status
  let decision_status: 'decided' | 'deciding' | 'unclear' = 'unclear';
  const gap = primary.score - (categories[1]?.score || 0);
  
  if (indices.decision_confidence >= 65 && gap >= 15 && primary.score >= 60) {
    decision_status = 'decided';
  } else if (indices.decision_confidence >= 45 || primary.score >= 50) {
    decision_status = 'deciding';
  }
  
  // Decision drivers
  const decision_drivers: string[] = [];
  if (indices.decision_confidence >= 55) decision_drivers.push('Strong clarity about preferred path');
  if (primary.alignment === 'strong') decision_drivers.push(`High alignment with ${primary.label}`);
  if (indices.long_term_commitment >= 55) decision_drivers.push('Sustained commitment over 3 years');
  if (indices.application_readiness >= 55) decision_drivers.push('Good entrance/application preparation');
  
  if (decision_drivers.length === 0) {
    decision_drivers.push('Final year — decision time');
  }
  
  // Remaining concerns
  const remaining_concerns: string[] = [];
  if (indices.decision_confidence < 50) remaining_concerns.push('Clarity about choice still developing');
  if (indices.backup_planning < 45) remaining_concerns.push('Backup planning needs attention');
  if (indices.application_readiness < 50) remaining_concerns.push('Entrance preparation may need intensification');
  if (indices.transition_readiness < 50) remaining_concerns.push('Transition readiness could be stronger');
  
  if (remaining_concerns.length === 0) {
    remaining_concerns.push('Focus on execution — foundation is solid');
  }
  
  return {
    decision_status,
    primary_path: primary.category_id,
    backup_path: secondary?.category_id || null,
    confidence_score: indices.decision_confidence,
    decision_drivers: decision_drivers.slice(0, 4),
    remaining_concerns: remaining_concerns.slice(0, 4),
  };
}

// ============================================================================
// TRANSITION READINESS
// ============================================================================

function generateTransitionReadiness(
  categories: ReturnType<typeof computeCategories>,
  indices: BASocY3Indices
): BASocY3TransitionReadiness {
  const readiness_score = indices.transition_readiness;
  
  let readiness_band: 'ready' | 'preparing' | 'not_ready' = 'not_ready';
  if (readiness_score >= 65) readiness_band = 'ready';
  else if (readiness_score >= 45) readiness_band = 'preparing';
  
  // Entrance prep status
  const primary = categories[0];
  let entrance_prep_status: string;
  if (indices.application_readiness >= 60) {
    entrance_prep_status = `Well-prepared for ${primary.label} entrance requirements`;
  } else if (indices.application_readiness >= 45) {
    entrance_prep_status = `Preparing for ${primary.label} — some areas need focus`;
  } else {
    entrance_prep_status = `${primary.label} preparation needs intensification`;
  }
  
  // Application timeline
  let application_timeline: string;
  switch (primary.category_id) {
    case 'msw_application':
      application_timeline = 'TISSNET/DU: January-March. Results: April-May. Admission: June.';
      break;
    case 'mba_hr_application':
      application_timeline = 'CAT: November. GD/PI: January-March. Admission: April.';
      break;
    case 'ma_application':
      application_timeline = 'JNU/DU entrances: March-May. Results: May-June. Admission: July.';
      break;
    case 'upsc_fulltime':
      application_timeline = 'Transition: Post-BA. First attempt: May-June next year.';
      break;
  }
  
  // Gaps to close
  const gaps_to_close: string[] = [];
  if (indices.application_readiness < 55) gaps_to_close.push('Intensify entrance preparation');
  if (indices.decision_confidence < 50) gaps_to_close.push('Solidify path decision');
  if (indices.backup_planning < 50) gaps_to_close.push('Strengthen backup plan');
  if (indices.long_term_commitment < 50) gaps_to_close.push('Confirm long-term commitment');
  
  if (gaps_to_close.length === 0) {
    gaps_to_close.push('Maintain momentum — you\'re on track');
  }
  
  return {
    readiness_score,
    readiness_band,
    entrance_prep_status,
    application_timeline,
    gaps_to_close: gaps_to_close.slice(0, 4),
  };
}

// ============================================================================
// ACTION PLAN
// ============================================================================

function generateActionPlan(
  categories: ReturnType<typeof computeCategories>,
  indices: BASocY3Indices
): BASocY3ActionPlan {
  const primary = categories[0];
  
  // Immediate actions (next 1-2 months)
  const immediate_actions = primary.next_6_months_actions?.slice(0, 3) || [
    'Complete entrance preparations',
    'Submit applications',
    'Practice interviews',
  ];
  
  // Next semester actions
  const next_semester_actions = primary.next_12_months_actions?.slice(0, 3) || [
    'Await results',
    'Prepare for next steps',
    'Activate backup if needed',
  ];
  
  // Post-graduation plan
  let post_graduation_plan: string;
  switch (primary.category_id) {
    case 'msw_application':
      post_graduation_plan = indices.application_readiness >= 55 
        ? 'MSW program (if selected) or backup plan activation'
        : 'Focus on strengthening MSW application or backup';
      break;
    case 'mba_hr_application':
      post_graduation_plan = indices.application_readiness >= 55
        ? 'MBA program (if CAT successful) or work experience + retake'
        : 'Consider work experience to strengthen profile';
      break;
    case 'ma_application':
      post_graduation_plan = indices.application_readiness >= 55
        ? 'M.A program (if selected) or alternative university'
        : 'State university M.A or reapplication preparation';
      break;
    case 'upsc_fulltime':
      post_graduation_plan = 'Full-time UPSC preparation with backup plan active';
      break;
    default:
      post_graduation_plan = 'Clarify path and prepare accordingly';
  }
  
  // Backup status
  const backup_activated = indices.backup_planning >= 50;
  
  return {
    immediate_actions,
    next_semester_actions,
    post_graduation_plan,
    backup_activated,
  };
}

// ============================================================================
// MAIN ANALYTICS COMPUTATION
// ============================================================================

export function computeBASocY3Analytics(signals: SignalScores, userId: string): BASocY3Analytics {
  // 1. Compute domain scores
  const domain_scores = computeDomainScores(signals);
  
  // 2. Compute indices
  const indices = computeIndices(domain_scores);
  
  // 3. Compute category results
  const categories = computeCategories(indices);
  
  // 4. Generate Year 3 specific snapshots
  const decision_support = generateDecisionSupport(categories, indices);
  const transition_readiness = generateTransitionReadiness(categories, indices);
  const action_plan = generateActionPlan(categories, indices);
  
  // 5. Compile parent conversation points
  const parent_conversation_points = categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 2)
    .flatMap(c => c.parent_conversation_points)
    .slice(0, 6);
  
  if (parent_conversation_points.length === 0) {
    parent_conversation_points.push(
      'Final year — decisions being made now',
      'Applications and entrances happening',
      'Backup plan in place for any outcome',
    );
  }
  
  return {
    user_id: userId,
    academic_year: 3,
    degree: 'BA',
    specialization: 'SOCIOLOGY',
    domain_scores,
    indices,
    categories,
    top_category: categories[0].category_id,
    decision_support,
    transition_readiness,
    action_plan,
    parent_conversation_points,
    computed_at: new Date().toISOString(),
  };
}


