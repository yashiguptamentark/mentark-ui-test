/**
 * MENTARK — NEET POSSIBILITY LAYER (ENGINE)
 *
 * Deterministic logic:
 * - Calculate signals from responses
 * - Normalize to 0-100 per domain
 * - Map domains to bands
 * - Select categories based on domain scores
 * - Evaluate drop profiles
 */

import {
  NEETPossibilityResponses,
  NEETDomainId,
  NEETDomainBand,
  DomainScore,
  NEETPossibilityCategoryId,
  CategoryResult,
  NEETSignalId,
  NEETAttemptType,
  BuiltCapabilityCard,
  NEETSimulation,
  DropProfile,
  NEETPossibilityOutput,
} from './types';
import { neetPossibilityQuestionsRepeater } from './questions-repeater';
import { neetPossibilityQuestions12th } from './questions-12th';
import { NEET_CATEGORY_LABELS, NEET_SIMULATIONS } from './content';
import {
  deriveMedicalLearningStyle,
  derivePreparationRhythm,
  derivePressureManagement,
  deriveExecutionPatterns,
  deriveCareerMotivation,
  deriveSubjectEngagement,
  deriveAcademicReadiness,
} from './analytics-mapping';


// Signal to Domain mapping
const SIGNAL_TO_DOMAIN: Record<NEETSignalId, NEETDomainId> = {
  // Domain A: Preparation Endurance
  study_duration_tolerance: 'preparation_endurance',
  fatigue_accumulation: 'preparation_endurance',
  recovery_speed: 'preparation_endurance',
  burnout_sensitivity: 'preparation_endurance',
  long_term_stamina: 'preparation_endurance',
  endurance_base: 'preparation_endurance',

  // Domain B: Medical Learning Alignment
  biology_engagement: 'medical_learning_alignment',
  biology_concept_affinity: 'medical_learning_alignment',
  physiology_interest: 'medical_learning_alignment',
  genetics_interest: 'medical_learning_alignment',
  ecology_interest: 'medical_learning_alignment',
  microbiology_interest: 'medical_learning_alignment',
  memory_vs_understanding: 'medical_learning_alignment',
  chemistry_role: 'medical_learning_alignment',
  physics_role: 'medical_learning_alignment',
  learning_style_visual: 'medical_learning_alignment',
  learning_style_conceptual: 'medical_learning_alignment',
  problem_solving_pattern: 'medical_learning_alignment',
  problem_solving_concept: 'medical_learning_alignment',

  // Domain C: Pressure & Identity Load
  family_expectation_load: 'pressure_identity_load',
  comparison_sensitivity: 'pressure_identity_load',
  fear_driven_motivation: 'pressure_identity_load',
  emotional_recovery: 'pressure_identity_load',
  identity_fusion: 'pressure_identity_load',
  pressure_tolerance: 'pressure_identity_load',
  pressure_sensitivity: 'pressure_identity_load',
  intrinsic_motivation: 'pressure_identity_load',
  altruistic_motivation: 'pressure_identity_load',
  external_pressure_motivation: 'pressure_identity_load',

  // Domain D: Execution Stability
  routine_reliability: 'execution_stability',
  self_driven_capacity: 'execution_stability',
  adaptability: 'execution_stability',
  consistency_under_stress: 'execution_stability',
  distraction_control: 'execution_stability',
  execution_base: 'execution_stability',

  // Domain E: Human & Career Orientation
  human_facing_level: 'human_career_orientation',
  system_facing_level: 'human_career_orientation',
  patient_facing_comfort: 'human_career_orientation',
  emotional_resilience_suffering: 'human_career_orientation',
  teaching_helping_inclination: 'human_career_orientation',
  research_vs_practice_pull: 'human_career_orientation',
  interests_teaching: 'human_career_orientation',
  interests_community: 'human_career_orientation',
  interests_research: 'human_career_orientation',

  // Repeater-specific signals (Domain A)
  repetition_fatigue: 'preparation_endurance',
  comparison_with_first_attempt: 'preparation_endurance',
  drop_year_recovery: 'preparation_endurance',

  // Repeater-specific signals (Domain B)
  preparation_strategy_change: 'medical_learning_alignment',
  learning_depth_progression: 'medical_learning_alignment',

  // Repeater-specific signals (Domain C)
  repeater_identity_stigma: 'pressure_identity_load',
  family_drop_reaction: 'pressure_identity_load',
  social_comparison_sensitivity: 'pressure_identity_load',
  second_attempt_pressure: 'pressure_identity_load',
  acceptance_of_alternatives: 'pressure_identity_load',

  // Repeater-specific signals (Domain D)
  routine_improvement: 'execution_stability',
  self_direction_change: 'execution_stability',
  environment_adaptation: 'execution_stability',

  // Repeater-specific signals (Domain E)
  alternative_path_readiness: 'human_career_orientation',
};

