/**
 * BA SOCIOLOGY YEAR 2 - ANALYTICS ENGINE
 * 
 * Computes Year 2 specific analytics focusing on:
 * - Clarity development
 * - Foundation strength
 * - Path narrowing
 */

import {
  BASocY2Analytics,
  BASocY2DomainScores,
  BASocY2Indices,
  BASocY2CategoryId,
  BASocY2ClarityDevelopment,
  BASocY2FoundationStrength,
  BASocY2PathNarrowing,
} from './types';
import { computeCategories } from './categories';

// ============================================================================
// TYPES
// ============================================================================

export type SignalScores = Record<string, number>;

// ============================================================================
// SIGNAL → DOMAIN SCORE MAPPING
// ============================================================================

function computeDomainScores(signals: SignalScores): BASocY2DomainScores {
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

function computeIndices(domains: BASocY2DomainScores): BASocY2Indices {
  return {
    // Orientation indices (Year 2 specific paths)
    msw_orientation: Math.round(
      domains.motivation_driver * 0.3 +
      domains.identity_clarity * 0.2 +
      domains.emotional_recovery * 0.2 +
      domains.abstraction_handling * 0.15 +
      domains.stress_response * 0.15
    ),
    
    mba_hr_orientation: Math.round(
      domains.theory_application * 0.25 +
      domains.cognitive_processing * 0.25 +
      domains.stress_response * 0.2 +
      domains.decision_style * 0.15 +
      domains.self_trust * 0.15
    ),
    
    research_orientation: Math.round(
      domains.conceptual_understanding * 0.25 +
      domains.revision_effectiveness * 0.25 +
      domains.subject_persistence * 0.25 +
      domains.abstraction_handling * 0.15 +
      domains.motivation_driver * 0.1
    ),
    
    upsc_orientation: Math.round(
      domains.abstraction_handling * 0.2 +
      domains.stress_response * 0.2 +
      domains.identity_clarity * 0.2 +
      domains.revision_effectiveness * 0.2 +
      domains.subject_persistence * 0.2
    ),
    
    // Year 2 specific indices
    clarity_development: Math.round(
      domains.identity_clarity * 0.35 +
      domains.decision_style * 0.25 +
      domains.self_trust * 0.20 +
      domains.motivation_driver * 0.20
    ),
    
    foundation_strength: Math.round(
      domains.conceptual_understanding * 0.25 +
      domains.theory_application * 0.25 +
      domains.revision_effectiveness * 0.25 +
      domains.subject_persistence * 0.25
    ),
    
    path_commitment: Math.round(
      domains.identity_clarity * 0.30 +
      domains.motivation_driver * 0.30 +
      domains.self_trust * 0.20 +
      domains.decision_style * 0.20
    ),
    
    exploration_completion: Math.round(
      domains.abstraction_handling * 0.25 +
      domains.revision_effectiveness * 0.25 +
      domains.identity_clarity * 0.25 +
      domains.cognitive_processing * 0.25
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
// CLARITY DEVELOPMENT
// ============================================================================

function generateClarityDevelopment(
  categories: ReturnType<typeof computeCategories>,
  indices: BASocY2Indices
): BASocY2ClarityDevelopment {
  const primary = categories[0];
  const secondary = categories[1]?.score >= 50 ? categories[1] : null;
  
  // Determine clarity level
  let clarity_level: 'clear' | 'emerging' | 'still_exploring' = 'still_exploring';
  if (indices.clarity_development >= 65 && primary.score >= 65) {
    clarity_level = 'clear';
  } else if (indices.clarity_development >= 45 || primary.score >= 55) {
    clarity_level = 'emerging';
  }
  
  // Clarity signals
  const clarity_signals: string[] = [];
  if (indices.clarity_development >= 60) clarity_signals.push('Strong sense of direction developing');
  if (indices.path_commitment >= 55) clarity_signals.push('Growing commitment to chosen path');
  if (primary.alignment === 'strong') clarity_signals.push(`Clear alignment with ${primary.label}`);
  if (indices.analytical_mindset >= 55) clarity_signals.push('Understanding of own preferences and strengths');
  
  if (clarity_signals.length === 0) {
    clarity_signals.push('Still exploring — Year 2 is for building clarity');
  }
  
  // Remaining questions
  const remaining_questions: string[] = [];
  if (indices.clarity_development < 50) remaining_questions.push('Which path genuinely excites you vs. feels expected?');
  if (indices.path_commitment < 50) remaining_questions.push('Are you ready to commit more focus to one direction?');
  if (secondary) remaining_questions.push(`How do you choose between ${primary.label} and ${secondary.label}?`);
  if (indices.long_term_commitment < 50) remaining_questions.push('Can you sustain effort for the timeline this path requires?');
  
  if (remaining_questions.length === 0) {
    remaining_questions.push('Continue building foundation for your chosen path');
  }
  
  return {
    clarity_level,
    primary_direction: primary.category_id,
    secondary_direction: secondary?.category_id || null,
    confidence_score: Math.round((indices.clarity_development + indices.path_commitment) / 2),
    clarity_signals: clarity_signals.slice(0, 4),
    remaining_questions: remaining_questions.slice(0, 4),
  };
}

// ============================================================================
// FOUNDATION STRENGTH
// ============================================================================

function generateFoundationStrength(indices: BASocY2Indices): BASocY2FoundationStrength {
  const strength_score = indices.foundation_strength;
  
  let strength_band: 'strong' | 'building' | 'developing' = 'developing';
  if (strength_score >= 65) strength_band = 'strong';
  else if (strength_score >= 45) strength_band = 'building';
  
  // Completed foundations
  const completed_foundations: string[] = [];
  if (indices.analytical_mindset >= 60) completed_foundations.push('Strong analytical thinking');
  if (indices.clarity_development >= 55) completed_foundations.push('Clear direction developing');
  if (indices.long_term_commitment >= 55) completed_foundations.push('Sustained motivation evident');
  if (indices.ambiguity_tolerance >= 55) completed_foundations.push('Comfort with complexity');
  
  // In progress
  const in_progress_foundations: string[] = [];
  if (indices.analytical_mindset >= 45 && indices.analytical_mindset < 60) {
    in_progress_foundations.push('Analytical skills developing');
  }
  if (indices.path_commitment >= 45 && indices.path_commitment < 60) {
    in_progress_foundations.push('Path commitment forming');
  }
  if (indices.exploration_completion >= 45 && indices.exploration_completion < 60) {
    in_progress_foundations.push('Exploration nearing completion');
  }
  
  // Gaps to address
  const gaps_to_address: string[] = [];
  if (indices.analytical_mindset < 45) gaps_to_address.push('Build stronger analytical skills');
  if (indices.clarity_development < 45) gaps_to_address.push('Need more clarity about direction');
  if (indices.long_term_commitment < 45) gaps_to_address.push('Strengthen long-term motivation');
  if (indices.path_commitment < 45) gaps_to_address.push('Develop commitment to a path');
  
  if (completed_foundations.length === 0) {
    completed_foundations.push('Foundation building in progress');
  }
  
  return {
    strength_score,
    strength_band,
    completed_foundations: completed_foundations.slice(0, 4),
    in_progress_foundations: in_progress_foundations.slice(0, 3),
    gaps_to_address: gaps_to_address.slice(0, 3),
  };
}

// ============================================================================
// PATH NARROWING
// ============================================================================

function generatePathNarrowing(
  categories: ReturnType<typeof computeCategories>,
  indices: BASocY2Indices
): BASocY2PathNarrowing {
  // Determine narrowing status
  let narrowing_status: 'narrowed' | 'narrowing' | 'still_broad' = 'still_broad';
  
  const topScore = categories[0]?.score || 0;
  const secondScore = categories[1]?.score || 0;
  const gap = topScore - secondScore;
  
  if (gap >= 20 && topScore >= 65 && indices.path_commitment >= 55) {
    narrowing_status = 'narrowed';
  } else if (gap >= 10 || indices.clarity_development >= 50) {
    narrowing_status = 'narrowing';
  }
  
  // Focused paths (strong or moderate alignment)
  const focused_paths = categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .map(c => c.category_id);
  
  // Deprioritized paths (exploratory with low scores)
  const deprioritized_paths = categories
    .filter(c => c.alignment === 'exploratory' && c.score < 40)
    .map(c => c.category_id);
  
  // Decision timeline
  let decision_timeline: string;
  if (narrowing_status === 'narrowed') {
    decision_timeline = 'Ready to focus on primary path in Year 3';
  } else if (narrowing_status === 'narrowing') {
    decision_timeline = 'Finalize primary direction by end of Year 2';
  } else {
    decision_timeline = 'Use Year 2 to explore and narrow down';
  }
  
  return {
    narrowing_status,
    focused_paths: focused_paths.slice(0, 2),
    deprioritized_paths,
    decision_timeline,
  };
}

// ============================================================================
// MAIN ANALYTICS COMPUTATION
// ============================================================================

export function computeBASocY2Analytics(signals: SignalScores, userId: string): BASocY2Analytics {
  // 1. Compute domain scores
  const domain_scores = computeDomainScores(signals);
  
  // 2. Compute indices
  const indices = computeIndices(domain_scores);
  
  // 3. Compute category results
  const categories = computeCategories(indices);
  
  // 4. Generate Year 2 specific snapshots
  const clarity_development = generateClarityDevelopment(categories, indices);
  const foundation_strength = generateFoundationStrength(indices);
  const path_narrowing = generatePathNarrowing(categories, indices);
  
  // 5. Compile parent conversation points
  const parent_conversation_points = categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 2)
    .flatMap(c => c.parent_conversation_points)
    .slice(0, 6);
  
  if (parent_conversation_points.length === 0) {
    parent_conversation_points.push(
      'Year 2 is about developing clarity and building foundation',
      'Exploration continues but focus should be emerging',
      'Help your child test interests through meaningful activities',
    );
  }
  
  return {
    user_id: userId,
    academic_year: 2,
    degree: 'BA',
    specialization: 'SOCIOLOGY',
    domain_scores,
    indices,
    categories,
    top_category: categories[0].category_id,
    clarity_development,
    foundation_strength,
    path_narrowing,
    parent_conversation_points,
    computed_at: new Date().toISOString(),
  };
}


