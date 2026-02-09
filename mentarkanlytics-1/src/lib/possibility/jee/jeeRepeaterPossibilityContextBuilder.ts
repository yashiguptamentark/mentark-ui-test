/**
 * JEE REPEATER POSSIBILITY LAYER - BASE CONTEXT BUILDER (Layer 1)
 *
 * Builds foundational context from responses, signals, and domain scores
 * for repeater students who have completed 2+ JEE attempts and are exploring alternatives
 */

import {
  JEEPossibilityResponses,
  JEESignalId,
  JEEDomainId,
  DomainScore,
  JEEPossibilityCategoryId,
} from './types';
import { jeePossibilityQuestionsRepeater } from './questions-repeater';

export interface JEERepeaterPossibilityBaseContext {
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
    technical_orientation_band: string;
  };
  repeater_specific: {
    repetition_fatigue_level: 'low' | 'moderate' | 'high' | 'severe';
    identity_stigma_level: 'low' | 'moderate' | 'high';
    drop_year_recovery: 'strong' | 'moderate' | 'weak';
    comparison_with_first_attempt: 'better' | 'similar' | 'worse';
    pcm_mastery_progression: 'strong' | 'moderate' | 'weak';
    subject_improvement_areas: string[];
  };
  subject_engagement: {
    pcm_topics: string[];
    physics_engagement_level: 'high' | 'moderate' | 'low';
    chemistry_engagement_level: 'high' | 'moderate' | 'low';
    mathematics_engagement_level: 'high' | 'moderate' | 'low';
  };
  alternative_readiness: {
    acceptance_score: number; // 0-100 (higher weight for repeaters)
    readiness_score: number; // 0-100 (higher weight for repeaters)
    emotional_recovery: 'strong' | 'moderate' | 'fragile';
    identity_flexibility: 'flexible' | 'moderate' | 'rigid';
  };
  interests_from_preparation: {
    pcm_areas: string[];
    learning_styles: string[];
    study_strategies: string[];
    career_interests: string[];
    technical_depth_preference: 'deep' | 'moderate' | 'practical';
  };
  confidence_score: number;
}

/**
 * Extract alternative readiness signals from responses and signals
 * Higher weight for repeaters due to urgency
 */
function extractAlternativeReadiness(
  signals: Partial<Record<JEESignalId, number>>,
  responses: JEEPossibilityResponses
): JEERepeaterPossibilityBaseContext['alternative_readiness'] {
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
  signals: Partial<Record<JEESignalId, number>>,
  responses: JEEPossibilityResponses
): JEERepeaterPossibilityBaseContext['repeater_specific'] {
  const repetitionFatigue = signals.repetition_fatigue || 0;
  const repeaterIdentityStigma = signals.repeater_identity_stigma || 0;
  const dropYearRecovery = signals.drop_year_recovery || 0;
  const comparisonWithFirstAttempt = signals.comparison_with_first_attempt || 0;
  const learningDepthProgression = signals.learning_depth_progression || 0;
  const subjectMasteryGrowth = signals.subject_mastery_growth || 0;
  const preparationStrategyChange = signals.preparation_strategy_change || 0;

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

  // Determine PCM mastery progression
  const masteryScore = (learningDepthProgression + subjectMasteryGrowth + preparationStrategyChange) / 3;
  let pcmMasteryProgression: 'strong' | 'moderate' | 'weak';
  if (masteryScore >= 2) {
    pcmMasteryProgression = 'strong';
  } else if (masteryScore >= 0) {
    pcmMasteryProgression = 'moderate';
  } else {
    pcmMasteryProgression = 'weak';
  }

  // Extract subject improvement areas from responses
  const subjectImprovementAreas: string[] = [];
  if ((signals.physics_engagement || 0) > 2 && (comparisonWithFirstAttempt || 0) > 0) {
    subjectImprovementAreas.push('Physics');
  }
  if ((signals.chemistry_engagement || 0) > 2 && (comparisonWithFirstAttempt || 0) > 0) {
    subjectImprovementAreas.push('Chemistry');
  }
  if ((signals.mathematics_engagement || 0) > 2 && (comparisonWithFirstAttempt || 0) > 0) {
    subjectImprovementAreas.push('Mathematics');
  }

  return {
    repetition_fatigue_level: repetitionFatigueLevel,
    identity_stigma_level: identityStigmaLevel,
    drop_year_recovery: dropYearRecoveryLevel,
    comparison_with_first_attempt: comparisonLevel,
    pcm_mastery_progression: pcmMasteryProgression,
    subject_improvement_areas: subjectImprovementAreas.length > 0 ? subjectImprovementAreas : ['All Subjects'],
  };
}

/**
 * Extract interests from preparation experience
 */
function extractInterestsFromPreparation(
  responses: JEEPossibilityResponses,
  signals: Partial<Record<JEESignalId, number>>
): JEERepeaterPossibilityBaseContext['interests_from_preparation'] {
  const pcmAreas: string[] = [];
  const learningStyles: string[] = [];
  const studyStrategies: string[] = [];
  const careerInterests: string[] = [];

  // Extract PCM areas from Q10 (multi-select) - check repeater questions structure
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

  // Determine technical depth preference
  const technicalDepth = signals.technical_depth_preference || 0;
  const theoreticalVsApplied = signals.theoretical_vs_applied_preference || 0;
  let technicalDepthPreference: 'deep' | 'moderate' | 'practical';
  if (technicalDepth > 2 && theoreticalVsApplied > 0) {
    technicalDepthPreference = 'deep';
  } else if (technicalDepth > -1 && theoreticalVsApplied < 0) {
    technicalDepthPreference = 'practical';
  } else {
    technicalDepthPreference = 'moderate';
  }

  return {
    pcm_areas: pcmAreas.length > 0 ? pcmAreas : ['General PCM'],
    learning_styles: learningStyles.length > 0 ? learningStyles : ['Mixed'],
    study_strategies: studyStrategies.length > 0 ? studyStrategies : ['General Study'],
    career_interests: careerInterests.length > 0 ? careerInterests : ['Exploring'],
    technical_depth_preference: technicalDepthPreference,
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
 * Build base context for JEE Repeater possibility layer
 */
export function buildJEERepeaterBaseContext(
  responses: JEEPossibilityResponses,
  signals: Partial<Record<JEESignalId, number>>,
  domainScores: Record<JEEDomainId, DomainScore>,
  confidenceScore: number
): JEERepeaterPossibilityBaseContext {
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
      learning_alignment_band: domainScores.engineering_learning_alignment.band,
      pressure_band: domainScores.pressure_identity_load.band,
      execution_band: domainScores.execution_stability.band,
      technical_orientation_band: domainScores.career_technical_orientation.band,
    },
    repeater_specific: repeaterSpecific,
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