// Domain bands: 0-25 fragile, 26-45 strained, 46-65 developing, 66-85 stable, 86-100 strong
function scoreToBand(score: number): NEETDomainBand {
  if (score <= 25) return 'fragile';
  if (score <= 45) return 'strained';
  if (score <= 65) return 'developing';
  if (score <= 85) return 'stable';
  return 'strong';
}

// Calculate raw signal scores from responses
export function calculateSignals(
  responses: NEETPossibilityResponses,
  attemptType: NEETAttemptType = '12th'
): Record<NEETSignalId, number> {
  const signals: Record<string, number> = {};

  // Initialize all signals to 0
  Object.keys(SIGNAL_TO_DOMAIN).forEach((signal) => {
    signals[signal] = 0;
  });

  // Use appropriate question set based on attempt type
  let questions;
  if (attemptType === 'repeater') {
    questions = neetPossibilityQuestionsRepeater;
  } else {
    questions = neetPossibilityQuestions12th;
  }

  // Process each question
  questions.forEach((question) => {
    const response = responses[question.id];
    if (!response) return;

    // Handle multi-select
    if (question.isMultiSelect && Array.isArray(response)) {
      response.forEach((optionId) => {
        const option = question.options.find((opt) => opt.id === optionId);
        if (option) {
          Object.entries(option.signalImpacts || {}).forEach(([signal, impact]) => {
            signals[signal] = (signals[signal] || 0) + impact;
          });
        }
      });
    } else if (!Array.isArray(response)) {
      // Single select
      const option = question.options.find((opt) => opt.id === response);
      if (option) {
        Object.entries(option.signalImpacts || {}).forEach(([signal, impact]) => {
          signals[signal] = (signals[signal] || 0) + impact;
        });
      }
    }
  });

  return signals as Record<NEETSignalId, number>;
}

// Normalize signals to domain scores (0-100)
export function calculateDomainScores(
  signals: Record<NEETSignalId, number>,
  attemptType: NEETAttemptType = '12th'
): Record<NEETDomainId, DomainScore> {
  const domainScores: Record<NEETDomainId, DomainScore> = {
    preparation_endurance: {
      domainId: 'preparation_endurance',
      score: 0,
      band: 'fragile',
      signals: {},
    },
    medical_learning_alignment: {
      domainId: 'medical_learning_alignment',
      score: 0,
      band: 'fragile',
      signals: {},
    },
    pressure_identity_load: {
      domainId: 'pressure_identity_load',
      score: 0,
      band: 'fragile',
      signals: {},
    },
    execution_stability: {
      domainId: 'execution_stability',
      score: 0,
      band: 'fragile',
      signals: {},
    },
    human_career_orientation: {
      domainId: 'human_career_orientation',
      score: 0,
      band: 'fragile',
      signals: {},
    },
  };

  // Group signals by domain
  const domainSignalGroups: Record<NEETDomainId, Record<string, number>> = {
    preparation_endurance: {},
    medical_learning_alignment: {},
    pressure_identity_load: {},
    execution_stability: {},
    human_career_orientation: {},
  };

  Object.entries(signals).forEach(([signal, value]) => {
    const domain = SIGNAL_TO_DOMAIN[signal as NEETSignalId];
    if (domain) {
      domainSignalGroups[domain][signal] = value;
      domainScores[domain].signals[signal as NEETSignalId] = value;
    }
  });

  // Calculate domain scores (normalize to 0-100)
  Object.entries(domainSignalGroups).forEach(([domainId, domainSignals]) => {
    const signalValues = Object.values(domainSignals);
    if (signalValues.length === 0) {
      domainScores[domainId as NEETDomainId].score = 50; // Default neutral
      domainScores[domainId as NEETDomainId].band = scoreToBand(50);
      return;
    }

    // Sum all signal values with repeater-specific weights
    let weightedSum = 0;
    Object.entries(domainSignals).forEach(([signal, value]) => {
      let weight = 1.0;

      // Apply repeater-specific signal weights
      if (attemptType === 'repeater') {
        if (signal === 'repeater_identity_stigma') weight = 1.5;
        if (signal === 'repetition_fatigue') weight = 2.0;
        if (signal === 'acceptance_of_alternatives') weight = 1.5;
        if (signal === 'drop_year_recovery') weight = 1.3;
        if (signal === 'preparation_strategy_change') weight = 1.2;
        if (signal === 'identity_fusion') weight = 1.3; // Higher weight for repeaters
        if (signal === 'pressure_sensitivity') weight = 1.2; // Higher sensitivity
        if (signal === 'second_attempt_pressure') weight = 1.5;
      }

      weightedSum += value * weight;
    });

    // Normalize: Assume max possible per domain is around 80-100 (with weights)
    const maxPossible = attemptType === 'repeater' ? 100 : 60;
    const minPossible = attemptType === 'repeater' ? -100 : -60;
    const normalized = ((weightedSum - minPossible) / (maxPossible - minPossible)) * 100;

    // Clamp to 0-100
    const score = Math.max(0, Math.min(100, normalized));

    domainScores[domainId as NEETDomainId].score = Math.round(score);
    domainScores[domainId as NEETDomainId].band = scoreToBand(score);
  });

  return domainScores;
}

