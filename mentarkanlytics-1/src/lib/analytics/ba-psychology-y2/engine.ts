/**
 * BA PSYCHOLOGY YEAR 2 - ANALYTICS ENGINE
 * 
 * Computes psychology-specific indices and analytics from user responses.
 * Year 2 Context: Foundation building, clarity development, path narrowing.
 */

import {
  BAPsychY2Analytics,
  BAPsychY2CategoryId,
  BAPsychY2DomainScores,
  BAPsychY2Indices,
  BAPsychY2ClarityDevelopment,
  BAPsychY2FoundationStrength,
  BAPsychY2PathNarrowing,
  BAPsychY2InterestDiscovery,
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
  academic_practical_application?: number;
  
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
  risk_tolerance?: number;
  uncertainty_handling?: number;
  motivation_orientation?: number;
  
  // Generic signals
  [key: string]: number | undefined;
}

// ============================================================================
// DOMAIN SCORE COMPUTATION
// ============================================================================

function computeDomainScores(signals: SignalScores): BAPsychY2DomainScores {
  const normalize = (value: number | undefined, defaultValue: number = 50): number => {
    if (value === undefined) return defaultValue;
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
    practical_orientation: normalize(
      ((signals.academic_practical_application ?? 0) + (signals.problem_solving_behavior ?? 0)) / 2
    ),
    research_competence: normalize(
      ((signals.academic_problem_decomposition ?? 0) + (signals.academic_error_detection ?? 0)) / 2
    ),
  };
}

// ============================================================================
// INDEX COMPUTATION
// ============================================================================

function computeIndices(signals: SignalScores, domainScores: BAPsychY2DomainScores): BAPsychY2Indices {
  // Orientation indices (same as Y1)
  const clinical_orientation = (
    domainScores.empathy_sensitivity * 0.30 +
    domainScores.stress_tolerance * 0.25 +
    domainScores.interpersonal_comfort * 0.25 +
    domainScores.scientific_curiosity * 0.20
  );
  
  const organizational_orientation = (
    domainScores.analytical_thinking * 0.35 +
    domainScores.communication_skills * 0.30 +
    domainScores.self_awareness * 0.20 +
    domainScores.practical_orientation * 0.15
  );
  
  const counseling_orientation = (
    domainScores.empathy_sensitivity * 0.30 +
    domainScores.interpersonal_comfort * 0.30 +
    domainScores.communication_skills * 0.25 +
    domainScores.patience_persistence * 0.15
  );
  
  const research_orientation = (
    domainScores.scientific_curiosity * 0.40 +
    domainScores.analytical_thinking * 0.35 +
    domainScores.patience_persistence * 0.25
  );
  
  // Year 2-specific indices
  const clarity_development = computeClarityIndex(signals, domainScores);
  const foundation_strength = computeFoundationIndex(domainScores);
  const path_commitment = computeCommitmentIndex(signals);
  const exploration_completion = computeExplorationIndex(signals, domainScores);
  
  return {
    clinical_orientation: Math.round(clinical_orientation),
    organizational_orientation: Math.round(organizational_orientation),
    counseling_orientation: Math.round(counseling_orientation),
    research_orientation: Math.round(research_orientation),
    empathy_quotient: Math.round(domainScores.empathy_sensitivity),
    scientific_mindset: Math.round((domainScores.scientific_curiosity + domainScores.analytical_thinking) / 2),
    people_comfort: Math.round(domainScores.interpersonal_comfort),
    long_term_commitment: Math.round((domainScores.patience_persistence + domainScores.stress_tolerance) / 2),
    clarity_development,
    foundation_strength,
    path_commitment,
    exploration_completion,
  };
}

function computeClarityIndex(signals: SignalScores, domainScores: BAPsychY2DomainScores): number {
  // Clarity comes from confidence, focus, and reduced uncertainty anxiety
  const confidence = signals.confidence_calibration ?? 0;
  const uncertainty = signals.uncertainty_handling ?? 0;
  const motivation = signals.motivation_orientation ?? 0;
  
  const normalizedConfidence = Math.min(100, Math.max(0, ((confidence + 10) / 20) * 100));
  const normalizedUncertainty = Math.min(100, Math.max(0, ((uncertainty + 10) / 20) * 100));
  const normalizedMotivation = Math.min(100, Math.max(0, ((motivation + 10) / 20) * 100));
  
  return Math.round((normalizedConfidence * 0.4 + normalizedUncertainty * 0.3 + normalizedMotivation * 0.3));
}

