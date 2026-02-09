/**
 * MENTARK — JEE POSSIBILITY LAYER (QUESTIONS - 12TH)
 * 
 * 55 JEE-specific clarity questions for 12th students who have completed JEE
 * Multi-select where students can have multiple valid answers (22/55 = 40%)
 * Each option maps to specific signal impacts
 * Post-attempt framing: "after your JEE attempt", "during your preparation", etc.
 */

import { JEEPossibilityQuestion } from './types';

export const jeePossibilityQuestions12th: JEEPossibilityQuestion[] = [
  // ============================================================================
  // DOMAIN A: PREPARATION ENDURANCE & FATIGUE (9 Questions)
  // ============================================================================
  
  {
    id: "1",
    section: "Preparation Endurance & Fatigue",
    prompt: "During your JEE preparation, your typical study hours were (select all that apply):",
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
    prompt: "During your JEE preparation, revising the same PCM chapters repeatedly felt:",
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
    prompt: "Over the course of your JEE preparation, your energy levels felt:",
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
    prompt: "After your JEE attempt, thinking about another year of preparation makes you feel:",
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
    prompt: "Your motivation to pursue engineering comes from (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Genuine interest in problem-solving and innovation",
        signalImpacts: { intrinsic_motivation: 2, innovation_interest: 2 }
      },
      {
        id: "B",
        label: "Desire to build and create",
        signalImpacts: { intrinsic_motivation: 1, practical_application_interest: 2 }
      },
      {
        id: "C",
        label: "Intellectual challenge and technical depth",
        signalImpacts: { intrinsic_motivation: 1, technical_depth_preference: 2 }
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
    prompt: "After your JEE attempt, you're exploring alternative paths because (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Your rank/score wasn't as expected",
        signalImpacts: { emotional_recovery: -1, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "B",
        label: "You want to explore other engineering/technical options",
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
  // DOMAIN B: ENGINEERING LEARNING ALIGNMENT (13 Questions)
  // ============================================================================
  
  {
    id: "10",
    section: "Engineering Learning Alignment",
    prompt: "During your JEE preparation, when studying PCM, you felt most engaged with (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Physics (mechanics, thermodynamics, electromagnetism)",
        signalImpacts: { physics_engagement: 3, concept_vs_problem_solving: 2, systems_thinking: 2 }
      },
      {
        id: "B",
        label: "Mathematics (calculus, algebra, coordinate geometry)",
        signalImpacts: { mathematics_engagement: 3, problem_solving_pattern: 2, learning_style_conceptual: 2 }
      },
      {
        id: "C",
        label: "Chemistry (organic reactions, physical chemistry)",
        signalImpacts: { chemistry_engagement: 3, theoretical_vs_applied_preference: 1 }
      },
      {
        id: "D",
        label: "Problem-solving across all subjects",
        signalImpacts: { problem_solving_pattern: 2, concept_vs_problem_solving: 1, pcm_balance: 2 }
      }
    ]
  },
  
  {
    id: "11",
    section: "Engineering Learning Alignment",
    prompt: "Physics chapters (mechanics, optics, electromagnetism) felt:",
    options: [
      {
        id: "A",
        label: "Fascinating and intuitive",
        signalImpacts: { physics_engagement: 3, systems_thinking: 2 }
      },
      {
        id: "B",
        label: "Important but challenging",
        signalImpacts: { physics_engagement: 1, systems_thinking: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { physics_engagement: 0 }
      },
      {
        id: "D",
        label: "Less engaging than other subjects",
        signalImpacts: { physics_engagement: -1, pcm_balance: -1 }
      }
    ]
  },
  
  {
    id: "12",
    section: "Engineering Learning Alignment",
    prompt: "When studying PCM, you learn best when content is (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Visual (diagrams, graphs, flowcharts, animations)",
        signalImpacts: { learning_style_visual: 3 }
      },
      {
        id: "B",
        label: "Problem-solving focused (worked examples, practice problems)",
        signalImpacts: { concept_vs_problem_solving: 2, problem_solving_pattern: 2 }
      },
      {
        id: "C",
        label: "Conceptual (understanding principles, derivations, relationships)",
        signalImpacts: { learning_style_conceptual: 3, concept_vs_problem_solving: -1 }
      },
      {
        id: "D",
        label: "Application-based (real-world examples, practical uses)",
        signalImpacts: { theoretical_vs_applied_preference: 3, practical_application_interest: 2 }
      }
    ]
  },
  
  {
    id: "13",
    section: "Engineering Learning Alignment",
    prompt: "Mathematics topics felt:",
    options: [
      {
        id: "A",
        label: "Very engaging",
        signalImpacts: { mathematics_engagement: 3, problem_solving_pattern: 2, learning_style_conceptual: 2 }
      },
      {
        id: "B",
        label: "Moderately engaging",
        signalImpacts: { mathematics_engagement: 2, problem_solving_pattern: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { mathematics_engagement: 0 }
      },
      {
        id: "D",
        label: "Difficult to connect with",
        signalImpacts: { mathematics_engagement: -2, problem_solving_pattern: -1 }
      }
    ]
  },
  
  {
    id: "14",
    section: "Engineering Learning Alignment",
    prompt: "Chemistry topics felt:",
    options: [
      {
        id: "A",
        label: "Fascinating",
        signalImpacts: { chemistry_engagement: 3, theoretical_vs_applied_preference: 1 }
      },
      {
        id: "B",
        label: "Interesting but complex",
        signalImpacts: { chemistry_engagement: 1 }
      },
      {
        id: "C",
        label: "Hard to follow",
        signalImpacts: { chemistry_engagement: -1 }
      },
      {
        id: "D",
        label: "Uninteresting",
        signalImpacts: { chemistry_engagement: -2, pcm_balance: -1 }
      }
    ]
  },
  
  {
    id: "15",
    section: "Engineering Learning Alignment",
    prompt: "Calculus and advanced mathematics made you feel:",
    options: [
      {
        id: "A",
        label: "Curious and involved",
        signalImpacts: { mathematics_engagement: 3, technical_depth_preference: 2, learning_style_conceptual: 2 }
      },
      {
        id: "B",
        label: "Somewhat interested",
        signalImpacts: { mathematics_engagement: 1, technical_depth_preference: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { mathematics_engagement: 0 }
      },
      {
        id: "D",
        label: "Detached",
        signalImpacts: { mathematics_engagement: -1, technical_depth_preference: -1 }
      }
    ]
  },
  
  {
    id: "16",
    section: "Engineering Learning Alignment",
    prompt: "Problem-solving in PCM felt:",
    options: [
      {
        id: "A",
        label: "Intellectually satisfying",
        signalImpacts: { problem_solving_pattern: 3, concept_vs_problem_solving: 2, innovation_interest: 1 }
      },
      {
        id: "B",
        label: "Okay with effort",
        signalImpacts: { problem_solving_pattern: 1, concept_vs_problem_solving: 0 }
      },
      {
        id: "C",
        label: "Confusing",
        signalImpacts: { problem_solving_pattern: -1, concept_vs_problem_solving: -1 }
      },
      {
        id: "D",
        label: "Mechanical",
        signalImpacts: { problem_solving_pattern: -2, innovation_interest: -2 }
      }
    ]
  },
  
  {
    id: "17",
    section: "Engineering Learning Alignment",
    prompt: "When studying PCM, you preferred:",
    options: [
      {
        id: "A",
        label: "Understanding concepts deeply",
        signalImpacts: { learning_style_conceptual: 3, concept_vs_problem_solving: -1, technical_depth_preference: 2 }
      },
      {
        id: "B",
        label: "Solving problems with logic",
        signalImpacts: { concept_vs_problem_solving: 2, problem_solving_pattern: 2, learning_style_conceptual: 1 }
      },
      {
        id: "C",
        label: "Memorizing formulas and patterns",
        signalImpacts: { concept_vs_problem_solving: -2, problem_solving_pattern: 1 }
      },
      {
        id: "D",
        label: "Just finishing the syllabus",
        signalImpacts: { physics_engagement: -2, chemistry_engagement: -2, mathematics_engagement: -2 }
      }
    ]
  },
  
  {
    id: "18",
    section: "Engineering Learning Alignment",
    prompt: "Chemistry felt more like (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "A helpful complement to physics and math",
        signalImpacts: { chemistry_engagement: 2, pcm_balance: 1 }
      },
      {
        id: "B",
        label: "A necessary requirement (must do)",
        signalImpacts: { chemistry_engagement: 0 }
      },
      {
        id: "C",
        label: "Could be interesting if not for JEE pressure",
        signalImpacts: { chemistry_engagement: 1 }
      },
      {
        id: "D",
        label: "A constant struggle that drains energy",
        signalImpacts: { chemistry_engagement: -2, pcm_balance: -1 }
      }
    ]
  },
  
  {
    id: "19",
    section: "Engineering Learning Alignment",
    prompt: "Physics in JEE preparation felt:",
    options: [
      {
        id: "A",
        label: "Conceptually interesting",
        signalImpacts: { physics_engagement: 3, systems_thinking: 2 }
      },
      {
        id: "B",
        label: "Manageable but effort-heavy",
        signalImpacts: { physics_engagement: 1, systems_thinking: 0 }
      },
      {
        id: "C",
        label: "Stressful",
        signalImpacts: { physics_engagement: -1, systems_thinking: -1 }
      },
      {
        id: "D",
        label: "Misaligned with my strengths",
        signalImpacts: { physics_engagement: -2, pcm_balance: -2 }
      }
    ]
  },
  
  {
    id: "20",
    section: "Engineering Learning Alignment",
    prompt: "When solving JEE PCM problems, you typically use (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Pattern recognition (recognize problem types quickly)",
        signalImpacts: { problem_solving_pattern: 3 }
      },
      {
        id: "B",
        label: "Step-by-step logical breakdown (work through concepts systematically)",
        signalImpacts: { concept_vs_problem_solving: 3, learning_style_conceptual: 2 }
      },
      {
        id: "C",
        label: "Formula application (apply known formulas directly)",
        signalImpacts: { problem_solving_pattern: 1, concept_vs_problem_solving: -1 }
      },
      {
        id: "D",
        label: "Intuitive approach (feel for the solution)",
        signalImpacts: { innovation_interest: 2, systems_thinking: 2 }
      }
    ]
  },
  
  {
    id: "21",
    section: "Engineering Learning Alignment",
    prompt: "Overall, studying PCM made you feel:",
    options: [
      {
        id: "A",
        label: "Connected to engineering",
        signalImpacts: { physics_engagement: 2, mathematics_engagement: 2, chemistry_engagement: 1, innovation_interest: 2 }
      },
      {
        id: "B",
        label: "Curious but unsure",
        signalImpacts: { physics_engagement: 1, mathematics_engagement: 1, chemistry_engagement: 1 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { physics_engagement: 0, mathematics_engagement: 0, chemistry_engagement: 0 }
      },
      {
        id: "D",
        label: "Disconnected",
        signalImpacts: { physics_engagement: -2, mathematics_engagement: -2, chemistry_engagement: -2 }
      }
    ]
  },
  
  {
    id: "22",
    section: "Engineering Learning Alignment",
    prompt: "From your JEE preparation, you developed strengths in (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Understanding mathematical and physical systems",
        signalImpacts: { learning_style_conceptual: 2, systems_thinking: 2 }
      },
      {
        id: "B",
        label: "Problem-solving and pattern recognition",
        signalImpacts: { problem_solving_pattern: 2, concept_vs_problem_solving: 1 }
      },
      {
        id: "C",
        label: "Connecting concepts across subjects",
        signalImpacts: { learning_style_conceptual: 2, pcm_balance: 2, systems_thinking: 1 }
      },
      {
        id: "D",
        label: "Logical reasoning and analytical thinking",
        signalImpacts: { concept_vs_problem_solving: 2, problem_solving_pattern: 1 }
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
    prompt: "After your JEE attempt, the idea of working in engineering feels:",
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
    prompt: "When considering paths outside JEE, you feel (select all that apply):",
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
    prompt: "Family expectations about JEE feel:",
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
    prompt: "When comparing yourself with other JEE aspirants, you felt (select all that apply):",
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
    prompt: "Studying engineering feels most meaningful when it connects to:",
    options: [
      {
        id: "A",
        label: "Genuinely solving problems and building things",
        signalImpacts: { intrinsic_motivation: 3, practical_application_interest: 2, innovation_interest: 2 }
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
    prompt: "After your JEE attempt, your identity feels:",
    options: [
      {
        id: "A",
        label: "Flexible",
        signalImpacts: { identity_fusion: -2, emotional_recovery: 2, acceptance_of_alternatives: 2, alternative_path_readiness: 2 }
      },
      {
        id: "B",
        label: "Somewhat attached to 'engineer'",
        signalImpacts: { identity_fusion: 1 }
      },
      {
        id: "C",
        label: "Strongly attached to 'engineer'",
        signalImpacts: { identity_fusion: 2 }
      },
      {
        id: "D",
        label: "Completely tied to JEE outcome",
        signalImpacts: { identity_fusion: 3, emotional_recovery: -2, acceptance_of_alternatives: -2 }
      }
    ]
  },
  
  {
    id: "33",
    section: "Pressure, Identity & Emotional Load",
    prompt: "Alternative engineering/technical paths you'd consider exploring (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Applied Sciences (B.Sc, integrated programs)",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 2, research_academic_preference: 2 }
      },
      {
        id: "B",
        label: "Industry-focused paths (diploma, skill-based)",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1, industry_orientation: 2, practical_application_interest: 2 }
      },
      {
        id: "C",
        label: "Computing and IT paths",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1, innovation_interest: 1 }
      },
      {
        id: "D",
        label: "Government technical services",
        signalImpacts: { alternative_path_readiness: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "E",
        label: "Other engineering degrees",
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
    prompt: "Study strategies that worked well for you during JEE preparation (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Active problem-solving practice",
        signalImpacts: { problem_solving_pattern: 2, execution_base: 1 }
      },
      {
        id: "B",
        label: "Conceptual understanding first",
        signalImpacts: { learning_style_conceptual: 2, concept_vs_problem_solving: -1, execution_base: 1 }
      },
      {
        id: "C",
        label: "Visual learning (diagrams, graphs)",
        signalImpacts: { learning_style_visual: 2, execution_base: 1 }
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
  // DOMAIN E: CAREER & TECHNICAL ORIENTATION (13 Questions)
  // ============================================================================
  
  {
    id: "43",
    section: "Career & Technical Orientation",
    prompt: "Building or creating something technical makes you feel:",
    options: [
      {
        id: "A",
        label: "Deeply fulfilled",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 3, innovation_building_preference: 3 }
      },
      {
        id: "B",
        label: "Satisfied",
        signalImpacts: { hands_on_preference: 2, practical_application_interest: 2 }
      },
      {
        id: "C",
        label: "Neutral",
        signalImpacts: { hands_on_preference: 0 }
      },
      {
        id: "D",
        label: "Uncomfortable",
        signalImpacts: { hands_on_preference: -2, research_academic_preference: 2 }
      }
    ]
  },
  
  {
    id: "44",
    section: "Career & Technical Orientation",
    prompt: "You are more drawn to (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Hands-on projects and practical applications",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 3, industry_orientation: 2 }
      },
      {
        id: "B",
        label: "Understanding how systems work",
        signalImpacts: { systems_thinking: 2, research_academic_preference: 1, technical_depth_preference: 1 }
      },
      {
        id: "C",
        label: "Research and theoretical analysis",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 2, hands_on_preference: -1 }
      },
      {
        id: "D",
        label: "Innovation and new solutions",
        signalImpacts: { innovation_interest: 3, innovation_building_preference: 2 }
      }
    ]
  },
  
  {
    id: "45",
    section: "Career & Technical Orientation",
    prompt: "Explaining technical concepts to others feels:",
    options: [
      {
        id: "A",
        label: "Enjoyable",
        signalImpacts: { teaching_helping_inclination: 3 }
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
    section: "Career & Technical Orientation",
    prompt: "You feel more connected to (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Practical engineering solutions",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 3, industry_orientation: 2 }
      },
      {
        id: "B",
        label: "Technical systems and infrastructure",
        signalImpacts: { systems_thinking: 3, industry_orientation: 2 }
      },
      {
        id: "C",
        label: "Scientific discovery and research",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 2 }
      },
      {
        id: "D",
        label: "Technology and digital innovation",
        signalImpacts: { innovation_interest: 3, innovation_building_preference: 2 }
      }
    ]
  },
  
  {
    id: "47",
    section: "Career & Technical Orientation",
    prompt: "You would prefer work that is (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Hands-on and practical",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 2, industry_orientation: 2 }
      },
      {
        id: "B",
        label: "Balanced - theory and practice",
        signalImpacts: { hands_on_preference: 1, research_academic_preference: 1 }
      },
      {
        id: "C",
        label: "Research and academic",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 2, hands_on_preference: -1 }
      },
      {
        id: "D",
        label: "Mostly independent technical work",
        signalImpacts: { technical_depth_preference: 2, industry_orientation: 1 }
      }
    ]
  },
  
  {
    id: "48",
    section: "Career & Technical Orientation",
    prompt: "Long-term, you imagine yourself as someone who:",
    options: [
      {
        id: "A",
        label: "Builds and creates technical solutions",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 3, innovation_building_preference: 3 }
      },
      {
        id: "B",
        label: "Designs and improves technical systems",
        signalImpacts: { systems_thinking: 2, industry_orientation: 2, hands_on_preference: 1 }
      },
      {
        id: "C",
        label: "Advances technical knowledge through research",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 3 }
      },
      {
        id: "D",
        label: "Works behind the scenes on technical problems",
        signalImpacts: { technical_depth_preference: 3, hands_on_preference: -1 }
      }
    ]
  },
  
  {
    id: "49",
    section: "Career & Technical Orientation",
    prompt: "Working on complex technical problems feels:",
    options: [
      {
        id: "A",
        label: "Meaningful and engaging",
        signalImpacts: { technical_depth_preference: 3, innovation_interest: 2, intrinsic_motivation: 2 }
      },
      {
        id: "B",
        label: "Challenging but acceptable",
        signalImpacts: { technical_depth_preference: 1, innovation_interest: 1 }
      },
      {
        id: "C",
        label: "Very draining",
        signalImpacts: { technical_depth_preference: -1, innovation_interest: -1 }
      },
      {
        id: "D",
        label: "Overwhelming",
        signalImpacts: { technical_depth_preference: -3, innovation_interest: -2, pressure_sensitivity: 2 }
      }
    ]
  },
  
  {
    id: "50",
    section: "Career & Technical Orientation",
    prompt: "You are curious about (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "How things work and can be improved",
        signalImpacts: { systems_thinking: 3, innovation_interest: 2, practical_application_interest: 2 }
      },
      {
        id: "B",
        label: "Why technical systems function as they do",
        signalImpacts: { research_academic_preference: 2, technical_depth_preference: 2, systems_thinking: 1 }
      },
      {
        id: "C",
        label: "How technology solves real-world problems",
        signalImpacts: { practical_application_interest: 3, industry_orientation: 3, innovation_interest: 1 }
      },
      {
        id: "D",
        label: "How to build new solutions",
        signalImpacts: { innovation_building_preference: 3, hands_on_preference: 2, practical_application_interest: 2 }
      }
    ]
  },
  
  {
    id: "51",
    section: "Career & Technical Orientation",
    prompt: "Outside studies, you naturally enjoy (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Guiding or helping others with technical concepts",
        signalImpacts: { teaching_helping_inclination: 3, hands_on_preference: 1 }
      },
      {
        id: "B",
        label: "Learning deeply about technical topics",
        signalImpacts: { research_academic_preference: 2, technical_depth_preference: 1 }
      },
      {
        id: "C",
        label: "Building or fixing things",
        signalImpacts: { hands_on_preference: 3, practical_application_interest: 2, innovation_building_preference: 2 }
      },
      {
        id: "D",
        label: "Working alone on technical projects",
        signalImpacts: { technical_depth_preference: 1, hands_on_preference: 1 }
      }
    ]
  },
  
  {
    id: "52",
    section: "Career & Technical Orientation",
    prompt: "Based on your interests and JEE preparation experience, what activities or topics interest you? (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Teaching or explaining technical concepts to others",
        signalImpacts: { teaching_helping_inclination: 3 }
      },
      {
        id: "B",
        label: "Environmental or sustainability engineering",
        signalImpacts: { practical_application_interest: 2, innovation_interest: 1 }
      },
      {
        id: "C",
        label: "Industry innovation and product development",
        signalImpacts: { industry_orientation: 3, innovation_building_preference: 3, practical_application_interest: 2 }
      },
      {
        id: "D",
        label: "Research or scientific discovery",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 2 }
      }
    ]
  },
  
  {
    id: "53",
    section: "Career & Technical Orientation",
    prompt: "After your JEE attempt, if B.Tech isn't the path, you'd still want work that feels:",
    options: [
      {
        id: "A",
        label: "Meaningful",
        signalImpacts: { intrinsic_motivation: 2, acceptance_of_alternatives: 1 }
      },
      {
        id: "B",
        label: "Stable",
        signalImpacts: { industry_orientation: 1, acceptance_of_alternatives: 1 }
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
    section: "Career & Technical Orientation",
    prompt: "After your JEE attempt, when you imagine yourself in engineering/technical work, do you have:",
    options: [
      {
        id: "A",
        label: "A specific field in mind (e.g., computer science, mechanical, electrical)",
        signalImpacts: { identity_fusion: 1 }
      },
      {
        id: "B",
        label: "A general direction (technical work, but flexible)",
        signalImpacts: { hands_on_preference: 2, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
      },
      {
        id: "C",
        label: "An area interest (research, industry, innovation)",
        signalImpacts: { research_academic_preference: 1, industry_orientation: 1, acceptance_of_alternatives: 1, alternative_path_readiness: 1 }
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
    section: "Career & Technical Orientation",
    prompt: "Engineering/technical roles that interest you now (select all that apply):",
    isMultiSelect: true,
    options: [
      {
        id: "A",
        label: "Core Engineering (B.Tech in various branches)",
        signalImpacts: { hands_on_preference: 2, practical_application_interest: 2, alternative_path_readiness: 1 }
      },
      {
        id: "B",
        label: "Applied Sciences (B.Sc, integrated programs)",
        signalImpacts: { research_academic_preference: 2, technical_depth_preference: 1, alternative_path_readiness: 2 }
      },
      {
        id: "C",
        label: "Industry and practical paths (diploma, skill-based)",
        signalImpacts: { industry_orientation: 3, hands_on_preference: 2, practical_application_interest: 3, alternative_path_readiness: 2 }
      },
      {
        id: "D",
        label: "Computing and IT focused paths",
        signalImpacts: { innovation_interest: 2, innovation_building_preference: 2, alternative_path_readiness: 2 }
      },
      {
        id: "E",
        label: "Government technical services",
        signalImpacts: { industry_orientation: 1, alternative_path_readiness: 2 }
      },
      {
        id: "F",
        label: "Research and academic paths",
        signalImpacts: { research_academic_preference: 3, technical_depth_preference: 3, alternative_path_readiness: 2 }
      }
    ]
  }
];