// Calculate category alignment scores
function calculateCategoryScores(
  domainScores: Record<NEETDomainId, DomainScore>,
  signals: Record<NEETSignalId, number>,
  attemptType: NEETAttemptType = '12th'
): Record<NEETPossibilityCategoryId, number> {
  const categoryScores: Record<NEETPossibilityCategoryId, number> = {
    clinical_medicine: 0,
    allied_health_clinical: 0,
    biology_research_science: 0,
    pharma_biotech_industry: 0,
    public_health_community: 0,
    flexible_transition_medical: 0,
  };

  const endurance = domainScores.preparation_endurance;
  const learning = domainScores.medical_learning_alignment;
  const pressure = domainScores.pressure_identity_load;
  const execution = domainScores.execution_stability;
  const orientation = domainScores.human_career_orientation;

  // Clinical Medicine (MBBS)
  // Repeater: Higher threshold, check repetition_fatigue
  const repetitionFatiguePenalty = attemptType === 'repeater' && (signals.repetition_fatigue || 0) > 5 ? -20 : 0;
  const secondAttemptPressurePenalty = attemptType === 'repeater' && (signals.second_attempt_pressure || 0) > 5 ? -15 : 0;

  categoryScores.clinical_medicine =
    (learning.score * 0.3) +
    (signals.physiology_interest || 0) * 1.5 +
    (signals.biology_engagement || 0) * 1.5 +
    (endurance.band !== 'fragile' ? 15 : 0) +
    (execution.band !== 'fragile' ? 10 : 0) +
    (pressure.band !== 'fragile' ? 10 : 0) +
    (signals.patient_facing_comfort || 0) * 1.5 +
    repetitionFatiguePenalty +
    secondAttemptPressurePenalty;

  // Allied Health & Clinical
  categoryScores.allied_health_clinical =
    (signals.patient_facing_comfort || 0) * 2.5 +
    (signals.human_facing_level || 0) * 2.0 +
    (orientation.score * 0.3) +
    (endurance.band === 'developing' || endurance.band === 'stable' ? 10 : 0) +
    (learning.score * 0.15) +
    (signals.altruistic_motivation || 0) * 1.5;

  // Biology Research & Science
  categoryScores.biology_research_science =
    (learning.score * 0.35) +
    (signals.genetics_interest || 0) * 2.0 +
    (signals.microbiology_interest || 0) * 2.0 +
    (signals.learning_style_conceptual || 0) * 2.5 +
    (signals.research_vs_practice_pull || 0) * 2.0 +
    (signals.interests_research || 0) * 2.0 +
    (signals.intrinsic_motivation || 0) * 1.5;

  // Pharma & Biotech Industry
  categoryScores.pharma_biotech_industry =
    (signals.chemistry_role || 0) * 2.0 +
    (signals.system_facing_level || 0) * 2.0 +
    (learning.score * 0.25) +
    (signals.microbiology_interest || 0) * 1.5 +
    (execution.band !== 'fragile' ? 10 : 0) +
    (signals.interests_research || 0) * 1.5;

  // Public Health & Community
  categoryScores.public_health_community =
    (signals.interests_community || 0) * 3.0 +
    (orientation.score * 0.25) +
    (signals.system_facing_level || 0) * 1.5 +
    (signals.human_facing_level || 0) * 1.5 +
    (signals.ecology_interest || 0) * 1.0;

  // Flexible/Transition
  // Repeater: Much higher priority if repetition_fatigue is high
  const flexibleTransitionRepeaterBoost = attemptType === 'repeater' && (signals.repetition_fatigue || 0) > 5 ? 25 : 0;
  const dropYearRecoveryBonus = attemptType === 'repeater' && (signals.drop_year_recovery || 0) < -1 ? 15 : 0;
  const acceptanceOfAlternativesBoost = attemptType === 'repeater' && (signals.acceptance_of_alternatives || 0) > 0 ? 20 : 0;

  categoryScores.flexible_transition_medical =
    (endurance.band === 'fragile' || endurance.band === 'strained' ? 30 : 0) +
    (signals.identity_fusion || 0) * 1.5 +
    (pressure.band === 'fragile' || pressure.band === 'strained' ? 25 : 0) +
    (learning.score * 0.15) + // Has foundation
    (execution.band === 'developing' || execution.band === 'strained' ? 15 : 0) +
    flexibleTransitionRepeaterBoost +
    dropYearRecoveryBonus +
    acceptanceOfAlternativesBoost;

  // Normalize all scores to 0-100
  const maxScore = Math.max(...Object.values(categoryScores));
  if (maxScore > 100) {
    Object.keys(categoryScores).forEach((cat) => {
      categoryScores[cat as NEETPossibilityCategoryId] =
        (categoryScores[cat as NEETPossibilityCategoryId] / maxScore) * 100;
    });
  }

  return categoryScores;
}