function computeFoundationIndex(domainScores: BAPsychY2DomainScores): number {
  // Foundation strength based on academic and practical skills
  return Math.round(
    domainScores.analytical_thinking * 0.25 +
    domainScores.scientific_curiosity * 0.20 +
    domainScores.practical_orientation * 0.20 +
    domainScores.communication_skills * 0.15 +
    domainScores.research_competence * 0.20
  );
}

function computeCommitmentIndex(signals: SignalScores): number {
  // Commitment based on motivation and persistence signals
  const motivation = signals.motivation_driver ?? 0;
  const attention = signals.attention_sustainability ?? 0;
  const learning = signals.learning_adaptability ?? 0;
  
  const avgSignal = (motivation + attention + learning) / 3;
  return Math.round(Math.min(100, Math.max(0, ((avgSignal + 10) / 20) * 100)));
}

function computeExplorationIndex(signals: SignalScores, domainScores: BAPsychY2DomainScores): number {
  // Exploration completion based on breadth of exposure and learning
  const riskTolerance = signals.risk_tolerance ?? 0;
  const adaptability = signals.learning_adaptability ?? 0;
  
  const normalizedRisk = Math.min(100, Math.max(0, ((riskTolerance + 10) / 20) * 100));
  const normalizedAdapt = Math.min(100, Math.max(0, ((adaptability + 10) / 20) * 100));
  
  return Math.round((normalizedRisk * 0.4 + normalizedAdapt * 0.3 + domainScores.self_awareness * 0.3));
}

// ============================================================================
// CLARITY DEVELOPMENT (Year 2 Specific)
// ============================================================================

function computeClarityDevelopment(
  indices: BAPsychY2Indices,
  categories: ReturnType<typeof computeCategories>
): BAPsychY2ClarityDevelopment {
  const topCategory = categories[0];
  const secondCategory = categories[1];
  
  // Determine clarity level
  let clarity_level: BAPsychY2ClarityDevelopment['clarity_level'] = 'unclear';
  if (indices.clarity_development >= 70) clarity_level = 'clear';
  else if (indices.clarity_development >= 50) clarity_level = 'forming';
  else if (indices.clarity_development >= 35) clarity_level = 'mixed';
  
  // Determine trajectory (simplified - would need historical data for accurate)
  const clarity_trajectory: BAPsychY2ClarityDevelopment['clarity_trajectory'] = 
    indices.clarity_development >= 50 ? 'improving' : 
    indices.clarity_development >= 35 ? 'stable' : 'declining';
  
  // Top path confidence
  const top_path_confidence = topCategory.score;
  const second_path_gap = topCategory.score - secondCategory.score;
  
  // Decision readiness
  let decision_readiness: BAPsychY2ClarityDevelopment['decision_readiness'] = 'exploring';
  if (top_path_confidence >= 70 && second_path_gap >= 20) decision_readiness = 'ready';
  else if (top_path_confidence >= 55 && second_path_gap >= 10) decision_readiness = 'building';
  else if (top_path_confidence < 45) decision_readiness = 'drifting';
  
  // Clarity blockers
  const clarity_blockers: string[] = [];
  if (second_path_gap < 10) clarity_blockers.push('Multiple paths have similar appeal');
  if (indices.exploration_completion < 40) clarity_blockers.push('Limited practical exposure');
  if (indices.foundation_strength < 40) clarity_blockers.push('Foundation skills still developing');
  if (topCategory.blocked) clarity_blockers.push('Top path has potential blockers');
  
  // Clarity accelerators
  const clarity_accelerators: string[] = [];
  if (indices.foundation_strength >= 60) clarity_accelerators.push('Strong academic foundation');
  if (second_path_gap >= 15) clarity_accelerators.push('Clear primary path preference');
  if (indices.path_commitment >= 60) clarity_accelerators.push('High commitment level');
  if (!topCategory.blocked) clarity_accelerators.push('No blockers on preferred path');
  
  return {
    clarity_level,
    clarity_trajectory,
    top_path_confidence,
    second_path_gap,
    decision_readiness,
    clarity_blockers: clarity_blockers.length > 0 ? clarity_blockers : ['No major blockers identified'],
    clarity_accelerators: clarity_accelerators.length > 0 ? clarity_accelerators : ['Continue building foundations'],
  };
}

