/**
 * B.PHARM YEAR 1 ANALYTICS ENGINE
 * 
 * Computes Year 1 orientation & reality check analytics for B.Pharm students.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Output: 6 Insight Cards + Career Clusters Preview + 1 Stimulation
 * 
 * Year 1 Psychology: "Orientation & Reality Check"
 * Focus: Normalize confusion, build awareness, gentle orientation
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

// Year 1 signals interface - using Record for flexibility with 80+ signals
export interface BPharmY1Signals {
  [key: string]: number | undefined;
}

export interface InsightCard {
  card_id: string;
  score: number; // 0-1 normalized
  band: 'low' | 'moderate' | 'high';
  description: string; // Pattern-based description
}

export interface OrientationStimulation {
  stimulation_id: 'adjustment_phase' | 'exploration_phase' | 'foundation_building_phase' | 'uncertain_but_capable_phase';
  stimulation_name: string;
  selected: boolean;
  slide1: string; // What This Phase Often Feels Like
  slide2: string; // What Usually Starts Forming
}

export interface BPharmY1Analytics {
  insight_cards: InsightCard[];
  stimulation: OrientationStimulation;
  selected_stimulation: OrientationStimulation | null;
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function normalizeSignal(rawScore: number, min: number = -10, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

function scoreToBand(score: number): 'low' | 'moderate' | 'high' {
  if (score < 0.33) return 'low';
  if (score < 0.67) return 'moderate';
  return 'high';
}

function getSignalValue(signals: BPharmY1Signals, key: string): number {
  return signals[key] || 0;
}

// =====================================================
// INSIGHT CARD COMPUTATIONS
// =====================================================

/**
 * Insight Card 1: How You're Settling Into College
 * Combines: Adjustment & Emotional State + Degree Relationship
 */
function computeAdjustmentSettlement(signals: BPharmY1Signals): InsightCard {
  const adjustmentScore = (
    getSignalValue(signals, 'bpharm_y1_adjustment_comfort_high') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_adjustment_comfort_medium') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_routine_stability_high') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_transition_adaptability_high') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_transition_adaptability_medium') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_degree_relationship_interesting') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_identity_comfort_proud') * 0.1 +
    (1 - getSignalValue(signals, 'bpharm_y1_emotional_load_high') -
     getSignalValue(signals, 'bpharm_y1_adjustment_comfort_low')) / 2 * 0.05
  );
  
  const band = scoreToBand(adjustmentScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re settling into college rhythms comfortably — this is a positive foundation.';
  } else if (band === 'moderate') {
    description = 'You\'re still adjusting to college life — this is completely normal at this stage.';
  } else {
    description = 'Adjustment takes time, and you\'re still finding your footing — this is expected in the first year.';
  }
  
  return {
    card_id: 'adjustment_settlement',
    score: adjustmentScore,
    band,
    description,
  };
}

/**
 * Insight Card 2: How You Learn Best
 * Combines: Learning & Thinking Style
 */
function computeLearningStyle(signals: BPharmY1Signals): InsightCard {
  const learningScore = (
    getSignalValue(signals, 'bpharm_y1_learning_style_visual') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_learning_style_practical') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_learning_style_theoretical') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_learning_style_explanatory') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_comprehension_style_example') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_comprehension_style_practical') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_theory_tolerance_high') * 0.05 +
    (1 - getSignalValue(signals, 'bpharm_y1_theory_tolerance_low')) * 0.05
  );
  
  const band = scoreToBand(learningScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You understand concepts better when learning feels concrete and connected to real examples.';
  } else if (band === 'moderate') {
    description = 'Your learning style is still developing, with preferences emerging across different approaches.';
  } else {
    description = 'You\'re discovering how your mind prefers to work — this awareness will help you study more effectively.';
  }
  
  return {
    card_id: 'learning_style',
    score: learningScore,
    band,
    description,
  };
}

/**
 * Insight Card 3: What Currently Holds Your Interest
 * Combines: Subject Curiosity + Interests & Identity
 */
function computeInterestPattern(signals: BPharmY1Signals): InsightCard {
  const interestScore = (
    (getSignalValue(signals, 'bpharm_y1_subject_interest_pharmacology_early') +
     getSignalValue(signals, 'bpharm_y1_subject_interest_pharmaceutics_early') +
     getSignalValue(signals, 'bpharm_y1_subject_interest_chemistry_early') +
     getSignalValue(signals, 'bpharm_y1_subject_interest_pharmacognosy_early')) / 4 * 0.3 +
    getSignalValue(signals, 'bpharm_y1_creative_energy_high') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_physical_energy_high') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_intellectual_curiosity_high') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_helping_orientation_high') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_academic_energy_high') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_subject_exploration_open') * 0.05
  );
  
  const band = scoreToBand(interestScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re discovering which subjects and activities naturally energize you — this awareness is valuable.';
  } else if (band === 'moderate') {
    description = 'Your interests are still forming, with some areas beginning to stand out.';
  } else {
    description = 'You\'re still exploring and discovering what holds your attention — this is normal in the first year.';
  }
  
  return {
    card_id: 'interest_pattern',
    score: interestScore,
    band,
    description,
  };
}

