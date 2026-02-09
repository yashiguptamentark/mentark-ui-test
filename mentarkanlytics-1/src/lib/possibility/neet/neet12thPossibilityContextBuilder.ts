/**
 * NEET 12TH POSSIBILITY LAYER - BASE CONTEXT BUILDER (Layer 1)
 *
 * Builds foundational context from responses, signals, and domain scores
 * for 12th students who have completed NEET and are exploring alternatives
 */

import {
  NEETPossibilityResponses,
  NEETSignalId,
  NEETDomainId,
  DomainScore,
  NEETPossibilityCategoryId,
} from './types';
import { neetPossibilityQuestions12th } from './questions-12th';

export interface NEET12thPossibilityBaseContext {
  attempt_context: {
    attempt_type: '12th';
    attempt_status: 'completed';
    time_since_attempt: 'recent' | 'moderate' | 'distant';
    result_acknowledgment: 'accepted' | 'processing' | 'difficult';
  };
  preparation_profile: {
    endurance_band: string;
    learning_alignment_band: string;
    pressure_band: string;
    execution_band: string;
    human_orientation_band: string;
  };
  subject_engagement: {
    biology_topics: string[];
    biology_engagement_level: 'high' | 'moderate' | 'low';
    chemistry_role: string;
    physics_role: string;
  };
  alternative_readiness: {
    acceptance_score: number; // 0-100
    readiness_score: number; // 0-100
    emotional_recovery: 'strong' | 'moderate' | 'fragile';
    identity_flexibility: 'flexible' | 'moderate' | 'rigid';
  };
  interests_from_preparation: {
    biology_areas: string[];
    learning_styles: string[];
    study_strategies: string[];
    career_interests: string[];
  };
  confidence_score: number;
}

/**
 * Extract alternative readiness signals from responses and signals
 */
function extractAlternativeReadiness(
  signals: Partial<Record<NEETSignalId, number>>,
  responses: NEETPossibilityResponses
): NEET12thPossibilityBaseContext['alternative_readiness'] {
  const acceptanceOfAlternatives = signals.acceptance_of_alternatives || 0;
  const alternativePathReadiness = signals.alternative_path_readiness || 0;
  const identityFusion = signals.identity_fusion || 0;
  const emotionalRecovery = signals.emotional_recovery || 0;

  // Calculate acceptance score (0-100)
  // Higher acceptance_of_alternatives and alternative_path_readiness = higher score
  // Lower identity_fusion = higher score
  const acceptanceScore = Math.max(0, Math.min(100,
    50 + (acceptanceOfAlternatives * 10) + (alternativePathReadiness * 10) - (identityFusion * 5)
  ));

  // Calculate readiness score (0-100)
  const readinessScore = Math.max(0, Math.min(100,
    50 + (alternativePathReadiness * 15) + (acceptanceOfAlternatives * 10) + (emotionalRecovery * 5) - (identityFusion * 8)
  ));

  // Determine emotional recovery level
  let emotionalRecoveryLevel: 'strong' | 'moderate' | 'fragile';
  if (emotionalRecovery >= 2) {
    emotionalRecoveryLevel = 'strong';
  } else if (emotionalRecovery >= 0) {
    emotionalRecoveryLevel = 'moderate';
  } else {
    emotionalRecoveryLevel = 'fragile';
  }

  // Determine identity flexibility
  let identityFlexibility: 'flexible' | 'moderate' | 'rigid';
  if (identityFusion <= -1) {
    identityFlexibility = 'flexible';
  } else if (identityFusion <= 1) {
    identityFlexibility = 'moderate';
  } else {
    identityFlexibility = 'rigid';
  }

  return {
    acceptance_score: acceptanceScore,
    readiness_score: readinessScore,
    emotional_recovery: emotionalRecoveryLevel,
    identity_flexibility: identityFlexibility,
  };
}

/**
 * Extract interests from preparation experience
 */