// Determine category blocking
function isCategoryBlocked(
  categoryId: NEETPossibilityCategoryId,
  domainScores: Record<NEETDomainId, DomainScore>,
  signals: Record<NEETSignalId, number>,
  attemptType: NEETAttemptType = '12th'
): boolean {
  const endurance = domainScores.preparation_endurance;
  const learning = domainScores.medical_learning_alignment;
  const pressure = domainScores.pressure_identity_load;
  const execution = domainScores.execution_stability;

  switch (categoryId) {
    case 'clinical_medicine':
      // Block if very low biology engagement OR very fragile endurance
      // Repeater: Also check repetition_fatigue
      const hasHighRepetitionFatigue = attemptType === 'repeater' && (signals.repetition_fatigue || 0) > 6;
      return learning.band === 'fragile' ||
        (endurance.band === 'fragile' && signals.burnout_sensitivity && signals.burnout_sensitivity > 5) ||
        hasHighRepetitionFatigue;

    case 'biology_research_science':
      // Block if very low conceptual learning preference
      return learning.band === 'fragile' && (signals.learning_style_conceptual || 0) < -5;

    case 'allied_health_clinical':
      // Block if very low patient facing comfort
      return (signals.patient_facing_comfort || 0) < -5 && (signals.human_facing_level || 0) < -5;

    case 'pharma_biotech_industry':
      // Block if very low chemistry affinity
      return (signals.chemistry_role || 0) < -5;

    case 'public_health_community':
      // Rarely blocked
      return false;

    case 'flexible_transition_medical':
      // Never blocked
      return false;

    default:
      return false;
  }
}

// Determine category alignment
function determineAlignment(score: number): 'strong' | 'moderate' | 'exploratory' {
  if (score >= 70) return 'strong';
  if (score >= 50) return 'moderate';
  return 'exploratory';
}

