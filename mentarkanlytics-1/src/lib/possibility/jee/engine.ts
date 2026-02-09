/**
 * MENTARK — JEE POSSIBILITY LAYER (ENGINE)
 *
 * Deterministic logic:
 * - Calculate signals from responses
 * - Normalize to 0-100 per domain
 * - Map domains to bands
 * - Select categories based on domain scores
 * - Evaluate drop profiles
 */

import {
  JEEPossibilityResponses,
  JEEDomainId,
  JEEDomainBand,
  DomainScore,
  JEEPossibilityCategoryId,
  CategoryResult,
  JEESignalId,
  JEEAttemptType,
  BuiltCapabilityCard,
  JEESimulation,
  DropProfile,
  JEEPossibilityOutput,
} from './types';
import { jeePossibilityQuestionsRepeater } from './questions-repeater';
import { jeePossibilityQuestions12th } from './questions-12th';
import { JEE_CATEGORY_LABELS, JEE_SIMULATIONS } from './content';
import {
  deriveEngineeringLearningStyle,
  derivePreparationRhythm,
  derivePressureManagement,
  deriveExecutionPatterns,
  deriveCareerMotivation,
  deriveSubjectEngagement,
  deriveAcademicReadiness,
} from './analytics-mapping';


// Signal to Domain mapping
const SIGNAL_TO_DOMAIN: Record<JEESignalId, JEEDomainId> = {
  // Domain A: Preparation Endurance
  study_duration_tolerance: 'preparation_endurance',
  fatigue_accumulation: 'preparation_endurance',
  recovery_speed: 'preparation_endurance',
  burnout_sensitivity: 'preparation_endurance',
  long_term_stamina: 'preparation_endurance',
  endurance_base: 'preparation_endurance',

  // Domain B: Engineering Learning Alignment
  physics_engagement: 'engineering_learning_alignment',
  chemistry_engagement: 'engineering_learning_alignment',
  mathematics_engagement: 'engineering_learning_alignment',
  concept_vs_problem_solving: 'engineering_learning_alignment',
  theoretical_vs_applied_preference: 'engineering_learning_alignment',
  problem_solving_pattern: 'engineering_learning_alignment',
  learning_style_visual: 'engineering_learning_alignment',
  learning_style_conceptual: 'engineering_learning_alignment',
  pcm_balance: 'engineering_learning_alignment',
  innovation_interest: 'engineering_learning_alignment',
  systems_thinking: 'engineering_learning_alignment',

  // Domain C: Pressure & Identity Load
  family_expectation_load: 'pressure_identity_load',
  comparison_sensitivity: 'pressure_identity_load',
  fear_driven_motivation: 'pressure_identity_load',
  emotional_recovery: 'pressure_identity_load',
  identity_fusion: 'pressure_identity_load',
  pressure_tolerance: 'pressure_identity_load',
  pressure_sensitivity: 'pressure_identity_load',
  intrinsic_motivation: 'pressure_identity_load',
  external_pressure_motivation: 'pressure_identity_load',

  // Domain D: Execution Stability
  routine_reliability: 'execution_stability',
  self_driven_capacity: 'execution_stability',
  adaptability: 'execution_stability',
  consistency_under_stress: 'execution_stability',
  distraction_control: 'execution_stability',
  execution_base: 'execution_stability',

  // Domain E: Career & Technical Orientation
  hands_on_preference: 'career_technical_orientation',
  research_academic_preference: 'career_technical_orientation',
  industry_orientation: 'career_technical_orientation',
  entrepreneurship_interest: 'career_technical_orientation',
  technical_depth_preference: 'career_technical_orientation',
  practical_application_interest: 'career_technical_orientation',
  teaching_helping_inclination: 'career_technical_orientation',
  innovation_building_preference: 'career_technical_orientation',

  // Repeater-specific signals (Domain A)
  repetition_fatigue: 'preparation_endurance',
  comparison_with_first_attempt: 'preparation_endurance',
  drop_year_recovery: 'preparation_endurance',

  // Repeater-specific signals (Domain B)
  preparation_strategy_change: 'engineering_learning_alignment',
  learning_depth_progression: 'engineering_learning_alignment',
  subject_mastery_growth: 'engineering_learning_alignment',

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
  alternative_path_readiness: 'career_technical_orientation',
};

