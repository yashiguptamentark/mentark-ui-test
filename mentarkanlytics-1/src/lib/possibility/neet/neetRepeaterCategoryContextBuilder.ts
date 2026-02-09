/**
 * NEET REPEATER POSSIBILITY LAYER - CATEGORY CONTEXT BUILDER (Layer 2)
 *
 * Builds category-specific context for AI prompts
 * Each category gets tailored context based on repeater profile and alignment
 * Includes repeater-specific considerations: repetition fatigue, identity stigma, etc.
 */

import {
  NEETPossibilityCategoryId,
  CategoryResult,
} from './types';
import { NEETRepeaterPossibilityBaseContext } from './neetRepeaterPossibilityContextBuilder';
import { NEET_CATEGORY_LABELS } from './content';

export interface NEETRepeaterCategoryContext {
  category_id: NEETPossibilityCategoryId;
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
  baseContext: NEETRepeaterPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId,
  categoryScore: number
): string[] {
  const reasons: string[] = [];

  // General alignment reasons
  if (categoryScore >= 70) {
    reasons.push('Strong alignment based on your 2+ years of preparation and interests');
  } else if (categoryScore >= 50) {
    reasons.push('Moderate alignment with relevant strengths from your preparation');
  } else {
    reasons.push('Exploratory option worth considering given your preparation experience');
  }

  // Repeater-specific: Higher priority for faster-entry paths if repetition fatigue is high
  if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
      baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
    if (categoryId === 'allied_health_clinical' || categoryId === 'flexible_transition_medical') {
      reasons.push('High repetition fatigue makes faster-entry paths more suitable');
    }
  }

  // Category-specific reasons
  switch (categoryId) {
    case 'allied_health_clinical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        reasons.push('You show readiness for faster-entry healthcare paths after 2+ attempts');
      }
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        reasons.push('Faster entry provides relief from extended preparation fatigue');
      }
      if (baseContext.preparation_profile.human_orientation_band === 'stable' || 
          baseContext.preparation_profile.human_orientation_band === 'strong') {
        reasons.push('Strong human-facing orientation aligns with patient care roles');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Allied Health') ||
          baseContext.interests_from_preparation.career_interests.includes('Direct Patient Care')) {
        reasons.push('You expressed interest in allied health and patient care roles');
      }
      break;

    case 'biology_research_science':
      if (baseContext.subject_engagement.biology_engagement_level === 'high') {
        reasons.push('Strong biology engagement from 2+ years of NEET preparation');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Biology Research') ||
          baseContext.interests_from_preparation.career_interests.includes('Research & Development')) {
        reasons.push('You expressed interest in research and scientific discovery');
      }
      if (baseContext.preparation_profile.learning_alignment_band === 'stable' || 
          baseContext.preparation_profile.learning_alignment_band === 'strong') {
        reasons.push('Strong learning alignment suggests research aptitude');
      }
      break;

    case 'pharma_biotech_industry':
      if (baseContext.interests_from_preparation.career_interests.includes('Pharma & Biotech') ||
          baseContext.interests_from_preparation.career_interests.includes('Pharma & Biotech Industry')) {
        reasons.push('You expressed interest in pharmaceutical and biotech industry');
      }
      if (baseContext.subject_engagement.biology_engagement_level === 'high' ||
          baseContext.subject_engagement.biology_engagement_level === 'moderate') {
        reasons.push('Biology background from 2+ years of NEET preparation is relevant');
      }
      break;

    case 'public_health_community':
      if (baseContext.interests_from_preparation.career_interests.includes('Public Health') ||
          baseContext.interests_from_preparation.career_interests.includes('Public Health & Policy')) {
        reasons.push('You expressed interest in public health and community care');
      }
      if (baseContext.preparation_profile.human_orientation_band === 'stable' || 
          baseContext.preparation_profile.human_orientation_band === 'strong') {
        reasons.push('Human-facing orientation aligns with community health work');
      }
      break;

    case 'clinical_medicine':
      // For repeaters, clinical medicine needs strong endurance AND low fatigue
      if (baseContext.repeater_specific.repetition_fatigue_level === 'low' || 
          baseContext.repeater_specific.repetition_fatigue_level === 'moderate') {
        if (baseContext.preparation_profile.endurance_band === 'stable' || 
            baseContext.preparation_profile.endurance_band === 'strong') {
          reasons.push('Strong preparation endurance and manageable fatigue suggest capacity for long training');
        }
      }
      if (baseContext.alternative_readiness.identity_flexibility === 'rigid') {
        reasons.push('Strong attachment to medical degree path');
      }
      break;

    case 'flexible_transition_medical':
      // Higher priority for repeaters with high fatigue or stigma
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        reasons.push('High repetition fatigue makes flexible/transition paths more suitable');
      }
      if (baseContext.repeater_specific.identity_stigma_level === 'high') {
        reasons.push('High identity stigma suggests need for flexible exploration');
      }
      if (baseContext.alternative_readiness.readiness_score >= 50 && 
          baseContext.alternative_readiness.readiness_score < 70) {
        reasons.push('Moderate readiness for alternatives while maintaining medical direction');
      }
      break;
  }

  return reasons;
}

