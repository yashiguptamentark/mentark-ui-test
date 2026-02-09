/**
 * MENTARK — JEE POSSIBILITY LAYER (REPEATER-SPECIFIC QUESTIONS)
 * 
 * 50 JEE repeater-specific clarity questions
 * Adapted tone: Acknowledging 2+ years of investment, decisive but gentle
 * Multi-select where students can have multiple valid answers
 * Each option maps to specific signal impacts (including repeater-specific signals)
 */

import { JEEPossibilityQuestion } from './types';

export const jeePossibilityQuestionsRepeater: JEEPossibilityQuestion[] = [
  // ============================================================================
  // DOMAIN A: PREPARATION ENDURANCE & FATIGUE (10 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "1",
    section: "Preparation Endurance & Fatigue",
    prompt: "Compared to your first attempt, your current study hours feel:",
    options: [
      {
        id: "A",
        label: "More manageable and sustainable",
        signalImpacts: { study_duration_tolerance: 3, endurance_base: 3, comparison_with_first_attempt: 2, repetition_fatigue: -2 }
      },
      {
        id: "B",
        label: "Similar to before",
        signalImpacts: { study_duration_tolerance: 2, endurance_base: 2, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "More draining than before",
        signalImpacts: { study_duration_tolerance: 1, endurance_base: 1, comparison_with_first_attempt: -1, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Much more difficult to sustain",
        signalImpacts: { study_duration_tolerance: -2, endurance_base: -2, burnout_sensitivity: 3, comparison_with_first_attempt: -2, repetition_fatigue: 3 }
      }
    ]
  },
  
  {
    id: "2",
    section: "Preparation Endurance & Fatigue",
    prompt: "Revisiting PCM material from your first attempt feels:",
    options: [
      {
        id: "A",
        label: "Easier now - I understand it better",
        signalImpacts: { endurance_base: 2, recovery_speed: 1, learning_depth_progression: 2, repetition_fatigue: -1 }
      },
      {
        id: "B",
        label: "Neutral - same material, same effort",
        signalImpacts: { endurance_base: 1, burnout_sensitivity: 0, learning_depth_progression: 0 }
      },
      {
        id: "C",
        label: "Tiring - I've seen this before and it's draining",
        signalImpacts: { endurance_base: -1, burnout_sensitivity: 2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Almost unbearable - I can't do this again",
        signalImpacts: { endurance_base: -2, burnout_sensitivity: 3, fatigue_accumulation: 2, repetition_fatigue: 3 }
      }
    ]
  },
  
  {
    id: "3",
    section: "Preparation Endurance & Fatigue",
    prompt: "The drop year break made you feel:",
    options: [
      {
        id: "A",
        label: "Refreshed and re-energized",
        signalImpacts: { recovery_speed: 3, endurance_base: 2, drop_year_recovery: 3, repetition_fatigue: -2 }
      },
      {
        id: "B",
        label: "Neutral - just a pause",
        signalImpacts: { recovery_speed: 1, endurance_base: 0, drop_year_recovery: 0 }
      },
      {
        id: "C",
        label: "Restless - wanted to get back quickly",
        signalImpacts: { recovery_speed: -1, endurance_base: 1, drop_year_recovery: -1 }
      },
      {
        id: "D",
        label: "More tired - the break didn't help",
        signalImpacts: { recovery_speed: -2, endurance_base: -1, burnout_sensitivity: 2, drop_year_recovery: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "4",
    section: "Preparation Endurance & Fatigue",
    prompt: "On most days during your repeater preparation, you could study meaningfully for:",
    options: [
      {
        id: "A",
        label: "7–9 hours consistently",
        signalImpacts: { study_duration_tolerance: 3, endurance_base: 3, long_term_stamina: 2 }
      },
      {
        id: "B",
        label: "5–7 hours",
        signalImpacts: { study_duration_tolerance: 2, endurance_base: 2, long_term_stamina: 1 }
      },
      {
        id: "C",
        label: "3–5 hours",
        signalImpacts: { study_duration_tolerance: 1, endurance_base: 1, fatigue_accumulation: 1 }
      },
      {
        id: "D",
        label: "Less than 3 hours",
        signalImpacts: { study_duration_tolerance: -2, endurance_base: -2, burnout_sensitivity: 2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "5",
    section: "Preparation Endurance & Fatigue",
    prompt: "Over the past 6 months of repeater preparation, your energy levels have felt:",
    options: [
      {
        id: "A",
        label: "Mostly stable and consistent",
        signalImpacts: { endurance_base: 3, long_term_stamina: 3, repetition_fatigue: -2 }
      },
      {
        id: "B",
        label: "Fluctuating but manageable",
        signalImpacts: { endurance_base: 1, long_term_stamina: 0 }
      },
      {
        id: "C",
        label: "Gradually declining",
        signalImpacts: { endurance_base: -1, fatigue_accumulation: 2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Very inconsistent and heavy",
        signalImpacts: { endurance_base: -2, fatigue_accumulation: 3, burnout_sensitivity: 3, repetition_fatigue: 3 }
      }
    ]
  },
  
  {
    id: "6",
    section: "Preparation Endurance & Fatigue",
    prompt: "Your current routine compared to first attempt is:",
    options: [
      {
        id: "A",
        label: "Much better structured and consistent",
        signalImpacts: { routine_improvement: 3, execution_base: 2, endurance_base: 2 }
      },
      {
        id: "B",
        label: "Similar structure",
        signalImpacts: { routine_improvement: 0, execution_base: 1 }
      },
      {
        id: "C",
        label: "Less structured than before",
        signalImpacts: { routine_improvement: -1, execution_base: -1, routine_reliability: -1 }
      },
      {
        id: "D",
        label: "Much more chaotic",
        signalImpacts: { routine_improvement: -2, execution_base: -2, routine_reliability: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "7",
    section: "Preparation Endurance & Fatigue",
    prompt: "Revising the same PCM chapters repeatedly feels:",
    options: [
      {
        id: "A",
        label: "Comforting and necessary",
        signalImpacts: { endurance_base: 2, recovery_speed: 1, repetition_fatigue: -1 }
      },
      {
        id: "B",
        label: "Boring but manageable",
        signalImpacts: { endurance_base: 1, burnout_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Draining and tedious",
        signalImpacts: { endurance_base: -1, burnout_sensitivity: 2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Almost unbearable",
        signalImpacts: { endurance_base: -2, burnout_sensitivity: 3, fatigue_accumulation: 2, repetition_fatigue: 3 }
      }
    ]
  },
  
  {
    id: "8",
    section: "Preparation Endurance & Fatigue",
    prompt: "Near your second attempt, your mental energy feels:",
    options: [
      {
        id: "A",
        label: "Stable and confident",
        signalImpacts: { pressure_tolerance: 3, emotional_recovery: 2, second_attempt_pressure: -2 }
      },
      {
        id: "B",
        label: "Slightly drained but okay",
        signalImpacts: { pressure_tolerance: 1, emotional_recovery: 0, second_attempt_pressure: 0 }
      },
      {
        id: "C",
        label: "Heavily drained",
        signalImpacts: { pressure_tolerance: -1, emotional_recovery: -1, second_attempt_pressure: 2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Exhausted and overwhelmed",
        signalImpacts: { pressure_tolerance: -2, emotional_recovery: -2, second_attempt_pressure: 3, burnout_sensitivity: 3, repetition_fatigue: 3 }
      }
    ]
  },
  
  {
    id: "9",
    section: "Preparation Endurance & Fatigue",
    prompt: "On most days, you completed:",
    options: [
      {
        id: "A",
        label: "Almost all planned work consistently",
        signalImpacts: { execution_base: 3, routine_reliability: 3, consistency_under_stress: 2 }
      },
      {
        id: "B",
        label: "Most planned work",
        signalImpacts: { execution_base: 2, routine_reliability: 2 }
      },
      {
        id: "C",
        label: "Some planned work",
        signalImpacts: { execution_base: 1, routine_reliability: 1 }
      },
      {
        id: "D",
        label: "Very little - plans rarely work",
        signalImpacts: { execution_base: -2, routine_reliability: -2, consistency_under_stress: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "10",
    section: "Preparation Endurance & Fatigue",
    prompt: "Overall, your repeater preparation feels:",
    options: [
      {
        id: "A",
        label: "Sustainable and manageable",
        signalImpacts: { endurance_base: 3, repetition_fatigue: -2, long_term_stamina: 2 }
      },
      {
        id: "B",
        label: "Heavy but manageable",
        signalImpacts: { endurance_base: 1, long_term_stamina: 0 }
      },
      {
        id: "C",
        label: "Stressful and draining",
        signalImpacts: { endurance_base: -1, burnout_sensitivity: 2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Overwhelming and unsustainable",
        signalImpacts: { endurance_base: -2, burnout_sensitivity: 3, fatigue_accumulation: 3, repetition_fatigue: 3 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN B: ENGINEERING LEARNING ALIGNMENT (12 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "11",
    section: "Engineering Learning Alignment",
    prompt: "Compared to your first attempt, your understanding of Physics concepts feels:",
    options: [
      {
        id: "A",
        label: "Much deeper and clearer",
        signalImpacts: { physics_engagement: 3, learning_depth_progression: 3, subject_mastery_growth: 3 }
      },
      {
        id: "B",
        label: "Somewhat better",
        signalImpacts: { physics_engagement: 2, learning_depth_progression: 1, subject_mastery_growth: 1 }
      },
      {
        id: "C",
        label: "Similar - no real change",
        signalImpacts: { physics_engagement: 1, learning_depth_progression: 0 }
      },
      {
        id: "D",
        label: "Worse - I'm more confused",
        signalImpacts: { physics_engagement: -2, learning_depth_progression: -2, preparation_strategy_change: -1 }
      }
    ]
  },
  
  {
    id: "12",
    section: "Engineering Learning Alignment",
    prompt: "Compared to your first attempt, your Chemistry performance feels:",
    options: [
      {
        id: "A",
        label: "Much stronger",
        signalImpacts: { chemistry_engagement: 3, subject_mastery_growth: 3, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Somewhat better",
        signalImpacts: { chemistry_engagement: 2, subject_mastery_growth: 1 }
      },
      {
        id: "C",
        label: "Similar",
        signalImpacts: { chemistry_engagement: 1, subject_mastery_growth: 0 }
      },
      {
        id: "D",
        label: "Weaker",
        signalImpacts: { chemistry_engagement: -2, subject_mastery_growth: -2 }
      }
    ]
  },
  
  {
    id: "13",
    section: "Engineering Learning Alignment",
    prompt: "Compared to your first attempt, your Mathematics problem-solving feels:",
    options: [
      {
        id: "A",
        label: "Much more confident and faster",
        signalImpacts: { mathematics_engagement: 3, problem_solving_pattern: 3, subject_mastery_growth: 3 }
      },
      {
        id: "B",
        label: "Somewhat improved",
        signalImpacts: { mathematics_engagement: 2, problem_solving_pattern: 2, subject_mastery_growth: 1 }
      },
      {
        id: "C",
        label: "Similar level",
        signalImpacts: { mathematics_engagement: 1, problem_solving_pattern: 0 }
      },
      {
        id: "D",
        label: "Still struggling",
        signalImpacts: { mathematics_engagement: -2, problem_solving_pattern: -2, subject_mastery_growth: -2 }
      }
    ]
  },
  
  {
    id: "14",
    section: "Engineering Learning Alignment",
    prompt: "Your preparation strategy in the repeat year has:",
    options: [
      {
        id: "A",
        label: "Changed significantly - new approach",
        signalImpacts: { preparation_strategy_change: 3, adaptability: 2, self_direction_change: 2 }
      },
      {
        id: "B",
        label: "Adjusted slightly",
        signalImpacts: { preparation_strategy_change: 1, adaptability: 1 }
      },
      {
        id: "C",
        label: "Stayed mostly the same",
        signalImpacts: { preparation_strategy_change: 0 }
      },
      {
        id: "D",
        label: "Become more rigid",
        signalImpacts: { preparation_strategy_change: -2, adaptability: -2 }
      }
    ]
  },
  
  {
    id: "15",
    section: "Engineering Learning Alignment",
    prompt: "When solving complex PCM problems now, you:",
    options: [
      {
        id: "A",
        label: "Focus on understanding why the approach works",
        signalImpacts: { concept_vs_problem_solving: 3, learning_style_conceptual: 3, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Balance understanding with pattern recognition",
        signalImpacts: { concept_vs_problem_solving: 1, problem_solving_pattern: 2 }
      },
      {
        id: "C",
        label: "Rely more on memorized problem patterns",
        signalImpacts: { concept_vs_problem_solving: -1, problem_solving_pattern: 1 }
      },
      {
        id: "D",
        label: "Try to match to similar problems seen before",
        signalImpacts: { concept_vs_problem_solving: -2, problem_solving_pattern: -1, learning_depth_progression: -1 }
      }
    ]
  },
  
  {
    id: "16",
    section: "Engineering Learning Alignment",
    prompt: "Your approach to abstract concepts (vectors, fields, calculus) has:",
    options: [
      {
        id: "A",
        label: "Become more comfortable and intuitive",
        signalImpacts: { learning_style_conceptual: 3, theoretical_vs_applied_preference: 2, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Stayed the same",
        signalImpacts: { learning_style_conceptual: 1 }
      },
      {
        id: "C",
        label: "Become more confusing",
        signalImpacts: { learning_style_conceptual: -1, theoretical_vs_applied_preference: -1 }
      },
      {
        id: "D",
        label: "Become much more difficult",
        signalImpacts: { learning_style_conceptual: -2, theoretical_vs_applied_preference: -2 }
      }
    ]
  },
  
  {
    id: "17",
    section: "Engineering Learning Alignment",
    prompt: "You learn best by:",
    options: [
      {
        id: "A",
        label: "Understanding theory deeply first",
        signalImpacts: { theoretical_vs_applied_preference: 3, learning_style_conceptual: 3 }
      },
      {
        id: "B",
        label: "Solving problems while learning",
        signalImpacts: { theoretical_vs_applied_preference: 0, problem_solving_pattern: 2 }
      },
      {
        id: "C",
        label: "Applying concepts practically",
        signalImpacts: { theoretical_vs_applied_preference: -2, practical_application_interest: 3 }
      },
      {
        id: "D",
        label: "Repeating solved examples",
        signalImpacts: { theoretical_vs_applied_preference: -1, problem_solving_pattern: 1 }
      }
    ]
  },
  
  {
    id: "18",
    section: "Engineering Learning Alignment",
    prompt: "The balance between your PCM subjects feels:",
    options: [
      {
        id: "A",
        label: "Well-balanced - all three feel strong",
        signalImpacts: { pcm_balance: 3, physics_engagement: 2, chemistry_engagement: 2, mathematics_engagement: 2 }
      },
      {
        id: "B",
        label: "Mostly balanced with one stronger",
        signalImpacts: { pcm_balance: 2 }
      },
      {
        id: "C",
        label: "Unbalanced - one subject much weaker",
        signalImpacts: { pcm_balance: -1 }
      },
      {
        id: "D",
        label: "Very unbalanced - multiple weak areas",
        signalImpacts: { pcm_balance: -2, learning_depth_progression: -2 }
      }
    ]
  },
  
  {
    id: "19",
    section: "Engineering Learning Alignment",
    prompt: "When stuck on a hard PCM problem, you usually:",
    options: [
      {
        id: "A",
        label: "Stay until clarity - analyze deeply",
        signalImpacts: { problem_solving_pattern: 3, concept_vs_problem_solving: 2, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Take help and understand the approach",
        signalImpacts: { problem_solving_pattern: 2, adaptability: 1 }
      },
      {
        id: "C",
        label: "Skip and move on",
        signalImpacts: { problem_solving_pattern: -1, consistency_under_stress: -1 }
      },
      {
        id: "D",
        label: "Avoid it entirely",
        signalImpacts: { problem_solving_pattern: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "20",
    section: "Engineering Learning Alignment",
    prompt: "Visual learning aids (diagrams, graphs, simulations) help you:",
    options: [
      {
        id: "A",
        label: "A lot - essential for my understanding",
        signalImpacts: { learning_style_visual: 3 }
      },
      {
        id: "B",
        label: "Somewhat",
        signalImpacts: { learning_style_visual: 1 }
      },
      {
        id: "C",
        label: "A little",
        signalImpacts: { learning_style_visual: -1 }
      },
      {
        id: "D",
        label: "Not much",
        signalImpacts: { learning_style_visual: -2 }
      }
    ]
  },
  
  {
    id: "21",
    section: "Engineering Learning Alignment",
    prompt: "Building or creating something technical (projects, models) interests you:",
    options: [
      {
        id: "A",
        label: "A lot",
        signalImpacts: { innovation_interest: 3, practical_application_interest: 3, hands_on_preference: 3 }
      },
      {
        id: "B",
        label: "Somewhat",
        signalImpacts: { innovation_interest: 1, practical_application_interest: 1, hands_on_preference: 1 }
      },
      {
        id: "C",
        label: "A little",
        signalImpacts: { innovation_interest: -1, practical_application_interest: -1 }
      },
      {
        id: "D",
        label: "Not much",
        signalImpacts: { innovation_interest: -2, practical_application_interest: -2, hands_on_preference: -2 }
      }
    ]
  },
  
  {
    id: "22",
    section: "Engineering Learning Alignment",
    prompt: "Understanding how complex systems work (circuits, mechanisms, algorithms) feels:",
    options: [
      {
        id: "A",
        label: "Very engaging and interesting",
        signalImpacts: { systems_thinking: 3, technical_depth_preference: 3, innovation_interest: 2 }
      },
      {
        id: "B",
        label: "Interesting when clear",
        signalImpacts: { systems_thinking: 1, technical_depth_preference: 1 }
      },
      {
        id: "C",
        label: "Confusing",
        signalImpacts: { systems_thinking: -1, technical_depth_preference: -1 }
      },
      {
        id: "D",
        label: "Overwhelming",
        signalImpacts: { systems_thinking: -2, technical_depth_preference: -2 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN C: PRESSURE, IDENTITY & EMOTIONAL LOAD (10 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "23",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Being called a 'repeater' makes you feel:",
    options: [
      {
        id: "A",
        label: "Comfortable - it's just a label",
        signalImpacts: { repeater_identity_stigma: -3, acceptance_of_alternatives: 3, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Slightly uncomfortable but manageable",
        signalImpacts: { repeater_identity_stigma: -1, pressure_tolerance: 0 }
      },
      {
        id: "C",
        label: "Uncomfortable and heavy",
        signalImpacts: { repeater_identity_stigma: 2, pressure_sensitivity: 2, social_comparison_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Very painful and shameful",
        signalImpacts: { repeater_identity_stigma: 3, pressure_sensitivity: 3, social_comparison_sensitivity: 3, identity_fusion: -2 }
      }
    ]
  },
  
  {
    id: "24",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Your family's reaction to taking a drop year was:",
    options: [
      {
        id: "A",
        label: "Supportive and understanding",
        signalImpacts: { family_drop_reaction: -2, family_expectation_load: -2, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Accepting but concerned",
        signalImpacts: { family_drop_reaction: 0, family_expectation_load: 0 }
      },
      {
        id: "C",
        label: "Disappointed and worried",
        signalImpacts: { family_drop_reaction: 2, family_expectation_load: 2, second_attempt_pressure: 2 }
      },
      {
        id: "D",
        label: "Very critical and pressuring",
        signalImpacts: { family_drop_reaction: 3, family_expectation_load: 3, second_attempt_pressure: 3, pressure_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "25",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Seeing friends who cleared JEE in first attempt makes you feel:",
    options: [
      {
        id: "A",
        label: "Happy for them - it doesn't affect me",
        signalImpacts: { social_comparison_sensitivity: -2, acceptance_of_alternatives: 2, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Slightly affected but motivated",
        signalImpacts: { social_comparison_sensitivity: 0, pressure_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Uncomfortable and pressured",
        signalImpacts: { social_comparison_sensitivity: 2, pressure_sensitivity: 2, second_attempt_pressure: 2 }
      },
      {
        id: "D",
        label: "Very stressed and demotivated",
        signalImpacts: { social_comparison_sensitivity: 3, pressure_sensitivity: 3, second_attempt_pressure: 3, emotional_recovery: -2 }
      }
    ]
  },
  
  {
    id: "26",
    section: "Pressure, Identity & Emotional Load",
    prompt: "The pressure of your second attempt feels:",
    options: [
      {
        id: "A",
        label: "Manageable and motivating",
        signalImpacts: { second_attempt_pressure: -2, pressure_tolerance: 3, intrinsic_motivation: 2 }
      },
      {
        id: "B",
        label: "Moderate but okay",
        signalImpacts: { second_attempt_pressure: 0, pressure_tolerance: 1 }
      },
      {
        id: "C",
        label: "Heavy and stressful",
        signalImpacts: { second_attempt_pressure: 2, pressure_sensitivity: 2, pressure_tolerance: -1 }
      },
      {
        id: "D",
        label: "Overwhelming and crushing",
        signalImpacts: { second_attempt_pressure: 3, pressure_sensitivity: 3, pressure_tolerance: -2, emotional_recovery: -2 }
      }
    ]
  },
  
  {
    id: "27",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Your motivation comes mostly from:",
    options: [
      {
        id: "A",
        label: "Intrinsic interest in engineering",
        signalImpacts: { intrinsic_motivation: 3, external_pressure_motivation: -2, fear_driven_motivation: -2 }
      },
      {
        id: "B",
        label: "Balanced - both internal and external",
        signalImpacts: { intrinsic_motivation: 1, external_pressure_motivation: 0 }
      },
      {
        id: "C",
        label: "Family expectations and pressure",
        signalImpacts: { external_pressure_motivation: 2, family_expectation_load: 2, intrinsic_motivation: -1 }
      },
      {
        id: "D",
        label: "Fear of failure and consequences",
        signalImpacts: { fear_driven_motivation: 3, external_pressure_motivation: 2, pressure_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "28",
    section: "Pressure, Identity & Emotional Load",
    prompt: "After a bad mock test or study day, you recover:",
    options: [
      {
        id: "A",
        label: "Quickly - within hours",
        signalImpacts: { emotional_recovery: 3, consistency_under_stress: 2, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Within a day",
        signalImpacts: { emotional_recovery: 2 }
      },
      {
        id: "C",
        label: "Takes a few days",
        signalImpacts: { emotional_recovery: 0, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Takes a week or more",
        signalImpacts: { emotional_recovery: -2, pressure_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "29",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Your identity is tied to being an engineer/IIT student:",
    options: [
      {
        id: "A",
        label: "Not at all - it's just one path",
        signalImpacts: { identity_fusion: -3, acceptance_of_alternatives: 3 }
      },
      {
        id: "B",
        label: "Somewhat - but flexible",
        signalImpacts: { identity_fusion: 0, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "Significantly - it matters to me",
        signalImpacts: { identity_fusion: 2, acceptance_of_alternatives: -1 }
      },
      {
        id: "D",
        label: "Completely - I can't imagine anything else",
        signalImpacts: { identity_fusion: 3, acceptance_of_alternatives: -2, pressure_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "30",
    section: "Pressure, Identity & Emotional Load",
    prompt: "The thought of not getting into IIT/NIT makes you feel:",
    options: [
      {
        id: "A",
        label: "Disappointed but open to alternatives",
        signalImpacts: { acceptance_of_alternatives: 3, pressure_sensitivity: -2, fear_driven_motivation: -2 }
      },
      {
        id: "B",
        label: "Worried but manageable",
        signalImpacts: { acceptance_of_alternatives: 1, pressure_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Very anxious",
        signalImpacts: { acceptance_of_alternatives: -1, pressure_sensitivity: 2, fear_driven_motivation: 2 }
      },
      {
        id: "D",
        label: "Devastated - it would feel like failure",
        signalImpacts: { acceptance_of_alternatives: -3, pressure_sensitivity: 3, fear_driven_motivation: 3, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "31",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Your family's expectations for this attempt are:",
    options: [
      {
        id: "A",
        label: "Realistic and supportive",
        signalImpacts: { family_expectation_load: -2, second_attempt_pressure: -1, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Moderate",
        signalImpacts: { family_expectation_load: 0 }
      },
      {
        id: "C",
        label: "High and pressuring",
        signalImpacts: { family_expectation_load: 2, second_attempt_pressure: 2, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Very high and unrealistic",
        signalImpacts: { family_expectation_load: 3, second_attempt_pressure: 3, pressure_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "32",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Comparison with peers affects your preparation:",
    options: [
      {
        id: "A",
        label: "Not at all - I focus on myself",
        signalImpacts: { comparison_sensitivity: -2, social_comparison_sensitivity: -2, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Slightly - sometimes motivating",
        signalImpacts: { comparison_sensitivity: 0, social_comparison_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Often - makes me stressed",
        signalImpacts: { comparison_sensitivity: 2, social_comparison_sensitivity: 2, pressure_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Constantly - it's overwhelming",
        signalImpacts: { comparison_sensitivity: 3, social_comparison_sensitivity: 3, pressure_sensitivity: 3, emotional_recovery: -2 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN D: EXECUTION & LIFE STABILITY (10 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "33",
    section: "Execution & Life Stability",
    prompt: "Your daily routine during repeater preparation is:",
    options: [
      {
        id: "A",
        label: "Very structured and consistent",
        signalImpacts: { routine_reliability: 3, execution_base: 3, routine_improvement: 2 }
      },
      {
        id: "B",
        label: "Mostly structured",
        signalImpacts: { routine_reliability: 2, execution_base: 2 }
      },
      {
        id: "C",
        label: "Loose and inconsistent",
        signalImpacts: { routine_reliability: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Chaotic and unpredictable",
        signalImpacts: { routine_reliability: -2, execution_base: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "34",
    section: "Execution & Life Stability",
    prompt: "Your ability to stick to plans has:",
    options: [
      {
        id: "A",
        label: "Improved significantly",
        signalImpacts: { routine_improvement: 3, execution_base: 3, self_direction_change: 2 }
      },
      {
        id: "B",
        label: "Stayed similar",
        signalImpacts: { routine_improvement: 0, execution_base: 1 }
      },
      {
        id: "C",
        label: "Worsened",
        signalImpacts: { routine_improvement: -2, execution_base: -1, consistency_under_stress: -2 }
      },
      {
        id: "D",
        label: "Become much worse",
        signalImpacts: { routine_improvement: -3, execution_base: -2, consistency_under_stress: -3, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "35",
    section: "Execution & Life Stability",
    prompt: "Your study environment has:",
    options: [
      {
        id: "A",
        label: "Improved significantly - better setup",
        signalImpacts: { environment_adaptation: 3, self_direction_change: 2, execution_base: 2 }
      },
      {
        id: "B",
        label: "Stayed similar",
        signalImpacts: { environment_adaptation: 0 }
      },
      {
        id: "C",
        label: "Remained challenging",
        signalImpacts: { environment_adaptation: -1, distraction_control: -1 }
      },
      {
        id: "D",
        label: "Become worse",
        signalImpacts: { environment_adaptation: -2, distraction_control: -2, execution_base: -1 }
      }
    ]
  },
  
  {
    id: "36",
    section: "Execution & Life Stability",
    prompt: "Your self-directed learning capacity feels:",
    options: [
      {
        id: "A",
        label: "Much stronger now",
        signalImpacts: { self_driven_capacity: 3, self_direction_change: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Somewhat better",
        signalImpacts: { self_driven_capacity: 2, self_direction_change: 1 }
      },
      {
        id: "C",
        label: "Similar to before",
        signalImpacts: { self_driven_capacity: 1 }
      },
      {
        id: "D",
        label: "Weaker",
        signalImpacts: { self_driven_capacity: -2, self_direction_change: -2 }
      }
    ]
  },
  
  {
    id: "37",
    section: "Execution & Life Stability",
    prompt: "When your study plan fails, you:",
    options: [
      {
        id: "A",
        label: "Adapt quickly and find alternatives",
        signalImpacts: { adaptability: 3, consistency_under_stress: 2 }
      },
      {
        id: "B",
        label: "Adjust gradually",
        signalImpacts: { adaptability: 1 }
      },
      {
        id: "C",
        label: "Stick to original plan even if failing",
        signalImpacts: { adaptability: -1, consistency_under_stress: -1 }
      },
      {
        id: "D",
        label: "Give up on planning",
        signalImpacts: { adaptability: -2, consistency_under_stress: -2, execution_base: -2 }
      }
    ]
  },
  
  {
    id: "38",
    section: "Execution & Life Stability",
    prompt: "Distractions affect your preparation:",
    options: [
      {
        id: "A",
        label: "Minimally - I control them well",
        signalImpacts: { distraction_control: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Moderately - manageable",
        signalImpacts: { distraction_control: 1 }
      },
      {
        id: "C",
        label: "Significantly - often disrupt focus",
        signalImpacts: { distraction_control: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Very much - constant struggle",
        signalImpacts: { distraction_control: -2, execution_base: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "39",
    section: "Execution & Life Stability",
    prompt: "Your consistency under stress has:",
    options: [
      {
        id: "A",
        label: "Improved significantly",
        signalImpacts: { consistency_under_stress: 3, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Stayed similar",
        signalImpacts: { consistency_under_stress: 1 }
      },
      {
        id: "C",
        label: "Worsened",
        signalImpacts: { consistency_under_stress: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Become much worse",
        signalImpacts: { consistency_under_stress: -2, pressure_sensitivity: 2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "40",
    section: "Execution & Life Stability",
    prompt: "Your preparation feels more:",
    options: [
      {
        id: "A",
        label: "Self-driven and independent",
        signalImpacts: { self_driven_capacity: 3, self_direction_change: 2, execution_base: 2 }
      },
      {
        id: "B",
        label: "Balanced - self and coaching",
        signalImpacts: { self_driven_capacity: 1 }
      },
      {
        id: "C",
        label: "Coaching-dependent",
        signalImpacts: { self_driven_capacity: -1 }
      },
      {
        id: "D",
        label: "Forced and external",
        signalImpacts: { self_driven_capacity: -2, execution_base: -2 }
      }
    ]
  },
  
  {
    id: "41",
    section: "Execution & Life Stability",
    prompt: "Your time management compared to first attempt is:",
    options: [
      {
        id: "A",
        label: "Much better",
        signalImpacts: { execution_base: 3, routine_improvement: 2, self_direction_change: 2 }
      },
      {
        id: "B",
        label: "Somewhat better",
        signalImpacts: { execution_base: 2, routine_improvement: 1 }
      },
      {
        id: "C",
        label: "Similar",
        signalImpacts: { execution_base: 1 }
      },
      {
        id: "D",
        label: "Worse",
        signalImpacts: { execution_base: -2, routine_reliability: -2 }
      }
    ]
  },
  
  {
    id: "42",
    section: "Execution & Life Stability",
    prompt: "When you complete a challenging study session, you feel:",
    options: [
      {
        id: "A",
        label: "Accomplished and energized",
        signalImpacts: { execution_base: 2, intrinsic_motivation: 2, endurance_base: 1 }
      },
      {
        id: "B",
        label: "Satisfied",
        signalImpacts: { execution_base: 1 }
      },
      {
        id: "C",
        label: "Relieved but tired",
        signalImpacts: { execution_base: 0, fatigue_accumulation: 1 }
      },
      {
        id: "D",
        label: "Exhausted and drained",
        signalImpacts: { execution_base: -1, fatigue_accumulation: 2, burnout_sensitivity: 2 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN E: CAREER & TECHNICAL ORIENTATION (8 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "43",
    section: "Career & Technical Orientation",
    prompt: "Working with your hands (building, fixing, experimenting) appeals to you:",
    options: [
      {
        id: "A",
        label: "A lot",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 3, industry_orientation: 2 }
      },
      {
        id: "B",
        label: "Somewhat",
        signalImpacts: { hands_on_preference: 1, practical_application_interest: 1 }
      },
      {
        id: "C",
        label: "A little",
        signalImpacts: { hands_on_preference: -1, practical_application_interest: -1 }
      },
      {
        id: "D",
        label: "Not much",
        signalImpacts: { hands_on_preference: -2, practical_application_interest: -2, research_academic_preference: 1 }
      }
    ]
  },
  
  {
    id: "44",
    section: "Career & Technical Orientation",
    prompt: "Research and deep technical exploration interests you:",
    options: [
      {
        id: "A",
        label: "A lot",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 3, theoretical_vs_applied_preference: 2 }
      },
      {
        id: "B",
        label: "Somewhat",
        signalImpacts: { research_academic_preference: 1, technical_depth_preference: 1 }
      },
      {
        id: "C",
        label: "A little",
        signalImpacts: { research_academic_preference: -1, technical_depth_preference: -1 }
      },
      {
        id: "D",
        label: "Not much",
        signalImpacts: { research_academic_preference: -2, technical_depth_preference: -2, industry_orientation: 2 }
      }
    ]
  },
  
  {
    id: "45",
    section: "Career & Technical Orientation",
    prompt: "Working in industry with practical projects appeals to you:",
    options: [
      {
        id: "A",
        label: "A lot",
        signalImpacts: { industry_orientation: 3, practical_application_interest: 3, hands_on_preference: 2 }
      },
      {
        id: "B",
        label: "Somewhat",
        signalImpacts: { industry_orientation: 1, practical_application_interest: 1 }
      },
      {
        id: "C",
        label: "A little",
        signalImpacts: { industry_orientation: -1, practical_application_interest: -1 }
      },
      {
        id: "D",
        label: "Not much",
        signalImpacts: { industry_orientation: -2, practical_application_interest: -2, research_academic_preference: 1 }
      }
    ]
  },
  
  {
    id: "46",
    section: "Career & Technical Orientation",
    prompt: "Starting your own venture or building something independently interests you:",
    options: [
      {
        id: "A",
        label: "A lot",
        signalImpacts: { entrepreneurship_interest: 3, innovation_building_preference: 3, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Somewhat",
        signalImpacts: { entrepreneurship_interest: 1, innovation_building_preference: 1 }
      },
      {
        id: "C",
        label: "A little",
        signalImpacts: { entrepreneurship_interest: -1, innovation_building_preference: -1 }
      },
      {
        id: "D",
        label: "Not much",
        signalImpacts: { entrepreneurship_interest: -2, innovation_building_preference: -2 }
      }
    ]
  },
  
  {
    id: "47",
    section: "Career & Technical Orientation",
    prompt: "Teaching or explaining technical concepts to others:",
    options: [
      {
        id: "A",
        label: "Feels natural and enjoyable",
        signalImpacts: { teaching_helping_inclination: 3 }
      },
      {
        id: "B",
        label: "Is okay",
        signalImpacts: { teaching_helping_inclination: 1 }
      },
      {
        id: "C",
        label: "Is not my thing",
        signalImpacts: { teaching_helping_inclination: -1 }
      },
      {
        id: "D",
        label: "Feels difficult",
        signalImpacts: { teaching_helping_inclination: -2 }
      }
    ]
  },
  
  {
    id: "48",
    section: "Career & Technical Orientation",
    prompt: "You are open to alternative engineering or technical paths (not just IIT/NIT):",
    options: [
      {
        id: "A",
        label: "Very open",
        signalImpacts: { alternative_path_readiness: 3, acceptance_of_alternatives: 3, pressure_sensitivity: -2 }
      },
      {
        id: "B",
        label: "Somewhat open",
        signalImpacts: { alternative_path_readiness: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "Slightly open",
        signalImpacts: { alternative_path_readiness: -1, acceptance_of_alternatives: -1 }
      },
      {
        id: "D",
        label: "Not open - only IIT/NIT",
        signalImpacts: { alternative_path_readiness: -3, acceptance_of_alternatives: -3, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "49",
    section: "Career & Technical Orientation",
    prompt: "You prefer growth that comes from:",
    options: [
      {
        id: "A",
        label: "Deep technical specialization",
        signalImpacts: { technical_depth_preference: 3, research_academic_preference: 2 }
      },
      {
        id: "B",
        label: "Practical application and building",
        signalImpacts: { practical_application_interest: 3, innovation_building_preference: 2 }
      },
      {
        id: "C",
        label: "Balanced - both depth and application",
        signalImpacts: { technical_depth_preference: 1, practical_application_interest: 1 }
      },
      {
        id: "D",
        label: "Flexibility and exploration",
        signalImpacts: { alternative_path_readiness: 2, adaptability: 2 }
      }
    ]
  },
  
  {
    id: "50",
    section: "Career & Technical Orientation",
    prompt: "Right now, you need more:",
    options: [
      {
        id: "A",
        label: "Clarity on what fits you",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 2 }
      },
      {
        id: "B",
        label: "Direction and purpose",
        signalImpacts: { intrinsic_motivation: 1, alternative_path_readiness: 1 }
      },
      {
        id: "C",
        label: "Stability and security",
        signalImpacts: { pressure_sensitivity: -1, alternative_path_readiness: -1 }
      },
      {
        id: "D",
        label: "Time and space to recover",
        signalImpacts: { repetition_fatigue: 2, burnout_sensitivity: 2, emotional_recovery: 2 }
      }
    ]
  }
];

