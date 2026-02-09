/**
 * MENTARK — NEET POSSIBILITY LAYER (QUESTIONS - 12TH)
 * 
 * 55 NEET-specific clarity questions for 12th students who have completed NEET
 * Multi-select where students can have multiple valid answers (22/55 = 40%)
 * Each option maps to specific signal impacts
 * Post-attempt framing: "after your NEET attempt", "during your preparation", etc.
 */

import { NEETPossibilityQuestion } from './types';

export const neetPossibilityQuestions12th: NEETPossibilityQuestion[] = [
  // ============================================================================
  // DOMAIN A: PREPARATION ENDURANCE & FATIGUE (9 Questions)
  // ============================================================================
  
  {
    id: "1",
    section: "Preparation Endurance & Fatigue",
    prompt: "During your NEET preparation, your typical study hours were (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "7–9 hours daily consistently",
        signalImpacts: { study_duration_tolerance: 3, endurance_base: 3 }
      },
      {
        id: "B",
        label: "5–6 hours daily consistently",
        signalImpacts: { study_duration_tolerance: 2, endurance_base: 2 }
      },
      {
        id: "C",
        label: "3–4 hours daily consistently",
        signalImpacts: { study_duration_tolerance: 1, endurance_base: 1 }
      },
      {
        id: "D",
        label: "Variable based on energy and schedule",
        signalImpacts: { study_duration_tolerance: 0, endurance_base: 0, adaptability: 1 }
      }
    ]
  },
  
  {
    id: "2",
    section: "Preparation Endurance & Fatigue",
    prompt: "During your NEET preparation, revising the same Biology chapters repeatedly felt:",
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
    prompt: "Over the course of your NEET preparation, your energy levels felt:",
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
    prompt: "During your preparation, after a tough study week, recovery usually took:",
    options: [
      {
        id: "A",
        label: "One good night's rest",
        signalImpacts: { recovery_speed: 3, endurance_base: 2 }
      },
      {
        id: "B",
        label: "A weekend",
        signalImpacts: { recovery_speed: 2, endurance_base: 1 }
      },
      {
        id: "C",
        label: "Several days",
        signalImpacts: { recovery_speed: 1, endurance_base: -1 }
      },
      {
        id: "D",
        label: "I never fully felt recovered",
        signalImpacts: { recovery_speed: -2, endurance_base: -2, burnout_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "5",
    section: "Preparation Endurance & Fatigue",
    prompt: "What helped you manage long coaching schedules (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Structure and routine",
        signalImpacts: { endurance_base: 1, routine_reliability: 2 }
      },
      {
        id: "B",
        label: "Peer support and study groups",
        signalImpacts: { endurance_base: 0, adaptability: 1 }
      },
      {
        id: "C",
        label: "Teacher guidance and feedback",
        signalImpacts: { endurance_base: 0, self_driven_capacity: -1 }
      },
      {
        id: "D",
        label: "It was challenging to manage",
        signalImpacts: { endurance_base: -1, pressure_sensitivity: 2, burnout_sensitivity: 1 }
      }
    ]
  },
  
  {
    id: "6",
    section: "Preparation Endurance & Fatigue",
    prompt: "After your NEET attempt, thinking about another year of preparation makes you feel:",
    options: [
      {
        id: "A",
        label: "I can manage it if needed",
        signalImpacts: { long_term_stamina: 3, endurance_base: 2, acceptance_of_alternatives: -1 }
      },
      {
        id: "B",
        label: "It will be tough but possible",
        signalImpacts: { long_term_stamina: 1, endurance_base: 1, acceptance_of_alternatives: 0 }
      },
      {
        id: "C",
        label: "It feels very heavy",
        signalImpacts: { long_term_stamina: -1, endurance_base: -1, fatigue_accumulation: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "D",
        label: "I feel exhausted just thinking about it",
        signalImpacts: { long_term_stamina: -2, endurance_base: -2, burnout_sensitivity: 3, fatigue_accumulation: 3, acceptance_of_alternatives: 2 }
      }
    ]
  },
  
  {
    id: "7",
    section: "Preparation Endurance & Fatigue",
    prompt: "Your motivation to pursue medicine comes from (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Genuine interest in biology and health",
        signalImpacts: { intrinsic_motivation: 2 }
      },
      {
        id: "B",
        label: "Desire to help people",
        signalImpacts: { altruistic_motivation: 2 }
      },
      {
        id: "C",
        label: "Intellectual challenge and problem-solving",
        signalImpacts: { intrinsic_motivation: 1 }
      },
      {
        id: "D",
        label: "Family/cultural expectations",
        signalImpacts: { external_pressure_motivation: 2, family_expectation_load: 2, identity_fusion: 1 }
      }
    ]
  },
  
  {
    id: "8",
    section: "Preparation Endurance & Fatigue",
    prompt: "During preparation breaks, you mostly felt:",
    options: [
      {
        id: "A",
        label: "Refreshed",
        signalImpacts: { recovery_speed: 2, endurance_base: 1 }
      },
      {
        id: "B",
        label: "Slightly restless",
        signalImpacts: { recovery_speed: 1 }
      },
      {
        id: "C",
        label: "Guilty",
        signalImpacts: { recovery_speed: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "More tired than before",
        signalImpacts: { recovery_speed: -2, endurance_base: -1, burnout_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "9",
    section: "Preparation Endurance & Fatigue",
    prompt: "After your NEET attempt, you're exploring alternative paths because (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Your rank/score wasn't as expected",
        signalImpacts: { emotional_recovery: -1, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "B",
        label: "You want to explore other healthcare options",
        signalImpacts: { acceptance_of_alternatives: 2, alternative_path_readiness: 2, identity_fusion: -1 }
      },
      {
        id: "C",
        label: "You're interested in faster-entry paths",
        signalImpacts: { acceptance_of_alternatives: 2, alternative_path_readiness: 2, long_term_stamina: -1 }
      },
      {
        id: "D",
        label: "You want to understand all available options",
        signalImpacts: { acceptance_of_alternatives: 1, alternative_path_readiness: 1, identity_fusion: -1 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN B: MEDICAL LEARNING ALIGNMENT (13 Questions)
  // ============================================================================
  
  {
    id: "10",
    section: "Medical Learning Alignment",
    prompt: "During your NEET preparation, when studying Biology, you felt most engaged with (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Human Physiology (body systems, how organs work)",
        signalImpacts: { physiology_interest: 3, biology_engagement: 2, biology_concept_affinity: 2 }
      },
      {
        id: "B",
        label: "Genetics & Inheritance (DNA, heredity, molecular biology)",
        signalImpacts: { genetics_interest: 3, biology_engagement: 2, biology_concept_affinity: 2 }
      },
      {
        id: "C",
        label: "Ecology & Environment (ecosystems, biodiversity)",
        signalImpacts: { ecology_interest: 2, biology_engagement: 1 }
      },
      {
        id: "D",
        label: "Cell Biology (cellular processes, organelles)",
        signalImpacts: { biology_concept_affinity: 2, biology_engagement: 1 }
      }
    ]
  },
  
  {
    id: "11",
    section: "Medical Learning Alignment",
    prompt: "Microbiology chapters (bacteria, viruses, immunity) felt:",
    options: [
      {
        id: "A",
        label: "Fascinating and relevant",
        signalImpacts: { microbiology_interest: 3, biology_engagement: 2 }
      },
      {
        id: "B",
        label: "Important but technical",
        signalImpacts: { microbiology_interest: 1, biology_engagement: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { microbiology_interest: 0 }
      },
      {
        id: "D",
        label: "Less engaging than other biology areas",
        signalImpacts: { microbiology_interest: -1, biology_engagement: -1 }
      }
    ]
  },
  
  {
    id: "12",
    section: "Medical Learning Alignment",
    prompt: "When studying Biology, you learn best when content is (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Visual (diagrams, flowcharts, anatomy drawings, videos)",
        signalImpacts: { learning_style_visual: 3 }
      },
      {
        id: "B",
        label: "Textual (written explanations, definitions, step-by-step processes)",
        signalImpacts: { memory_vs_understanding: 1 }
      },
      {
        id: "C",
        label: "Conceptual (understanding relationships, cause-effect, systems thinking)",
        signalImpacts: { learning_style_conceptual: 3, biology_concept_affinity: 2 }
      },
      {
        id: "D",
        label: "Memorization-focused (facts, classifications, terminology)",
        signalImpacts: { memory_vs_understanding: 2 }
      }
    ]
  },
  
  {
    id: "13",
    section: "Medical Learning Alignment",
    prompt: "Human Physiology chapters felt:",
    options: [
      {
        id: "A",
        label: "Very engaging",
        signalImpacts: { physiology_interest: 3, biology_engagement: 3, biology_concept_affinity: 2 }
      },
      {
        id: "B",
        label: "Moderately engaging",
        signalImpacts: { physiology_interest: 2, biology_engagement: 2 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { physiology_interest: 0 }
      },
      {
        id: "D",
        label: "Difficult to connect with",
        signalImpacts: { physiology_interest: -2, biology_engagement: -1 }
      }
    ]
  },
  
  {
    id: "14",
    section: "Medical Learning Alignment",
    prompt: "Genetics and inheritance topics felt:",
    options: [
      {
        id: "A",
        label: "Fascinating",
        signalImpacts: { genetics_interest: 3, biology_engagement: 2, biology_concept_affinity: 2 }
      },
      {
        id: "B",
        label: "Interesting but complex",
        signalImpacts: { genetics_interest: 1, biology_engagement: 1 }
      },
      {
        id: "C",
        label: "Hard to follow",
        signalImpacts: { genetics_interest: -1, biology_concept_affinity: -1 }
      },
      {
        id: "D",
        label: "Uninteresting",
        signalImpacts: { genetics_interest: -2, biology_engagement: -1 }
      }
    ]
  },
  
  {
    id: "15",
    section: "Medical Learning Alignment",
    prompt: "Ecology and environment chapters made you feel:",
    options: [
      {
        id: "A",
        label: "Curious and involved",
        signalImpacts: { ecology_interest: 3, biology_engagement: 2 }
      },
      {
        id: "B",
        label: "Somewhat interested",
        signalImpacts: { ecology_interest: 1, biology_engagement: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { ecology_interest: 0 }
      },
      {
        id: "D",
        label: "Detached",
        signalImpacts: { ecology_interest: -1, biology_engagement: -1 }
      }
    ]
  },
  
  {
    id: "16",
    section: "Medical Learning Alignment",
    prompt: "Cell Biology topics felt:",
    options: [
      {
        id: "A",
        label: "Intellectually satisfying",
        signalImpacts: { biology_concept_affinity: 3, biology_engagement: 2 }
      },
      {
        id: "B",
        label: "Okay with effort",
        signalImpacts: { biology_concept_affinity: 1, biology_engagement: 1 }
      },
      {
        id: "C",
        label: "Confusing",
        signalImpacts: { biology_concept_affinity: -1 }
      },
      {
        id: "D",
        label: "Mechanical",
        signalImpacts: { biology_concept_affinity: -2, biology_engagement: -1 }
      }
    ]
  },
  
  {
    id: "17",
    section: "Medical Learning Alignment",
    prompt: "When studying Biology, you preferred:",
    options: [
      {
        id: "A",
        label: "Understanding processes deeply",
        signalImpacts: { biology_concept_affinity: 3, memory_vs_understanding: -1, learning_style_conceptual: 2 }
      },
      {
        id: "B",
        label: "Memorizing with logic",
        signalImpacts: { memory_vs_understanding: 2, biology_concept_affinity: 1 }
      },
      {
        id: "C",
        label: "Memorizing directly",
        signalImpacts: { memory_vs_understanding: 3, biology_concept_affinity: -1 }
      },
      {
        id: "D",
        label: "Just finishing the syllabus",
        signalImpacts: { biology_engagement: -2, biology_concept_affinity: -2 }
      }
    ]
  },
  
  {
    id: "18",
    section: "Medical Learning Alignment",
    prompt: "Chemistry felt more like (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "A helpful support for understanding biology",
        signalImpacts: { chemistry_role: 2 }
      },
      {
        id: "B",
        label: "A necessary requirement (must do)",
        signalImpacts: { chemistry_role: 0 }
      },
      {
        id: "C",
        label: "Could be interesting if not for NEET pressure",
        signalImpacts: { chemistry_role: 1 }
      },
      {
        id: "D",
        label: "A constant struggle that drains energy",
        signalImpacts: { chemistry_role: -2 }
      }
    ]
  },
  
  {
    id: "19",
    section: "Medical Learning Alignment",
    prompt: "Physics in NEET preparation felt:",
    options: [
      {
        id: "A",
        label: "Conceptually interesting",
        signalImpacts: { physics_role: 2 }
      },
      {
        id: "B",
        label: "Manageable but effort-heavy",
        signalImpacts: { physics_role: 0 }
      },
      {
        id: "C",
        label: "Stressful",
        signalImpacts: { physics_role: -1 }
      },
      {
        id: "D",
        label: "Misaligned with my strengths",
        signalImpacts: { physics_role: -2 }
      }
    ]
  },
  
  {
    id: "20",
    section: "Medical Learning Alignment",
    prompt: "When solving NEET Biology questions, you typically use (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Pattern recognition (recognize question types quickly)",
        signalImpacts: { problem_solving_pattern: 3 }
      },
      {
        id: "B",
        label: "Step-by-step logical breakdown (work through concepts systematically)",
        signalImpacts: { problem_solving_concept: 3 }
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
    id: "21",
    section: "Medical Learning Alignment",
    prompt: "Overall, studying Biology made you feel:",
    options: [
      {
        id: "A",
        label: "Connected to medicine",
        signalImpacts: { biology_engagement: 3, biology_concept_affinity: 2 }
      },
      {
        id: "B",
        label: "Curious but unsure",
        signalImpacts: { biology_engagement: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { biology_engagement: 0 }
      },
      {
        id: "D",
        label: "Disconnected",
        signalImpacts: { biology_engagement: -2 }
      }
    ]
  },
  
  {
    id: "22",
    section: "Medical Learning Alignment",
    prompt: "From your NEET preparation, you developed strengths in (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Understanding biological systems and processes",
        signalImpacts: { biology_concept_affinity: 2, learning_style_conceptual: 2 }
      },
      {
        id: "B",
        label: "Memorizing and recalling medical facts",
        signalImpacts: { memory_vs_understanding: 2 }
      },
      {
        id: "C",
        label: "Connecting concepts across subjects",
        signalImpacts: { biology_concept_affinity: 2, learning_style_conceptual: 1 }
      },
      {
        id: "D",
        label: "Problem-solving in Biology",
        signalImpacts: { problem_solving_concept: 2, problem_solving_pattern: 1 }
      },
      {
        id: "E",
        label: "Time management and study planning",
        signalImpacts: { execution_base: 2, routine_reliability: 1 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN C: PRESSURE, IDENTITY & EMOTIONAL LOAD (11 Questions)
  // ============================================================================
  
  {
    id: "23",
    section: "Pressure, Identity & Emotional Load",
    prompt: "After your NEET attempt, the idea of working in medicine feels:",
    options: [
      {
        id: "A",
        label: "Naturally appealing",
        signalImpacts: { intrinsic_motivation: 2, identity_fusion: 1 }
      },
      {
        id: "B",
        label: "A strong ambition",
        signalImpacts: { identity_fusion: 2 }
      },
      {
        id: "C",
        label: "A family expectation",
        signalImpacts: { external_pressure_motivation: 2, family_expectation_load: 2, identity_fusion: 1 }
      },
      {
        id: "D",
        label: "An obligation",
        signalImpacts: { external_pressure_motivation: 3, family_expectation_load: 3, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "24",
    section: "Pressure, Identity & Emotional Load",
    prompt: "When considering paths outside NEET, you feel (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "I'll find another meaningful path",
        signalImpacts: { identity_fusion: -2, emotional_recovery: 2, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Disappointed but hopeful",
        signalImpacts: { identity_fusion: -1, emotional_recovery: 1, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "C",
        label: "Lost",
        signalImpacts: { identity_fusion: 2, emotional_recovery: -1, acceptance_of_alternatives: -1 }
      },
      {
        id: "D",
        label: "Like I've failed myself",
        signalImpacts: { identity_fusion: 3, emotional_recovery: -2, fear_driven_motivation: 2, acceptance_of_alternatives: -2 }
      }
    ]
  },
  
  {
    id: "25",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Family expectations about NEET feel:",
    options: [
      {
        id: "A",
        label: "Supportive",
        signalImpacts: { family_expectation_load: -1 }
      },
      {
        id: "B",
        label: "Encouraging but heavy",
        signalImpacts: { family_expectation_load: 1 }
      },
      {
        id: "C",
        label: "Pressuring",
        signalImpacts: { family_expectation_load: 2, pressure_sensitivity: 2 }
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
    prompt: "When results don't match effort, you tend to:",
    options: [
      {
        id: "A",
        label: "Reflect calmly",
        signalImpacts: { emotional_recovery: 3, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "Feel low briefly",
        signalImpacts: { emotional_recovery: 1 }
      },
      {
        id: "C",
        label: "Overthink constantly",
        signalImpacts: { emotional_recovery: -1, pressure_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Blame yourself harshly",
        signalImpacts: { emotional_recovery: -2, pressure_sensitivity: 3, fear_driven_motivation: 2 }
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
        label: "Motivated",
        signalImpacts: { comparison_sensitivity: -1, pressure_tolerance: 1 }
      },
      {
        id: "B",
        label: "Neutral",
        signalImpacts: { comparison_sensitivity: 0 }
      },
      {
        id: "C",
        label: "Anxious",
        signalImpacts: { comparison_sensitivity: 2, pressure_sensitivity: 2 }
      },
      {
        id: "D",
        label: "Inferior",
        signalImpacts: { comparison_sensitivity: 3, pressure_sensitivity: 3, fear_driven_motivation: 1 }
      }
    ]
  },
  
  {
    id: "28",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Studying medicine feels most meaningful when it connects to:",
    options: [
      {
        id: "A",
        label: "Genuinely caring about health and healing",
        signalImpacts: { intrinsic_motivation: 3, altruistic_motivation: 2 }
      },
      {
        id: "B",
        label: "Feeling meaningful",
        signalImpacts: { intrinsic_motivation: 2 }
      },
      {
        id: "C",
        label: "It seems like the only good option",
        signalImpacts: { external_pressure_motivation: 2, identity_fusion: 1 }
      },
      {
        id: "D",
        label: "I don't know what else to do",
        signalImpacts: { external_pressure_motivation: 3, identity_fusion: 2, fear_driven_motivation: 2 }
      }
    ]
  },
  
  {
    id: "29",
    section: "Pressure, Identity & Emotional Load",
    prompt: "When pressure increases, your focus usually:",
    options: [
      {
        id: "A",
        label: "Improves",
        signalImpacts: { pressure_tolerance: 3 }
      },
      {
        id: "B",
        label: "Stays stable",
        signalImpacts: { pressure_tolerance: 2 }
      },
      {
        id: "C",
        label: "Declines gradually",
        signalImpacts: { pressure_tolerance: 0, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Collapses quickly",
        signalImpacts: { pressure_tolerance: -2, pressure_sensitivity: 3 }
      }
    ]
  },
  
  {
    id: "30",
    section: "Pressure, Identity & Emotional Load",
    prompt: "When you feel overwhelmed during preparation, you typically (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Take a short break and return",
        signalImpacts: { pressure_tolerance: 2, recovery_speed: 1 }
      },
      {
        id: "B",
        label: "Push through anyway",
        signalImpacts: { pressure_tolerance: 1, burnout_sensitivity: 1 }
      },
      {
        id: "C",
        label: "Need longer recovery time",
        signalImpacts: { recovery_speed: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Feel paralyzed for hours/days",
        signalImpacts: { recovery_speed: -2, pressure_sensitivity: 3, burnout_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "31",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Failure feels like:",
    options: [
      {
        id: "A",
        label: "Feedback",
        signalImpacts: { emotional_recovery: 3, pressure_tolerance: 2 }
      },
      {
        id: "B",
        label: "A setback",
        signalImpacts: { emotional_recovery: 1 }
      },
      {
        id: "C",
        label: "A personal flaw",
        signalImpacts: { emotional_recovery: -1, fear_driven_motivation: 2 }
      },
      {
        id: "D",
        label: "A defining judgement",
        signalImpacts: { emotional_recovery: -3, fear_driven_motivation: 3, identity_fusion: 2 }
      }
    ]
  },
  
  {
    id: "32",
    section: "Pressure, Identity & Emotional Load",
    prompt: "After your NEET attempt, your identity feels:",
    options: [
      {
        id: "A",
        label: "Flexible",
        signalImpacts: { identity_fusion: -2, emotional_recovery: 2, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Somewhat attached to 'doctor'",
        signalImpacts: { identity_fusion: 1 }
      },
      {
        id: "C",
        label: "Strongly attached to 'doctor'",
        signalImpacts: { identity_fusion: 2 }
      },
      {
        id: "D",
        label: "Completely tied to NEET outcome",
        signalImpacts: { identity_fusion: 3, emotional_recovery: -2, acceptance_of_alternatives: -2 }
      }
    ]
  },
  
  {
    id: "33",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Alternative healthcare paths you'd consider exploring (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Allied Health (Nursing, Physiotherapy, etc.)",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 2, human_facing_level: 2, patient_facing_comfort: 1 }
      },
      {
        id: "B",
        label: "Biology Research & Science",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1, system_facing_level: 2, research_vs_practice_pull: 2, interests_research: 2 }
      },
      {
        id: "C",
        label: "Pharma & Biotech Industry",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1, system_facing_level: 2, interests_research: 1 }
      },
      {
        id: "D",
        label: "Public Health & Community Care",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1, interests_community: 2, system_facing_level: 1, human_facing_level: 1 }
      },
      {
        id: "E",
        label: "Other medical degrees (BDS, BAMS, etc.)",
        signalImpacts: { alternative_path_readiness: 1, acceptance_of_alternatives: 1, identity_fusion: 1 }
      },
      {
        id: "F",
        label: "Still exploring, not sure yet",
        signalImpacts: { alternative_path_readiness: 0, acceptance_of_alternatives: 0, identity_fusion: -1 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN D: EXECUTION & LIFE STABILITY (9 Questions)
  // ============================================================================
  
  {
    id: "34",
    section: "Execution & Life Stability",
    prompt: "Your daily routine during preparation was:",
    options: [
      {
        id: "A",
        label: "Structured",
        signalImpacts: { routine_reliability: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Semi-structured",
        signalImpacts: { routine_reliability: 2, execution_base: 1 }
      },
      {
        id: "C",
        label: "Irregular",
        signalImpacts: { routine_reliability: 0, execution_base: -1 }
      },
      {
        id: "D",
        label: "Chaotic",
        signalImpacts: { routine_reliability: -2, execution_base: -2 }
      }
    ]
  },
  
  {
    id: "35",
    section: "Execution & Life Stability",
    prompt: "When plans failed, you usually:",
    options: [
      {
        id: "A",
        label: "Adjusted and continued",
        signalImpacts: { adaptability: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Tried again later",
        signalImpacts: { adaptability: 2, execution_base: 1 }
      },
      {
        id: "C",
        label: "Felt stuck",
        signalImpacts: { adaptability: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Gave up temporarily",
        signalImpacts: { adaptability: -2, execution_base: -2, consistency_under_stress: -2 }
      }
    ]
  },
  
  {
    id: "36",
    section: "Execution & Life Stability",
    prompt: "You studied best when:",
    options: [
      {
        id: "A",
        label: "Self-planning",
        signalImpacts: { self_driven_capacity: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "With light guidance",
        signalImpacts: { self_driven_capacity: 2, execution_base: 1 }
      },
      {
        id: "C",
        label: "Fully guided",
        signalImpacts: { self_driven_capacity: 0 }
      },
      {
        id: "D",
        label: "Forced externally",
        signalImpacts: { self_driven_capacity: -2, execution_base: -1 }
      }
    ]
  },
  
  {
    id: "37",
    section: "Execution & Life Stability",
    prompt: "During emotionally low phases, your effort:",
    options: [
      {
        id: "A",
        label: "Stayed consistent",
        signalImpacts: { consistency_under_stress: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Dropped slightly",
        signalImpacts: { consistency_under_stress: 1, execution_base: 0 }
      },
      {
        id: "C",
        label: "Dropped significantly",
        signalImpacts: { consistency_under_stress: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Stopped",
        signalImpacts: { consistency_under_stress: -3, execution_base: -2 }
      }
    ]
  },
  
  {
    id: "38",
    section: "Execution & Life Stability",
    prompt: "Managing distractions felt:",
    options: [
      {
        id: "A",
        label: "Easy",
        signalImpacts: { distraction_control: 3, execution_base: 1 }
      },
      {
        id: "B",
        label: "Manageable",
        signalImpacts: { distraction_control: 2 }
      },
      {
        id: "C",
        label: "Difficult",
        signalImpacts: { distraction_control: 0, execution_base: -1 }
      },
      {
        id: "D",
        label: "Very difficult",
        signalImpacts: { distraction_control: -2, execution_base: -2 }
      }
    ]
  },
  
  {
    id: "39",
    section: "Execution & Life Stability",
    prompt: "Study strategies that worked well for you during NEET preparation (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Active recall and spaced repetition",
        signalImpacts: { memory_vs_understanding: 2, execution_base: 1 }
      },
      {
        id: "B",
        label: "Visual learning (diagrams, flowcharts)",
        signalImpacts: { learning_style_visual: 2, execution_base: 1 }
      },
      {
        id: "C",
        label: "Conceptual understanding over memorization",
        signalImpacts: { learning_style_conceptual: 2, biology_concept_affinity: 1, execution_base: 1 }
      },
      {
        id: "D",
        label: "Regular mock tests and analysis",
        signalImpacts: { execution_base: 2, routine_reliability: 1 }
      },
      {
        id: "E",
        label: "Structured daily routine",
        signalImpacts: { routine_reliability: 2, execution_base: 1 }
      },
      {
        id: "F",
        label: "Group study or peer discussions",
        signalImpacts: { adaptability: 1, execution_base: 0 }
      }
    ]
  },
  
  {
    id: "40",
    section: "Execution & Life Stability",
    prompt: "Over months, your consistency was:",
    options: [
      {
        id: "A",
        label: "Stable",
        signalImpacts: { consistency_under_stress: 3, execution_base: 2 }
      },
      {
        id: "B",
        label: "Fluctuating",
        signalImpacts: { consistency_under_stress: 0, execution_base: 0 }
      },
      {
        id: "C",
        label: "Declining",
        signalImpacts: { consistency_under_stress: -1, execution_base: -1 }
      },
      {
        id: "D",
        label: "Unstable",
        signalImpacts: { consistency_under_stress: -2, execution_base: -2 }
      }
    ]
  },
  
  {
    id: "41",
    section: "Execution & Life Stability",
    prompt: "You prefer environments that are:",
    options: [
      {
        id: "A",
        label: "Structured",
        signalImpacts: { routine_reliability: 2 }
      },
      {
        id: "B",
        label: "Semi-flexible",
        signalImpacts: { adaptability: 1 }
      },
      {
        id: "C",
        label: "Flexible",
        signalImpacts: { adaptability: 2 }
      },
      {
        id: "D",
        label: "Unstructured",
        signalImpacts: { routine_reliability: -1, execution_base: -1 }
      }
    ]
  },
  
  {
    id: "42",
    section: "Execution & Life Stability",
    prompt: "Responsibility makes you feel:",
    options: [
      {
        id: "A",
        label: "Focused",
        signalImpacts: { execution_base: 2, consistency_under_stress: 1 }
      },
      {
        id: "B",
        label: "Neutral",
        signalImpacts: { execution_base: 0 }
      },
      {
        id: "C",
        label: "Pressured",
        signalImpacts: { execution_base: -1, pressure_sensitivity: 1 }
      },
      {
        id: "D",
        label: "Overwhelmed",
        signalImpacts: { execution_base: -2, pressure_sensitivity: 2 }
      }
    ]
  },
  
  // ============================================================================
  // DOMAIN E: INTERESTS & HUMAN ORIENTATION (13 Questions)
  // ============================================================================
  
  {
    id: "43",
    section: "Interests & Human Orientation",
    prompt: "Helping people directly makes you feel:",
    options: [
      {
        id: "A",
        label: "Deeply fulfilled",
        signalImpacts: { human_facing_level: 3, altruistic_motivation: 2, patient_facing_comfort: 3 }
      },
      {
        id: "B",
        label: "Satisfied",
        signalImpacts: { human_facing_level: 2, patient_facing_comfort: 2 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { human_facing_level: 0 }
      },
      {
        id: "D",
        label: "Uncomfortable",
        signalImpacts: { human_facing_level: -2, system_facing_level: 2 }
      }
    ]
  },
  
  {
    id: "44",
    section: "Interests & Human Orientation",
    prompt: "You are more drawn to (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Patient interaction",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 3, system_facing_level: -1 }
      },
      {
        id: "B",
        label: "Understanding diseases",
        signalImpacts: { human_facing_level: 1, system_facing_level: 1, research_vs_practice_pull: 1 }
      },
      {
        id: "C",
        label: "Research and analysis",
        signalImpacts: { system_facing_level: 3, research_vs_practice_pull: 3, human_facing_level: -1 }
      },
      {
        id: "D",
        label: "Data and systems",
        signalImpacts: { system_facing_level: 3, human_facing_level: -2 }
      }
    ]
  },
  
  {
    id: "45",
    section: "Interests & Human Orientation",
    prompt: "Explaining concepts to others feels:",
    options: [
      {
        id: "A",
        label: "Enjoyable",
        signalImpacts: { teaching_helping_inclination: 3, interests_teaching: 2 }
      },
      {
        id: "B",
        label: "Okay",
        signalImpacts: { teaching_helping_inclination: 1 }
      },
      {
        id: "C",
        label: "Draining",
        signalImpacts: { teaching_helping_inclination: -1 }
      },
      {
        id: "D",
        label: "Stressful",
        signalImpacts: { teaching_helping_inclination: -2 }
      }
    ]
  },
  
  {
    id: "46",
    section: "Interests & Human Orientation",
    prompt: "You feel more connected to (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Human health",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 2 }
      },
      {
        id: "B",
        label: "Public health & community",
        signalImpacts: { system_facing_level: 2, interests_community: 3, human_facing_level: 1 }
      },
      {
        id: "C",
        label: "Scientific discovery",
        signalImpacts: { system_facing_level: 2, research_vs_practice_pull: 3, interests_research: 2 }
      },
      {
        id: "D",
        label: "Technology & tools",
        signalImpacts: { system_facing_level: 3, human_facing_level: -1 }
      }
    ]
  },
  
  {
    id: "47",
    section: "Interests & Human Orientation",
    prompt: "You would prefer work that is (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "People-facing",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 2 }
      },
      {
        id: "B",
        label: "Balanced",
        signalImpacts: { human_facing_level: 1, system_facing_level: 1 }
      },
      {
        id: "C",
        label: "System-facing",
        signalImpacts: { system_facing_level: 3, human_facing_level: -1 }
      },
      {
        id: "D",
        label: "Mostly independent",
        signalImpacts: { system_facing_level: 2, human_facing_level: -2 }
      }
    ]
  },
  
  {
    id: "48",
    section: "Interests & Human Orientation",
    prompt: "Long-term, you imagine yourself as someone who:",
    options: [
      {
        id: "A",
        label: "Heals and supports individuals",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 3, altruistic_motivation: 2 }
      },
      {
        id: "B",
        label: "Improves healthcare systems",
        signalImpacts: { system_facing_level: 2, interests_community: 2, human_facing_level: 1 }
      },
      {
        id: "C",
        label: "Advances medical knowledge",
        signalImpacts: { system_facing_level: 2, research_vs_practice_pull: 3, interests_research: 3 }
      },
      {
        id: "D",
        label: "Works behind the scenes",
        signalImpacts: { system_facing_level: 3, human_facing_level: -2 }
      }
    ]
  },
  
  {
    id: "49",
    section: "Interests & Human Orientation",
    prompt: "Working with suffering or illness feels:",
    options: [
      {
        id: "A",
        label: "Meaningful",
        signalImpacts: { emotional_resilience_suffering: 3, patient_facing_comfort: 2, human_facing_level: 2 }
      },
      {
        id: "B",
        label: "Heavy but acceptable",
        signalImpacts: { emotional_resilience_suffering: 1, patient_facing_comfort: 1 }
      },
      {
        id: "C",
        label: "Very draining",
        signalImpacts: { emotional_resilience_suffering: -1, patient_facing_comfort: -1 }
      },
      {
        id: "D",
        label: "Emotionally overwhelming",
        signalImpacts: { emotional_resilience_suffering: -3, patient_facing_comfort: -2, human_facing_level: -1 }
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
        label: "How technology solves problems",
        signalImpacts: { system_facing_level: 3, human_facing_level: -1 }
      }
    ]
  },
  
  {
    id: "51",
    section: "Interests & Human Orientation",
    prompt: "Outside studies, you naturally enjoy (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Guiding or helping others",
        signalImpacts: { teaching_helping_inclination: 3, interests_teaching: 3, human_facing_level: 2 }
      },
      {
        id: "B",
        label: "Learning deeply about topics",
        signalImpacts: { interests_research: 2, system_facing_level: 1 }
      },
      {
        id: "C",
        label: "Organizing systems",
        signalImpacts: { system_facing_level: 2 }
      },
      {
        id: "D",
        label: "Working alone",
        signalImpacts: { system_facing_level: 1, human_facing_level: -1 }
      }
    ]
  },
  
  {
    id: "52",
    section: "Interests & Human Orientation",
    prompt: "Based on your interests and NEET preparation experience, what activities or topics interest you? (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Teaching or explaining concepts to others",
        signalImpacts: { interests_teaching: 3, teaching_helping_inclination: 2 }
      },
      {
        id: "B",
        label: "Environmental issues or animal welfare",
        signalImpacts: { ecology_interest: 2, interests_community: 1 }
      },
      {
        id: "C",
        label: "Health policy or community impact",
        signalImpacts: { interests_community: 3, system_facing_level: 2 }
      },
      {
        id: "D",
        label: "Research or scientific discovery",
        signalImpacts: { interests_research: 3, research_vs_practice_pull: 2 }
      }
    ]
  },
  
  {
    id: "53",
    section: "Interests & Human Orientation",
    prompt: "After your NEET attempt, if MBBS isn't the path, you'd still want work that feels:",
    options: [
      {
        id: "A",
        label: "Meaningful",
        signalImpacts: { altruistic_motivation: 2, intrinsic_motivation: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "B",
        label: "Stable",
        signalImpacts: { system_facing_level: 1, acceptance_of_alternatives: 1 }
      },
      {
        id: "C",
        label: "Interesting",
        signalImpacts: { intrinsic_motivation: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "D",
        label: "Flexible",
        signalImpacts: { adaptability: 1, acceptance_of_alternatives: 1 }
      }
    ]
  },
  
  {
    id: "54",
    section: "Interests & Human Orientation",
    prompt: "After your NEET attempt, when you imagine yourself in healthcare, do you have:",
    options: [
      {
        id: "A",
        label: "A specific role in mind (e.g., cardiologist, pediatrician)",
        signalImpacts: { identity_fusion: 1 }
      },
      {
        id: "B",
        label: "A general direction (patient care, but flexible)",
        signalImpacts: { human_facing_level: 2, patient_facing_comfort: 1, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "C",
        label: "An area interest (research, teaching, public health)",
        signalImpacts: { system_facing_level: 1, research_vs_practice_pull: 1, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "D",
        label: "No specific vision yet, exploring",
        signalImpacts: { identity_fusion: -1, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      }
    ]
  },
  
  {
    id: "55",
    section: "Interests & Human Orientation",
    prompt: "Healthcare roles that interest you now (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Direct patient care (doctor, nurse, therapist)",
        signalImpacts: { human_facing_level: 3, patient_facing_comfort: 3, alternative_path_readiness: 1 }
      },
      {
        id: "B",
        label: "Clinical support roles (lab technician, radiographer)",
        signalImpacts: { human_facing_level: 1, system_facing_level: 1, alternative_path_readiness: 2 }
      },
      {
        id: "C",
        label: "Research and development",
        signalImpacts: { system_facing_level: 2, research_vs_practice_pull: 3, interests_research: 3, alternative_path_readiness: 2 }
      },
      {
        id: "D",
        label: "Public health and policy",
        signalImpacts: { interests_community: 3, system_facing_level: 2, human_facing_level: 1, alternative_path_readiness: 2 }
      },
      {
        id: "E",
        label: "Pharmaceutical and biotech industry",
        signalImpacts: { system_facing_level: 3, interests_research: 2, alternative_path_readiness: 2 }
      },
      {
        id: "F",
        label: "Teaching and education in healthcare",
        signalImpacts: { interests_teaching: 3, teaching_helping_inclination: 2, human_facing_level: 1, alternative_path_readiness: 1 }
      }
    ]
  }
];








