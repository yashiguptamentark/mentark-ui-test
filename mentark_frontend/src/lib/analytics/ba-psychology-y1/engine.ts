/**
 * BA PSYCHOLOGY YEAR 1 - ANALYTICS ENGINE
 * 
 * Computes psychology-specific indices and analytics from user responses.
 * Uses signal data from database to calculate domain scores, indices, and category fit.
 */

import {
  BAPsychY1Analytics,
  BAPsychY1CategoryId,
  BAPsychY1DomainScores,
  BAPsychY1Indices,
  BAPsychY1ExplorationSnapshot,
  BAPsychY1InterestDiscovery,
  BAPsychY1FoundationReadiness,
} from './types';
import { computeCategories, getParentConversationPoints } from './categories';

// ============================================================================
// SIGNAL TO INDEX MAPPING
// ============================================================================

interface SignalScores {
  // Academic signals
  academic_conceptual_understanding?: number;
  academic_abstraction_handling?: number;
  academic_problem_decomposition?: number;
  academic_revision_effectiveness?: number;
  academic_learning_speed?: number;
  academic_exam_pressure_handling?: number;
  academic_theory_application_gap?: number;
  academic_error_detection?: number;
  
  // Psychological signals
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
  
  // Generic signals (may be present)
  [key: string]: number | undefined;
}

// ============================================================================
// DOMAIN SCORE COMPUTATION
// ============================================================================

function computeDomainScores(signals: SignalScores): BAPsychY1DomainScores {
  // Normalize signal values (assuming -10 to 10 range, normalize to 0-100)
  const normalize = (value: number | undefined, defaultValue: number = 50): number => {
    if (value === undefined) return defaultValue;
    // Convert from -10 to 10 range to 0-100
    return Math.min(100, Math.max(0, ((value + 10) / 20) * 100));
  };
  
  return {
    empathy_sensitivity: normalize(
      ((signals.emotional_recovery_speed ?? 0) + (signals.communication_expression ?? 0)) / 2
    ),
    analytical_thinking: normalize(
      ((signals.academic_problem_decomposition ?? 0) + (signals.cognitive_processing_style ?? 0)) / 2
    ),
    communication_skills: normalize(
      ((signals.communication_expression ?? 0) + (signals.feedback_utilization ?? 0)) / 2
    ),
    patience_persistence: normalize(
      ((signals.attention_sustainability ?? 0) + (signals.learning_adaptability ?? 0)) / 2
    ),
    scientific_curiosity: normalize(
      ((signals.academic_conceptual_understanding ?? 0) + (signals.academic_error_detection ?? 0)) / 2
    ),
    interpersonal_comfort: normalize(
      ((signals.communication_expression ?? 0) + (signals.confidence_calibration ?? 0)) / 2
    ),
    self_awareness: normalize(
      ((signals.confidence_calibration ?? 0) + (signals.feedback_utilization ?? 0)) / 2
    ),
    stress_tolerance: normalize(
      ((signals.stress_response_pattern ?? 0) + (signals.emotional_recovery_speed ?? 0)) / 2
    ),
  };
}

// ============================================================================
// INDEX COMPUTATION
// ============================================================================

function computeIndices(signals: SignalScores, domainScores: BAPsychY1DomainScores): BAPsychY1Indices {
  // Clinical orientation: empathy + stress tolerance + interpersonal + scientific
  const clinical_orientation = (
    domainScores.empathy_sensitivity * 0.30 +
    domainScores.stress_tolerance * 0.25 +
    domainScores.interpersonal_comfort * 0.25 +
    domainScores.scientific_curiosity * 0.20
  );
  
  // Organizational orientation: analytical + communication + self-awareness
  const organizational_orientation = (
    domainScores.analytical_thinking * 0.35 +
    domainScores.communication_skills * 0.30 +
    domainScores.self_awareness * 0.20 +
    domainScores.interpersonal_comfort * 0.15
  );
  
  // Counseling orientation: empathy + interpersonal + communication + patience
  const counseling_orientation = (
    domainScores.empathy_sensitivity * 0.30 +
    domainScores.interpersonal_comfort * 0.30 +
    domainScores.communication_skills * 0.25 +
    domainScores.patience_persistence * 0.15
  );
  
  // Research orientation: scientific + analytical + patience
  const research_orientation = (
    domainScores.scientific_curiosity * 0.40 +
    domainScores.analytical_thinking * 0.35 +
    domainScores.patience_persistence * 0.25
  );
  
  return {
    clinical_orientation: Math.round(clinical_orientation),
    organizational_orientation: Math.round(organizational_orientation),
    counseling_orientation: Math.round(counseling_orientation),
    research_orientation: Math.round(research_orientation),
    empathy_quotient: Math.round(domainScores.empathy_sensitivity),
    scientific_mindset: Math.round((domainScores.scientific_curiosity + domainScores.analytical_thinking) / 2),
    people_comfort: Math.round(domainScores.interpersonal_comfort),
    long_term_commitment: Math.round((domainScores.patience_persistence + domainScores.stress_tolerance) / 2),
  };
}