// ============================================================================
// FOUNDATION STRENGTH (Year 2 Specific)
// ============================================================================

function computeFoundationStrength(
  domainScores: BAPsychY2DomainScores,
  indices: BAPsychY2Indices
): BAPsychY2FoundationStrength {
  // Academic foundation
  const academic_foundation = Math.round(
    (domainScores.analytical_thinking + domainScores.scientific_curiosity + domainScores.research_competence) / 3
  );
  
  // Practical exposure (inferred from practical orientation and self-awareness)
  const practical_exposure = Math.round(
    (domainScores.practical_orientation + domainScores.self_awareness) / 2
  );
  
  // Skill development
  const skill_development = Math.round(
    (domainScores.communication_skills + domainScores.analytical_thinking) / 2
  );
  
  // Network building (inferred from interpersonal comfort)
  const network_building = Math.round(domainScores.interpersonal_comfort * 0.8);
  
  // Overall strength
  const avgStrength = (academic_foundation + practical_exposure + skill_development + network_building) / 4;
  let overall_strength: BAPsychY2FoundationStrength['overall_strength'] = 'gaps';
  if (avgStrength >= 65) overall_strength = 'strong';
  else if (avgStrength >= 50) overall_strength = 'building';
  else if (avgStrength >= 35) overall_strength = 'early';
  
  // Strengths
  const strengths: string[] = [];
  if (academic_foundation >= 60) strengths.push('Strong academic skills');
  if (practical_exposure >= 55) strengths.push('Good practical orientation');
  if (skill_development >= 55) strengths.push('Developing key skills');
  if (network_building >= 55) strengths.push('Building professional connections');
  if (indices.clarity_development >= 55) strengths.push('Developing career clarity');
  
  // Gaps
  const gaps: string[] = [];
  if (academic_foundation < 50) gaps.push('Academic foundation needs strengthening');
  if (practical_exposure < 45) gaps.push('Need more practical exposure');
  if (skill_development < 45) gaps.push('Key skills need development');
  if (network_building < 45) gaps.push('Professional network underdeveloped');
  if (indices.clarity_development < 45) gaps.push('Career clarity still forming');
  
  // Recommended activities
  const recommended_activities: string[] = [
    'Focus on Year 2 coursework excellence',
    'Seek practical exposure opportunities',
    'Build relationships with faculty mentors',
    'Start exploring postgraduate options',
  ];
  
  return {
    academic_foundation,
    practical_exposure,
    skill_development,
    network_building,
    overall_strength,
    strengths: strengths.length > 0 ? strengths : ['Building foundational skills'],
    gaps: gaps.length > 0 ? gaps : ['Continue overall development'],
    recommended_activities,
  };
}

// ============================================================================
// PATH NARROWING (Year 2 Specific)
// ============================================================================

function computePathNarrowing(
  indices: BAPsychY2Indices,
  categories: ReturnType<typeof computeCategories>
): BAPsychY2PathNarrowing {
  const sortedCategories = [...categories].sort((a, b) => b.score - a.score);
  const topCategory = sortedCategories[0];
  const secondCategory = sortedCategories[1];
  
  // Narrowing status
  let narrowing_status: BAPsychY2PathNarrowing['narrowing_status'] = 'exploring';
  const gap = topCategory.score - secondCategory.score;
  
  if (topCategory.score >= 70 && gap >= 20) narrowing_status = 'narrowed';
  else if (topCategory.score >= 55 && gap >= 10) narrowing_status = 'narrowing';
  else if (topCategory.score < 45 || gap < 5) narrowing_status = 'scattered';
  
  // Paths explored (all with score >= 40)
  const paths_explored = sortedCategories
    .filter(c => c.score >= 40)
    .map(c => c.category_id);
  
  // Paths eliminated (score < 35 or blocked)
  const paths_eliminated = sortedCategories
    .filter(c => c.score < 35 || c.blocked)
    .map(c => c.category_id);
  
  // Narrowing confidence
  const narrowing_confidence = Math.min(100, Math.max(0, gap * 3 + (topCategory.score - 50)));
  
  return {
    narrowing_status,
    primary_path: topCategory.category_id,
    secondary_path: gap < 20 ? secondCategory.category_id : null,
    paths_explored,
    paths_eliminated,
    narrowing_confidence: Math.round(narrowing_confidence),
  };
}