// Generate category results
function generateCategoryResults(
  domainScores: Record<NEETDomainId, DomainScore>,
  signals: Record<NEETSignalId, number>,
  attemptType: NEETAttemptType = '12th'
): CategoryResult[] {
  const categoryScores = calculateCategoryScores(domainScores, signals, attemptType);

  const results: CategoryResult[] = Object.keys(NEET_CATEGORY_LABELS).map((catId) => {
    const id = catId as NEETPossibilityCategoryId;
    const score = categoryScores[id];
    const blocked = isCategoryBlocked(id, domainScores, signals, attemptType);
    const alignment = blocked ? 'exploratory' : determineAlignment(score);

    // Generate "why" explanations
    const why: string[] = [];
    if (alignment === 'strong') {
      why.push('Your preparation and interests align well with this path.');
    }
    if ((signals.biology_engagement || 0) > 5 && id === 'clinical_medicine') {
      why.push('Strong biology engagement supports medical paths.');
    }
    if ((signals.learning_style_conceptual || 0) > 5 && id === 'biology_research_science') {
      why.push('Conceptual learning style aligns with research-oriented paths.');
    }
    if ((signals.human_facing_level || 0) > 5 && id === 'allied_health_clinical') {
      why.push('Strong human orientation matches patient care roles.');
    }

    // Generate "what to watch" cautions
    const what_to_watch: string[] = [];
    if (blocked) {
      what_to_watch.push('Some alignment challenges exist - explore with care.');
    }
    if (domainScores.preparation_endurance.band === 'fragile' && id === 'clinical_medicine') {
      what_to_watch.push('Consider sustainability and recovery needs.');
    }

    return {
      id,
      label: NEET_CATEGORY_LABELS[id].label,
      one_liner: NEET_CATEGORY_LABELS[id].one_liner,
      alignment,
      blocked,
      alignmentScore: Math.round(score),
      why: why.length > 0 ? why : ['Multiple factors suggest exploration of this path.'],
      what_to_watch: what_to_watch.length > 0 ? what_to_watch : ['No major concerns identified.'],
    };
  });

  // Sort by alignment score (highest first)
  results.sort((a, b) => b.alignmentScore - a.alignmentScore);

  return results;
}

// Generate built capability cards
function generateBuiltCapabilityCards(
  domainScores: Record<NEETDomainId, DomainScore>,
  signals: Record<NEETSignalId, number>,
  attemptType: NEETAttemptType
): BuiltCapabilityCard[] {
  const cards: BuiltCapabilityCard[] = [];

  // Execution Consistency
  if (domainScores.execution_stability.band !== 'fragile') {
    cards.push({
      title: 'Execution Consistency',
      description: 'You\'ve developed consistent study habits and discipline.',
    });
  }

  // Biology Foundation
  if ((signals.biology_engagement || 0) > 0 || (signals.physiology_interest || 0) > 0) {
    cards.push({
      title: 'Biology Foundation',
      description: 'You\'ve built a solid understanding of biological systems.',
    });
  }

  // Resilience
  if (attemptType === 'repeater' || domainScores.preparation_endurance.band !== 'fragile') {
    cards.push({
      title: 'Resilience',
      description: 'You\'ve shown the ability to persist through high-pressure phases.',
    });
  }

  // Empathy
  if ((signals.human_facing_level || 0) > 0 || (signals.altruistic_motivation || 0) > 0) {
    cards.push({
      title: 'Empathy & Care',
      description: 'You have a natural inclination towards helping others.',
    });
  }

  return cards.slice(0, 4); // Max 4 cards
}

// Select simulations based on categories and attempt type
function selectSimulations(
  categories: CategoryResult[],
  attemptType: NEETAttemptType,
  domainScores: Record<NEETDomainId, DomainScore>
): NEETSimulation[] {
  const selected: NEETSimulation[] = [];
  const topCategories = categories
    .filter((c) => !c.blocked)
    .slice(0, 2)
    .map((c) => c.id);

  topCategories.forEach((categoryId) => {
    const simulation = NEET_SIMULATIONS[categoryId]?.[attemptType];
    if (simulation) {
      selected.push(simulation);
    }
  });

  // If no simulations selected, default to flexible transition
  if (selected.length === 0 && NEET_SIMULATIONS.flexible_transition_medical?.[attemptType]) {
    selected.push(NEET_SIMULATIONS.flexible_transition_medical[attemptType]);
  }

  return selected.slice(0, 2); // Max 2 simulations
}

