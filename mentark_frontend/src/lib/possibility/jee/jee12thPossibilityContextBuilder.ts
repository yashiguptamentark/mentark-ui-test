/**
 * JEE 12TH POSSIBILITY LAYER - BASE CONTEXT BUILDER (Layer 1)
 *
 * Builds foundational context from responses, signals, and domain scores
 * for 12th students who have completed JEE and are exploring alternatives
 */

import {
  JEEPossibilityResponses,
  JEESignalId,
  JEEDomainId,
  DomainScore,
  JEEPossibilityCategoryId,
} from './types';
import { jeePossibilityQuestions12th } from './questions-12th';

export interface JEE12thPossibilityBaseContext {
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
    technical_orientation_band: string;
  };
  subject_engagement: {
    pcm_topics: string[];
    physics_engagement_level: 'high' | 'moderate' | 'low';
    chemistry_engagement_level: 'high' | 'moderate' | 'low';
    mathematics_engagement_level: 'high' | 'moderate' | 'low';
  };
  alternative_readiness: {
    acceptance_score: number; // 0-100
    readiness_score: number; // 0-100
    emotional_recovery: 'strong' | 'moderate' | 'fragile';
    identity_flexibility: 'flexible' | 'moderate' | 'rigid';
  };
  interests_from_preparation: {
    pcm_areas: string[];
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
  signals: Partial<Record<JEESignalId, number>>,
  responses: JEEPossibilityResponses
): JEE12thPossibilityBaseContext['alternative_readiness'] {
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
  responses: JEEPossibilityResponses,
  signals: Partial<Record<JEESignalId, number>>
): JEE12thPossibilityBaseContext['interests_from_preparation'] {
  const pcmAreas: string[] = [];
  const learningStyles: string[] = [];
  const studyStrategies: string[] = [];
  const careerInterests: string[] = [];

  // Extract PCM areas from Q10 (multi-select)
  const q10Response = responses['10'];
  if (Array.isArray(q10Response)) {
    q10Response.forEach((optionId) => {
      if (optionId === 'A') pcmAreas.push('Physics (Mechanics, Thermodynamics)');
      if (optionId === 'B') pcmAreas.push('Mathematics (Calculus, Algebra)');
      if (optionId === 'C') pcmAreas.push('Chemistry (Organic, Physical)');
      if (optionId === 'D') pcmAreas.push('Problem-solving across all');
    });
  }

  // Extract learning styles from Q12 (multi-select)
  const q12Response = responses['12'];
  if (Array.isArray(q12Response)) {
    q12Response.forEach((optionId) => {
      if (optionId === 'A') learningStyles.push('Visual');
      if (optionId === 'B') learningStyles.push('Problem-solving focused');
      if (optionId === 'C') learningStyles.push('Conceptual');
      if (optionId === 'D') learningStyles.push('Application-based');
    });
  }

  // Extract study strategies from Q39 (multi-select)
  const q39Response = responses['39'];
  if (Array.isArray(q39Response)) {
    q39Response.forEach((optionId) => {
      if (optionId === 'A') studyStrategies.push('Active problem-solving practice');
      if (optionId === 'B') studyStrategies.push('Conceptual understanding first');
      if (optionId === 'C') studyStrategies.push('Visual learning');
      if (optionId === 'D') studyStrategies.push('Regular mock tests');
      // Note: 'E' and 'F' are not part of Likert4 type, skipping
    });
  }

  // Extract career interests from Q33 (alternative paths) and Q55 (engineering roles)
  const q33Response = responses['33'];
  if (Array.isArray(q33Response)) {
    q33Response.forEach((optionId) => {
      if (optionId === 'A') careerInterests.push('Applied Sciences');
      if (optionId === 'B') careerInterests.push('Industry-focused paths');
      if (optionId === 'C') careerInterests.push('Computing and IT');
      if (optionId === 'D') careerInterests.push('Government technical services');
      // Note: 'E' is not part of Likert4 type, skipping
    });
  }

  const q55Response = responses['55'];
  if (Array.isArray(q55Response)) {
    q55Response.forEach((optionId) => {
      if (optionId === 'A') careerInterests.push('Core Engineering');
      if (optionId === 'B') careerInterests.push('Applied Sciences');
      if (optionId === 'C') careerInterests.push('Industry and practical paths');
      if (optionId === 'D') careerInterests.push('Computing and IT focused');
      // Note: 'E' and 'F' are not part of Likert4 type, skipping
    });
  }

  return {
    pcm_areas: pcmAreas.length > 0 ? pcmAreas : ['General PCM'],
    learning_styles: learningStyles.length > 0 ? learningStyles : ['Mixed'],
    study_strategies: studyStrategies.length > 0 ? studyStrategies : ['General Study'],
    career_interests: careerInterests.length > 0 ? careerInterests : ['Exploring'],
  };
}

/**
 * Determine result acknowledgment level
 */
function determineResultAcknowledgment(
  signals: Partial<Record<JEESignalId, number>>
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
 * Build base context for JEE 12th possibility layer
 */
export function buildJEE12thBaseContext(
  responses: JEEPossibilityResponses,
  signals: Partial<Record<JEESignalId, number>>,
  domainScores: Record<JEEDomainId, DomainScore>,
  confidenceScore: number
): JEE12thPossibilityBaseContext {
  // Extract PCM topics of interest
  const pcmTopics: string[] = [];
  if ((signals.physics_engagement || 0) > 2) pcmTopics.push('Physics');
  if ((signals.mathematics_engagement || 0) > 2) pcmTopics.push('Mathematics');
  if ((signals.chemistry_engagement || 0) > 2) pcmTopics.push('Chemistry');
  
  if (pcmTopics.length === 0) {
    pcmTopics.push('General PCM');
  }

  // Determine physics engagement level
  const physicsEngagement = signals.physics_engagement || 0;
  const physicsEngagementLevel: 'high' | 'moderate' | 'low' =
    physicsEngagement >= 2 ? 'high' : physicsEngagement >= 0 ? 'moderate' : 'low';

  // Determine chemistry engagement level
  const chemistryEngagement = signals.chemistry_engagement || 0;
  const chemistryEngagementLevel: 'high' | 'moderate' | 'low' =
    chemistryEngagement >= 2 ? 'high' : chemistryEngagement >= 0 ? 'moderate' : 'low';

  // Determine mathematics engagement level
  const mathematicsEngagement = signals.mathematics_engagement || 0;
  const mathematicsEngagementLevel: 'high' | 'moderate' | 'low' =
    mathematicsEngagement >= 2 ? 'high' : mathematicsEngagement >= 0 ? 'moderate' : 'low';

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
      learning_alignment_band: domainScores.engineering_learning_alignment.band,
      pressure_band: domainScores.pressure_identity_load.band,
      execution_band: domainScores.execution_stability.band,
      technical_orientation_band: domainScores.career_technical_orientation.band,
    },
    subject_engagement: {
      pcm_topics: pcmTopics,
      physics_engagement_level: physicsEngagementLevel,
      chemistry_engagement_level: chemistryEngagementLevel,
      mathematics_engagement_level: mathematicsEngagementLevel,
    },
    alternative_readiness: alternativeReadiness,
    interests_from_preparation: interestsFromPreparation,
    confidence_score: confidenceScore,
  };
}