/**
 * Insight Card 4: Your Comfort with Hands-On Work
 * Combines: Lab & Execution Orientation
 */
function computeLabComfort(signals: BPharmY1Signals): InsightCard {
  const labScore = (
    getSignalValue(signals, 'bpharm_y1_lab_comfort_level_high') * 0.3 +
    getSignalValue(signals, 'bpharm_y1_lab_comfort_level_medium') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_execution_style_formulation') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_execution_style_analysis') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_pressure_response_lab_calm') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_execution_style_understanding') * 0.1 -
    getSignalValue(signals, 'bpharm_y1_lab_engagement_minimal') * 0.1
  );
  
  const normalizedScore = Math.max(0, Math.min(1, labScore));
  const band = scoreToBand(normalizedScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re gradually getting comfortable with structured, hands-on tasks — this is a positive indicator.';
  } else if (band === 'moderate') {
    description = 'You\'re still adjusting to lab environments — this is common in Year 1.';
  } else {
    description = 'Practical work may feel challenging now, but comfort often grows with repetition and exposure.';
  }
  
  return {
    card_id: 'lab_comfort',
    score: normalizedScore,
    band,
    description,
  };
}

/**
 * Insight Card 5: How You Work With Others
 * Combines: Social & Confidence Dynamics
 */
function computeSocialDynamics(signals: BPharmY1Signals): InsightCard {
  const socialScore = (
    getSignalValue(signals, 'bpharm_y1_teamwork_orientation_energizing') * 0.25 +
    getSignalValue(signals, 'bpharm_y1_teamwork_orientation_fine') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_communication_comfort_enjoy') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_social_comfort_college_high') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_people_vs_systems_people') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_campus_engagement_sports') * 0.05 +
    getSignalValue(signals, 'bpharm_y1_campus_engagement_cultural') * 0.05 -
    getSignalValue(signals, 'bpharm_y1_teamwork_orientation_draining') * 0.1
  );
  
  const normalizedScore = Math.max(0, Math.min(1, socialScore));
  const band = scoreToBand(normalizedScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re comfortable working with others and enjoy collaborative settings.';
  } else if (band === 'moderate') {
    description = 'You\'re still defining how you relate to people and group settings.';
  } else {
    description = 'Group work may feel challenging, but your comfort with collaboration can develop over time.';
  }
  
  return {
    card_id: 'social_dynamics',
    score: normalizedScore,
    band,
    description,
  };
}

/**
 * Insight Card 6: Your Current Stage of Clarity
 * Combines: Degree Relationship + Emotional State
 */
function computeClarityStage(signals: BPharmY1Signals): InsightCard {
  const clarityScore = (
    getSignalValue(signals, 'bpharm_y1_clarity_stage_finding_direction') * 0.25 +
    getSignalValue(signals, 'bpharm_y1_degree_relationship_interesting') * 0.2 +
    getSignalValue(signals, 'bpharm_y1_identity_comfort_comfortable') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_self_expectation_belief_later') * 0.15 +
    getSignalValue(signals, 'bpharm_y1_self_expectation_belief_okay_slow') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_future_emotion_curious') * 0.1 +
    getSignalValue(signals, 'bpharm_y1_future_emotion_hopeful') * 0.05 -
    getSignalValue(signals, 'bpharm_y1_degree_relationship_confusing') * 0.1 -
    getSignalValue(signals, 'bpharm_y1_identity_comfort_defensive') * 0.05
  );
  
  const normalizedScore = Math.max(0, Math.min(1, clarityScore));
  const band = scoreToBand(normalizedScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re developing a sense of direction, even if it\'s not fully clear yet.';
  } else if (band === 'moderate') {
    description = 'It\'s okay if things feel unclear right now — clarity develops with exposure.';
  } else {
    description = 'Uncertainty is present — this is normal in the first year, and clarity will emerge over time.';
  }
  
  return {
    card_id: 'clarity_stage',
    score: normalizedScore,
    band,
    description,
  };
}

// =====================================================
// STIMULATION SELECTION
// =====================================================