// ============================================================================
// INTEREST DISCOVERY (Updated for Y2)
// ============================================================================

function computeInterestDiscovery(
  indices: BAPsychY2Indices,
  categories: ReturnType<typeof computeCategories>
): BAPsychY2InterestDiscovery {
  const topCategory = categories[0];
  
  // Determine strongest pull
  let strongest_pull = 'Still clarifying interests';
  if (topCategory.score >= 60) {
    switch (topCategory.category_id) {
      case 'clinical_psychology':
        strongest_pull = 'Mental health treatment and therapy';
        break;
      case 'io_psychology':
        strongest_pull = 'Workplace psychology and business applications';
        break;
      case 'counseling_psychology':
        strongest_pull = 'Guidance and life navigation support';
        break;
      case 'research_academia':
        strongest_pull = 'Academic research and knowledge advancement';
        break;
    }
  }
  
  // Curiosity areas
  const curiosity_areas: string[] = [];
  if (indices.clinical_orientation >= 50) curiosity_areas.push('Clinical assessment and therapy');
  if (indices.organizational_orientation >= 50) curiosity_areas.push('HR and organizational dynamics');
  if (indices.counseling_orientation >= 50) curiosity_areas.push('Counseling and guidance');
  if (indices.research_orientation >= 50) curiosity_areas.push('Research methodology');
  if (indices.empathy_quotient >= 55) curiosity_areas.push('Emotional intelligence and empathy');
  if (indices.scientific_mindset >= 55) curiosity_areas.push('Evidence-based approaches');
  
  // Emerging preferences (Year 2 specific)
  const emerging_preferences: string[] = [];
  if (topCategory.score >= 55) emerging_preferences.push(`Growing preference for ${topCategory.label}`);
  if (indices.foundation_strength >= 55) emerging_preferences.push('Strong skill-building momentum');
  if (indices.clarity_development >= 55) emerging_preferences.push('Increasing career clarity');
  
  // Hesitation areas
  const hesitation_areas: string[] = [];
  if (indices.long_term_commitment < 45) hesitation_areas.push('Long training timelines');
  if (indices.people_comfort < 45) hesitation_areas.push('Intensive interpersonal work');
  if (indices.scientific_mindset < 45) hesitation_areas.push('Research and statistics');
  if (indices.foundation_strength < 45) hesitation_areas.push('Building required skills');
  
  // Exploration suggestions
  const exploration_suggestions: string[] = [
    'Seek practical exposure in top path area',
    'Talk to professionals in preferred field',
    'Complete relevant internships or volunteering',
    'Research postgraduate options thoroughly',
  ];
  
  return {
    strongest_pull,
    curiosity_areas: curiosity_areas.length > 0 ? curiosity_areas : ['Exploring broadly'],
    emerging_preferences: emerging_preferences.length > 0 ? emerging_preferences : ['Preferences still forming'],
    hesitation_areas: hesitation_areas.length > 0 ? hesitation_areas : ['No major hesitations identified'],
    exploration_suggestions,
  };
}

// ============================================================================
// FOUNDATION BUILDING CHECKLIST
// ============================================================================

function computeFoundationBuildingChecklist(
  topCategory: BAPsychY2CategoryId,
  indices: BAPsychY2Indices
): BAPsychY2Analytics['foundation_building_checklist'] {
  const skills_to_develop: string[] = [];
  const experiences_to_gain: string[] = [];
  const knowledge_to_build: string[] = [];
  const activities_to_try: string[] = [];
  
  // Common for all paths
  skills_to_develop.push('Research methods proficiency');
  skills_to_develop.push('Statistical analysis basics');
  knowledge_to_build.push('Postgraduate pathway understanding');
  
  switch (topCategory) {
    case 'clinical_psychology':
      skills_to_develop.push('Active listening and empathy', 'Stress management techniques');
      experiences_to_gain.push('Mental health volunteering (50+ hours)', 'Psychiatric setting exposure');
      knowledge_to_build.push('Psychopathology and assessment', 'RCI pathway requirements');
      activities_to_try.push('Helpline volunteering', 'Shadow a clinical psychologist');
      break;
      
    case 'io_psychology':
      skills_to_develop.push('Data analysis (Excel, SPSS)', 'Business communication');
      experiences_to_gain.push('HR internship', 'Corporate environment exposure');
      knowledge_to_build.push('Organizational behavior', 'M.A I/O vs MBA HR differences');
      activities_to_try.push('HR department internship', 'LinkedIn networking');
      break;
      
    case 'counseling_psychology':
      skills_to_develop.push('Active listening', 'Non-judgmental presence');
      experiences_to_gain.push('Peer counseling practice', 'School counseling observation');
      knowledge_to_build.push('Counseling theories', 'Different counseling contexts');
      activities_to_try.push('Peer counseling program', 'Career guidance volunteering');
      break;
      
    case 'research_academia':
      skills_to_develop.push('Statistical software (SPSS, R)', 'Scientific writing');
      experiences_to_gain.push('Faculty research assistance', 'Research paper reading');
      knowledge_to_build.push('Research design', 'Academic career pathway');
      activities_to_try.push('Assist faculty research', 'Attend research seminars');
      break;
  }
  
  return {
    skills_to_develop,
    experiences_to_gain,
    knowledge_to_build,
    activities_to_try,
  };
}

