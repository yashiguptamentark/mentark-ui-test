/**
 * JEE REPEATER POSSIBILITY LAYER - CATEGORY CONTEXT BUILDER (Layer 2)
 *
 * Builds category-specific context for AI prompts
 * Each category gets tailored context based on repeater profile and alignment
 * Includes repeater-specific considerations: repetition fatigue, identity stigma, PCM mastery progression, etc.
 */

import {
  JEEPossibilityCategoryId,
  CategoryResult,
} from './types';
import { JEERepeaterPossibilityBaseContext } from './jeeRepeaterPossibilityContextBuilder';
import { JEE_CATEGORY_LABELS } from './content';

export interface JEERepeaterCategoryContext {
  category_id: JEEPossibilityCategoryId;
  category_name: string;
  alignment: {
    score: number;
    level: 'strong' | 'moderate' | 'exploratory';
    reasons: string[];
  };
  student_profile: {
    preparation_experience: string;
    strengths_relevant: string[];
    interests_aligned: string[];
    readiness_level: string;
  };
  alternative_readiness: {
    readiness_score: number;
    acceptance_score: number;
    identity_flexibility: 'rigid' | 'moderate' | 'flexible';
    emotional_recovery: 'fragile' | 'moderate' | 'strong';
  };
  repeater_specific_context: {
    repetition_fatigue_impact: string;
    identity_stigma_impact: string;
    drop_year_recovery_status: string;
    comparison_with_first_attempt: string;
    pcm_mastery_progression: string;
  };
  alternative_path_context: {
    why_exploring: string[];
    what_attracts: string[];
    concerns: string[];
  };
  post_attempt_state: {
    emotional_state: string;
    identity_flexibility: string;
    motivation_sources: string[];
  };
}

/**
 * Identify reasons for category alignment (repeater-specific)
 */