// Domain bands: 0-25 fragile, 26-45 strained, 46-65 developing, 66-85 stable, 86-100 strong
function scoreToBand(score: number): JEEDomainBand {
  if (score <= 25) return 'fragile';
  if (score <= 45) return 'strained';
  if (score <= 65) return 'developing';
  if (score <= 85) return 'stable';
  return 'strong';
}

// Calculate raw signal scores from responses
export function calculateSignals(
  responses: JEEPossibilityResponses,
  attemptType: JEEAttemptType = 'first_time'
): Record<JEESignalId, number> {
  const signals: Record<string, number> = {};

  // Initialize all signals to 0
  Object.keys(SIGNAL_TO_DOMAIN).forEach((signal) => {
    signals[signal] = 0;
  });

  // Use appropriate question set based on attempt type
  // Default to 12th for first_time attempts (as 12th is the enhanced version for first-time takers)
  let questions;
  if (attemptType === 'repeater') {
    questions = jeePossibilityQuestionsRepeater;
  } else {
    // Default to 12th (enhanced version) for '12th' or 'first_time'
    questions = jeePossibilityQuestions12th;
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

  return signals as Record<JEESignalId, number>;
}

// Normalize signals to domain scores (0-100)
export function calculateDomainScores(
  signals: Record<JEESignalId, number>,
  attemptType: JEEAttemptType = 'first_time'
): Record<JEEDomainId, DomainScore> {
  const domainScores: Record<JEEDomainId, DomainScore> = {
    preparation_endurance: {
      domainId: 'preparation_endurance',
      score: 0,
      band: 'fragile',
      signals: {},
    },
    engineering_learning_alignment: {
      domainId: 'engineering_learning_alignment',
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
    career_technical_orientation: {
      domainId: 'career_technical_orientation',
      score: 0,
      band: 'fragile',
      signals: {},
    },
  };

  // Group signals by domain
  const domainSignalGroups: Record<JEEDomainId, Record<string, number>> = {
    preparation_endurance: {},
    engineering_learning_alignment: {},
    pressure_identity_load: {},
    execution_stability: {},
    career_technical_orientation: {},
  };

  Object.entries(signals).forEach(([signal, value]) => {
    const domain = SIGNAL_TO_DOMAIN[signal as JEESignalId];
    if (domain) {
      domainSignalGroups[domain][signal] = value;
      domainScores[domain].signals[signal as JEESignalId] = value;
    }
  });

  // Calculate domain scores (normalize to 0-100)
  Object.entries(domainSignalGroups).forEach(([domainId, domainSignals]) => {
    const signalValues = Object.values(domainSignals);
    if (signalValues.length === 0) {
      domainScores[domainId as JEEDomainId].score = 50; // Default neutral
      domainScores[domainId as JEEDomainId].band = scoreToBand(50);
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

    domainScores[domainId as JEEDomainId].score = Math.round(score);
    domainScores[domainId as JEEDomainId].band = scoreToBand(score);
  });

  return domainScores;
}

// Calculate category alignment scores
function calculateCategoryScores(
  domainScores: Record<JEEDomainId, DomainScore>,
  signals: Record<JEESignalId, number>,
  attemptType: JEEAttemptType = 'first_time'
): Record<JEEPossibilityCategoryId, number> {
  const categoryScores: Record<JEEPossibilityCategoryId, number> = {
    core_engineering_tech: 0,
    applied_sciences_academics: 0,
    industry_practical: 0,
    computing_digital_first: 0,
    govt_technical_services: 0,
    flexible_transition: 0,
  };

  const endurance = domainScores.preparation_endurance;
  const learning = domainScores.engineering_learning_alignment;
  const pressure = domainScores.pressure_identity_load;
  const execution = domainScores.execution_stability;
  const orientation = domainScores.career_technical_orientation;

  // Core Engineering & Tech
  // Repeater: Higher threshold, check repetition_fatigue
  const repetitionFatiguePenalty = attemptType === 'repeater' && (signals.repetition_fatigue || 0) > 5 ? -20 : 0;
  const secondAttemptPressurePenalty = attemptType === 'repeater' && (signals.second_attempt_pressure || 0) > 5 ? -15 : 0;

  categoryScores.core_engineering_tech =
    (learning.score * 0.3) +
    (signals.physics_engagement || 0) * 1.5 +
    (signals.mathematics_engagement || 0) * 1.5 +
    (signals.chemistry_engagement || 0) * 1.0 +
    (endurance.band !== 'fragile' ? 15 : 0) +
    (execution.band !== 'fragile' ? 10 : 0) +
    (pressure.band !== 'fragile' ? 10 : 0) +
    (signals.technical_depth_preference || 0) * 1.5 +
    repetitionFatiguePenalty +
    secondAttemptPressurePenalty;

  // Applied Sciences & Academic
  categoryScores.applied_sciences_academics =
    (learning.score * 0.35) +
    (signals.concept_vs_problem_solving || 0) * 2.5 +
    (signals.learning_style_conceptual || 0) * 2.0 +
    (signals.research_academic_preference || 0) * 2.0 +
    (signals.theoretical_vs_applied_preference || 0) * 1.5 +
    (orientation.score * 0.2) +
    (signals.intrinsic_motivation || 0) * 1.5;

  // Industry Practical
  // Repeater: Higher priority if acceptance_of_alternatives is high
  const industryRepeaterBoost = attemptType === 'repeater' && (signals.acceptance_of_alternatives || 0) > 0 ? 15 : 0;

  categoryScores.industry_practical =
    (signals.practical_application_interest || 0) * 2.5 +
    (signals.hands_on_preference || 0) * 2.0 +
    (signals.industry_orientation || 0) * 2.0 +
    (execution.band !== 'fragile' ? 15 : 0) +
    (endurance.band === 'developing' || endurance.band === 'stable' ? 15 : 0) +
    (learning.score * 0.15) +
    industryRepeaterBoost;

  // Computing & Digital-First
  categoryScores.computing_digital_first =
    (signals.systems_thinking || 0) * 2.5 +
    (signals.innovation_interest || 0) * 2.0 +
    (signals.problem_solving_pattern || 0) * 1.5 +
    (learning.score * 0.25) +
    (signals.mathematics_engagement || 0) * 1.5 +
    (signals.innovation_building_preference || 0) * 2.0 +
    (execution.band !== 'fragile' ? 10 : 0);

  // Government & Technical Services
  categoryScores.govt_technical_services =
    (signals.industry_orientation || 0) * 1.5 +
    (pressure.band !== 'fragile' ? 15 : 0) +
    (execution.band !== 'fragile' ? 15 : 0) +
    (learning.score * 0.2) +
    (signals.technical_depth_preference || 0) * 1.0 +
    (signals.teaching_helping_inclination || 0) * 1.0;

  // Flexible/Transition
  // Repeater: Much higher priority if repetition_fatigue is high
  const flexibleTransitionRepeaterBoost = attemptType === 'repeater' && (signals.repetition_fatigue || 0) > 5 ? 25 : 0;
  const dropYearRecoveryBonus = attemptType === 'repeater' && (signals.drop_year_recovery || 0) < -1 ? 15 : 0;
  const acceptanceOfAlternativesBoost = attemptType === 'repeater' && (signals.acceptance_of_alternatives || 0) > 0 ? 20 : 0;

  categoryScores.flexible_transition =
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
      categoryScores[cat as JEEPossibilityCategoryId] =
        (categoryScores[cat as JEEPossibilityCategoryId] / maxScore) * 100;
    });
  }

  return categoryScores;
}