function extractInterestsFromPreparation(
  responses: NEETPossibilityResponses,
  signals: Partial<Record<NEETSignalId, number>>
): NEET12thPossibilityBaseContext['interests_from_preparation'] {
  const biologyAreas: string[] = [];
  const learningStyles: string[] = [];
  const studyStrategies: string[] = [];
  const careerInterests: string[] = [];

  // Extract biology areas from Q10 (multi-select)
  const q10Response = responses['10'];
  if (Array.isArray(q10Response)) {
    q10Response.forEach((optionId) => {
      if (optionId === 'A') biologyAreas.push('Human Physiology');
      if (optionId === 'B') biologyAreas.push('Genetics & Inheritance');
      if (optionId === 'C') biologyAreas.push('Ecology & Environment');
      if (optionId === 'D') biologyAreas.push('Cell Biology');
    });
  }

  // Extract learning styles from Q12 (multi-select)
  const q12Response = responses['12'];
  if (Array.isArray(q12Response)) {
    q12Response.forEach((optionId) => {
      if (optionId === 'A') learningStyles.push('Visual');
      if (optionId === 'B') learningStyles.push('Textual');
      if (optionId === 'C') learningStyles.push('Conceptual');
      if (optionId === 'D') learningStyles.push('Memorization-focused');
    });
  }

  // Extract study strategies from Q39 (multi-select)
  const q39Response = responses['39'];
  if (Array.isArray(q39Response)) {
    q39Response.forEach((optionId) => {
      if (optionId === 'A') studyStrategies.push('Active recall and spaced repetition');
      if (optionId === 'B') studyStrategies.push('Visual learning');
      if (optionId === 'C') studyStrategies.push('Conceptual understanding');
      if (optionId === 'D') studyStrategies.push('Regular mock tests');
      if (optionId === 'E') studyStrategies.push('Structured daily routine');
      if (optionId === 'F') studyStrategies.push('Group study');
    });
  }

  // Extract career interests from Q33 (alternative paths) and Q55 (healthcare roles)
  const q33Response = responses['33'];
  if (Array.isArray(q33Response)) {
    q33Response.forEach((optionId) => {
      if (optionId === 'A') careerInterests.push('Allied Health');
      if (optionId === 'B') careerInterests.push('Biology Research');
      if (optionId === 'C') careerInterests.push('Pharma & Biotech');
      if (optionId === 'D') careerInterests.push('Public Health');
      if (optionId === 'E') careerInterests.push('Other Medical Degrees');
    });
  }

  const q55Response = responses['55'];
  if (Array.isArray(q55Response)) {
    q55Response.forEach((optionId) => {
      if (optionId === 'A') careerInterests.push('Direct Patient Care');
      if (optionId === 'B') careerInterests.push('Clinical Support');
      if (optionId === 'C') careerInterests.push('Research & Development');
      if (optionId === 'D') careerInterests.push('Public Health & Policy');
      if (optionId === 'E') careerInterests.push('Pharma & Biotech Industry');
      if (optionId === 'F') careerInterests.push('Teaching & Education');
    });
  }

  return {
    biology_areas: biologyAreas.length > 0 ? biologyAreas : ['General Biology'],
    learning_styles: learningStyles.length > 0 ? learningStyles : ['Mixed'],
    study_strategies: studyStrategies.length > 0 ? studyStrategies : ['General Study'],
    career_interests: careerInterests.length > 0 ? careerInterests : ['Exploring'],
  };
}

/**
 * Determine result acknowledgment level
 */
function determineResultAcknowledgment(
  signals: Partial<Record<NEETSignalId, number>>
): 'accepted' | 'processing' | 'difficult' {
  const emotionalRecovery = signals.emotional_recovery || 0;
  const identityFusion = signals.identity_fusion || 0;
  const acceptanceOfAlternatives = signals.acceptance_of_alternatives || 0;

  if (emotionalRecovery >= 2 && acceptanceOfAlternatives >= 1) {
    return 'accepted';
  } else if (emotionalRecovery >= 0 && identityFusion <= 1) {
    return 'processing';
  } else {
    return 'difficult';
  }
}

/**
 * Build base context for NEET 12th possibility layer
 */
export function buildNEET12thBaseContext(
  responses: NEETPossibilityResponses,
  signals: Partial<Record<NEETSignalId, number>>,
  domainScores: Record<NEETDomainId, DomainScore>,
  confidenceScore: number
): NEET12thPossibilityBaseContext {
  // Extract biology topics of interest
  const biologyTopics: string[] = [];
  if ((signals.physiology_interest || 0) > 2) biologyTopics.push('Human Physiology');
  if ((signals.genetics_interest || 0) > 2) biologyTopics.push('Genetics & Inheritance');
  if ((signals.ecology_interest || 0) > 2) biologyTopics.push('Ecology & Environment');
  if ((signals.microbiology_interest || 0) > 2) biologyTopics.push('Microbiology');

  // Determine biology engagement level
  const biologyEngagement = signals.biology_engagement || 0;
  const biologyEngagementLevel: 'high' | 'moderate' | 'low' =
    biologyEngagement >= 2 ? 'high' : biologyEngagement >= 0 ? 'moderate' : 'low';

  // Determine chemistry role
  const chemistryRole = (signals.chemistry_role || 0) > 2
    ? 'supporting_and_engaging'
    : (signals.chemistry_role || 0) > 0
    ? 'supporting'
    : 'burden';

  // Determine physics role
  const physicsRole = (signals.physics_role || 0) > 1
    ? 'manageable'
    : (signals.physics_role || 0) >= 0
    ? 'neutral'
    : 'misaligned';

  // Extract alternative readiness
  const alternativeReadiness = extractAlternativeReadiness(signals, responses);

  // Extract interests from preparation
  const interestsFromPreparation = extractInterestsFromPreparation(responses, signals);

  // Determine result acknowledgment
  const resultAcknowledgment = determineResultAcknowledgment(signals);

  return {
    attempt_context: {
      attempt_type: '12th',
      attempt_status: 'completed',
      time_since_attempt: 'recent', // Default to recent, can be enhanced with actual time data
      result_acknowledgment: resultAcknowledgment,
    },
    preparation_profile: {
      endurance_band: domainScores.preparation_endurance.band,
      learning_alignment_band: domainScores.medical_learning_alignment.band,
      pressure_band: domainScores.pressure_identity_load.band,
      execution_band: domainScores.execution_stability.band,
      human_orientation_band: domainScores.human_career_orientation.band,
    },
    subject_engagement: {
      biology_topics: biologyTopics.length > 0 ? biologyTopics : ['General Biology'],
      biology_engagement_level: biologyEngagementLevel,
      chemistry_role: chemistryRole,
      physics_role: physicsRole,
    },
    alternative_readiness: alternativeReadiness,
    interests_from_preparation: interestsFromPreparation,
    confidence_score: confidenceScore,
  };
}