// ============================================================================
// CLARITY DEVELOPMENT PATH
// ============================================================================

function computeClarityDevelopmentPath(
  clarityDev: BAPsychY2ClarityDevelopment
): BAPsychY2Analytics['clarity_development_path'] {
  let current_clarity = 'Still exploring options';
  if (clarityDev.clarity_level === 'clear') current_clarity = 'Clear direction with strong preference';
  else if (clarityDev.clarity_level === 'forming') current_clarity = 'Direction forming with growing clarity';
  else if (clarityDev.clarity_level === 'mixed') current_clarity = 'Mixed signals - more exploration needed';
  
  const how_clarity_develops = [
    'Through practical exposure and hands-on experience',
    'By talking to professionals in different fields',
    'Through reflection on what energizes vs drains you',
    'By testing assumptions through internships and volunteering',
    'Through academic performance feedback in different areas',
  ];
  
  const actions_to_increase_clarity = clarityDev.clarity_blockers.map(blocker => {
    if (blocker.includes('similar appeal')) return 'Seek deeper exposure to differentiate paths';
    if (blocker.includes('practical exposure')) return 'Prioritize internships and volunteering';
    if (blocker.includes('Foundation skills')) return 'Focus on building core competencies';
    if (blocker.includes('blockers')) return 'Address blockers on preferred path';
    return 'Continue exploration and reflection';
  });
  
  const timeline_expectations = clarityDev.clarity_level === 'clear' 
    ? 'You have good clarity - Year 3 is about deepening commitment'
    : 'Clarity typically develops through Year 2-3. Focus on exposure, not decisions.';
  
  return {
    current_clarity,
    how_clarity_develops,
    actions_to_increase_clarity,
    timeline_expectations,
  };
}

// ============================================================================
// MAIN ANALYTICS FUNCTION
// ============================================================================

export function computeBAPsychY2Analytics(
  userId: string,
  signals: SignalScores
): BAPsychY2Analytics {
  // Step 1: Compute domain scores
  const domain_scores = computeDomainScores(signals);
  
  // Step 2: Compute indices
  const indices = computeIndices(signals, domain_scores);
  
  // Step 3: Compute categories
  const categories = computeCategories(indices);
  
  // Step 4: Year 2-specific computations
  const clarity_development = computeClarityDevelopment(indices, categories);
  const foundation_strength = computeFoundationStrength(domain_scores, indices);
  const path_narrowing = computePathNarrowing(indices, categories);
  const interest_discovery = computeInterestDiscovery(indices, categories);
  
  // Step 5: Foundation building checklist
  const foundation_building_checklist = computeFoundationBuildingChecklist(
    categories[0].category_id,
    indices
  );
  
  // Step 6: Clarity development path
  const clarity_development_path = computeClarityDevelopmentPath(clarity_development);
  
  // Step 7: Parent conversation points
  const parent_conversation_points = getParentConversationPoints(categories[0].category_id);
  
  return {
    user_id: userId,
    academic_year: 2,
    degree: 'BA',
    specialization: 'PSYCHOLOGY',
    domain_scores,
    indices,
    categories,
    top_category: categories[0].category_id,
    clarity_development,
    foundation_strength,
    path_narrowing,
    interest_discovery,
    parent_conversation_points,
    foundation_building_checklist,
    clarity_development_path,
    computed_at: new Date().toISOString(),
  };
}

export type { SignalScores };