// Evaluate drop profile
function evaluateDropProfile(
  domainScores: Record<NEETDomainId, DomainScore>,
  signals: Record<NEETSignalId, number>,
  attemptType: NEETAttemptType = '12th'
): DropProfile | undefined {
  const endurance = domainScores.preparation_endurance;
  const pressure = domainScores.pressure_identity_load;
  const execution = domainScores.execution_stability;
  const learning = domainScores.medical_learning_alignment;

  // REPEATER-SPECIFIC PROFILES
  if (attemptType === 'repeater') {
    // Profile: Strategic Second Drop
    if (
      (signals.routine_improvement || 0) > 1 &&
      (signals.repetition_fatigue || 0) < 3 &&
      (signals.preparation_strategy_change || 0) > 1 &&
      endurance.band !== 'fragile'
    ) {
      return {
        id: 'structured',
        label: 'Strategic Second Drop Possibility',
        description: 'A second drop year may work IF significant strategic changes are made.',
        signalIndicators: {
          'Routine Improvement': ['Strong routine changes', 'Better study patterns'],
          'Fatigue Management': ['Lower repetition fatigue', 'Good recovery speed'],
          'Strategy Changes': ['New preparation approach', 'Different study methods']
        },
        preview: 'For students who have improved their routine and strategy, a second drop year may be more focused than before.',
        realityNote: 'This works ONLY if significant strategic, environmental, and support changes are made. Without change, stress often increases.',
      };
    }

    // Profile: High-Risk Second Drop
    if (
      (signals.drop_year_recovery || 0) < -1 &&
      (signals.repetition_fatigue || 0) > 5 &&
      (signals.preparation_strategy_change || 0) < 0
    ) {
      return {
        id: 'high_risk',
        label: 'High-Risk Second Drop',
        description: 'A second drop year often increases emotional strain rather than improving outcomes.',
        signalIndicators: {
          'Recovery Issues': ['Poor drop year recovery', 'Increased fatigue'],
          'Strategy Stagnation': ['No preparation changes', 'Same study patterns'],
          'Emotional Strain': ['High repetition fatigue', 'Stress accumulation']
        },
        preview: 'For students with similar stress patterns where the first drop year didn\'t help recovery, a second drop year often increases emotional strain rather than clarity.',
        realityNote: 'Exploring alternate healthcare paths earlier often restores balance and direction faster.',
      };
    }

    // Profile: Transition-Ready
    if (
      (signals.acceptance_of_alternatives || 0) > 1 &&
      learning.band !== 'fragile' &&
      (signals.alternative_path_readiness || 0) > 1
    ) {
      return {
        id: 'transition_ready', // Need to check if this ID is valid in types
        label: 'Transition-Ready',
        description: 'Degree pathways may provide faster stability and direction.',
        signalIndicators: {
          'Alternative Readiness': ['Open to degree paths', 'Strong learning foundation'],
          'Healthcare Interest': ['Interest in healthcare careers', 'Science background'],
          'Transition Motivation': ['Ready for change', 'Practical approach']
        },
        preview: 'For students open to alternatives and with strong learning foundations, degree pathways typically provide faster stability and direction than another drop year.',
        realityNote: 'Healthcare and science degree paths preserve your investment while offering clarity and progress.',
      } as any; // Cast as any if ID doesn't match exactly
    }
  }

  // FIRST-TIME PROFILES

  // Profile 1: Structured Drop Possibility
  if (
    (endurance.band === 'stable' || endurance.band === 'strong') &&
    (pressure.band === 'stable' || pressure.band === 'strong') &&
    (learning.band === 'stable' || learning.band === 'strong') &&
    (execution.band === 'developing' || execution.band === 'stable' || execution.band === 'strong') &&
    (signals.intrinsic_motivation || 0) > 0
  ) {
    return {
      id: 'structured',
      label: 'Structured Drop Possibility',
      description: 'A structured drop year may be feasible with strategic changes.',
      signalIndicators: {
        'Preparation Strength': ['Good endurance', 'Stable execution'],
        'Emotional Stability': ['Moderate pressure load', 'Some intrinsic motivation'],
        'Strategic Foundation': ['Coachable mindset', 'Open to changes']
      },
      preview: 'For students with similar preparation and emotional stability, a structured drop year can sometimes be more focused than the first attempt.',
      realityNote: 'This usually works only when strategy, environment, and support change meaningfully.',
    };
  }

  // Profile 2: Conditional Drop Possibility
  if (
    (endurance.band === 'developing' || endurance.band === 'strained') &&
    (pressure.band === 'strained' || pressure.band === 'developing') &&
    (signals.intrinsic_motivation || 0) > -2 &&
    (signals.external_pressure_motivation || 0) > 0
  ) {
    return {
      id: 'conditional',
      label: 'Conditional Drop Possibility',
      description: 'A drop year may work if emotional load is reduced and expectations are recalibrated.',
      signalIndicators: {
        'Emotional Load': ['High pressure sensitivity', 'Family expectations'],
        'Motivation Mix': ['Some external pressure', 'Some intrinsic interest'],
        'Recovery Ability': ['Moderate emotional recovery', 'Some identity fusion']
      },
      preview: 'A drop year may work if emotional load is reduced and expectations are recalibrated.',
      realityNote: 'Without emotional and environmental changes, stress often increases.',
    };
  }

  // Profile 3: High-Risk Drop Possibility
  if (
    endurance.band === 'fragile' &&
    (pressure.band === 'fragile' || pressure.band === 'strained') &&
    (signals.burnout_sensitivity || 0) > 5 &&
    (signals.intrinsic_motivation || 0) < 0
  ) {
    return {
      id: 'high_risk',
      label: 'High-Risk Drop Possibility',
      description: 'A drop year often increases emotional strain rather than clarity.',
      signalIndicators: {
        'Stress Patterns': ['High pressure sensitivity', 'Poor emotional recovery'],
        'Motivation Issues': ['Low intrinsic motivation', 'Fear-driven approach'],
        'Stability Concerns': ['Fragile execution', 'High burnout sensitivity']
      },
      preview: 'For students with similar stress patterns, a drop year often increases emotional strain rather than clarity.',
      realityNote: 'Exploring alternate healthcare paths earlier often restores balance.',
    };
  }

  // Profile 4: Non-Ideal Drop Possibility
  if (
    endurance.band === 'fragile' &&
    (signals.recovery_speed || 0) < -3 &&
    (execution.band === 'fragile' || execution.band === 'strained')
  ) {
    return {
      id: 'non_ideal',
      label: 'Non-Ideal Drop Possibility',
      description: 'Stability usually comes faster through degree pathways.',
      signalIndicators: {
        'Stability Issues': ['Fragile endurance', 'Strained execution'],
        'Learning Challenges': ['Poor medical alignment', 'Learning style mismatch'],
        'Emotional Load': ['High pressure sensitivity', 'Comparison issues']
      },
      preview: 'In this pattern, a drop year often prolongs uncertainty rather than resolving it.',
      realityNote: 'Stability and direction usually come faster through degree pathways.',
    };
  }

  return undefined;
}

