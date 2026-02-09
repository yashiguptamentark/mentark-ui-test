/**
 * BA SOCIOLOGY YEAR 1 - ANALYTICS ENGINE
 * 
 * Computes domain scores, indices, categories, and snapshots from user signals.
 */

import {
  BASocY1Analytics,
  BASocY1DomainScores,
  BASocY1Indices,
  BASocY1CategoryId,
  BASocY1ExplorationSnapshot,
  BASocY1InterestDiscovery,
  BASocY1FoundationReadiness,
} from './types';
import { computeCategories } from './categories';

// ============================================================================
// TYPES
// ============================================================================

export type SignalScores = Record<string, number>;

// ============================================================================
// SIGNAL → DOMAIN SCORE MAPPING
// ============================================================================

function computeDomainScores(signals: SignalScores): BASocY1DomainScores {
  // Map signals to domain scores (normalize to 0-100 scale)
  // Signals from DB are typically -1 to +1 range accumulated; we normalize
  
  const normalize = (value: number | undefined, defaultVal = 50): number => {
    if (value === undefined) return defaultVal;
    // Assume signals are accumulated deltas; scale to 0-100
    // Typical range: -10 to +10, center at 0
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

function computeIndices(domains: BASocY1DomainScores): BASocY1Indices {
  // Compute orientation indices based on domain score combinations
  
  return {
    // Social work orientation: empathy-heavy, people-focused
    social_work_orientation: Math.round(
      domains.motivation_driver * 0.3 +
      domains.identity_clarity * 0.2 +
      domains.emotional_recovery * 0.2 +
      domains.abstraction_handling * 0.15 +
      domains.stress_response * 0.15
    ),
    
    // Corporate orientation: analytical, structured
    corporate_orientation: Math.round(
      domains.theory_application * 0.25 +
      domains.cognitive_processing * 0.25 +
      domains.stress_response * 0.2 +
      domains.decision_style * 0.15 +
      domains.self_trust * 0.15
    ),
    
    // Research orientation: intellectual curiosity, persistence
    research_orientation: Math.round(
      domains.conceptual_understanding * 0.25 +
      domains.revision_effectiveness * 0.25 +
      domains.subject_persistence * 0.25 +
      domains.abstraction_handling * 0.15 +
      domains.motivation_driver * 0.1
    ),
    
    // Civil services orientation: broad knowledge, stress tolerance
    civil_services_orientation: Math.round(
      domains.abstraction_handling * 0.2 +
      domains.stress_response * 0.2 +
      domains.identity_clarity * 0.2 +
      domains.revision_effectiveness * 0.2 +
      domains.subject_persistence * 0.2
    ),
    
    // Empathy quotient: emotional sensitivity for people work
    empathy_quotient: Math.round(
      domains.emotional_recovery * 0.35 +
      domains.identity_clarity * 0.25 +
      domains.motivation_driver * 0.25 +
      domains.stress_response * 0.15
    ),
    
    // Analytical mindset: research and critical thinking
    analytical_mindset: Math.round(
      domains.conceptual_understanding * 0.3 +
      domains.theory_application * 0.3 +
      domains.revision_effectiveness * 0.2 +
      domains.cognitive_processing * 0.2
    ),
    
    // Long-term commitment: willingness for extended training
    long_term_commitment: Math.round(
      domains.subject_persistence * 0.35 +
      domains.motivation_driver * 0.25 +
      domains.identity_clarity * 0.2 +
      domains.self_trust * 0.2
    ),
    
    // Ambiguity tolerance: comfort with uncertainty
    ambiguity_tolerance: Math.round(
      domains.abstraction_handling * 0.4 +
      domains.stress_response * 0.3 +
      domains.cognitive_processing * 0.15 +
      domains.emotional_recovery * 0.15
    ),
  };
}

// ============================================================================
// EXPLORATION SNAPSHOT
// ============================================================================

function generateExplorationSnapshot(
  categories: ReturnType<typeof computeCategories>,
  indices: BASocY1Indices
): BASocY1ExplorationSnapshot {
  const primary = categories[0];
  const secondary = categories[1]?.score >= 45 ? categories[1] : null;
  
  // Determine exploration readiness
  let readiness: 'high' | 'moderate' | 'developing' = 'developing';
  const avgIndex = Object.values(indices).reduce((a, b) => a + b, 0) / Object.values(indices).length;
  if (avgIndex >= 60) readiness = 'high';
  else if (avgIndex >= 45) readiness = 'moderate';
  
  // Generate key interests based on high indices
  const keyInterests: string[] = [];
  if (indices.social_work_orientation >= 55) keyInterests.push('Community and social impact');
  if (indices.corporate_orientation >= 55) keyInterests.push('Business applications of sociology');
  if (indices.research_orientation >= 55) keyInterests.push('Academic research and theory');
  if (indices.civil_services_orientation >= 55) keyInterests.push('Public service and governance');
  if (indices.empathy_quotient >= 60) keyInterests.push('Understanding and helping people');
  if (indices.analytical_mindset >= 60) keyInterests.push('Critical analysis and research');
  
  if (keyInterests.length === 0) {
    keyInterests.push('Still discovering — Year 1 is exploration time');
  }
  
  // Generate areas to explore
  const areasToExplore: string[] = [];
  if (indices.social_work_orientation < 45) areasToExplore.push('Volunteer with an NGO to test social work interest');
  if (indices.corporate_orientation < 45) areasToExplore.push('Attend corporate talks to understand business world');
  if (indices.research_orientation < 45) areasToExplore.push('Read beyond syllabus to test research interest');
  if (indices.civil_services_orientation < 45) areasToExplore.push('Attempt UPSC mock test to assess aptitude');
  
  if (areasToExplore.length === 0) {
    areasToExplore.push('Deepen exploration in your areas of interest');
    areasToExplore.push('Talk to professionals in paths that interest you');
  }
  
  return {
    primary_orientation: primary.category_id,
    secondary_orientation: secondary?.category_id || null,
    exploration_readiness: readiness,
    key_interests: keyInterests.slice(0, 4),
    areas_to_explore: areasToExplore.slice(0, 4),
  };
}

// ============================================================================
// INTEREST DISCOVERY
// ============================================================================

function generateInterestDiscovery(
  domains: BASocY1DomainScores,
  categories: ReturnType<typeof computeCategories>
): BASocY1InterestDiscovery {
  // Identify strongest pull
  const topCategory = categories[0];
  const strongestPull = topCategory.alignment === 'strong'
    ? `Strong interest in ${topCategory.label}`
    : topCategory.alignment === 'moderate'
      ? `Moderate interest in ${topCategory.label}`
      : `Still exploring — ${topCategory.label} shows early interest`;
  
  // Curiosity areas based on high domain scores
  const curiosityAreas: string[] = [];
  if (domains.conceptual_understanding >= 55) curiosityAreas.push('Sociological theory and concepts');
  if (domains.theory_application >= 55) curiosityAreas.push('Applying sociology to real-world problems');
  if (domains.abstraction_handling >= 55) curiosityAreas.push('Complex social analysis');
  if (domains.motivation_driver >= 55) curiosityAreas.push('Purpose-driven work');
  if (domains.identity_clarity >= 55) curiosityAreas.push('Self-understanding and reflection');
  
  if (curiosityAreas.length === 0) {
    curiosityAreas.push('General sociological thinking');
    curiosityAreas.push('Understanding society and social issues');
  }
  
  // Hesitation areas based on low domain scores
  const hesitationAreas: string[] = [];
  if (domains.stress_response < 45) hesitationAreas.push('High-pressure situations');
  if (domains.abstraction_handling < 45) hesitationAreas.push('Abstract theoretical work');
  if (domains.subject_persistence < 45) hesitationAreas.push('Long-term academic commitment');
  if (domains.cognitive_processing < 45) hesitationAreas.push('Structured analytical work');
  
  if (hesitationAreas.length === 0) {
    hesitationAreas.push('No major hesitations identified — keep exploring broadly');
  }
  
  // Exploration suggestions
  const explorationSuggestions: string[] = [
    'Volunteer with different types of organizations',
    'Talk to alumni and professionals in various paths',
    'Try writing about topics that interest you',
    'Attend talks and seminars beyond classroom',
    'Read widely — books, articles, news analysis',
  ];
  
  return {
    strongest_pull: strongestPull,
    curiosity_areas: curiosityAreas.slice(0, 4),
    hesitation_areas: hesitationAreas.slice(0, 3),
    exploration_suggestions: explorationSuggestions.slice(0, 5),
  };
}

// ============================================================================
// FOUNDATION READINESS
// ============================================================================

function generateFoundationReadiness(indices: BASocY1Indices): BASocY1FoundationReadiness {
  // Calculate overall readiness score
  const avgIndex = Object.values(indices).reduce((a, b) => a + b, 0) / Object.values(indices).length;
  const readinessScore = Math.round(avgIndex);
  
  // Determine readiness band
  let readinessBand: 'ready' | 'building' | 'developing' = 'developing';
  if (readinessScore >= 65) readinessBand = 'ready';
  else if (readinessScore >= 45) readinessBand = 'building';
  
  // Identify strengths (high indices)
  const strengths: string[] = [];
  if (indices.analytical_mindset >= 60) strengths.push('Strong analytical and critical thinking');
  if (indices.empathy_quotient >= 60) strengths.push('Good emotional sensitivity');
  if (indices.long_term_commitment >= 60) strengths.push('Clear motivation and persistence');
  if (indices.ambiguity_tolerance >= 60) strengths.push('Comfortable with complexity');
  if (indices.social_work_orientation >= 60) strengths.push('Clear social work orientation');
  if (indices.research_orientation >= 60) strengths.push('Strong research inclination');
  
  if (strengths.length === 0) {
    strengths.push('Foundation is developing — Year 1 is for building');
  }
  
  // Identify growth areas (low indices)
  const growthAreas: string[] = [];
  if (indices.analytical_mindset < 45) growthAreas.push('Develop critical thinking skills');
  if (indices.empathy_quotient < 45) growthAreas.push('Build emotional awareness');
  if (indices.long_term_commitment < 45) growthAreas.push('Clarify long-term motivation');
  if (indices.ambiguity_tolerance < 45) growthAreas.push('Practice sitting with uncertainty');
  
  if (growthAreas.length === 0) {
    growthAreas.push('Continue building on your existing strengths');
  }
  
  // Recommended activities
  const recommendedActivities: string[] = [];
  if (indices.analytical_mindset < 55) {
    recommendedActivities.push('Practice writing analysis of social issues');
  }
  if (indices.empathy_quotient < 55) {
    recommendedActivities.push('Engage with diverse communities through volunteering');
  }
  if (indices.long_term_commitment < 55) {
    recommendedActivities.push('Reflect on what genuinely motivates you');
  }
  if (indices.ambiguity_tolerance < 55) {
    recommendedActivities.push('Read academic texts that challenge simple answers');
  }
  recommendedActivities.push('Maintain curiosity — explore broadly in Year 1');
  
  return {
    readiness_score: readinessScore,
    readiness_band: readinessBand,
    strengths: strengths.slice(0, 4),
    growth_areas: growthAreas.slice(0, 4),
    recommended_activities: recommendedActivities.slice(0, 5),
  };
}

// ============================================================================
// MAIN ANALYTICS COMPUTATION
// ============================================================================

export function computeBASocY1Analytics(signals: SignalScores, userId: string): BASocY1Analytics {
  // 1. Compute domain scores from raw signals
  const domain_scores = computeDomainScores(signals);
  
  // 2. Compute indices from domain scores
  const indices = computeIndices(domain_scores);
  
  // 3. Compute category results
  const categories = computeCategories(indices);
  
  // 4. Generate snapshots
  const exploration_snapshot = generateExplorationSnapshot(categories, indices);
  const interest_discovery = generateInterestDiscovery(domain_scores, categories);
  const foundation_readiness = generateFoundationReadiness(indices);
  
  // 5. Compile parent conversation points from top categories
  const parent_conversation_points = categories
    .filter(c => c.alignment === 'strong' || c.alignment === 'moderate')
    .slice(0, 2)
    .flatMap(c => c.parent_conversation_points)
    .slice(0, 6);
  
  if (parent_conversation_points.length === 0) {
    parent_conversation_points.push(
      'Year 1 is exploration time — no pressure to decide',
      'Help your child explore different paths without judgment',
      'Sociology builds valuable analytical and communication skills',
    );
  }
  
  return {
    user_id: userId,
    academic_year: 1,
    degree: 'BA',
    specialization: 'SOCIOLOGY',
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