/**
 * Extract relevant strengths for category (repeater-specific)
 */
function extractRelevantStrengths(
  baseContext: NEETRepeaterPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId
): string[] {
  const strengths: string[] = [];

  // Common strengths from 2+ years of preparation
  if (baseContext.preparation_profile.execution_band === 'stable' || 
      baseContext.preparation_profile.execution_band === 'strong') {
    strengths.push('Strong execution and consistency from 2+ years of preparation');
  }
  if (baseContext.repeater_specific.comparison_with_first_attempt === 'better') {
    strengths.push('Improved performance and understanding compared to first attempt');
  }

  // Category-specific strengths
  switch (categoryId) {
    case 'allied_health_clinical':
      if (baseContext.preparation_profile.human_orientation_band === 'stable' || 
          baseContext.preparation_profile.human_orientation_band === 'strong') {
        strengths.push('Strong human-facing orientation');
      }
      if (baseContext.interests_from_preparation.study_strategies.includes('Visual learning')) {
        strengths.push('Visual learning skills useful for clinical training');
      }
      break;

    case 'biology_research_science':
      if (baseContext.subject_engagement.biology_engagement_level === 'high') {
        strengths.push('Strong biology engagement from 2+ years of preparation');
      }
      if (baseContext.interests_from_preparation.learning_styles.includes('Conceptual')) {
        strengths.push('Conceptual learning approach suitable for research');
      }
      break;

    case 'pharma_biotech_industry':
      if (baseContext.subject_engagement.biology_engagement_level === 'moderate' || 
          baseContext.subject_engagement.biology_engagement_level === 'high') {
        strengths.push('Biology background from 2+ years of NEET preparation');
      }
      break;

    case 'public_health_community':
      if (baseContext.preparation_profile.human_orientation_band === 'stable' || 
          baseContext.preparation_profile.human_orientation_band === 'strong') {
        strengths.push('Human-facing orientation');
      }
      break;

    case 'clinical_medicine':
      if (baseContext.preparation_profile.endurance_band === 'stable' || 
          baseContext.preparation_profile.endurance_band === 'strong') {
        strengths.push('Strong preparation endurance from 2+ years');
      }
      if (baseContext.preparation_profile.learning_alignment_band === 'stable' || 
          baseContext.preparation_profile.learning_alignment_band === 'strong') {
        strengths.push('Strong medical learning alignment');
      }
      break;
  }

  return strengths;
}

/**
 * Identify what attracts student to this category (repeater-specific)
 */
