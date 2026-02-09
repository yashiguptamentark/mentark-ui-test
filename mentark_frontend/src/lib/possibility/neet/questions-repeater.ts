/**
 * MENTARK — NEET POSSIBILITY LAYER (REPEATER-SPECIFIC QUESTIONS)
 * 
 * 55 NEET repeater-specific clarity questions
 * Adapted tone: Acknowledging 2+ years of investment, decisive but gentle
 * Multi-select where students can have multiple valid answers (23/55 = 42%)
 * Each option maps to specific signal impacts (including repeater-specific signals)
 * Post-attempt framing: "After two attempts", "After two years of preparation", etc.
 */

import { NEETPossibilityQuestion } from './types';

export const neetPossibilityQuestionsRepeater: NEETPossibilityQuestion[] = [
  // ============================================================================
  // DOMAIN A: PREPARATION ENDURANCE & FATIGUE (11 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "1",
    section: "Preparation Endurance & Fatigue",
    prompt: "Study patterns that worked in your second attempt (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Longer study hours (7-9 hours daily)",
        signalImpacts: { study_duration_tolerance: 3, endurance_base: 3, comparison_with_first_attempt: 2, repetition_fatigue: -2 }
      },
      {
        id: "B",
        label: "Moderate hours (5-6 hours daily)",
        signalImpacts: { study_duration_tolerance: 2, endurance_base: 2, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Shorter but focused hours (3-4 hours)",
        signalImpacts: { study_duration_tolerance: 1, endurance_base: 1, comparison_with_first_attempt: -1, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Variable schedule based on energy",
        signalImpacts: { study_duration_tolerance: -2, endurance_base: -2, burnout_sensitivity: 3, comparison_with_first_attempt: -2, repetition_fatigue: 3, adaptability: 1 }
      }
    ]
  },
  
  {
    id: "2",
    section: "Preparation Endurance & Fatigue",
    prompt: "Revisiting material from your first attempt feels:",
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
    prompt: "Over the past 6 months of your second attempt, your energy levels have felt:",
    options: [
      {
        id: "A",
        label: "Stable and consistent",
        signalImpacts: { endurance_base: 3, long_term_stamina: 2, comparison_with_first_attempt: 1, repetition_fatigue: -1 }
      },
      {
        id: "B",
        label: "Fluctuating but manageable",
        signalImpacts: { endurance_base: 1, long_term_stamina: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Gradually declining",
        signalImpacts: { endurance_base: -1, fatigue_accumulation: 2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Very inconsistent and heavier than first attempt",
        signalImpacts: { endurance_base: -2, fatigue_accumulation: 3, burnout_sensitivity: 2, comparison_with_first_attempt: -2, repetition_fatigue: 3 }
      }
    ]
  },
  
  {
    id: "5",
    section: "Preparation Endurance & Fatigue",
    prompt: "What helped you manage coaching schedules during your second attempt (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Better time management and prioritization",
        signalImpacts: { recovery_speed: 3, endurance_base: 2, comparison_with_first_attempt: 0, drop_year_recovery: 1, routine_improvement: 2 }
      },
      {
        id: "B",
        label: "Flexible study schedule",
        signalImpacts: { recovery_speed: 2, endurance_base: 1, comparison_with_first_attempt: -1, adaptability: 2 }
      },
      {
        id: "C",
        label: "Reduced coaching hours",
        signalImpacts: { recovery_speed: 1, endurance_base: -1, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Self-study focus",
        signalImpacts: { recovery_speed: -2, endurance_base: -2, burnout_sensitivity: 3, comparison_with_first_attempt: -3, repetition_fatigue: 3, self_driven_capacity: 2 }
      }
    ]
  },
  
  {
    id: "6",
    section: "Preparation Endurance & Fatigue",
    prompt: "Your motivation this time compared to your first attempt is:",
    options: [
      {
        id: "A",
        label: "Stronger - I'm more determined",
        signalImpacts: { long_term_stamina: 3, endurance_base: 2, comparison_with_first_attempt: 2, repetition_fatigue: -2, intrinsic_motivation: 2 }
      },
      {
        id: "B",
        label: "Similar - same level of commitment",
        signalImpacts: { long_term_stamina: 1, endurance_base: 1, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Lower - harder to maintain",
        signalImpacts: { long_term_stamina: -1, endurance_base: -1, comparison_with_first_attempt: -1, repetition_fatigue: 2 }
      },
      {
        id: "D",
        label: "Much lower - mostly driven by fear/pressure, not interest",
        signalImpacts: { long_term_stamina: -2, endurance_base: -2, burnout_sensitivity: 2, comparison_with_first_attempt: -2, repetition_fatigue: 3, fear_driven_motivation: 3 }
      }
    ]
  },
  
  {
    id: "7",
    section: "Preparation Endurance & Fatigue",
    prompt: "If this attempt doesn't work out, another drop year feels:",
    options: [
      {
        id: "A",
        label: "Manageable if I change my approach",
        signalImpacts: { long_term_stamina: 2, endurance_base: 1, acceptance_of_alternatives: 1, preparation_strategy_change: 1 }
      },
      {
        id: "B",
        label: "Possible but very difficult",
        signalImpacts: { long_term_stamina: 0, endurance_base: 0, acceptance_of_alternatives: 0 }
      },
      {
        id: "C",
        label: "Very heavy and exhausting to think about",
        signalImpacts: { long_term_stamina: -1, endurance_base: -1, fatigue_accumulation: 2, repetition_fatigue: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "D",
        label: "Impossible - I cannot do this again",
        signalImpacts: { long_term_stamina: -2, endurance_base: -2, burnout_sensitivity: 3, repetition_fatigue: 3, acceptance_of_alternatives: 2 }
      }
    ]
  },
  
  {
    id: "8",
    section: "Preparation Endurance & Fatigue",
    prompt: "During preparation breaks this time, you mostly feel:",
    options: [
      {
        id: "A",
        label: "Refreshed (same as first attempt)",
        signalImpacts: { recovery_speed: 2, endurance_base: 1, comparison_with_first_attempt: 0, drop_year_recovery: 1 }
      },
      {
        id: "B",
        label: "Slightly restless but okay",
        signalImpacts: { recovery_speed: 1, comparison_with_first_attempt: -1 }
      },
      {
        id: "C",
        label: "Guilty or anxious",
        signalImpacts: { recovery_speed: -1, pressure_sensitivity: 2, second_attempt_pressure: 2 }
      },
      {
        id: "D",
        label: "More tired than before the break",
        signalImpacts: { recovery_speed: -2, endurance_base: -1, burnout_sensitivity: 2, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "9",
    section: "Preparation Endurance & Fatigue",
    prompt: "You're repeating because (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Your own choice and commitment",
        signalImpacts: { intrinsic_motivation: 2, repetition_fatigue: -1 }
      },
      {
        id: "B",
        label: "Family encouraged/pushed you",
        signalImpacts: { family_drop_reaction: 1, external_pressure_motivation: 2 }
      },
      {
        id: "C",
        label: "Had no other option at the time",
        signalImpacts: { acceptance_of_alternatives: -1, external_pressure_motivation: 1 }
      },
      {
        id: "D",
        label: "Wanted to prove something",
        signalImpacts: { fear_driven_motivation: 2, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "10",
    section: "Preparation Endurance & Fatigue",
    prompt: "The idea of continuing NEET preparation after two attempts feels:",
    options: [
      {
        id: "A",
        label: "Still sustainable and meaningful",
        signalImpacts: { long_term_stamina: 3, endurance_base: 2, repetition_fatigue: -2, intrinsic_motivation: 2 }
      },
      {
        id: "B",
        label: "Possible but heavy",
        signalImpacts: { long_term_stamina: 1, endurance_base: 1, repetition_fatigue: 1 }
      },
      {
        id: "C",
        label: "Very difficult to imagine",
        signalImpacts: { long_term_stamina: -1, endurance_base: -1, repetition_fatigue: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "D",
        label: "Exhausting and unsustainable",
        signalImpacts: { long_term_stamina: -2, endurance_base: -2, burnout_sensitivity: 3, repetition_fatigue: 3, acceptance_of_alternatives: 2 }
      }
    ]
  },
  
  {
    id: "11",
    section: "Preparation Endurance & Fatigue",
    prompt: "After your second NEET attempt, you're exploring alternatives because (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Repetition fatigue - can't continue preparation",
        signalImpacts: { repetition_fatigue: 3, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Need faster entry into healthcare career",
        signalImpacts: { alternative_path_readiness: 3, acceptance_of_alternatives: 2, system_facing_level: 1 }
      },
      {
        id: "C",
        label: "Open to exploring meaningful alternatives",
        signalImpacts: { acceptance_of_alternatives: 2, alternative_path_readiness: 2, identity_fusion: -1 }
      },
      {
        id: "D",
        label: "Want to leverage 2+ years of preparation differently",
        signalImpacts: { learning_depth_progression: 2, alternative_path_readiness: 1, acceptance_of_alternatives: 1 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN B: MEDICAL LEARNING ALIGNMENT (13 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "11",
    section: "Medical Learning Alignment",
    prompt: "Having studied Biology twice, you now feel most engaged with (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Human Physiology (deeper understanding now)",
        signalImpacts: { physiology_interest: 3, biology_engagement: 2, biology_concept_affinity: 2, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Genetics & Inheritance (more clarity this time)",
        signalImpacts: { genetics_interest: 3, biology_engagement: 2, biology_concept_affinity: 2, learning_depth_progression: 2 }
      },
      {
        id: "C",
        label: "Ecology & Environment (still interesting)",
        signalImpacts: { ecology_interest: 2, biology_engagement: 1, learning_depth_progression: 0 }
      },
      {
        id: "D",
        label: "Cell Biology (concepts clicking better now)",
        signalImpacts: { biology_concept_affinity: 2, biology_engagement: 1, learning_depth_progression: 1 }
      }
    ]
  },
  
  {
    id: "12",
    section: "Medical Learning Alignment",
    prompt: "Compared to your first attempt, your understanding of Biology feels:",
    options: [
      {
        id: "A",
        label: "Much deeper - things make more sense",
        signalImpacts: { biology_concept_affinity: 3, biology_engagement: 2, learning_depth_progression: 3, comparison_with_first_attempt: 2 }
      },
      {
        id: "B",
        label: "Somewhat improved",
        signalImpacts: { biology_concept_affinity: 1, biology_engagement: 1, learning_depth_progression: 1, comparison_with_first_attempt: 1 }
      },
      {
        id: "C",
        label: "Similar - same level",
        signalImpacts: { biology_concept_affinity: 0, learning_depth_progression: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "D",
        label: "Less clear - too much repetition is confusing",
        signalImpacts: { biology_concept_affinity: -1, biology_engagement: -1, learning_depth_progression: -1, repetition_fatigue: 1 }
      }
    ]
  },
  
  {
    id: "13",
    section: "Medical Learning Alignment",
    prompt: "Your preparation strategy this time is:",
    options: [
      {
        id: "A",
        label: "Completely changed - new approach, new methods",
        signalImpacts: { preparation_strategy_change: 3, adaptability: 2, routine_improvement: 2 }
      },
      {
        id: "B",
        label: "Somewhat changed - tweaked what didn't work",
        signalImpacts: { preparation_strategy_change: 2, adaptability: 1, routine_improvement: 1 }
      },
      {
        id: "C",
        label: "Mostly same - sticking with what I know",
        signalImpacts: { preparation_strategy_change: 0, adaptability: -1 }
      },
      {
        id: "D",
        label: "Less structured than before",
        signalImpacts: { preparation_strategy_change: -1, routine_improvement: -2, execution_base: -1 }
      }
    ]
  },
  
  {
    id: "14",
    section: "Medical Learning Alignment",
    prompt: "Are you studying differently this time?",
    options: [
      {
        id: "A",
        label: "Yes, strategically changed everything",
        signalImpacts: { preparation_strategy_change: 3, self_direction_change: 2, routine_improvement: 2 }
      },
      {
        id: "B",
        label: "Yes, improved specific weak areas",
        signalImpacts: { preparation_strategy_change: 2, self_direction_change: 1, routine_improvement: 1 }
      },
      {
        id: "C",
        label: "Doing mostly the same things",
        signalImpacts: { preparation_strategy_change: 0, self_direction_change: -1 }
      },
      {
        id: "D",
        label: "Less structured - just trying to get through",
        signalImpacts: { preparation_strategy_change: -2, routine_improvement: -2, execution_base: -1 }
      }
    ]
  },
  
  {
    id: "15",
    section: "Medical Learning Alignment",
    prompt: "Human Physiology chapters this time feel:",
    options: [
      {
        id: "A",
        label: "More engaging - I understand systems better now",
        signalImpacts: { physiology_interest: 3, biology_engagement: 3, biology_concept_affinity: 2, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Similar engagement level",
        signalImpacts: { physiology_interest: 2, biology_engagement: 2, learning_depth_progression: 0 }
      },
      {
        id: "C",
        label: "Less engaging - too familiar",
        signalImpacts: { physiology_interest: 0, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Draining - can't connect anymore",
        signalImpacts: { physiology_interest: -2, biology_engagement: -1, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "16",
    section: "Medical Learning Alignment",
    prompt: "When studying Biology this time, you learn best when content is (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Visual (diagrams, flowcharts, anatomy drawings, videos)",
        signalImpacts: { learning_style_visual: 3 }
      },
      {
        id: "B",
        label: "Conceptual (understanding relationships, cause-effect, systems thinking)",
        signalImpacts: { learning_style_conceptual: 3, biology_concept_affinity: 2, learning_depth_progression: 1 }
      },
      {
        id: "C",
        label: "Textual (written explanations, definitions)",
        signalImpacts: { memory_vs_understanding: 1 }
      },
      {
        id: "D",
        label: "Memorization-focused (facts, classifications, terminology)",
        signalImpacts: { memory_vs_understanding: 2 }
      }
    ]
  },
  
  {
    id: "17",
    section: "Medical Learning Alignment",
    prompt: "Chemistry this time feels:",
    options: [
      {
        id: "A",
        label: "More manageable - understanding improved",
        signalImpacts: { chemistry_role: 2, learning_depth_progression: 1, comparison_with_first_attempt: 1 }
      },
      {
        id: "B",
        label: "Similar - same effort needed",
        signalImpacts: { chemistry_role: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Still a struggle",
        signalImpacts: { chemistry_role: -1, comparison_with_first_attempt: -1 }
      },
      {
        id: "D",
        label: "More draining than before",
        signalImpacts: { chemistry_role: -2, repetition_fatigue: 1, comparison_with_first_attempt: -2 }
      }
    ]
  },
  
  {
    id: "18",
    section: "Medical Learning Alignment",
    prompt: "Physics in NEET preparation this time feels:",
    options: [
      {
        id: "A",
        label: "Conceptually clearer now",
        signalImpacts: { physics_role: 2, learning_depth_progression: 1, comparison_with_first_attempt: 1 }
      },
      {
        id: "B",
        label: "Manageable but still effort-heavy",
        signalImpacts: { physics_role: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "More stressful than before",
        signalImpacts: { physics_role: -1, comparison_with_first_attempt: -1, second_attempt_pressure: 1 }
      },
      {
        id: "D",
        label: "More misaligned - can't connect with it",
        signalImpacts: { physics_role: -2, comparison_with_first_attempt: -2 }
      }
    ]
  },
  
  {
    id: "19",
    section: "Medical Learning Alignment",
    prompt: "When solving NEET Biology questions this time, you typically use (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Pattern recognition (recognize question types quickly)",
        signalImpacts: { problem_solving_pattern: 3, learning_depth_progression: 1 }
      },
      {
        id: "B",
        label: "Step-by-step logical breakdown (work through concepts systematically)",
        signalImpacts: { problem_solving_concept: 3, learning_depth_progression: 1 }
      },
      {
        id: "C",
        label: "Process of elimination (narrow down options)",
        signalImpacts: { problem_solving_pattern: 1 }
      },
      {
        id: "D",
        label: "Direct recall (remember the answer)",
        signalImpacts: { memory_vs_understanding: 2 }
      }
    ]
  },
  
  {
    id: "20",
    section: "Medical Learning Alignment",
    prompt: "Overall, studying Biology after two attempts makes you feel:",
    options: [
      {
        id: "A",
        label: "More connected to medicine - understanding deepened",
        signalImpacts: { biology_engagement: 3, biology_concept_affinity: 2, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Curious but uncertain about direction",
        signalImpacts: { biology_engagement: 1, learning_depth_progression: 0 }
      },
      {
        id: "C",
        label: "Neutral - it's just work",
        signalImpacts: { biology_engagement: 0, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Disconnected - lost interest through repetition",
        signalImpacts: { biology_engagement: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "22",
    section: "Medical Learning Alignment",
    prompt: "From your 2+ years of preparation, you developed strengths in (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Deep conceptual understanding of biology",
        signalImpacts: { biology_concept_affinity: 3, learning_depth_progression: 3, biology_engagement: 2 }
      },
      {
        id: "B",
        label: "Problem-solving and analytical thinking",
        signalImpacts: { problem_solving_concept: 3, problem_solving_pattern: 2, learning_depth_progression: 2 }
      },
      {
        id: "C",
        label: "Time management and study discipline",
        signalImpacts: { routine_reliability: 2, execution_base: 2, consistency_under_stress: 2 }
      },
      {
        id: "D",
        label: "Resilience and persistence",
        signalImpacts: { endurance_base: 2, pressure_tolerance: 2, emotional_recovery: 2 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN C: PRESSURE, IDENTITY & EMOTIONAL LOAD (13 Questions - Critical for Repeaters)
  // ============================================================================
  
  {
    id: "21",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Being a 'repeater' makes you feel:",
    options: [
      {
        id: "A",
        label: "It's just a label - doesn't define me",
        signalImpacts: { repeater_identity_stigma: -2, identity_fusion: -1, emotional_recovery: 2 }
      },
      {
        id: "B",
        label: "Somewhat uncomfortable but manageable",
        signalImpacts: { repeater_identity_stigma: 1, identity_fusion: 1 }
      },
      {
        id: "C",
        label: "Heavy - I feel judged",
        signalImpacts: { repeater_identity_stigma: 2, identity_fusion: 2, emotional_recovery: -1, social_comparison_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Defining - I am a repeater, it's my identity",
        signalImpacts: { repeater_identity_stigma: 3, identity_fusion: 3, emotional_recovery: -2, social_comparison_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "22",
    section: "Pressure, Identity & Emotional Load",
    prompt: "When you compare yourself with first-time NEET students, you feel:",
    options: [
      {
        id: "A",
        label: "I have an advantage - more experience",
        signalImpacts: { comparison_sensitivity: -1, pressure_tolerance: 2, social_comparison_sensitivity: -1 }
      },
      {
        id: "B",
        label: "Neutral - we're all preparing",
        signalImpacts: { comparison_sensitivity: 0, social_comparison_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Anxious - they seem more prepared",
        signalImpacts: { comparison_sensitivity: 2, pressure_sensitivity: 2, social_comparison_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Inferior and behind",
        signalImpacts: { comparison_sensitivity: 3, pressure_sensitivity: 3, fear_driven_motivation: 2, social_comparison_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "23",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Your family's reaction to your drop year was:",
    options: [
      {
        id: "A",
        label: "Supportive and understanding",
        signalImpacts: { family_drop_reaction: 2, family_expectation_load: -1, second_attempt_pressure: -1 }
      },
      {
        id: "B",
        label: "Neutral - neither supportive nor critical",
        signalImpacts: { family_drop_reaction: 0, family_expectation_load: 0 }
      },
      {
        id: "C",
        label: "Pressuring - 'you must succeed this time'",
        signalImpacts: { family_drop_reaction: -1, family_expectation_load: 2, second_attempt_pressure: 2, external_pressure_motivation: 2 }
      },
      {
        id: "D",
        label: "Very pressuring - high expectations and disappointment",
        signalImpacts: { family_drop_reaction: -2, family_expectation_load: 3, second_attempt_pressure: 3, external_pressure_motivation: 3, fear_driven_motivation: 2 }
      }
    ]
  },
  
  {
    id: "24",
    section: "Pressure, Identity & Emotional Load",
    prompt: "People in your coaching/college treat you differently because you're repeating:",
    options: [
      {
        id: "A",
        label: "No difference - treated the same",
        signalImpacts: { repeater_identity_stigma: -1, social_comparison_sensitivity: -1 }
      },
      {
        id: "B",
        label: "Slightly different but neutral",
        signalImpacts: { repeater_identity_stigma: 1, social_comparison_sensitivity: 1 }
      },
      {
        id: "C",
        label: "Yes, some negative treatment or comments",
        signalImpacts: { repeater_identity_stigma: 2, social_comparison_sensitivity: 2, emotional_recovery: -1 }
      },
      {
        id: "D",
        label: "Yes, very negative - feel judged or pitied",
        signalImpacts: { repeater_identity_stigma: 3, social_comparison_sensitivity: 3, emotional_recovery: -2, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "25",
    section: "Pressure, Identity & Emotional Load",
    prompt: "After two attempts, paths outside NEET feel (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Acceptable - I'll find another meaningful path",
        signalImpacts: { identity_fusion: -2, emotional_recovery: 2, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Disappointing but worth exploring",
        signalImpacts: { identity_fusion: -1, emotional_recovery: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "Very difficult - feels like failure",
        signalImpacts: { identity_fusion: 2, emotional_recovery: -1, acceptance_of_alternatives: -1 }
      },
      {
        id: "D",
        label: "Impossible - I can't imagine anything else",
        signalImpacts: { identity_fusion: 3, emotional_recovery: -2, fear_driven_motivation: 2, acceptance_of_alternatives: -2 }
      }
    ]
  },
  
  {
    id: "26",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Not getting a good rank after two attempts would feel like:",
    options: [
      {
        id: "A",
        label: "Feedback - I'll explore alternatives",
        signalImpacts: { emotional_recovery: 3, pressure_tolerance: 2, acceptance_of_alternatives: 2 }
      },
      {
        id: "B",
        label: "A setback but not the end",
        signalImpacts: { emotional_recovery: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "A personal failure",
        signalImpacts: { emotional_recovery: -1, fear_driven_motivation: 2, identity_fusion: 1 }
      },
      {
        id: "D",
        label: "The end of my dreams - defining failure",
        signalImpacts: { emotional_recovery: -3, fear_driven_motivation: 3, identity_fusion: 3, repeater_identity_stigma: 2 }
      }
    ]
  },
  
  {
    id: "27",
    section: "Pressure, Identity & Emotional Load",
    prompt: "When comparing yourself with other NEET aspirants, you felt (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "More experienced and prepared",
        signalImpacts: { pressure_tolerance: 3, second_attempt_pressure: -1, comparison_with_first_attempt: 1, social_comparison_sensitivity: -1 }
      },
      {
        id: "B",
        label: "Similar - we're all preparing",
        signalImpacts: { pressure_tolerance: 2, second_attempt_pressure: 0, comparison_with_first_attempt: 0, social_comparison_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Behind or inferior",
        signalImpacts: { pressure_tolerance: 0, pressure_sensitivity: 1, second_attempt_pressure: 2, comparison_with_first_attempt: -1, social_comparison_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Judged or stigmatized",
        signalImpacts: { pressure_tolerance: -2, pressure_sensitivity: 3, second_attempt_pressure: 3, comparison_with_first_attempt: -2, repeater_identity_stigma: 3, social_comparison_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "28",
    section: "Pressure, Identity & Emotional Load",
    prompt: "When you feel overwhelmed during preparation this time, you typically (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Take a short break and return",
        signalImpacts: { pressure_tolerance: 2, recovery_speed: 1, second_attempt_pressure: -1 }
      },
      {
        id: "B",
        label: "Push through anyway (same as before)",
        signalImpacts: { pressure_tolerance: 1, burnout_sensitivity: 1, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Need longer recovery than before",
        signalImpacts: { recovery_speed: -1, pressure_sensitivity: 1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Feel paralyzed for hours/days (worse than before)",
        signalImpacts: { recovery_speed: -2, pressure_sensitivity: 3, burnout_sensitivity: 2, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "29",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Your motivation this time is driven by (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Genuine interest in biology and medicine",
        signalImpacts: { intrinsic_motivation: 3, altruistic_motivation: 1 }
      },
      {
        id: "B",
        label: "Desire to help people",
        signalImpacts: { altruistic_motivation: 2 }
      },
      {
        id: "C",
        label: "Proving others wrong / family expectations",
        signalImpacts: { external_pressure_motivation: 2, fear_driven_motivation: 2, family_expectation_load: 2 }
      },
      {
        id: "D",
        label: "Fear of failure / can't accept alternatives",
        signalImpacts: { fear_driven_motivation: 3, acceptance_of_alternatives: -2, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "30",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Being labeled a 'repeater' makes your identity feel:",
    options: [
      {
        id: "A",
        label: "Flexible - just a phase, not who I am",
        signalImpacts: { identity_fusion: -2, emotional_recovery: 2, repeater_identity_stigma: -1 }
      },
      {
        id: "B",
        label: "Somewhat attached but can shift",
        signalImpacts: { identity_fusion: 1, repeater_identity_stigma: 1 }
      },
      {
        id: "C",
        label: "Strongly attached - 'I am a repeater'",
        signalImpacts: { identity_fusion: 2, repeater_identity_stigma: 2 }
      },
      {
        id: "D",
        label: "Completely tied - my whole identity is 'failed NEET student'",
        signalImpacts: { identity_fusion: 3, emotional_recovery: -2, repeater_identity_stigma: 3, social_comparison_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "31",
    section: "Pressure, Identity & Emotional Load",
    prompt: "If someone suggests alternatives to NEET, you feel (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Open to exploring",
        signalImpacts: { acceptance_of_alternatives: 2, alternative_path_readiness: 2, identity_fusion: -1 }
      },
      {
        id: "B",
        label: "Somewhat resistant but curious",
        signalImpacts: { acceptance_of_alternatives: 0, alternative_path_readiness: 0 }
      },
      {
        id: "C",
        label: "Very resistant - they don't understand",
        signalImpacts: { acceptance_of_alternatives: -1, identity_fusion: 2 }
      },
      {
        id: "D",
        label: "Defensive - feels like giving up",
        signalImpacts: { acceptance_of_alternatives: -2, identity_fusion: 3, fear_driven_motivation: 2 }
      }
    ]
  },
  
  {
    id: "32",
    section: "Pressure, Identity & Emotional Load",
    prompt: "If NEET doesn't happen after two attempts, exploring alternatives feels (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Acceptable - I'll find another meaningful path",
        signalImpacts: { acceptance_of_alternatives: 2, alternative_path_readiness: 2, emotional_recovery: 2 }
      },
      {
        id: "B",
        label: "Difficult but necessary",
        signalImpacts: { acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "C",
        label: "Very difficult - feels like failure",
        signalImpacts: { acceptance_of_alternatives: -1, identity_fusion: 2, emotional_recovery: -1 }
      },
      {
        id: "D",
        label: "Impossible to accept",
        signalImpacts: { acceptance_of_alternatives: -2, alternative_path_readiness: -2, identity_fusion: 3, fear_driven_motivation: 2 }
      }
    ]
  },
  
  {
    id: "33",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Reasons you're exploring alternatives after two attempts (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "High repetition fatigue - need a change",
        signalImpacts: { repetition_fatigue: 3, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Want faster entry into healthcare",
        signalImpacts: { alternative_path_readiness: 3, acceptance_of_alternatives: 2 }
      },
      {
        id: "C",
        label: "Open to meaningful alternatives",
        signalImpacts: { acceptance_of_alternatives: 2, alternative_path_readiness: 2, identity_fusion: -1 }
      },
      {
        id: "D",
        label: "Leverage preparation differently",
        signalImpacts: { learning_depth_progression: 2, alternative_path_readiness: 1, acceptance_of_alternatives: 1 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN D: EXECUTION & LIFE STABILITY (11 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "34",
    section: "Execution & Life Stability",
    prompt: "Your routine this time compared to first attempt is:",
    options: [
      {
        id: "A",
        label: "Much better structured and more effective",
        signalImpacts: { routine_reliability: 3, execution_base: 2, routine_improvement: 3, comparison_with_first_attempt: 2 }
      },
      {
        id: "B",
        label: "Similar level of structure",
        signalImpacts: { routine_reliability: 2, execution_base: 1, routine_improvement: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Less structured",
        signalImpacts: { routine_reliability: 0, execution_base: -1, routine_improvement: -1, comparison_with_first_attempt: -1 }
      },
      {
        id: "D",
        label: "Chaotic - harder to maintain",
        signalImpacts: { routine_reliability: -2, execution_base: -2, routine_improvement: -2, comparison_with_first_attempt: -2 }
      }
    ]
  },
  
  {
    id: "35",
    section: "Execution & Life Stability",
    prompt: "You're more/less self-driven this time compared to first attempt:",
    options: [
      {
        id: "A",
        label: "More self-driven - I know what works",
        signalImpacts: { self_driven_capacity: 3, execution_base: 2, self_direction_change: 2, comparison_with_first_attempt: 1 }
      },
      {
        id: "B",
        label: "Similar level",
        signalImpacts: { self_driven_capacity: 2, execution_base: 1, self_direction_change: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Less self-driven - need more guidance",
        signalImpacts: { self_driven_capacity: 0, self_direction_change: -1, comparison_with_first_attempt: -1 }
      },
      {
        id: "D",
        label: "Much less - dependent on external pressure",
        signalImpacts: { self_driven_capacity: -2, execution_base: -1, self_direction_change: -2, external_pressure_motivation: 2 }
      }
    ]
  },
  
  {
    id: "36",
    section: "Execution & Life Stability",
    prompt: "The coaching environment this time feels:",
    options: [
      {
        id: "A",
        label: "More supportive and helpful",
        signalImpacts: { environment_adaptation: 2, routine_improvement: 1, execution_base: 1 }
      },
      {
        id: "B",
        label: "Similar to before",
        signalImpacts: { environment_adaptation: 0, routine_improvement: 0 }
      },
      {
        id: "C",
        label: "More pressuring",
        signalImpacts: { environment_adaptation: -1, second_attempt_pressure: 2, execution_base: -1 }
      },
      {
        id: "D",
        label: "Toxic - adding stress rather than helping",
        signalImpacts: { environment_adaptation: -2, second_attempt_pressure: 3, burnout_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "37",
    section: "Execution & Life Stability",
    prompt: "During emotionally low phases this time, your effort:",
    options: [
      {
        id: "A",
        label: "Stays consistent (better than before)",
        signalImpacts: { consistency_under_stress: 3, execution_base: 2, routine_improvement: 1, comparison_with_first_attempt: 1 }
      },
      {
        id: "B",
        label: "Drops slightly (similar to before)",
        signalImpacts: { consistency_under_stress: 1, execution_base: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Drops significantly (worse than before)",
        signalImpacts: { consistency_under_stress: -1, execution_base: -1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Stops (much worse than before)",
        signalImpacts: { consistency_under_stress: -3, execution_base: -2, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "38",
    section: "Execution & Life Stability",
    prompt: "Your confidence level this time compared to first attempt is:",
    options: [
      {
        id: "A",
        label: "Higher - I know what I'm doing",
        signalImpacts: { execution_base: 2, pressure_tolerance: 2, comparison_with_first_attempt: 2, learning_depth_progression: 1 }
      },
      {
        id: "B",
        label: "Similar",
        signalImpacts: { execution_base: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Lower - more self-doubt",
        signalImpacts: { execution_base: -1, pressure_sensitivity: 1, comparison_with_first_attempt: -1, second_attempt_pressure: 1 }
      },
      {
        id: "D",
        label: "Much lower - questioning everything",
        signalImpacts: { execution_base: -2, pressure_sensitivity: 2, comparison_with_first_attempt: -2, second_attempt_pressure: 2 }
      }
    ]
  },
  
  {
    id: "39",
    section: "Execution & Life Stability",
    prompt: "Managing distractions this time feels:",
    options: [
      {
        id: "A",
        label: "Easier - better focus",
        signalImpacts: { distraction_control: 3, execution_base: 1, routine_improvement: 1, comparison_with_first_attempt: 1 }
      },
      {
        id: "B",
        label: "Similar",
        signalImpacts: { distraction_control: 2, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "More difficult",
        signalImpacts: { distraction_control: 0, execution_base: -1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Much harder - concentration is worse",
        signalImpacts: { distraction_control: -2, execution_base: -2, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "40",
    section: "Execution & Life Stability",
    prompt: "Over months of this attempt, your consistency was:",
    options: [
      {
        id: "A",
        label: "More stable than first attempt",
        signalImpacts: { consistency_under_stress: 3, execution_base: 2, routine_improvement: 2, comparison_with_first_attempt: 2 }
      },
      {
        id: "B",
        label: "Similar level",
        signalImpacts: { consistency_under_stress: 0, execution_base: 0, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Less stable",
        signalImpacts: { consistency_under_stress: -1, execution_base: -1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Very unstable - harder to maintain",
        signalImpacts: { consistency_under_stress: -2, execution_base: -2, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "41",
    section: "Execution & Life Stability",
    prompt: "When plans fail this time, you usually:",
    options: [
      {
        id: "A",
        label: "Adjust quickly (better than before)",
        signalImpacts: { adaptability: 3, execution_base: 2, routine_improvement: 1, comparison_with_first_attempt: 1 }
      },
      {
        id: "B",
        label: "Try again later (similar response)",
        signalImpacts: { adaptability: 2, execution_base: 1, comparison_with_first_attempt: 0 }
      },
      {
        id: "C",
        label: "Feel stuck (worse than before)",
        signalImpacts: { adaptability: -1, execution_base: -1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Give up temporarily (much worse)",
        signalImpacts: { adaptability: -2, execution_base: -2, consistency_under_stress: -2, comparison_with_first_attempt: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "42",
    section: "Execution & Life Stability",
    prompt: "You think about your first attempt results:",
    options: [
      {
        id: "A",
        label: "Rarely - moved on",
        signalImpacts: { emotional_recovery: 2, comparison_with_first_attempt: -1, social_comparison_sensitivity: -1 }
      },
      {
        id: "B",
        label: "Sometimes - learn from mistakes",
        signalImpacts: { emotional_recovery: 1, preparation_strategy_change: 1 }
      },
      {
        id: "C",
        label: "Often - still affects me",
        signalImpacts: { emotional_recovery: -1, comparison_with_first_attempt: 1, social_comparison_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Constantly - it haunts me",
        signalImpacts: { emotional_recovery: -2, comparison_with_first_attempt: 2, social_comparison_sensitivity: 2, second_attempt_pressure: 2 }
      }
    ]
  },
  
  {
    id: "43",
    section: "Execution & Life Stability",
    prompt: "Responsibility and expectations this time make you feel:",
    options: [
      {
        id: "A",
        label: "Focused and determined",
        signalImpacts: { execution_base: 2, consistency_under_stress: 1, second_attempt_pressure: -1 }
      },
      {
        id: "B",
        label: "Neutral",
        signalImpacts: { execution_base: 0, second_attempt_pressure: 0 }
      },
      {
        id: "C",
        label: "Pressured",
        signalImpacts: { execution_base: -1, pressure_sensitivity: 1, second_attempt_pressure: 2 }
      },
      {
        id: "D",
        label: "Overwhelmed",
        signalImpacts: { execution_base: -2, pressure_sensitivity: 2, second_attempt_pressure: 3 }
      }
    ]
  },
  
  {
    id: "44",
    section: "Execution & Life Stability",
    prompt: "Study strategies that worked well for you during your preparation (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Conceptual understanding over memorization",
        signalImpacts: { learning_style_conceptual: 3, biology_concept_affinity: 2, learning_depth_progression: 2 }
      },
      {
        id: "B",
        label: "Regular revision cycles",
        signalImpacts: { routine_reliability: 2, consistency_under_stress: 2, execution_base: 1 }
      },
      {
        id: "C",
        label: "Practice tests and mock exams",
        signalImpacts: { problem_solving_pattern: 2, execution_base: 1, pressure_tolerance: 1 }
      },
      {
        id: "D",
        label: "Visual learning (diagrams, flowcharts)",
        signalImpacts: { learning_style_visual: 3, biology_engagement: 1 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN E: INTERESTS & HUMAN ORIENTATION (11 Questions - Repeater Adapted)
  // ============================================================================
  
  {
    id: "45",
    section: "Interests & Human Orientation",
    prompt: "Helping people directly still makes you feel:",
    options: [
      {
        id: "A",
        label: "Deeply fulfilled (same as before)",
        signalImpacts: { human_facing_level: 3, altruistic_motivation: 2, patient_facing_comfort: 3, comparison_with_first_attempt: 0 }
      },
      {
        id: "B",
        label: "Satisfied",
        signalImpacts: { human_facing_level: 2, patient_facing_comfort: 2 }
      },
      {
        id: "C",
        label: "Less connected than before",
        signalImpacts: { human_facing_level: 0, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Uncomfortable or disconnected",
        signalImpacts: { human_facing_level: -2, system_facing_level: 2, comparison_with_first_attempt: -2 }
      }
    ]
  },
  
  {
    id: "46",
    section: "Interests & Human Orientation",
    prompt: "After two attempts, you are more drawn to (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Patient interaction (still strong)",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 3, system_facing_level: -1 }
      },
      {
        id: "B",
        label: "Understanding diseases and systems",
        signalImpacts: { human_facing_level: 1, system_facing_level: 1, research_vs_practice_pull: 1 }
      },
      {
        id: "C",
        label: "Research and analysis (more appealing now)",
        signalImpacts: { system_facing_level: 3, research_vs_practice_pull: 3, human_facing_level: -1, alternative_path_readiness: 1 }
      },
      {
        id: "D",
        label: "Any path that gives stability faster",
        signalImpacts: { system_facing_level: 2, human_facing_level: -2, alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      }
    ]
  },
  
  {
    id: "47",
    section: "Interests & Human Orientation",
    prompt: "Explaining concepts to others still feels:",
    options: [
      {
        id: "A",
        label: "Enjoyable (same as before)",
        signalImpacts: { teaching_helping_inclination: 3, interests_teaching: 2, comparison_with_first_attempt: 0 }
      },
      {
        id: "B",
        label: "Okay",
        signalImpacts: { teaching_helping_inclination: 1 }
      },
      {
        id: "C",
        label: "Less engaging than before",
        signalImpacts: { teaching_helping_inclination: -1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Draining",
        signalImpacts: { teaching_helping_inclination: -2, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "48",
    section: "Interests & Human Orientation",
    prompt: "After your preparation journey, you feel more connected to (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Human health and care (still strong)",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 2 }
      },
      {
        id: "B",
        label: "Public health & community impact",
        signalImpacts: { system_facing_level: 2, interests_community: 3, human_facing_level: 1 }
      },
      {
        id: "C",
        label: "Scientific discovery (more appealing)",
        signalImpacts: { system_facing_level: 2, research_vs_practice_pull: 3, interests_research: 2, alternative_path_readiness: 1 }
      },
      {
        id: "D",
        label: "Any stable healthcare career",
        signalImpacts: { system_facing_level: 3, human_facing_level: -1, alternative_path_readiness: 2, acceptance_of_alternatives: 2 }
      }
    ]
  },
  
  {
    id: "49",
    section: "Interests & Human Orientation",
    prompt: "Working with suffering or illness still feels:",
    options: [
      {
        id: "A",
        label: "Meaningful (same as before)",
        signalImpacts: { emotional_resilience_suffering: 3, patient_facing_comfort: 2, human_facing_level: 2, comparison_with_first_attempt: 0 }
      },
      {
        id: "B",
        label: "Heavy but acceptable",
        signalImpacts: { emotional_resilience_suffering: 1, patient_facing_comfort: 1 }
      },
      {
        id: "C",
        label: "More draining than before",
        signalImpacts: { emotional_resilience_suffering: -1, patient_facing_comfort: -1, comparison_with_first_attempt: -1, repetition_fatigue: 1 }
      },
      {
        id: "D",
        label: "Overwhelming - can't handle it",
        signalImpacts: { emotional_resilience_suffering: -3, patient_facing_comfort: -2, human_facing_level: -1, repetition_fatigue: 2 }
      }
    ]
  },
  
  {
    id: "50",
    section: "Interests & Human Orientation",
    prompt: "You are curious about (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "How treatments help people",
        signalImpacts: { human_facing_level: 2, patient_facing_comfort: 2 }
      },
      {
        id: "B",
        label: "Why diseases occur",
        signalImpacts: { research_vs_practice_pull: 2, interests_research: 2, system_facing_level: 1 }
      },
      {
        id: "C",
        label: "How systems function",
        signalImpacts: { system_facing_level: 3, interests_research: 1 }
      },
      {
        id: "D",
        label: "Stable career paths in healthcare",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      }
    ]
  },
  
  {
    id: "51",
    section: "Interests & Human Orientation",
    prompt: "If NEET doesn't happen after two attempts, you'd still want work that feels:",
    options: [
      {
        id: "A",
        label: "Meaningful in healthcare",
        signalImpacts: { altruistic_motivation: 2, intrinsic_motivation: 1, alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "B",
        label: "Stable and respected",
        signalImpacts: { system_facing_level: 1, alternative_path_readiness: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "Interesting and engaging",
        signalImpacts: { intrinsic_motivation: 2, alternative_path_readiness: 1 }
      },
      {
        id: "D",
        label: "Anything that gives direction",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 2, identity_fusion: -1 }
      }
    ]
  },
  
  {
    id: "52",
    section: "Interests & Human Orientation",
    prompt: "After two years of preparation, when you imagine yourself in healthcare, you have:",
    options: [
      {
        id: "A",
        label: "A clear specific role in mind",
        signalImpacts: { identity_fusion: 1, alternative_path_readiness: -1 }
      },
      {
        id: "B",
        label: "A general direction but open to alternatives",
        signalImpacts: { human_facing_level: 2, patient_facing_comfort: 1, alternative_path_readiness: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "An area interest but flexible",
        signalImpacts: { system_facing_level: 1, research_vs_practice_pull: 1, alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "D",
        label: "No specific vision - exploring all options",
        signalImpacts: { identity_fusion: -1, alternative_path_readiness: 2, acceptance_of_alternatives: 2 }
      }
    ]
  },
  
  {
    id: "53",
    section: "Interests & Human Orientation",
    prompt: "Alternative healthcare paths you'd consider (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Allied health (Nursing, Physiotherapy, etc.)",
        signalImpacts: { alternative_path_readiness: 3, acceptance_of_alternatives: 2, human_facing_level: 2 }
      },
      {
        id: "B",
        label: "Biology research and academia",
        signalImpacts: { alternative_path_readiness: 2, interests_research: 3, system_facing_level: 2 }
      },
      {
        id: "C",
        label: "Pharmaceutical and biotech industry",
        signalImpacts: { alternative_path_readiness: 2, system_facing_level: 4 }
      },
      {
        id: "D",
        label: "Public health and community care",
        signalImpacts: { alternative_path_readiness: 2, interests_community: 3, human_facing_level: 1 }
      }
    ]
  },
  
  {
    id: "54",
    section: "Interests & Human Orientation",
    prompt: "Healthcare roles that interest you now (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Direct patient care roles",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 3, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Research and development roles",
        signalImpacts: { interests_research: 3, system_facing_level: 2, alternative_path_readiness: 2 }
      },
      {
        id: "C",
        label: "Healthcare administration and management",
        signalImpacts: { system_facing_level: 2, alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "D",
        label: "Health education and communication",
        signalImpacts: { teaching_helping_inclination: 2, interests_teaching: 2, human_facing_level: 1 }
      }
    ]
  },
  
  {
    id: "55",
    section: "Interests & Human Orientation",
    prompt: "You would prefer work that is (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Faster entry (2-3 years)",
        signalImpacts: { alternative_path_readiness: 3, acceptance_of_alternatives: 2, repetition_fatigue: 2 }
      },
      {
        id: "B",
        label: "Stable and respected",
        signalImpacts: { system_facing_level: 2, alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "Meaningful and impactful",
        signalImpacts: { altruistic_motivation: 2, human_facing_level: 2, alternative_path_readiness: 1 }
      },
      {
        id: "D",
        label: "Leverages my biology preparation",
        signalImpacts: { biology_engagement: 2, learning_depth_progression: 2, alternative_path_readiness: 1 }
      }
    ]
  }
];