function identifyAlignmentReasons(
  baseContext: JEERepeaterPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId,
  categoryScore: number
): string[] {
  const reasons: string[] = [];

  // General alignment reasons
  if (categoryScore >= 70) {
    reasons.push('Strong alignment based on your 2+ years of JEE preparation and interests');
  } else if (categoryScore >= 50) {
    reasons.push('Moderate alignment with relevant strengths from your preparation');
  } else {
    reasons.push('Exploratory option worth considering given your preparation experience');
  }

  // Repeater-specific: Higher priority for faster-entry paths if repetition fatigue is high
  if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
      baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
    if (categoryId === 'industry_practical' || categoryId === 'flexible_transition') {
      reasons.push('High repetition fatigue makes faster-entry paths more suitable');
    }
  }

  // Category-specific reasons
  switch (categoryId) {
    case 'core_engineering_tech':
      if (baseContext.subject_engagement.physics_engagement_level === 'high' ||
          baseContext.subject_engagement.mathematics_engagement_level === 'high') {
        reasons.push('Strong PCM engagement from 2+ years of JEE preparation');
      }
      if (baseContext.repeater_specific.pcm_mastery_progression === 'strong') {
        reasons.push('Strong PCM mastery progression indicates readiness for core engineering');
      }
      if (baseContext.preparation_profile.technical_orientation_band === 'stable' ||
          baseContext.preparation_profile.technical_orientation_band === 'strong') {
        reasons.push('Strong technical orientation aligns with core engineering');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Core Engineering')) {
        reasons.push('You expressed interest in core engineering paths');
      }
      break;

    case 'applied_sciences_academics':
      if (baseContext.preparation_profile.learning_alignment_band === 'stable' ||
          baseContext.preparation_profile.learning_alignment_band === 'strong') {
        reasons.push('Strong learning alignment suggests research aptitude');
      }
      if (baseContext.repeater_specific.pcm_mastery_progression === 'strong' ||
          baseContext.repeater_specific.pcm_mastery_progression === 'moderate') {
        reasons.push('PCM mastery progression supports research paths');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Applied Sciences') ||
          baseContext.interests_from_preparation.career_interests.includes('Research and academic paths')) {
        reasons.push('You expressed interest in research and academic paths');
      }
      break;

    case 'industry_practical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        reasons.push('You show readiness for faster-entry technical paths after 2+ attempts');
      }
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' ||
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        reasons.push('Faster entry provides relief from extended preparation fatigue');
      }
      if (baseContext.preparation_profile.technical_orientation_band === 'stable' ||
          baseContext.preparation_profile.technical_orientation_band === 'strong') {
        reasons.push('Strong practical orientation aligns with industry paths');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Industry and practical paths')) {
        reasons.push('You expressed interest in industry-focused paths');
      }
      break;

    case 'computing_digital_first':
      if (baseContext.interests_from_preparation.career_interests.includes('Computing and IT') ||
          baseContext.interests_from_preparation.career_interests.includes('Computing and IT focused')) {
        reasons.push('You expressed interest in computing and IT paths');
      }
      if (baseContext.subject_engagement.mathematics_engagement_level === 'high') {
        reasons.push('Strong mathematics engagement from 2+ years of JEE preparation');
      }
      if (baseContext.repeater_specific.pcm_mastery_progression === 'strong') {
        reasons.push('Strong problem-solving progression supports computing paths');
      }
      break;

    case 'govt_technical_services':
      if (baseContext.interests_from_preparation.career_interests.includes('Government technical services')) {
        reasons.push('You expressed interest in government technical services');
      }
      if (baseContext.preparation_profile.execution_band === 'stable' ||
          baseContext.preparation_profile.execution_band === 'strong') {
        reasons.push('Strong execution suggests capacity for structured roles');
      }
      if (baseContext.repeater_specific.comparison_with_first_attempt === 'better') {
        reasons.push('Improved preparation indicates readiness for structured paths');
      }
      break;

    case 'flexible_transition':
      if (baseContext.alternative_readiness.readiness_score >= 50 &&
          baseContext.alternative_readiness.readiness_score < 70) {
        reasons.push('Moderate readiness for alternatives while maintaining technical direction');
      }
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' ||
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        reasons.push('High repetition fatigue makes flexible transition paths more suitable');
      }
      if (baseContext.alternative_readiness.identity_flexibility === 'moderate' ||
          baseContext.alternative_readiness.identity_flexibility === 'flexible') {
        reasons.push('Flexible identity allows exploration while preserving engineering interest');
      }
      break;
  }

  return reasons;
}

/**
 * Extract relevant strengths for category
 */
function extractRelevantStrengths(
  baseContext: JEERepeaterPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId
): string[] {
  const strengths: string[] = [];

  // Common strengths
  if (baseContext.preparation_profile.execution_band === 'stable' ||
      baseContext.preparation_profile.execution_band === 'strong') {
    strengths.push('Strong execution and consistency from 2+ years of preparation');
  }

  // Repeater-specific strengths
  if (baseContext.repeater_specific.comparison_with_first_attempt === 'better') {
    strengths.push('Improved preparation compared to first attempt');
  }
  if (baseContext.repeater_specific.pcm_mastery_progression === 'strong') {
    strengths.push('Strong PCM mastery progression');
  }

  // Category-specific strengths
  switch (categoryId) {
    case 'core_engineering_tech':
      if (baseContext.subject_engagement.physics_engagement_level === 'high' ||
          baseContext.subject_engagement.mathematics_engagement_level === 'high') {
        strengths.push('Strong PCM engagement from extended preparation');
      }
      if (baseContext.preparation_profile.technical_orientation_band === 'stable' ||
          baseContext.preparation_profile.technical_orientation_band === 'strong') {
        strengths.push('Strong technical orientation');
      }
      break;

    case 'applied_sciences_academics':
      if (baseContext.subject_engagement.physics_engagement_level === 'high' ||
          baseContext.subject_engagement.mathematics_engagement_level === 'high' ||
          baseContext.subject_engagement.chemistry_engagement_level === 'high') {
        strengths.push('Strong PCM engagement suitable for research');
      }
      if (baseContext.interests_from_preparation.learning_styles.includes('Conceptual')) {
        strengths.push('Conceptual learning approach suitable for research');
      }
      break;

    case 'industry_practical':
      if (baseContext.preparation_profile.technical_orientation_band === 'stable' ||
          baseContext.preparation_profile.technical_orientation_band === 'strong') {
        strengths.push('Practical orientation and hands-on interest');
      }
      if (baseContext.interests_from_preparation.technical_depth_preference === 'practical') {
        strengths.push('Practical application focus');
      }
      break;

    case 'computing_digital_first':
      if (baseContext.subject_engagement.mathematics_engagement_level === 'high') {
        strengths.push('Strong mathematics engagement');
      }
      if (baseContext.interests_from_preparation.learning_styles.includes('Problem-solving focused')) {
        strengths.push('Problem-solving skills suitable for computing');
      }
      break;

    case 'govt_technical_services':
      if (baseContext.preparation_profile.execution_band === 'stable' ||
          baseContext.preparation_profile.execution_band === 'strong') {
        strengths.push('Strong execution and consistency');
      }
      break;

    case 'flexible_transition':
      if (baseContext.alternative_readiness.identity_flexibility === 'flexible' ||
          baseContext.alternative_readiness.identity_flexibility === 'moderate') {
        strengths.push('Flexible identity allows exploration');
      }
      break;
  }

  return strengths;
}