function identifyAttractions(
  baseContext: NEETRepeaterPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId
): string[] {
  const attractions: string[] = [];

  switch (categoryId) {
    case 'allied_health_clinical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        attractions.push('Faster entry into healthcare compared to MBBS (important after 2+ attempts)');
      }
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        attractions.push('Provides relief from extended preparation fatigue');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Allied Health')) {
        attractions.push('Direct patient care without long training period');
      }
      attractions.push('Stable career path with good growth opportunities');
      break;

    case 'biology_research_science':
      if (baseContext.subject_engagement.biology_engagement_level === 'high') {
        attractions.push('Deep engagement with biology from 2+ years of NEET preparation');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Biology Research')) {
        attractions.push('Interest in scientific discovery and research');
      }
      attractions.push('Opportunity to leverage your biology preparation');
      break;

    case 'pharma_biotech_industry':
      if (baseContext.interests_from_preparation.career_interests.includes('Pharma & Biotech')) {
        attractions.push('Interest in pharmaceutical and biotech industry');
      }
      attractions.push('Healthcare impact through products and innovation');
      break;

    case 'public_health_community':
      if (baseContext.interests_from_preparation.career_interests.includes('Public Health')) {
        attractions.push('Interest in community health and policy');
      }
      attractions.push('Population-level healthcare impact');
      break;

    case 'clinical_medicine':
      attractions.push('Direct patient care and medical practice');
      attractions.push('Strong societal recognition and trust');
      break;

    case 'flexible_transition_medical':
      if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
          baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
        attractions.push('Allows recovery from preparation fatigue while maintaining medical direction');
      }
      attractions.push('Flexibility to explore and gain clarity after 2+ attempts');
      break;
  }

  return attractions;
}

/**
 * Build category-specific context for repeaters
 */
