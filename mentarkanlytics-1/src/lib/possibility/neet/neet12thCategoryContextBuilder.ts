/**
 * NEET 12TH POSSIBILITY LAYER - CATEGORY CONTEXT BUILDER (Layer 2)
 *
 * Builds category-specific context for AI prompts
 * Each category gets tailored context based on student profile and alignment
 */

import {
  NEETPossibilityCategoryId,
  CategoryResult,
} from './types';
import { NEET12thPossibilityBaseContext } from './neet12thPossibilityContextBuilder';
import { NEET_CATEGORY_LABELS } from './content';

export interface NEET12thCategoryContext {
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
  baseContext: NEET12thPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId,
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
    case 'allied_health_clinical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        reasons.push('You show readiness for faster-entry healthcare paths');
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
        reasons.push('Strong biology engagement from your NEET preparation');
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
        reasons.push('Biology background from NEET preparation is relevant');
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
      if (baseContext.alternative_readiness.identity_flexibility === 'rigid') {
        reasons.push('Strong attachment to medical degree path');
      }
      if (baseContext.preparation_profile.endurance_band === 'stable' || 
          baseContext.preparation_profile.endurance_band === 'strong') {
        reasons.push('Strong preparation endurance suggests capacity for long training');
      }
      break;

    case 'flexible_transition_medical':
      if (baseContext.alternative_readiness.readiness_score >= 50 && 
          baseContext.alternative_readiness.readiness_score < 70) {
        reasons.push('Moderate readiness for alternatives while maintaining medical direction');
      }
      if (baseContext.alternative_readiness.identity_flexibility === 'moderate') {
        reasons.push('Flexible identity allows exploration while preserving medical interest');
      }
      break;
  }

  return reasons;
}

/**
 * Extract relevant strengths for category
 */
function extractRelevantStrengths(
  baseContext: NEET12thPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId
): string[] {
  const strengths: string[] = [];

  // Common strengths
  if (baseContext.preparation_profile.execution_band === 'stable' || 
      baseContext.preparation_profile.execution_band === 'strong') {
    strengths.push('Strong execution and consistency');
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
        strengths.push('Strong biology engagement and interest');
      }
      if (baseContext.interests_from_preparation.learning_styles.includes('Conceptual')) {
        strengths.push('Conceptual learning approach suitable for research');
      }
      break;

    case 'pharma_biotech_industry':
      if (baseContext.subject_engagement.biology_engagement_level === 'moderate' || 
          baseContext.subject_engagement.biology_engagement_level === 'high') {
        strengths.push('Biology background from NEET preparation');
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
        strengths.push('Strong preparation endurance');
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
 * Identify what attracts student to this category
 */
function identifyAttractions(
  baseContext: NEET12thPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId
): string[] {
  const attractions: string[] = [];

  switch (categoryId) {
    case 'allied_health_clinical':
      if (baseContext.alternative_readiness.readiness_score >= 60) {
        attractions.push('Faster entry into healthcare compared to MBBS');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Allied Health')) {
        attractions.push('Direct patient care without long training period');
      }
      attractions.push('Stable career path with good growth opportunities');
      break;

    case 'biology_research_science':
      if (baseContext.subject_engagement.biology_engagement_level === 'high') {
        attractions.push('Deep engagement with biology from NEET preparation');
      }
      if (baseContext.interests_from_preparation.career_interests.includes('Biology Research')) {
        attractions.push('Interest in scientific discovery and research');
      }
      attractions.push('Opportunity to advance medical knowledge');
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
      attractions.push('Maintains medical direction while allowing exploration');
      attractions.push('Flexibility to recover and gain clarity');
      break;
  }

  return attractions;
}

/**
 * Build category-specific context
 */
export function buildCategoryContext(
  baseContext: NEET12thPossibilityBaseContext,
  categoryId: NEETPossibilityCategoryId,
  categoryScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory'
): NEET12thCategoryContext {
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

  // Determine why exploring (from Q9)
  const whyExploring: string[] = [];
  if (baseContext.alternative_readiness.acceptance_score >= 60) {
    whyExploring.push('Open to exploring alternative healthcare paths');
  }
  if (baseContext.alternative_readiness.readiness_score >= 60) {
    whyExploring.push('Ready to consider paths outside traditional MBBS route');
  }

  // Determine concerns
  const concerns: string[] = [];
  if (baseContext.alternative_readiness.identity_flexibility === 'rigid') {
    concerns.push('Strong attachment to MBBS/doctor identity may make alternatives difficult');
  }
  if (baseContext.alternative_readiness.emotional_recovery === 'fragile') {
    concerns.push('Emotional recovery from NEET attempt may need attention');
  }

  // Determine emotional state
  let emotionalState: string;
  if (baseContext.alternative_readiness.emotional_recovery === 'strong') {
    emotionalState = 'Emotionally recovered and ready to explore';
  } else if (baseContext.alternative_readiness.emotional_recovery === 'moderate') {
    emotionalState = 'Processing the NEET attempt, gradually opening to alternatives';
  } else {
    emotionalState = 'Still processing the NEET attempt, may need more time';
  }

  // Determine motivation sources (from Q7)
  const motivationSources: string[] = [];
  if (baseContext.preparation_profile.learning_alignment_band === 'stable' || 
      baseContext.preparation_profile.learning_alignment_band === 'strong') {
    motivationSources.push('Genuine interest in biology and health');
  }
  if (baseContext.preparation_profile.human_orientation_band === 'stable' || 
      baseContext.preparation_profile.human_orientation_band === 'strong') {
    motivationSources.push('Desire to help people');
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
      preparation_experience: `Completed NEET with ${baseContext.preparation_profile.endurance_band} endurance, ${baseContext.preparation_profile.learning_alignment_band} learning alignment, and ${baseContext.preparation_profile.pressure_band} pressure handling`,
      strengths_relevant: relevantStrengths.length > 0 ? relevantStrengths : ['General preparation experience'],
      interests_aligned: alignedInterests.length > 0 ? alignedInterests : ['Healthcare exploration'],
      readiness_level: readinessLevel,
    },
    alternative_readiness: {
      readiness_score: baseContext.alternative_readiness.readiness_score,
      acceptance_score: baseContext.alternative_readiness.acceptance_score,
      identity_flexibility: baseContext.alternative_readiness.identity_flexibility,
      emotional_recovery: baseContext.alternative_readiness.emotional_recovery,
    },
    alternative_path_context: {
      why_exploring: whyExploring.length > 0 ? whyExploring : ['Exploring healthcare alternatives'],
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