/**
 * Identify what attracts student to this category
 */
function identifyAttractions(
  baseContext: JEERepeaterPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId
): string[] {
  const attractions: string[] = [];

  switch (categoryId) {
    case 'core_engineering_tech':
      if (baseContext.interests_from_preparation.career_interests.includes('Core Engineering')) {
        attractions.push('Interest in traditional engineering fields');
      }
      attractions.push('Structured path with clear career progression');
      attractions.push('Strong PCM foundation from 2+ years of JEE preparation');
      if (baseContext.repeater_specific.pcm_mastery_progression === 'strong') {
        attractions.push('Proven PCM mastery progression supports success');
      }
      break;

    case 'applied_sciences_academics':
      if (baseContext.interests_from_preparation.career_interests.includes('Applied Sciences')) {
        attractions.push('Interest in scientific research and discovery');
      }
      attractions.push('Opportunity to advance technical knowledge');
      attractions.push('PCM background from extended preparation supports research paths');
      break;

    case 'industry_practical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        attractions.push('Faster entry into technical careers compared to extended preparation');
      }
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' ||
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        attractions.push('Provides relief from extended preparation fatigue');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Industry and practical paths')) {
        attractions.push('Hands-on technical work without additional drop years');
      }
      attractions.push('Direct industry application of technical skills');
      break;

    case 'computing_digital_first':
      if (baseContext.interests_from_preparation.career_interests.includes('Computing and IT')) {
        attractions.push('Interest in computing and digital innovation');
      }
      attractions.push('Strong demand and growth in tech sector');
      attractions.push('Mathematics background from JEE preparation supports computing');
      break;

    case 'govt_technical_services':
      if (baseContext.interests_from_preparation.career_interests.includes('Government technical services')) {
        attractions.push('Interest in government technical services');
      }
      attractions.push('Stable career path with good benefits');
      attractions.push('Structured path suitable for consistent preparation approach');
      break;

    case 'flexible_transition':
      attractions.push('Maintains technical direction while allowing exploration');
      attractions.push('Flexibility to recover from extended preparation and gain clarity');
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' ||
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        attractions.push('Provides relief while preserving technical investment');
      }
      break;
  }

  return attractions;
}

/**
 * Build category-specific context
 */