export function buildNEETRepeaterCategoryContext(
  baseContext: NEETRepeaterPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId,
  categoryScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory'
): NEETRepeaterCategoryContext {
  const categoryName = NEET_CATEGORY_LABELS[categoryId].label;

  // Identify alignment reasons
  const alignmentReasons = identifyAlignmentReasons(baseContext, categoryId, categoryScore);

  // Extract relevant strengths
  const relevantStrengths = extractRelevantStrengths(baseContext, categoryId);

  // Identify aligned interests
  const alignedInterests: string[] = [];
  baseContext.interests_from_preparation.career_interests.forEach((interest) => {
    if (
      (categoryId === 'allied_health_clinical' && 
       (interest.includes('Allied') || interest.includes('Patient Care'))) ||
      (categoryId === 'biology_research_science' && 
       (interest.includes('Research') || interest.includes('Biology'))) ||
      (categoryId === 'pharma_biotech_industry' && 
       interest.includes('Pharma')) ||
      (categoryId === 'public_health_community' && 
       interest.includes('Public Health'))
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

  // Determine why exploring (from Q11)
  const whyExploring: string[] = [];
  if (baseContext.alternative_readiness.acceptance_score >= 60) {
    whyExploring.push('Open to exploring alternative healthcare paths after 2+ attempts');
  }
  if (baseContext.repeater_specific.repetition_fatigue_level === 'high' || 
      baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
    whyExploring.push('High repetition fatigue - need for change');
  }
  if (baseContext.alternative_readiness.readiness_score >= 60) {
    whyExploring.push('Ready to consider paths outside traditional MBBS route');
  }

  // Determine concerns
  const concerns: string[] = [];
  if (baseContext.alternative_readiness.identity_flexibility === 'rigid') {
    concerns.push('Strong attachment to MBBS/doctor identity may make alternatives difficult');
  }
  if (baseContext.repeater_specific.identity_stigma_level === 'high') {
    concerns.push('High identity stigma may affect transition to alternatives');
  }
  if (baseContext.alternative_readiness.emotional_recovery === 'fragile') {
    concerns.push('Emotional recovery from multiple NEET attempts may need attention');
  }
  if (baseContext.repeater_specific.repetition_fatigue_level === 'severe' && 
      categoryId === 'clinical_medicine') {
    concerns.push('Severe repetition fatigue may make long training paths challenging');
  }

  // Determine emotional state
  let emotionalState: string;
  if (baseContext.alternative_readiness.emotional_recovery === 'strong') {
    emotionalState = 'Emotionally recovered and ready to explore after 2+ attempts';
  } else if (baseContext.alternative_readiness.emotional_recovery === 'moderate') {
    emotionalState = 'Processing the multiple NEET attempts, gradually opening to alternatives';
  } else {
    emotionalState = 'Still processing the multiple NEET attempts, may need more time';
  }

  // Determine motivation sources
  const motivationSources: string[] = [];
  if (baseContext.preparation_profile.learning_alignment_band === 'stable' || 
      baseContext.preparation_profile.learning_alignment_band === 'strong') {
    motivationSources.push('Genuine interest in biology and health');
  }
  if (baseContext.preparation_profile.human_orientation_band === 'stable' || 
      baseContext.preparation_profile.human_orientation_band === 'strong') {
    motivationSources.push('Desire to help people');
  }

  // Repeater-specific context
  let repetitionFatigueImpact: string;
  if (baseContext.repeater_specific.repetition_fatigue_level === 'severe') {
    repetitionFatigueImpact = 'Severe repetition fatigue - high priority for faster-entry or flexible paths';
  } else if (baseContext.repeater_specific.repetition_fatigue_level === 'high') {
    repetitionFatigueImpact = 'High repetition fatigue - faster-entry paths more suitable';
  } else if (baseContext.repeater_specific.repetition_fatigue_level === 'moderate') {
    repetitionFatigueImpact = 'Moderate repetition fatigue - manageable for most paths';
  } else {
    repetitionFatigueImpact = 'Low repetition fatigue - can consider longer training paths';
  }

  let identityStigmaImpact: string;
  if (baseContext.repeater_specific.identity_stigma_level === 'high') {
    identityStigmaImpact = 'High identity stigma - may need support in transitioning to alternatives';
  } else if (baseContext.repeater_specific.identity_stigma_level === 'moderate') {
    identityStigmaImpact = 'Moderate identity stigma - manageable with support';
  } else {
    identityStigmaImpact = 'Low identity stigma - flexible identity allows exploration';
  }

  let dropYearRecoveryStatus: string;
  if (baseContext.repeater_specific.drop_year_recovery === 'strong') {
    dropYearRecoveryStatus = 'Strong recovery from drop year - ready for new challenges';
  } else if (baseContext.repeater_specific.drop_year_recovery === 'moderate') {
    dropYearRecoveryStatus = 'Moderate recovery from drop year - some readiness';
  } else {
    dropYearRecoveryStatus = 'Weak recovery from drop year - may need more time';
  }

  let comparisonStatus: string;
  if (baseContext.repeater_specific.comparison_with_first_attempt === 'better') {
    comparisonStatus = 'Better performance and understanding compared to first attempt';
  } else if (baseContext.repeater_specific.comparison_with_first_attempt === 'similar') {
    comparisonStatus = 'Similar performance to first attempt';
  } else {
    comparisonStatus = 'Worse performance compared to first attempt - may indicate need for alternatives';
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
      preparation_experience: `Completed 2+ NEET attempts with ${baseContext.preparation_profile.endurance_band} endurance, ${baseContext.preparation_profile.learning_alignment_band} learning alignment, and ${baseContext.preparation_profile.pressure_band} pressure handling`,
      strengths_relevant: relevantStrengths.length > 0 ? relevantStrengths : ['General preparation experience from 2+ years'],
      interests_aligned: alignedInterests.length > 0 ? alignedInterests : ['Healthcare exploration'],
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
      comparison_with_first_attempt: comparisonStatus,
    },
    alternative_path_context: {
      why_exploring: whyExploring.length > 0 ? whyExploring : ['Exploring healthcare alternatives after 2+ attempts'],
      what_attracts: attractions,
      concerns: concerns,
    },
    post_attempt_state: {
      emotional_state: emotionalState,
      identity_flexibility: baseContext.alternative_readiness.identity_flexibility,
      motivation_sources: motivationSources.length > 0 ? motivationSources : ['Healthcare interest'],
    },
  };
}