// ============================================================================
// EXPLORATION SNAPSHOT
// ============================================================================

function computeExplorationSnapshot(
  indices: BAPsychY1Indices,
  categories: ReturnType<typeof computeCategories>
): BAPsychY1ExplorationSnapshot {
  const sortedCategories = [...categories].sort((a, b) => b.score - a.score);
  const primary = sortedCategories[0];
  const secondary = sortedCategories[1];
  
  // Determine exploration readiness
  let exploration_readiness: 'high' | 'moderate' | 'developing' = 'developing';
  const avgIndex = (
    indices.clinical_orientation +
    indices.organizational_orientation +
    indices.counseling_orientation +
    indices.research_orientation
  ) / 4;
  
  if (avgIndex >= 60) exploration_readiness = 'high';
  else if (avgIndex >= 45) exploration_readiness = 'moderate';
  
  // Generate key interests based on top indices
  const key_interests: string[] = [];
  if (indices.clinical_orientation >= 55) key_interests.push('Mental health and therapy');
  if (indices.organizational_orientation >= 55) key_interests.push('Workplace psychology and HR');
  if (indices.counseling_orientation >= 55) key_interests.push('Helping and guidance');
  if (indices.research_orientation >= 55) key_interests.push('Research and academics');
  if (indices.empathy_quotient >= 60) key_interests.push('Understanding human emotions');
  if (indices.scientific_mindset >= 60) key_interests.push('Scientific inquiry');
  
  // Generate areas to explore
  const areas_to_explore: string[] = [];
  if (indices.clinical_orientation < 50) areas_to_explore.push('Visit mental health settings');
  if (indices.organizational_orientation < 50) areas_to_explore.push('Explore corporate psychology');
  if (indices.counseling_orientation < 50) areas_to_explore.push('Try peer counseling');
  if (indices.research_orientation < 50) areas_to_explore.push('Assist with research projects');
  
  return {
    primary_orientation: primary.category_id,
    secondary_orientation: secondary.score >= 45 ? secondary.category_id : null,
    exploration_readiness,
    key_interests: key_interests.length > 0 ? key_interests : ['Still discovering your interests'],
    areas_to_explore: areas_to_explore.length > 0 ? areas_to_explore : ['Continue exploring all paths'],
  };
}

// ============================================================================
// INTEREST DISCOVERY
// ============================================================================

function computeInterestDiscovery(
  indices: BAPsychY1Indices,
  categories: ReturnType<typeof computeCategories>
): BAPsychY1InterestDiscovery {
  const topCategory = categories[0];
  
  // Determine strongest pull
  let strongest_pull = 'Still exploring different areas';
  if (topCategory.score >= 60) {
    switch (topCategory.category_id) {
      case 'clinical_psychology':
        strongest_pull = 'Helping people with mental health challenges';
        break;
      case 'io_psychology':
        strongest_pull = 'Applying psychology to workplace and business';
        break;
      case 'counseling_psychology':
        strongest_pull = 'Guiding people through life decisions';
        break;
      case 'research_academia':
        strongest_pull = 'Advancing psychological knowledge through research';
        break;
    }
  }
  
  // Curiosity areas
  const curiosity_areas: string[] = [];
  if (indices.clinical_orientation >= 50) curiosity_areas.push('Therapy and treatment approaches');
  if (indices.organizational_orientation >= 50) curiosity_areas.push('HR and organizational behavior');
  if (indices.counseling_orientation >= 50) curiosity_areas.push('Counseling techniques');
  if (indices.research_orientation >= 50) curiosity_areas.push('Research methodology');
  if (indices.empathy_quotient >= 55) curiosity_areas.push('Emotional intelligence');
  
  // Hesitation areas
  const hesitation_areas: string[] = [];
  if (indices.long_term_commitment < 45) hesitation_areas.push('Long training timelines');
  if (indices.people_comfort < 45) hesitation_areas.push('Intense interpersonal work');
  if (indices.scientific_mindset < 45) hesitation_areas.push('Statistics and research methods');
  if (indices.empathy_quotient > 80 && indices.long_term_commitment < 50) {
    hesitation_areas.push('Emotional sustainability in helping roles');
  }
  
  // Exploration suggestions
  const exploration_suggestions: string[] = [
    'Read introductory books on different psychology paths',
    'Talk to professionals in each area',
    'Volunteer or intern to test your interest',
    'Attend department seminars and talks',
  ];
  
  return {
    strongest_pull,
    curiosity_areas: curiosity_areas.length > 0 ? curiosity_areas : ['Exploring broadly'],
    hesitation_areas: hesitation_areas.length > 0 ? hesitation_areas : ['No major hesitations identified'],
    exploration_suggestions,
  };
}

