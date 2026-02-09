/**
 * MENTARK — JEE POSSIBILITY LAYER (QUESTIONS)
 * 
 * 50 JEE-specific clarity questions for first-time takers
 * Multi-select where students can have multiple valid answers
 * Each option maps to specific signal impacts
 */

import { JEEPossibilityQuestion } from './types';

export const jeePossibilityQuestions: JEEPossibilityQuestion[] = [
  // ============================================================================
  // DOMAIN A: PREPARATION ENDURANCE & FATIGUE (10 Questions)
  // ============================================================================
  
  {
    id: "1",
    section: "Preparation Endurance & Fatigue",
    prompt: "On most days, how many hours could you study without feeling mentally exhausted?",
    options: [
      {
        id: "A",
        label: "7–9 hours",
        signalImpacts: { study_duration_tolerance: 3, endurance_base: 3 }
      },
      {
        id: "B",
        label: "5–6 hours",
        signalImpacts: { study_duration_tolerance: 2, endurance_base: 2 }
      },
      {
        id: "C",
        label: "3–4 hours",
        signalImpacts: { study_duration_tolerance: 1, endurance_base: 1 }
      },
      {
        id: "D",
        label: "Less than 3 hours",
        signalImpacts: { study_duration_tolerance: -2, endurance_base: -2, burnout_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "2",
    section: "Preparation Endurance & Fatigue",
    prompt: "Revising the same PCM chapters repeatedly feels:",
    options: [
      {
        id: "A",
        label: "Comforting and necessary",
        signalImpacts: { endurance_base: 2, recovery_speed: 1 }
      },
      {
        id: "B",
        label: "Boring but manageable",
        signalImpacts: { endurance_base: 1, burnout_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Draining",
        signalImpacts: { endurance_base: -1, burnout_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Almost unbearable",
        signalImpacts: { endurance_base: -2, burnout_sensitivity: 3, fatigue_accumulation: 2 }
      }
    ]
  },
  
  {
    id: "3",
    section: "Preparation Endurance & Fatigue",
    prompt: "Over the past 6 months, your energy levels during preparation have felt:",
    options: [
      {
        id: "A",
        label: "Mostly stable",
        signalImpacts: { endurance_base: 3, long_term_stamina: 2 }
      },
      {
        id: "B",
        label: "Fluctuating but okay",
        signalImpacts: { endurance_base: 1, long_term_stamina: 0 }
      },
      {
        id: "C",
        label: "Gradually declining",
        signalImpacts: { endurance_base: -1, fatigue_accumulation: 2 }
      },
      {
        id: "D",
        label: "Very inconsistent and heavy",
        signalImpacts: { endurance_base: -2, fatigue_accumulation: 3, burnout_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "4",
    section: "Preparation Endurance & Fatigue",
    prompt: "Your daily JEE routine is:",
    options: [
      {
        id: "A",
        label: "Very structured and consistent",
        signalImpacts: { routine_reliability: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Mostly structured",
        signalImpacts: { routine_reliability: 2, execution_base: 1 }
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
    id: "5",
    section: "Preparation Endurance & Fatigue",
    prompt: "Your preparation feels more:",
    options: [
      {
        id: "A",
        label: "Self-driven and independent",
        signalImpacts: { self_driven_capacity: 3, execution_base: 2 }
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
    id: "6",
    section: "Preparation Endurance & Fatigue",
    prompt: "Near exams, your mental energy feels:",
    options: [
      {
        id: "A",
        label: "Stable",
        signalImpacts: { pressure_tolerance: 3, emotional_recovery: 2 }
      },
      {
        id: "B",
        label: "Slightly drained",
        signalImpacts: { pressure_tolerance: 1, emotional_recovery: 0 }
      },
      {
        id: "C",
        label: "Heavily drained",
        signalImpacts: { pressure_tolerance: -1, emotional_recovery: -1, burnout_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Exhausted",
        signalImpacts: { pressure_tolerance: -2, emotional_recovery: -2, burnout_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "7",
    section: "Preparation Endurance & Fatigue",
    prompt: "On most days, you completed:",
    options: [
      {
        id: "A",
        label: "Almost all planned work",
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
        label: "Very little",
        signalImpacts: { execution_base: -2, routine_reliability: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "8",
    section: "Preparation Endurance & Fatigue",
    prompt: "JEE pressure generally:",
    options: [
      {
        id: "A",
        label: "Improved my focus",
        signalImpacts: { pressure_tolerance: 3, intrinsic_motivation: 2 }
      },
      {
        id: "B",
        label: "Had little effect",
        signalImpacts: { pressure_tolerance: 0 }
      },
      {
        id: "C",
        label: "Reduced my focus",
        signalImpacts: { pressure_sensitivity: 2, pressure_tolerance: -1 }
      },
      {
        id: "D",
        label: "Overwhelmed me",
        signalImpacts: { pressure_sensitivity: 3, pressure_tolerance: -2, burnout_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "9",
    section: "Preparation Endurance & Fatigue",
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
  
  {
    id: "10",
    section: "Preparation Endurance & Fatigue",
    prompt: "Overall, JEE preparation feels:",
    options: [
      {
        id: "A",
        label: "Sustainable and manageable",
        signalImpacts: { endurance_base: 3, long_term_stamina: 2 }
      },
      {
        id: "B",
        label: "Heavy but manageable",
        signalImpacts: { endurance_base: 1, long_term_stamina: 0 }
      },
      {
        id: "C",
        label: "Stressful and draining",
        signalImpacts: { endurance_base: -1, burnout_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Overwhelming and unsustainable",
        signalImpacts: { endurance_base: -2, burnout_sensitivity: 3, fatigue_accumulation: 3 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN B: ENGINEERING LEARNING ALIGNMENT (12 Questions)
  // ============================================================================
  
  {
    id: "11",
    section: "Engineering Learning Alignment",
    prompt: "You prefer solving:",
    options: [
      {
        id: "A",
        label: "Fewer, deep problems",
        signalImpacts: { concept_vs_problem_solving: 3, learning_style_conceptual: 3, problem_solving_pattern: 2 }
      },
      {
        id: "B",
        label: "Balanced mix",
        signalImpacts: { concept_vs_problem_solving: 0, problem_solving_pattern: 1 }
      },
      {
        id: "C",
        label: "Many similar problems",
        signalImpacts: { concept_vs_problem_solving: -1, problem_solving_pattern: 2 }
      },
      {
        id: "D",
        label: "Short, quick problems",
        signalImpacts: { concept_vs_problem_solving: -2, problem_solving_pattern: 1 }
      }
    ]
  },
  
  {
    id: "12",
    section: "Engineering Learning Alignment",
    prompt: "Abstract concepts (vectors, fields, calculus) feel:",
    options: [
      {
        id: "A",
        label: "Interesting and engaging",
        signalImpacts: { learning_style_conceptual: 3, theoretical_vs_applied_preference: 2 }
      },
      {
        id: "B",
        label: "Okay with effort",
        signalImpacts: { learning_style_conceptual: 1, theoretical_vs_applied_preference: 0 }
      },
      {
        id: "C",
        label: "Confusing",
        signalImpacts: { learning_style_conceptual: -1, theoretical_vs_applied_preference: -1 }
      },
      {
        id: "D",
        label: "Very difficult",
        signalImpacts: { learning_style_conceptual: -2, theoretical_vs_applied_preference: -2 }
      }
    ]
  },
  
  {
    id: "13",
    section: "Engineering Learning Alignment",
    prompt: "When you make mistakes in PCM:",
    options: [
      {
        id: "A",
        label: "Analyze deeply to understand why",
        signalImpacts: { problem_solving_pattern: 3, concept_vs_problem_solving: 2 }
      },
      {
        id: "B",
        label: "Note and move on",
        signalImpacts: { problem_solving_pattern: 1 }
      },
      {
        id: "C",
        label: "Feel frustrated",
        signalImpacts: { problem_solving_pattern: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Feel demotivated",
        signalImpacts: { problem_solving_pattern: -2, pressure_sensitivity: 2, emotional_recovery: -1 }
      }
    ]
  },
  
  {
    id: "14",
    section: "Engineering Learning Alignment",
    prompt: "Under time pressure in tests, you:",
    options: [
      {
        id: "A",
        label: "Think clearly and perform well",
        signalImpacts: { pressure_tolerance: 3, consistency_under_stress: 2 }
      },
      {
        id: "B",
        label: "Manage with effort",
        signalImpacts: { pressure_tolerance: 1, consistency_under_stress: 0 }
      },
      {
        id: "C",
        label: "Panic slightly",
        signalImpacts: { pressure_sensitivity: 2, pressure_tolerance: -1, consistency_under_stress: -1 }
      },
      {
        id: "D",
        label: "Panic heavily",
        signalImpacts: { pressure_sensitivity: 3, pressure_tolerance: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "15",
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
    id: "16",
    section: "Engineering Learning Alignment",
    prompt: "Understanding \"why\" in Physics/Math feels:",
    options: [
      {
        id: "A",
        label: "Very important",
        signalImpacts: { learning_style_conceptual: 3, concept_vs_problem_solving: 3 }
      },
      {
        id: "B",
        label: "Important",
        signalImpacts: { learning_style_conceptual: 1, concept_vs_problem_solving: 1 }
      },
      {
        id: "C",
        label: "Not very important",
        signalImpacts: { learning_style_conceptual: -1, concept_vs_problem_solving: -1 }
      },
      {
        id: "D",
        label: "Unnecessary",
        signalImpacts: { learning_style_conceptual: -2, concept_vs_problem_solving: -2 }
      }
    ]
  },
  
  {
    id: "17",
    section: "Engineering Learning Alignment",
    prompt: "When a study method fails, you:",
    options: [
      {
        id: "A",
        label: "Change approach quickly",
        signalImpacts: { adaptability: 3, consistency_under_stress: 1 }
      },
      {
        id: "B",
        label: "Ask for guidance",
        signalImpacts: { adaptability: 1 }
      },
      {
        id: "C",
        label: "Repeat same method",
        signalImpacts: { adaptability: -1, consistency_under_stress: -1 }
      },
      {
        id: "D",
        label: "Feel stuck",
        signalImpacts: { adaptability: -2, consistency_under_stress: -2, emotional_recovery: -1 }
      }
    ]
  },
  
  {
    id: "18",
    section: "Engineering Learning Alignment",
    prompt: "The PCM subject you enjoyed most:",
    options: [
      {
        id: "A",
        label: "Physics",
        signalImpacts: { physics_engagement: 3 }
      },
      {
        id: "B",
        label: "Mathematics",
        signalImpacts: { mathematics_engagement: 3 }
      },
      {
        id: "C",
        label: "Chemistry",
        signalImpacts: { chemistry_engagement: 3 }
      },
      {
        id: "D",
        label: "None strongly",
        signalImpacts: { physics_engagement: -1, mathematics_engagement: -1, chemistry_engagement: -1 }
      }
    ]
  },
  
  {
    id: "19",
    section: "Engineering Learning Alignment",
    prompt: "The PCM subject that drained you most:",
    options: [
      {
        id: "A",
        label: "Physics",
        signalImpacts: { physics_engagement: -2 }
      },
      {
        id: "B",
        label: "Mathematics",
        signalImpacts: { mathematics_engagement: -2 }
      },
      {
        id: "C",
        label: "Chemistry",
        signalImpacts: { chemistry_engagement: -2 }
      },
      {
        id: "D",
        label: "All equally",
        signalImpacts: { physics_engagement: -1, mathematics_engagement: -1, chemistry_engagement: -1, pcm_balance: -2 }
      }
    ]
  },
  
  {
    id: "20",
    section: "Engineering Learning Alignment",
    prompt: "When stuck on a hard PCM problem, you usually:",
    options: [
      {
        id: "A",
        label: "Stay until clarity - analyze deeply",
        signalImpacts: { problem_solving_pattern: 3, concept_vs_problem_solving: 2 }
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
    id: "21",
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
    id: "22",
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

  // ============================================================================
  // DOMAIN C: PRESSURE, IDENTITY & EMOTIONAL LOAD (10 Questions)
  // ============================================================================
  
  {
    id: "23",
    section: "Pressure, Identity & Emotional Load",
    prompt: "After poor results, you usually:",
    options: [
      {
        id: "A",
        label: "Reflect and adjust quickly",
        signalImpacts: { emotional_recovery: 3, adaptability: 2, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Feel low briefly then recover",
        signalImpacts: { emotional_recovery: 1, pressure_tolerance: 0 }
      },
      {
        id: "C",
        label: "Overthink and stress",
        signalImpacts: { emotional_recovery: -1, pressure_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Lose motivation significantly",
        signalImpacts: { emotional_recovery: -2, pressure_sensitivity: 3, fear_driven_motivation: 2 }
      }
    ]
  },
  
  {
    id: "24",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Peer comparison:",
    options: [
      {
        id: "A",
        label: "Motivates me",
        signalImpacts: { comparison_sensitivity: 0, social_comparison_sensitivity: 0, intrinsic_motivation: 1 }
      },
      {
        id: "B",
        label: "Barely affects me",
        signalImpacts: { comparison_sensitivity: -2, social_comparison_sensitivity: -2, pressure_tolerance: 2 }
      },
      {
        id: "C",
        label: "Lowers confidence",
        signalImpacts: { comparison_sensitivity: 2, social_comparison_sensitivity: 2, pressure_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Strongly affects me negatively",
        signalImpacts: { comparison_sensitivity: 3, social_comparison_sensitivity: 3, pressure_sensitivity: 3, emotional_recovery: -1 }
      }
    ]
  },
  
  {
    id: "25",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Family expectations feel:",
    options: [
      {
        id: "A",
        label: "Supportive and realistic",
        signalImpacts: { family_expectation_load: -2, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Neutral",
        signalImpacts: { family_expectation_load: 0 }
      },
      {
        id: "C",
        label: "Pressuring",
        signalImpacts: { family_expectation_load: 2, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Overwhelming",
        signalImpacts: { family_expectation_load: 3, pressure_sensitivity: 3, external_pressure_motivation: 2 }
      }
    ]
  },
  
  {
    id: "26",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Exam stress affected your health/motivation:",
    options: [
      {
        id: "A",
        label: "Very little",
        signalImpacts: { pressure_tolerance: 3, emotional_recovery: 2 }
      },
      {
        id: "B",
        label: "Slightly",
        signalImpacts: { pressure_tolerance: 1, pressure_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Significantly",
        signalImpacts: { pressure_sensitivity: 2, emotional_recovery: -1, burnout_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Severely",
        signalImpacts: { pressure_sensitivity: 3, emotional_recovery: -2, burnout_sensitivity: 3 }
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
    prompt: "After setbacks, you recover:",
    options: [
      {
        id: "A",
        label: "Quickly - within hours",
        signalImpacts: { emotional_recovery: 3, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Gradually - within a day",
        signalImpacts: { emotional_recovery: 2 }
      },
      {
        id: "C",
        label: "Slowly - takes a few days",
        signalImpacts: { emotional_recovery: 0, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "With difficulty - takes a week or more",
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
    prompt: "Fear generally:",
    options: [
      {
        id: "A",
        label: "Motivates me",
        signalImpacts: { fear_driven_motivation: 2, pressure_tolerance: 1 }
      },
      {
        id: "B",
        label: "Has mixed effect",
        signalImpacts: { fear_driven_motivation: 0, pressure_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Holds me back",
        signalImpacts: { fear_driven_motivation: -1, pressure_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Paralyzes me",
        signalImpacts: { fear_driven_motivation: -2, pressure_sensitivity: 3, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "32",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Right now, you prefer:",
    options: [
      {
        id: "A",
        label: "Stability",
        signalImpacts: { pressure_sensitivity: -1, alternative_path_readiness: -1 }
      },
      {
        id: "B",
        label: "Balanced growth",
        signalImpacts: { pressure_tolerance: 1 }
      },
      {
        id: "C",
        label: "Challenge",
        signalImpacts: { pressure_tolerance: 2, intrinsic_motivation: 2 }
      },
      {
        id: "D",
        label: "Flexibility",
        signalImpacts: { alternative_path_readiness: 2, adaptability: 2 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN D: EXECUTION & LIFE STABILITY (10 Questions)
  // ============================================================================
  
  {
    id: "33",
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
    id: "34",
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
    id: "35",
    section: "Execution & Life Stability",
    prompt: "Your consistency under stress is:",
    options: [
      {
        id: "A",
        label: "Strong - stress doesn't affect my routine",
        signalImpacts: { consistency_under_stress: 3, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Moderate - manageable",
        signalImpacts: { consistency_under_stress: 1 }
      },
      {
        id: "C",
        label: "Weak - stress disrupts me",
        signalImpacts: { consistency_under_stress: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Very weak - constant disruption",
        signalImpacts: { consistency_under_stress: -2, pressure_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "36",
    section: "Execution & Life Stability",
    prompt: "When uncertain, you usually:",
    options: [
      {
        id: "A",
        label: "Act and explore",
        signalImpacts: { adaptability: 3, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Seek advice",
        signalImpacts: { adaptability: 1 }
      },
      {
        id: "C",
        label: "Wait and see",
        signalImpacts: { adaptability: -1 }
      },
      {
        id: "D",
        label: "Avoid decision",
        signalImpacts: { adaptability: -2, consistency_under_stress: -1 }
      }
    ]
  },
  
  {
    id: "37",
    section: "Execution & Life Stability",
    prompt: "Your time management is:",
    options: [
      {
        id: "A",
        label: "Excellent",
        signalImpacts: { execution_base: 3, routine_reliability: 3 }
      },
      {
        id: "B",
        label: "Good",
        signalImpacts: { execution_base: 2, routine_reliability: 2 }
      },
      {
        id: "C",
        label: "Average",
        signalImpacts: { execution_base: 1, routine_reliability: 1 }
      },
      {
        id: "D",
        label: "Poor",
        signalImpacts: { execution_base: -2, routine_reliability: -2 }
      }
    ]
  },
  
  {
    id: "38",
    section: "Execution & Life Stability",
    prompt: "Your study environment is:",
    options: [
      {
        id: "A",
        label: "Excellent - minimal distractions",
        signalImpacts: { distraction_control: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Good - manageable",
        signalImpacts: { distraction_control: 1, execution_base: 1 }
      },
      {
        id: "C",
        label: "Challenging - many distractions",
        signalImpacts: { distraction_control: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Very difficult - constant interruptions",
        signalImpacts: { distraction_control: -2, execution_base: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "39",
    section: "Execution & Life Stability",
    prompt: "Your ability to stick to plans is:",
    options: [
      {
        id: "A",
        label: "Very strong",
        signalImpacts: { routine_reliability: 3, execution_base: 3, consistency_under_stress: 2 }
      },
      {
        id: "B",
        label: "Moderate",
        signalImpacts: { routine_reliability: 2, execution_base: 2 }
      },
      {
        id: "C",
        label: "Weak",
        signalImpacts: { routine_reliability: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Very weak",
        signalImpacts: { routine_reliability: -2, execution_base: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "40",
    section: "Execution & Life Stability",
    prompt: "Applying PCM concepts to real problems feels:",
    options: [
      {
        id: "A",
        label: "Enjoyable and engaging",
        signalImpacts: { practical_application_interest: 3, innovation_interest: 2 }
      },
      {
        id: "B",
        label: "Neutral",
        signalImpacts: { practical_application_interest: 0 }
      },
      {
        id: "C",
        label: "Stressful",
        signalImpacts: { practical_application_interest: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Confusing and difficult",
        signalImpacts: { practical_application_interest: -2, concept_vs_problem_solving: -1 }
      }
    ]
  },
  
  {
    id: "41",
    section: "Execution & Life Stability",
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
  
  {
    id: "42",
    section: "Execution & Life Stability",
    prompt: "You're comfortable with uncertainty for:",
    options: [
      {
        id: "A",
        label: "Several years",
        signalImpacts: { alternative_path_readiness: 2, adaptability: 2 }
      },
      {
        id: "B",
        label: "A short time",
        signalImpacts: { alternative_path_readiness: 0 }
      },
      {
        id: "C",
        label: "Very little time",
        signalImpacts: { alternative_path_readiness: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Not at all",
        signalImpacts: { alternative_path_readiness: -2, pressure_sensitivity: 2 }
      }
    ]
  },

  // ============================================================================
  // DOMAIN E: CAREER & TECHNICAL ORIENTATION (8 Questions)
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
        signalImpacts: { burnout_sensitivity: 2, emotional_recovery: 2 }
      }
    ]
  }
];