export function buildJEERepeaterCategoryContext(
  baseContext: JEERepeaterPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId,
  categoryScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory'
): JEERepeaterCategoryContext {
  const categoryName = JEE_CATEGORY_LABELS[categoryId].label;

  // Identify alignment reasons
  const alignmentReasons = identifyAlignmentReasons(baseContext, categoryId, categoryScore);

  // Extract relevant strengths
  const relevantStrengths = extractRelevantStrengths(baseContext, categoryId);

  // Identify aligned interests
  const alignedInterests: string[] = [];
  baseContext.interests_from_preparation.career_interests.forEach((interest) => {
    if (
      (categoryId === 'core_engineering_tech' &&
       interest.includes('Core Engineering')) ||
      (categoryId === 'applied_sciences_academics' &&
       (interest.includes('Applied Sciences') || interest.includes('Research'))) ||
      (categoryId === 'industry_practical' &&
       interest.includes('Industry')) ||
      (categoryId === 'computing_digital_first' &&
       (interest.includes('Computing') || interest.includes('IT'))) ||
      (categoryId === 'govt_technical_services' &&
       interest.includes('Government'))
    ) {
      alignedInterests.push(interest);
    }
  });

  // Determine readiness level
  let readinessLevel: string;
  if (baseContext.alternative_readiness.readiness_score >= 70) {
    readinessLevel = 'high';
  } else if (baseContext.alternative_readiness.readiness_score >= 50) {
    readinessLevel = 'moderate';
  } else {
    readinessLevel = 'exploratory';
  }

  // Identify attractions
  const attractions = identifyAttractions(baseContext, categoryId);

  // Determine why exploring
  const whyExploring: string[] = [];
  if (baseContext.alternative_readiness.acceptance_score >= 60) {
    whyExploring.push('Open to exploring alternative technical paths after 2+ attempts');
  }
  if (baseContext.alternative_readiness.readiness_score >= 60) {
    whyExploring.push('Ready to consider paths outside extended JEE preparation route');
  }
  if (baseContext.repeater_specific.repetition_fatigue_level === 'high' ||
      baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
    whyExploring.push('High repetition fatigue increases openness to alternatives');
  }

  // Determine concerns
  const concerns: string[] = [];
  if (baseContext.alternative_readiness.identity_flexibility === 'rigid') {
    concerns.push('Strong attachment to IIT/B.Tech identity may make alternatives difficult');
  }
  if (baseContext.alternative_readiness.emotional_recovery === 'fragile') {
    concerns.push('Emotional recovery from extended JEE attempts may need attention');
  }
  if (baseContext.repeater_specific.identity_stigma_level === 'high') {
    concerns.push('High identity stigma may make transition challenging');
  }
  if (baseContext.repeater_specific.drop_year_recovery === 'weak') {
    concerns.push('Weak drop year recovery suggests need for careful transition planning');
  }

  // Determine emotional state
  let emotionalState: string;
  if (baseContext.alternative_readiness.emotional_recovery === 'strong') {
    emotionalState = 'Emotionally recovered from extended attempts and ready to explore';
  } else if (baseContext.alternative_readiness.emotional_recovery === 'moderate') {
    emotionalState = 'Processing the extended JEE attempts, gradually opening to alternatives';
  } else {
    emotionalState = 'Still processing the extended attempts, may need more time';
  }

  // Determine motivation sources
  const motivationSources: string[] = [];
  if (baseContext.preparation_profile.learning_alignment_band === 'stable' ||
      baseContext.preparation_profile.learning_alignment_band === 'strong') {
    motivationSources.push('Genuine interest in problem-solving and innovation');
  }
  if (baseContext.preparation_profile.technical_orientation_band === 'stable' ||
      baseContext.preparation_profile.technical_orientation_band === 'strong') {
    motivationSources.push('Desire to build and create with technical skills');
  }
  if (baseContext.repeater_specific.comparison_with_first_attempt === 'better') {
    motivationSources.push('Improved preparation indicates sustained motivation');
  }

  // Repeater-specific context strings
  let repetitionFatigueImpact: string;
  switch (baseContext.repeater_specific.repetition_fatigue_level) {
    case 'severe':
      repetitionFatigueImpact = 'Severe repetition fatigue - urgent need for alternative paths to prevent further burnout';
      break;
    case 'high':
      repetitionFatigueImpact = 'High repetition fatigue - faster-entry paths may provide relief';
      break;
    case 'moderate':
      repetitionFatigueImpact = 'Moderate repetition fatigue - manageable but worth considering alternatives';
      break;
    default:
      repetitionFatigueImpact = 'Low repetition fatigue - can handle extended preparation if needed';
  }

  let identityStigmaImpact: string;
  switch (baseContext.repeater_specific.identity_stigma_level) {
    case 'high':
      identityStigmaImpact = 'High identity stigma - may need support in transitioning identity';
      break;
    case 'moderate':
      identityStigmaImpact = 'Moderate identity stigma - manageable with proper framing';
      break;
    default:
      identityStigmaImpact = 'Low identity stigma - flexible in exploring alternatives';
  }

  let dropYearRecoveryStatus: string;
  switch (baseContext.repeater_specific.drop_year_recovery) {
    case 'strong':
      dropYearRecoveryStatus = 'Strong drop year recovery - indicates resilience and capacity for new paths';
      break;
    case 'moderate':
      dropYearRecoveryStatus = 'Moderate drop year recovery - mixed but generally positive';
      break;
    default:
      dropYearRecoveryStatus = 'Weak drop year recovery - may need careful transition planning';
  }

  let comparisonWithFirstAttempt: string;
  switch (baseContext.repeater_specific.comparison_with_first_attempt) {
    case 'better':
      comparisonWithFirstAttempt = 'Better than first attempt - indicates growth and improved capacity';
      break;
    case 'similar':
      comparisonWithFirstAttempt = 'Similar to first attempt - consistent performance level';
      break;
    default:
      comparisonWithFirstAttempt = 'Worse than first attempt - suggests need for alternative approach';
  }

  let pcmMasteryProgression: string;
  switch (baseContext.repeater_specific.pcm_mastery_progression) {
    case 'strong':
      pcmMasteryProgression = 'Strong PCM mastery progression - technical skills have improved significantly';
      break;
    case 'moderate':
      pcmMasteryProgression = 'Moderate PCM mastery progression - some improvement in technical skills';
      break;
    default:
      pcmMasteryProgression = 'Weak PCM mastery progression - limited improvement despite extended preparation';
  }

  return {
    category_id: categoryId,
    category_name: categoryName,
    alignment: {
      score: categoryScore,
      level: alignment,
      reasons: alignmentReasons,
    },
    student_profile: {
      preparation_experience: `Completed 2+ JEE attempts with ${baseContext.preparation_profile.endurance_band} endurance, ${baseContext.preparation_profile.learning_alignment_band} learning alignment, and ${baseContext.preparation_profile.pressure_band} pressure handling`,
      strengths_relevant: relevantStrengths.length > 0 ? relevantStrengths : ['General preparation experience from 2+ attempts'],
      interests_aligned: alignedInterests.length > 0 ? alignedInterests : ['Technical exploration'],
      readiness_level: readinessLevel,
    },
    alternative_readiness: {
      readiness_score: baseContext.alternative_readiness.readiness_score,
      acceptance_score: baseContext.alternative_readiness.acceptance_score,
      identity_flexibility: baseContext.alternative_readiness.identity_flexibility,
      emotional_recovery: baseContext.alternative_readiness.emotional_recovery,
    },
    repeater_specific_context: {
      repetition_fatigue_impact: repetitionFatigueImpact,
      identity_stigma_impact: identityStigmaImpact,
      drop_year_recovery_status: dropYearRecoveryStatus,
      comparison_with_first_attempt: comparisonWithFirstAttempt,
      pcm_mastery_progression: pcmMasteryProgression,
    },
    alternative_path_context: {
      why_exploring: whyExploring.length > 0 ? whyExploring : ['Exploring technical alternatives after extended preparation'],
      what_attracts: attractions,
      concerns: concerns,
    },
    post_attempt_state: {
      emotional_state: emotionalState,
      identity_flexibility: baseContext.alternative_readiness.identity_flexibility,
      motivation_sources: motivationSources.length > 0 ? motivationSources : ['Technical interest'],
    },
  };
}







