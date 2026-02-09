/**
 * NEET REPEATER POSSIBILITY LAYER - BASE CONTEXT BUILDER (Layer 1)
 *
 * Builds foundational context from responses, signals, and domain scores
 * for repeater students who have completed 2+ NEET attempts and are exploring alternatives
 */

import {
  NEETPossibilityResponses,
  NEETSignalId,
  NEETDomainId,
  DomainScore,
  NEETPossibilityCategoryId,
} from './types';
import { neetPossibilityQuestionsRepeater } from './questions-repeater';

export interface NEETRepeaterPossibilityBaseContext {
  attempt_context: {
    attempt_type: 'repeater';
    attempt_status: 'multiple_attempts_completed';
    years_of_preparation: '2' | '3+' | '4+';
    result_acknowledgment: 'accepted' | 'processing' | 'difficult';
  };
  preparation_profile: {
    endurance_band: string;
    learning_alignment_band: string;
    pressure_band: string;
    execution_band: string;
    human_orientation_band: string;
  };
  repeater_specific: {
    repetition_fatigue_level: 'low' | 'moderate' | 'high' | 'severe';
    identity_stigma_level: 'low' | 'moderate' | 'high';
    drop_year_recovery: 'strong' | 'moderate' | 'weak';
    comparison_with_first_attempt: 'better' | 'similar' | 'worse';
  };
  subject_engagement: {
    biology_topics: string[];
    biology_engagement_level: 'high' | 'moderate' | 'low';
    chemistry_role: string;
    physics_role: string;
  };
  alternative_readiness: {
    acceptance_score: number; // 0-100 (higher weight for repeaters)
    readiness_score: number; // 0-100 (higher weight for repeaters)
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
 * Higher weight for repeaters due to urgency
 */
function extractAlternativeReadiness(
  signals: Partial<Record<NEETSignalId, number>>,
  responses: NEETPossibilityResponses
): NEETRepeaterPossibilityBaseContext['alternative_readiness'] {
  const acceptanceOfAlternatives = signals.acceptance_of_alternatives || 0;
  const alternativePathReadiness = signals.alternative_path_readiness || 0;
  const identityFusion = signals.identity_fusion || 0;
  const emotionalRecovery = signals.emotional_recovery || 0;
  const repetitionFatigue = signals.repetition_fatigue || 0;

  // Calculate acceptance score (0-100) - higher weight for repeaters
  // Repetition fatigue increases urgency for alternatives
  const acceptanceScore = Math.max(0, Math.min(100,
    50 + (acceptanceOfAlternatives * 12) + (alternativePathReadiness * 12) - (identityFusion * 5) + (repetitionFatigue * 2)
  ));

  // Calculate readiness score (0-100) - higher weight for repeaters
  const readinessScore = Math.max(0, Math.min(100,
    50 + (alternativePathReadiness * 18) + (acceptanceOfAlternatives * 12) + (emotionalRecovery * 5) - (identityFusion * 8) + (repetitionFatigue * 3)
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
 * Extract repeater-specific context
 */
function extractRepeaterSpecific(
  signals: Partial<Record<NEETSignalId, number>>,
  responses: NEETPossibilityResponses
): NEETRepeaterPossibilityBaseContext['repeater_specific'] {
  const repetitionFatigue = signals.repetition_fatigue || 0;
  const repeaterIdentityStigma = signals.repeater_identity_stigma || 0;
  const dropYearRecovery = signals.drop_year_recovery || 0;
  const comparisonWithFirstAttempt = signals.comparison_with_first_attempt || 0;

  // Determine repetition fatigue level
  let repetitionFatigueLevel: 'low' | 'moderate' | 'high' | 'severe';
  if (repetitionFatigue >= 5) {
    repetitionFatigueLevel = 'severe';
  } else if (repetitionFatigue >= 2) {
    repetitionFatigueLevel = 'high';
  } else if (repetitionFatigue >= 0) {
    repetitionFatigueLevel = 'moderate';
  } else {
    repetitionFatigueLevel = 'low';
  }

  // Determine identity stigma level
  let identityStigmaLevel: 'low' | 'moderate' | 'high';
  if (repeaterIdentityStigma >= 2) {
    identityStigmaLevel = 'high';
  } else if (repeaterIdentityStigma >= 0) {
    identityStigmaLevel = 'moderate';
  } else {
    identityStigmaLevel = 'low';
  }

  // Determine drop year recovery
  let dropYearRecoveryLevel: 'strong' | 'moderate' | 'weak';
  if (dropYearRecovery >= 2) {
    dropYearRecoveryLevel = 'strong';
  } else if (dropYearRecovery >= 0) {
    dropYearRecoveryLevel = 'moderate';
  } else {
    dropYearRecoveryLevel = 'weak';
  }

  // Determine comparison with first attempt
  let comparisonLevel: 'better' | 'similar' | 'worse';
  if (comparisonWithFirstAttempt >= 1) {
    comparisonLevel = 'better';
  } else if (comparisonWithFirstAttempt >= -1) {
    comparisonLevel = 'similar';
  } else {
    comparisonLevel = 'worse';
  }

  return {
    repetition_fatigue_level: repetitionFatigueLevel,
    identity_stigma_level: identityStigmaLevel,
    drop_year_recovery: dropYearRecoveryLevel,
    comparison_with_first_attempt: comparisonLevel,
  };
}

/**
 * Extract interests from preparation experience
 */
function extractInterestsFromPreparation(
  responses: NEETPossibilityResponses,
  signals: Partial<Record<NEETSignalId, number>>
): NEETRepeaterPossibilityBaseContext['interests_from_preparation'] {
  const biologyAreas: string[] = [];
  const learningStyles: string[] = [];
  const studyStrategies: string[] = [];
  const careerInterests: string[] = [];

  // Extract biology areas from Q11 (multi-select)
  const q11Response = responses['11'];
  if (Array.isArray(q11Response)) {
    q11Response.forEach((optionId) => {
      if (optionId === 'A') biologyAreas.push('Human Physiology');
      if (optionId === 'B') biologyAreas.push('Genetics & Inheritance');
      if (optionId === 'C') biologyAreas.push('Ecology & Environment');
      if (optionId === 'D') biologyAreas.push('Cell Biology');
    });
  }

  // Extract learning styles from Q16 (multi-select)
  const q16Response = responses['16'];
  if (Array.isArray(q16Response)) {
    q16Response.forEach((optionId) => {
      if (optionId === 'A') learningStyles.push('Visual');
      if (optionId === 'B') learningStyles.push('Conceptual');
      if (optionId === 'C') learningStyles.push('Textual');
      if (optionId === 'D') learningStyles.push('Memorization-focused');
    });
  }

  // Extract study strategies from Q44 (multi-select)
  const q44Response = responses['44'];
  if (Array.isArray(q44Response)) {
    q44Response.forEach((optionId) => {
      if (optionId === 'A') studyStrategies.push('Conceptual understanding over memorization');
      if (optionId === 'B') studyStrategies.push('Regular revision cycles');
      if (optionId === 'C') studyStrategies.push('Practice tests and mock exams');
      if (optionId === 'D') studyStrategies.push('Visual learning');
    });
  }

  // Extract career interests from Q53 (alternative paths) and Q54 (healthcare roles)
  const q53Response = responses['53'];
  if (Array.isArray(q53Response)) {
    q53Response.forEach((optionId) => {
      if (optionId === 'A') careerInterests.push('Allied Health');
      if (optionId === 'B') careerInterests.push('Biology Research');
      if (optionId === 'C') careerInterests.push('Pharma & Biotech');
      if (optionId === 'D') careerInterests.push('Public Health');
    });
  }

  const q54Response = responses['54'];
  if (Array.isArray(q54Response)) {
    q54Response.forEach((optionId) => {
      if (optionId === 'A') careerInterests.push('Direct Patient Care');
      if (optionId === 'B') careerInterests.push('Research and Development');
      if (optionId === 'C') careerInterests.push('Healthcare Administration');
      if (optionId === 'D') careerInterests.push('Health Education');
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
  const repetitionFatigue = signals.repetition_fatigue || 0;

  // High repetition fatigue + high acceptance = accepted
  if (repetitionFatigue >= 3 && acceptanceOfAlternatives >= 1) {
    return 'accepted';
  }
  
  if (emotionalRecovery >= 2 && acceptanceOfAlternatives >= 1) {
    return 'accepted';
  } else if (emotionalRecovery >= 0 && identityFusion <= 1) {
    return 'processing';
  } else {
    return 'difficult';
  }
}

/**
 * Build base context for NEET Repeater possibility layer
 */
export function buildNEETRepeaterBaseContext(
  responses: NEETPossibilityResponses,
  signals: Partial<Record<NEETSignalId, number>>,
  domainScores: Record<NEETDomainId, DomainScore>,
  confidenceScore: number
): NEETRepeaterPossibilityBaseContext {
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

  // Extract repeater-specific context
  const repeaterSpecific = extractRepeaterSpecific(signals, responses);

  // Extract interests from preparation
  const interestsFromPreparation = extractInterestsFromPreparation(responses, signals);

  // Determine result acknowledgment
  const resultAcknowledgment = determineResultAcknowledgment(signals);

  // Determine years of preparation (default to 2, can be enhanced with actual data)
  const yearsOfPreparation: '2' | '3+' | '4+' = '2'; // Default, can be enhanced

  return {
    attempt_context: {
      attempt_type: 'repeater',
      attempt_status: 'multiple_attempts_completed',
      years_of_preparation: yearsOfPreparation,
      result_acknowledgment: resultAcknowledgment,
    },
    preparation_profile: {
      endurance_band: domainScores.preparation_endurance.band,
      learning_alignment_band: domainScores.medical_learning_alignment.band,
      pressure_band: domainScores.pressure_identity_load.band,
      execution_band: domainScores.execution_stability.band,
      human_orientation_band: domainScores.human_career_orientation.band,
    },
    repeater_specific: repeaterSpecific,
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