// ============================================================================
// FOUNDATION READINESS
// ============================================================================

function computeFoundationReadiness(
  domainScores: BAPsychY1DomainScores,
  indices: BAPsychY1Indices
): BAPsychY1FoundationReadiness {
  // Calculate readiness score
  const readiness_score = Math.round(
    (domainScores.analytical_thinking * 0.25 +
    domainScores.communication_skills * 0.20 +
    domainScores.scientific_curiosity * 0.20 +
    domainScores.self_awareness * 0.15 +
    domainScores.patience_persistence * 0.20)
  );
  
  // Determine band
  let readiness_band: 'ready' | 'building' | 'developing' = 'developing';
  if (readiness_score >= 65) readiness_band = 'ready';
  else if (readiness_score >= 45) readiness_band = 'building';
  
  // Identify strengths
  const strengths: string[] = [];
  if (domainScores.empathy_sensitivity >= 60) strengths.push('Strong emotional attunement');
  if (domainScores.analytical_thinking >= 60) strengths.push('Good analytical skills');
  if (domainScores.communication_skills >= 60) strengths.push('Effective communication');
  if (domainScores.scientific_curiosity >= 60) strengths.push('Scientific curiosity');
  if (domainScores.interpersonal_comfort >= 60) strengths.push('Comfortable with people');
  if (domainScores.self_awareness >= 60) strengths.push('Good self-awareness');
  
  // Identify growth areas
  const growth_areas: string[] = [];
  if (domainScores.analytical_thinking < 50) growth_areas.push('Develop analytical skills');
  if (domainScores.communication_skills < 50) growth_areas.push('Strengthen communication');
  if (domainScores.scientific_curiosity < 50) growth_areas.push('Build research interest');
  if (domainScores.stress_tolerance < 50) growth_areas.push('Develop stress management');
  if (domainScores.patience_persistence < 50) growth_areas.push('Build patience and persistence');
  
  // Recommended activities
  const recommended_activities: string[] = [
    'Excel in psychology coursework',
    'Start exploring different psychology settings',
    'Build practical skills through volunteering',
    'Develop self-awareness through reflection',
  ];
  
  if (indices.research_orientation >= 50) {
    recommended_activities.push('Assist with faculty research projects');
  }
  if (indices.clinical_orientation >= 50) {
    recommended_activities.push('Volunteer at mental health organizations');
  }
  if (indices.organizational_orientation >= 50) {
    recommended_activities.push('Seek HR internship opportunities');
  }
  if (indices.counseling_orientation >= 50) {
    recommended_activities.push('Practice active listening skills');
  }
  
  return {
    readiness_score,
    readiness_band,
    strengths: strengths.length > 0 ? strengths : ['Building foundational skills'],
    growth_areas: growth_areas.length > 0 ? growth_areas : ['Continue overall development'],
    recommended_activities,
  };
}

// ============================================================================
// MAIN ANALYTICS FUNCTION
// ============================================================================

export function computeBAPsychY1Analytics(
  userId: string,
  signals: SignalScores
): BAPsychY1Analytics {
  // Step 1: Compute domain scores from signals
  const domain_scores = computeDomainScores(signals);
  
  // Step 2: Compute indices from domain scores
  const indices = computeIndices(signals, domain_scores);
  
  // Step 3: Compute category scores and fit
  const categories = computeCategories(indices);
  
  // Step 4: Compute exploration snapshot
  const exploration_snapshot = computeExplorationSnapshot(indices, categories);
  
  // Step 5: Compute interest discovery
  const interest_discovery = computeInterestDiscovery(indices, categories);
  
  // Step 6: Compute foundation readiness
  const foundation_readiness = computeFoundationReadiness(domain_scores, indices);
  
  // Step 7: Get parent conversation points for top category
  const parent_conversation_points = getParentConversationPoints(categories[0].category_id);
  
  return {
    user_id: userId,
    academic_year: 1,
    degree: 'BA',
    specialization: 'PSYCHOLOGY',
    domain_scores,
    indices,
    categories,
    top_category: categories[0].category_id,
    exploration_snapshot,
    interest_discovery,
    foundation_readiness,
    parent_conversation_points,
    computed_at: new Date().toISOString(),
  };
}

export type { SignalScores };


