/**
 * JEE 12TH POSSIBILITY LAYER - CATEGORY CONTEXT BUILDER (Layer 2)
 *
 * Builds category-specific context for AI prompts
 * Each category gets tailored context based on student profile and alignment
 */

import {
  JEEPossibilityCategoryId,
  CategoryResult,
} from './types';
import { JEE12thPossibilityBaseContext } from './jee12thPossibilityContextBuilder';
import { JEE_CATEGORY_LABELS } from './content';

export interface JEE12thCategoryContext {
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
 * Identify reasons for category alignment
 */
function identifyAlignmentReasons(
  baseContext: JEE12thPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId,
  categoryScore: number
): string[] {
  const reasons: string[] = [];

  // General alignment reasons
  if (categoryScore >= 70) {
    reasons.push('Strong alignment based on your preparation profile and interests');
  } else if (categoryScore >= 50) {
    reasons.push('Moderate alignment with some relevant strengths');
  } else {
    reasons.push('Exploratory option worth considering');
  }

  // Category-specific reasons
  switch (categoryId) {
    case 'core_engineering_tech':
      if (baseContext.subject_engagement.physics_engagement_level === 'high' ||
          baseContext.subject_engagement.mathematics_engagement_level === 'high') {
        reasons.push('Strong PCM engagement from your JEE preparation');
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
      if (baseContext.interests_from_preparation.career_interests.includes('Applied Sciences') ||
          baseContext.interests_from_preparation.career_interests.includes('Research and academic paths')) {
        reasons.push('You expressed interest in research and academic paths');
      }
      break;

    case 'industry_practical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        reasons.push('You show readiness for faster-entry technical paths');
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
        reasons.push('Strong mathematics engagement from JEE preparation');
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
      break;

    case 'flexible_transition':
      if (baseContext.alternative_readiness.readiness_score >= 50 &&
          baseContext.alternative_readiness.readiness_score < 70) {
        reasons.push('Moderate readiness for alternatives while maintaining technical direction');
      }
      if (baseContext.alternative_readiness.identity_flexibility === 'moderate') {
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
  baseContext: JEE12thPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId
): string[] {
  const strengths: string[] = [];

  // Common strengths
  if (baseContext.preparation_profile.execution_band === 'stable' ||
      baseContext.preparation_profile.execution_band === 'strong') {
    strengths.push('Strong execution and consistency');
  }

  // Category-specific strengths
  switch (categoryId) {
    case 'core_engineering_tech':
      if (baseContext.subject_engagement.physics_engagement_level === 'high' ||
          baseContext.subject_engagement.mathematics_engagement_level === 'high') {
        strengths.push('Strong PCM engagement');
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
      if (baseContext.preparation_profile.learning_alignment_band === 'stable' ||
          baseContext.preparation_profile.learning_alignment_band === 'strong') {
        strengths.push('High adaptability for transition paths');
      }
      break;
  }

  return strengths;
}

/**
 * Identify what attracts student to this category
 */
function identifyAttractions(
  baseContext: JEE12thPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId
): string[] {
  const attractions: string[] = [];

  switch (categoryId) {
    case 'core_engineering_tech':
      if (baseContext.interests_from_preparation.career_interests.includes('Core Engineering')) {
        attractions.push('Interest in traditional engineering fields');
      }
      attractions.push('Structured path with clear career progression');
      attractions.push('Strong PCM foundation from JEE preparation');
      break;

    case 'applied_sciences_academics':
      if (baseContext.interests_from_preparation.career_interests.includes('Applied Sciences')) {
        attractions.push('Interest in scientific research and discovery');
      }
      attractions.push('Opportunity to advance technical knowledge');
      attractions.push('PCM background supports research paths');
      break;

    case 'industry_practical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        attractions.push('Faster entry into technical careers compared to B.Tech');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Industry and practical paths')) {
        attractions.push('Hands-on technical work without long degree period');
      }
      attractions.push('Direct industry application of technical skills');
      break;

    case 'computing_digital_first':
      if (baseContext.interests_from_preparation.career_interests.includes('Computing and IT')) {
        attractions.push('Interest in computing and digital innovation');
      }
      attractions.push('Strong demand and growth in tech sector');
      attractions.push('Mathematics background supports computing');
      break;

    case 'govt_technical_services':
      if (baseContext.interests_from_preparation.career_interests.includes('Government technical services')) {
        attractions.push('Interest in government technical services');
      }
      attractions.push('Stable career path with good benefits');
      break;

    case 'flexible_transition':
      attractions.push('Maintains technical direction while allowing exploration');
      attractions.push('Flexibility to recover and gain clarity');
      break;
  }

  return attractions;
}

/**
 * Build category-specific context
 */
export function buildJEE12thCategoryContext(
  baseContext: JEE12thPossibilityBaseContext,
  categoryId: JEEPossibilityCategoryId,
  categoryScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory'
): JEE12thCategoryContext {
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

  // Determine why exploring (from Q9)
  const whyExploring: string[] = [];
  if (baseContext.alternative_readiness.acceptance_score >= 60) {
    whyExploring.push('Open to exploring alternative technical paths');
  }
  if (baseContext.alternative_readiness.readiness_score >= 60) {
    whyExploring.push('Ready to consider paths outside traditional B.Tech route');
  }

  // Determine concerns
  const concerns: string[] = [];
  if (baseContext.alternative_readiness.identity_flexibility === 'rigid') {
    concerns.push('Strong attachment to B.Tech/engineer identity may make alternatives difficult');
  }
  if (baseContext.alternative_readiness.emotional_recovery === 'fragile') {
    concerns.push('Emotional recovery from JEE attempt may need attention');
  }

  // Determine emotional state
  let emotionalState: string;
  if (baseContext.alternative_readiness.emotional_recovery === 'strong') {
    emotionalState = 'Emotionally recovered and ready to explore';
  } else if (baseContext.alternative_readiness.emotional_recovery === 'moderate') {
    emotionalState = 'Processing the JEE attempt, gradually opening to alternatives';
  } else {
    emotionalState = 'Still processing the JEE attempt, may need more time';
  }

  // Determine motivation sources (from Q7)
  const motivationSources: string[] = [];
  if (baseContext.preparation_profile.learning_alignment_band === 'stable' ||
      baseContext.preparation_profile.learning_alignment_band === 'strong') {
    motivationSources.push('Genuine interest in problem-solving and innovation');
  }
  if (baseContext.preparation_profile.technical_orientation_band === 'stable' ||
      baseContext.preparation_profile.technical_orientation_band === 'strong') {
    motivationSources.push('Desire to build and create');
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
      preparation_experience: `Completed JEE with ${baseContext.preparation_profile.endurance_band} endurance, ${baseContext.preparation_profile.learning_alignment_band} learning alignment, and ${baseContext.preparation_profile.pressure_band} pressure handling`,
      strengths_relevant: relevantStrengths.length > 0 ? relevantStrengths : ['General preparation experience'],
      interests_aligned: alignedInterests.length > 0 ? alignedInterests : ['Technical exploration'],
      readiness_level: readinessLevel,
    },
    alternative_path_context: {
      why_exploring: whyExploring.length > 0 ? whyExploring : ['Exploring technical alternatives'],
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