/**
 * Select 1 stimulation from 4 types based on signal patterns
 */
function selectStimulation(signals: BPharmY1Signals, insightCards: InsightCard[]): OrientationStimulation {
  const adjustmentCard = insightCards.find(c => c.card_id === 'adjustment_settlement');
  const clarityCard = insightCards.find(c => c.card_id === 'clarity_stage');
  const interestCard = insightCards.find(c => c.card_id === 'interest_pattern');
  const learningCard = insightCards.find(c => c.card_id === 'learning_style');
  
  const adjustmentStress = 1 - (adjustmentCard?.score || 0);
  const routineStability = getSignalValue(signals, 'bpharm_y1_routine_stability_high') + 
                           getSignalValue(signals, 'bpharm_y1_routine_stability_medium') * 0.5;
  const curiosityScore = (interestCard?.score || 0) + getSignalValue(signals, 'bpharm_y1_subject_exploration_open');
  const extracurricularActivity = getSignalValue(signals, 'bpharm_y1_campus_engagement_sports') +
                                  getSignalValue(signals, 'bpharm_y1_campus_engagement_cultural') +
                                  getSignalValue(signals, 'bpharm_y1_campus_engagement_nss') +
                                  getSignalValue(signals, 'bpharm_y1_campus_engagement_committees');
  const structuredLearning = getSignalValue(signals, 'bpharm_y1_structure_need_high') +
                             getSignalValue(signals, 'bpharm_y1_learning_style_theoretical') * 0.5;
  const comparisonSensitivity = getSignalValue(signals, 'bpharm_y1_comparison_sensitivity_negative');
  const selfDoubt = getSignalValue(signals, 'bpharm_y1_identity_comfort_defensive') +
                    getSignalValue(signals, 'bpharm_y1_self_expectation_belief_should_know');
  
  // Stimulation A: Adjustment Phase (High adjustment stress + Low routine stability)
  if (adjustmentStress >= 0.6 && routineStability <= 0.4) {
    return {
      stimulation_id: 'adjustment_phase',
      stimulation_name: 'The Adjustment Phase',
      selected: true,
      slide1: 'The first year often feels disorienting. New subjects, new expectations, and new independence arrive all at once.',
      slide2: 'Over time, students begin finding rhythm — understanding how to study, how labs work, and what kind of learning suits them.',
    };
  }
  
  // Stimulation B: Exploration Phase (High curiosity + Multiple interests + Extracurricular activity)
  if (curiosityScore >= 0.6 && extracurricularActivity >= 0.5) {
    return {
      stimulation_id: 'exploration_phase',
      stimulation_name: 'The Exploration Phase',
      selected: true,
      slide1: 'You may feel curious about many things at once — subjects, activities, people, and possibilities.',
      slide2: 'Exploration slowly reveals patterns: what energizes you, what drains you, and where effort feels natural.',
    };
  }
  
  // Stimulation C: Foundation-Building Phase (Structured learners + Early routine stability)
  if (structuredLearning >= 0.6 && routineStability >= 0.5) {
    return {
      stimulation_id: 'foundation_building_phase',
      stimulation_name: 'The Foundation-Building Phase',
      selected: true,
      slide1: 'You focus on understanding basics — subjects, labs, schedules — without overthinking the future.',
      slide2: 'Strong habits and clarity around learning style begin forming, which quietly supports later years.',
    };
  }
  
  // Stimulation D: Uncertain But Capable Phase (Default - Low clarity + Comparison sensitivity + Self-doubt)
  return {
    stimulation_id: 'uncertain_but_capable_phase',
    stimulation_name: 'The Uncertain But Capable Phase',
    selected: true,
    slide1: 'You may question your choice or compare yourself with others, even while managing your coursework.',
    slide2: 'Confidence often grows through exposure — not certainty — as understanding replaces assumptions.',
  };
}

// =====================================================
// MAIN ANALYTICS COMPUTATION
// =====================================================

/**
 * Compute B.Pharm Year 1 analytics
 */
export function computeBPharmY1Analytics(signals: BPharmY1Signals): BPharmY1Analytics {
  // Compute all insight cards
  const insightCards: InsightCard[] = [
    computeAdjustmentSettlement(signals),
    computeLearningStyle(signals),
    computeInterestPattern(signals),
    computeLabComfort(signals),
    computeSocialDynamics(signals),
    computeClarityStage(signals),
  ];
  
  // Select stimulation
  const stimulation = selectStimulation(signals, insightCards);
  
  return {
    insight_cards: insightCards,
    stimulation,
    selected_stimulation: stimulation,
  };
}