// Determine category blocking
function isCategoryBlocked(
  categoryId: JEEPossibilityCategoryId,
  domainScores: Record<JEEDomainId, DomainScore>,
  signals: Record<JEESignalId, number>,
  attemptType: JEEAttemptType = 'first_time'
): boolean {
  const endurance = domainScores.preparation_endurance;
  const learning = domainScores.engineering_learning_alignment;
  const pressure = domainScores.pressure_identity_load;
  const execution = domainScores.execution_stability;

  switch (categoryId) {
    case 'core_engineering_tech':
      // Block if very low PCM engagement OR very fragile endurance
      // Repeater: Also check repetition_fatigue
      const hasHighRepetitionFatigue = attemptType === 'repeater' && (signals.repetition_fatigue || 0) > 6;
      return learning.band === 'fragile' ||
        (endurance.band === 'fragile' && signals.burnout_sensitivity && signals.burnout_sensitivity > 5) ||
        hasHighRepetitionFatigue;

    case 'applied_sciences_academics':
      // Block if very low conceptual learning preference
      return learning.band === 'fragile' && (signals.learning_style_conceptual || 0) < -5;

    case 'industry_practical':
      // Block if very low hands-on preference
      return (signals.hands_on_preference || 0) < -5 && (signals.practical_application_interest || 0) < -5;

    case 'computing_digital_first':
      // Block if very low systems thinking
      return (signals.systems_thinking || 0) < -5 && (signals.innovation_interest || 0) < -5;

    case 'govt_technical_services':
      // Rarely blocked
      return false;

    case 'flexible_transition':
      // Never blocked - it's for everyone who needs it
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
  domainScores: Record<JEEDomainId, DomainScore>,
  signals: Record<JEESignalId, number>,
  attemptType: JEEAttemptType = 'first_time'
): CategoryResult[] {
  const categoryScores = calculateCategoryScores(domainScores, signals, attemptType);

  const results: CategoryResult[] = Object.keys(JEE_CATEGORY_LABELS).map((catId) => {
    const id = catId as JEEPossibilityCategoryId;
    const score = categoryScores[id];
    const blocked = isCategoryBlocked(id, domainScores, signals, attemptType);
    const alignment = blocked ? 'exploratory' : determineAlignment(score);

    // Generate "why" explanations
    const why: string[] = [];
    if (alignment === 'strong') {
      why.push('Your preparation and interests align well with this path.');
    }
    if ((signals.physics_engagement || 0) > 5 && id === 'core_engineering_tech') {
      why.push('Strong PCM engagement supports engineering paths.');
    }
    if ((signals.learning_style_conceptual || 0) > 5 && id === 'applied_sciences_academics') {
      why.push('Conceptual learning style aligns with research-oriented paths.');
    }
    if ((signals.hands_on_preference || 0) > 5 && (id === 'industry_practical' || id === 'computing_digital_first')) {
      why.push('Hands-on preference matches practical application paths.');
    }

    // Generate "what to watch" cautions
    const what_to_watch: string[] = [];
    if (blocked) {
      what_to_watch.push('Some alignment challenges exist - explore with care.');
    }
    if (domainScores.preparation_endurance.band === 'fragile' && id === 'core_engineering_tech') {
      what_to_watch.push('Consider sustainability and recovery needs.');
    }

    return {
      id,
      label: JEE_CATEGORY_LABELS[id].label,
      one_liner: JEE_CATEGORY_LABELS[id].one_liner,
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
  domainScores: Record<JEEDomainId, DomainScore>,
  signals: Record<JEESignalId, number>,
  attemptType: JEEAttemptType
): BuiltCapabilityCard[] {
  const cards: BuiltCapabilityCard[] = [];

  // Problem-Solving Discipline
  if (domainScores.execution_stability.band !== 'fragile') {
    cards.push({
      title: 'Problem-Solving Discipline',
      description: 'You\'ve developed consistent problem-solving habits and analytical thinking.',
    });
  }

  // PCM Foundation
  if ((signals.physics_engagement || 0) > 0 || (signals.chemistry_engagement || 0) > 0 || (signals.mathematics_engagement || 0) > 0) {
    cards.push({
      title: 'PCM Foundation',
      description: 'You\'ve built a solid foundation in Physics, Chemistry, and Mathematics.',
    });
  }

  // Exam Exposure
  cards.push({
    title: attemptType === 'repeater' ? 'Extended Exam Exposure' : 'Exam Exposure',
    description: attemptType === 'repeater'
      ? 'You\'ve experienced multiple high-stakes testing cycles and understand exam dynamics deeply.'
      : 'You\'ve experienced high-stakes testing and understand exam dynamics.',
  });

  // Technical Thinking
  if ((signals.concept_vs_problem_solving || 0) > 0 || (signals.systems_thinking || 0) > 0) {
    cards.push({
      title: 'Technical Thinking',
      description: 'You\'ve developed analytical and systems thinking capabilities.',
    });
  }

  return cards.slice(0, 4); // Max 4 cards
}

// Select simulations based on categories and attempt type
function selectSimulations(
  categories: CategoryResult[],
  attemptType: JEEAttemptType,
  domainScores: Record<JEEDomainId, DomainScore>
): JEESimulation[] {
  const selected: JEESimulation[] = [];
  const topCategories = categories
    .filter((c) => !c.blocked)
    .slice(0, 2)
    .map((c) => c.id);

  topCategories.forEach((categoryId) => {
    const simulation = JEE_SIMULATIONS[categoryId]?.[attemptType];
    if (simulation) {
      selected.push(simulation);
    }
  });

  // If no simulations selected, default to flexible transition
  if (selected.length === 0 && JEE_SIMULATIONS.flexible_transition?.[attemptType]) {
    selected.push(JEE_SIMULATIONS.flexible_transition[attemptType]);
  }

  return selected.slice(0, 2); // Max 2 simulations
}

// Evaluate drop profile
function evaluateDropProfile(
  domainScores: Record<JEEDomainId, DomainScore>,
  signals: Record<JEESignalId, number>,
  attemptType: JEEAttemptType = 'first_time'
): DropProfile | undefined {
  const endurance = domainScores.preparation_endurance;
  const pressure = domainScores.pressure_identity_load;
  const execution = domainScores.execution_stability;
  const learning = domainScores.engineering_learning_alignment;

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
        preview: 'For students who have improved their routine and strategy, a second drop year may be more focused than before.',
        realityNote: 'This works ONLY if significant strategic, environmental, and support changes are made. Without change, stress often increases.',
        signalIndicators: {},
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
        preview: 'For students with similar stress patterns where the first drop year didn\'t help recovery, a second drop year often increases emotional strain rather than clarity.',
        realityNote: 'Exploring alternate engineering or technical paths earlier often restores balance and direction faster.',
        signalIndicators: {},
      };
    }

    // Profile: Transition-Ready
    if (
      (signals.acceptance_of_alternatives || 0) > 1 &&
      learning.band !== 'fragile' &&
      (signals.alternative_path_readiness || 0) > 1
    ) {
      return {
        id: 'transition_ready',
        label: 'Transition-Ready',
        description: 'Degree pathways may provide faster stability and direction.',
        preview: 'For students open to alternatives and with strong learning foundations, degree pathways typically provide faster stability and direction than another drop year.',
        realityNote: 'Engineering and technical degree paths preserve your investment while offering clarity and progress.',
      };
    }

    // Profile: Determined Repeater
    if (
      (signals.repetition_fatigue || 0) < 2 &&
      (signals.repeater_identity_stigma || 0) < 2 &&
      (signals.intrinsic_motivation || 0) > 2 &&
      endurance.band !== 'fragile'
    ) {
      return {
        id: 'determined',
        label: 'Determined Repeater',
        description: 'Continued preparation is sustainable, but have a clear backup plan.',
        preview: 'Your energy and motivation remain strong. Continued preparation is sustainable, but having a clear backup plan reduces pressure.',
        realityNote: 'Maintain this approach while also exploring alternative paths as safety nets. This reduces all-or-nothing pressure.',
      };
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
      preview: 'For students with similar preparation and emotional stability, a structured drop year can sometimes be more focused than the first attempt.',
      realityNote: 'This usually works only when strategy, environment, and support change meaningfully.',
      signalIndicators: {},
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
      preview: 'A drop year may work if emotional load is reduced and expectations are recalibrated.',
      realityNote: 'Without emotional and environmental changes, stress often increases.',
      signalIndicators: {},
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
      preview: 'For students with similar stress patterns, a drop year often increases emotional strain rather than clarity.',
      realityNote: 'Exploring alternate engineering or technical paths earlier often restores balance.',
      signalIndicators: {},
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
      preview: 'In this pattern, a drop year often prolongs uncertainty rather than resolving it.',
      realityNote: 'Stability and direction usually come faster through degree pathways.',
      signalIndicators: {},
    };
  }

  return undefined;
}

// Main engine function
export function processJEEPossibility(
  responses: JEEPossibilityResponses,
  attemptType: JEEAttemptType
): JEEPossibilityOutput {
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
  const engineeringLearningStyle = deriveEngineeringLearningStyle(signals, attemptType);
  const preparationRhythm = derivePreparationRhythm(signals, attemptType);
  const pressureManagement = derivePressureManagement(signals, attemptType);
  const executionPatterns = deriveExecutionPatterns(signals);
  const careerMotivation = deriveCareerMotivation(signals);
  const subjectEngagement = deriveSubjectEngagement(signals);
  const academicReadiness = deriveAcademicReadiness(signals, subjectEngagement);

  return {
    version: 'jee_possibility_v2',
    attemptType,
    signals,
    domainScores,
    categories,
    recommendedCategoryIds,
    builtCards,
    selectedSimulations,
    dropProfile,

    // NEW: Include detailed analytics dimensions
    engineeringLearningStyle,
    preparationRhythm,
    pressureManagement,
    executionPatterns,
    careerMotivation,
    subjectEngagement,
    academicReadiness,

    metadata: {
      generated_at: new Date().toISOString(),
    },
  };
}