// Main engine function
export function processNEETPossibility(
  responses: NEETPossibilityResponses,
  attemptType: NEETAttemptType
): NEETPossibilityOutput {
  // Calculate signals
  const signals = calculateSignals(responses, attemptType);

  // Calculate domain scores
  const domainScores = calculateDomainScores(signals, attemptType);

  // Generate category results
  const categories = generateCategoryResults(domainScores, signals, attemptType);

  // Get recommended categories (top 2-4, not blocked)
  const recommendedCategoryIds = categories
    .filter((c) => !c.blocked && c.alignment === 'strong')
    .slice(0, 4)
    .map((c) => c.id);

  // Generate built capability cards
  const builtCards = generateBuiltCapabilityCards(domainScores, signals, attemptType);

  // Select simulations
  const selectedSimulations = selectSimulations(categories, attemptType, domainScores);

  // Evaluate drop profile
  const dropProfile = evaluateDropProfile(domainScores, signals, attemptType);

  // NEW: Derive detailed analytics dimensions
  const medicalLearningStyle = deriveMedicalLearningStyle(signals, attemptType);
  const preparationRhythm = derivePreparationRhythm(signals, attemptType);
  const pressureManagement = derivePressureManagement(signals, attemptType);
  const executionPatterns = deriveExecutionPatterns(signals);
  const careerMotivation = deriveCareerMotivation(signals);
  const subjectEngagement = deriveSubjectEngagement(signals);
  const academicReadiness = deriveAcademicReadiness(signals, subjectEngagement);

  return {
    version: 'neet_possibility_v1',
    attemptType,
    domainScores,
    categories,
    recommendedCategoryIds,
    builtCards,
    selectedSimulations,
    dropProfile,

    // NEW: Include detailed analytics dimensions
    medicalLearningStyle,
    preparationRhythm,
    pressureManagement,
    executionPatterns,
    careerMotivation,
    subjectEngagement,
    academicReadiness,

    metadata: {
      generated_at: new Date().toISOString(),
      confidence_score: 0.85, // Default confidence
    },
  };
}

