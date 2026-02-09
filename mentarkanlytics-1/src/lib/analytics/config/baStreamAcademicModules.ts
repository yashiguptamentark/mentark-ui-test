/**
 * BA Stream-Specific Academic Modules Configuration
 * 
 * Defines module names, descriptions, and signal mappings for BA streams:
 * - BA Political Science
 * - BA Sociology
 * - BA Psychology
 * 
 * Each stream has 5 modules with different names and signal compositions.
 */

export type BAStream = 'political_science' | 'sociology' | 'psychology';

export interface BAStreamModule {
  moduleId: string; // Internal ID (e.g., 'module_1')
  moduleName: string; // Display name (e.g., 'Conceptual & Ideological Clarity')
  description: string; // What it reflects
  tooltip: string; // Detailed explanation
  signals: {
    signalName: string; // Signal name from signal_definitions
    weight: number; // Weight in calculation (should sum to 1.0 for the module)
  }[];
  interpretation: {
    low: string; // What low score means
    high: string; // What high score means
  };
}

export interface BAStreamAcademicModules {
  stream: BAStream;
  modules: BAStreamModule[];
}

/**
 * BA Political Science Academic Modules
 */
export const BA_POLITICAL_SCIENCE_MODULES: BAStreamAcademicModules = {
  stream: 'political_science',
  modules: [
    {
      moduleId: 'module_1',
      moduleName: 'Conceptual & Ideological Clarity',
      description: 'Understanding of political concepts, ideologies, and theories. Ability to hold abstract ideas without confusion.',
      tooltip: 'Measures your comfort with theory-heavy papers (political thought, IR). Low score indicates struggles with abstract political concepts.',
      signals: [
        { signalName: 'academic_conceptual_understanding', weight: 0.3 },
        { signalName: 'abstraction_tolerance', weight: 0.3 },
        { signalName: 'comparative_reasoning_strength', weight: 0.2 },
        { signalName: 'conceptual_integration', weight: 0.2 },
      ],
      interpretation: {
        low: 'Struggles with theory-heavy papers (political thought, IR)',
        high: 'Can sustain ideological and theoretical reasoning',
      },
    },
    {
      moduleId: 'module_2',
      moduleName: 'Institutional & Systemic Reasoning',
      description: 'Understanding how institutions (Parliament, Judiciary, State, Global bodies) function as systems.',
      tooltip: 'Unique to Political Science. Measures ability to understand governance structures and institutional dynamics.',
      signals: [
        { signalName: 'institutional_reasoning', weight: 0.4 },
        { signalName: 'constitutional_application', weight: 0.35 },
        { signalName: 'theory_to_event_translation', weight: 0.25 },
      ],
      interpretation: {
        low: 'Difficulty with polity, governance, policy papers',
        high: 'Strong fit for public policy, governance roles',
      },
    },
    {
      moduleId: 'module_3',
      moduleName: 'Analytical & Comparative Thinking',
      description: 'Ability to analyze, not memorize. Critical for essays, case-based answers, IR analysis.',
      tooltip: 'Equivalent to Problem-Solving Readiness. Measures analytical depth and comparative reasoning.',
      signals: [
        { signalName: 'comparative_reasoning_strength', weight: 0.4 },
        { signalName: 'policy_reasoning_depth', weight: 0.35 },
        { signalName: 'high_order_reasoning', weight: 0.25 },
      ],
      interpretation: {
        low: 'Relies more on memorization than analysis',
        high: 'Strong analytical and comparative thinking skills',
      },
    },
    {
      moduleId: 'module_4',
      moduleName: 'Academic Endurance & Cognitive Load Handling',
      description: 'Ability to sustain engagement across dense, abstract political material. Stability across long readings & revisions.',
      tooltip: 'Equivalent to Learning Stability. Predicts burnout risk in dense semesters.',
      signals: [
        { signalName: 'intellectual_endurance', weight: 0.4 },
        { signalName: 'effort_sustainability', weight: 0.35 },
        { signalName: 'pressure_sensitivity', weight: 0.25 }, // Inverted: lower is better
      ],
      interpretation: {
        low: 'Burnout risk in dense semesters',
        high: 'Stable performance across long readings & revisions',
      },
    },
    {
      moduleId: 'module_5',
      moduleName: 'Decision & Direction Readiness',
      description: 'Psychological readiness for next stage (UPSC / MA / policy / law paths). Not about ambition—about psychological containment.',
      tooltip: 'Shared across all Arts. Shows readiness for transitions and decision-making.',
      signals: [
        { signalName: 'decision_containment', weight: 0.4 },
        { signalName: 'identity_clarity', weight: 0.3 }, // Using identity_clarity as proxy for identity_coherence
        { signalName: 'transition_readiness', weight: 0.3 },
      ],
      interpretation: {
        low: 'Uncertainty about future direction and transitions',
        high: 'Clear direction and readiness for next steps',
      },
    },
  ],
};

/**
 * BA Sociology Academic Modules
 */
export const BA_SOCIOLOGY_MODULES: BAStreamAcademicModules = {
  stream: 'sociology',
  modules: [
    {
      moduleId: 'module_1',
      moduleName: 'Sociological Conceptual Readiness',
      description: 'Ability to understand and integrate sociological theories.',
      tooltip: 'Measures comfort with sociological concepts and theoretical frameworks.',
      signals: [
        { signalName: 'conceptual_integration', weight: 0.4 },
        { signalName: 'academic_conceptual_understanding', weight: 0.35 }, // Using as proxy for sociological_imagination_activation
        { signalName: 'abstraction_tolerance', weight: 0.25 },
      ],
      interpretation: {
        low: 'Difficulty understanding sociological theories',
        high: 'Strong grasp of sociological concepts and integration',
      },
    },
    {
      moduleId: 'module_2',
      moduleName: 'Theory–Lived Reality Bridging',
      description: 'Core sociology-specific module. Ability to connect theoretical concepts with real-world social phenomena.',
      tooltip: 'Measures ability to see how theory applies to lived experiences and social structures.',
      signals: [
        { signalName: 'academic_practical_application', weight: 0.4 }, // Using as proxy for theory_lived_reality_alignment
        { signalName: 'academic_conceptual_understanding', weight: 0.35 }, // Using as proxy for interpretive_tolerance
        { signalName: 'academic_theory_application_gap', weight: 0.25 }, // Inverted: lower gap is better
      ],
      interpretation: {
        low: 'Theory feels disconnected and "heavy"',
        high: 'Strong fieldwork, research, applied sociology potential',
      },
    },
    {
      moduleId: 'module_3',
      moduleName: 'Interpretive & Analytical Thinking',
      description: 'Equivalent to problem-solving but qualitative. Ability to interpret social phenomena from multiple perspectives.',
      tooltip: 'Measures qualitative analytical skills and tolerance for multiple interpretations.',
      signals: [
        { signalName: 'academic_conceptual_understanding', weight: 0.4 }, // Using as proxy for interpretive_tolerance
        { signalName: 'comparative_reasoning_strength', weight: 0.35 },
        { signalName: 'academic_practical_application', weight: 0.25 }, // Using as proxy for academic_case_application
      ],
      interpretation: {
        low: 'Struggles with qualitative analysis and multiple perspectives',
        high: 'Strong interpretive and analytical thinking',
      },
    },
    {
      moduleId: 'module_4',
      moduleName: 'Learning Consistency & Academic Stability',
      description: 'Consistency in learning performance and retention. Stability across semesters.',
      tooltip: 'Measures ability to maintain consistent engagement and learning over time.',
      signals: [
        { signalName: 'academic_subject_persistence', weight: 0.4 },
        { signalName: 'effort_sustainability', weight: 0.35 },
        { signalName: 'emotional_recovery', weight: 0.25 }, // Using emotional_recovery as proxy for emotional_recovery_speed
      ],
      interpretation: {
        low: 'Inconsistent learning and engagement',
        high: 'Stable and consistent academic performance',
      },
    },
    {
      moduleId: 'module_5',
      moduleName: 'Identity & Meaning Alignment',
      description: 'Very important for Sociology. Predicts long-term engagement vs silent disengagement.',
      tooltip: 'Measures alignment between academic identity and personal meaning.',
      signals: [
        { signalName: 'identity_clarity', weight: 0.4 }, // Using as proxy for identity_coherence
        { signalName: 'motivation_driver', weight: 0.35 },
        { signalName: 'engagement_drop', weight: 0.25 }, // Inverted: lower is better
      ],
      interpretation: {
        low: 'Risk of silent disengagement',
        high: 'Strong long-term engagement potential',
      },
    },
  ],
};

/**
 * BA Psychology Academic Modules
 */
export const BA_PSYCHOLOGY_MODULES: BAStreamAcademicModules = {
  stream: 'psychology',
  modules: [
    {
      moduleId: 'module_1',
      moduleName: 'Conceptual & Theoretical Reliability',
      description: 'Psychology equivalent of conceptual readiness. Stability of psychological concepts across time & pressure.',
      tooltip: 'Measures reliability in understanding and applying psychological concepts consistently.',
      signals: [
        { signalName: 'academic_conceptual_understanding', weight: 0.4 }, // Using as proxy for academic_conceptual_reliability
        { signalName: 'abstraction_tolerance', weight: 0.35 },
        { signalName: 'academic_conceptual_understanding', weight: 0.25 }, // Duplicate weight for emphasis
      ],
      interpretation: {
        low: 'Concepts feel unstable or unreliable',
        high: 'Strong and reliable conceptual understanding',
      },
    },
    {
      moduleId: 'module_2',
      moduleName: 'Case & Application Fidelity',
      description: 'Very psychology-specific. Accuracy when applying theory to cases without distortion.',
      tooltip: 'Measures ability to apply psychological theory accurately to real cases and situations.',
      signals: [
        { signalName: 'academic_practical_application', weight: 0.4 }, // Using as proxy for case_application_fidelity
        { signalName: 'academic_conceptual_understanding', weight: 0.3 }, // Using as proxy for ethical_boundary_awareness
        { signalName: 'academic_practical_application', weight: 0.3 }, // Duplicate for emphasis
      ],
      interpretation: {
        low: 'Risk in applied settings',
        high: 'Strong counseling / HR / applied psych fit',
      },
    },
    {
      moduleId: 'module_3',
      moduleName: 'Methodological & Research Confidence',
      description: 'Comfort handling research design, ambiguity, and results.',
      tooltip: 'Measures confidence in research methods and ability to handle methodological complexity.',
      signals: [
        { signalName: 'academic_conceptual_understanding', weight: 0.4 }, // Using as proxy for methodological_confidence
        { signalName: 'academic_problem_decomposition', weight: 0.35 },
        { signalName: 'academic_feedback_utilization', weight: 0.25 },
      ],
      interpretation: {
        low: 'Uncertainty with research methods',
        high: 'Strong methodological and research confidence',
      },
    },
    {
      moduleId: 'module_4',
      moduleName: 'Emotional Load & Stress Regulation',
      description: 'Not a mental health diagnosis. Predicts survivability in clinical, applied, and research-heavy paths.',
      tooltip: 'Measures ability to handle emotional content and stress in psychology-related work.',
      signals: [
        { signalName: 'emotional_recovery', weight: 0.4 }, // Using as proxy for emotional_recovery_speed
        { signalName: 'pressure_sensitivity', weight: 0.35 }, // Inverted: lower is better
        { signalName: 'stress_response_pattern', weight: 0.25 },
      ],
      interpretation: {
        low: 'Risk of emotional overload in applied settings',
        high: 'Strong emotional regulation and stress handling',
      },
    },
    {
      moduleId: 'module_5',
      moduleName: 'Professional Identity & Transition Readiness',
      description: 'Readiness for professional roles (therapy, research, HR). Decision readiness and identity coherence.',
      tooltip: 'Measures readiness for professional transitions and clarity about professional identity.',
      signals: [
        { signalName: 'identity_clarity', weight: 0.4 }, // Using as proxy for identity_coherence
        { signalName: 'decision_containment', weight: 0.35 },
        { signalName: 'transition_readiness', weight: 0.25 },
      ],
      interpretation: {
        low: 'Uncertainty about professional direction',
        high: 'Clear professional identity and transition readiness',
      },
    },
  ],
};

/**
 * Get BA stream-specific academic modules
 */
export function getBAStreamModules(stream: BAStream): BAStreamAcademicModules | null {
  switch (stream) {
    case 'political_science':
      return BA_POLITICAL_SCIENCE_MODULES;
    case 'sociology':
      return BA_SOCIOLOGY_MODULES;
    case 'psychology':
      return BA_PSYCHOLOGY_MODULES;
    default:
      return null;
  }
}

/**
 * Get module metadata for a specific BA stream and module ID
 */
export function getBAModuleMetadata(stream: BAStream, moduleId: string): BAStreamModule | null {
  const modules = getBAStreamModules(stream);
  if (!modules) return null;
  
  return modules.modules.find(m => m.moduleId === moduleId) || null;
}

/**
 * Map BA stream module to database index name
 * This maps the new BA-specific modules to the existing database index structure
 * For now, we'll use a 1:1 mapping, but in the future we can create separate indices
 */
export function mapBAModuleToIndex(stream: BAStream, moduleId: string): string {
  // For now, map to existing indices
  // In the future, we can create stream-specific indices in the database
  const mapping: Record<string, Record<string, string>> = {
    political_science: {
      'module_1': 'academic_conceptual_readiness_index',
      'module_2': 'academic_practical_application_index', // Using as proxy
      'module_3': 'academic_problem_solving_readiness_index',
      'module_4': 'academic_learning_stability_index',
      'module_5': 'academic_feedback_and_adaptability_index', // Using as proxy
    },
    sociology: {
      'module_1': 'academic_conceptual_readiness_index',
      'module_2': 'academic_practical_application_index',
      'module_3': 'academic_problem_solving_readiness_index',
      'module_4': 'academic_learning_stability_index',
      'module_5': 'academic_feedback_and_adaptability_index',
    },
    psychology: {
      'module_1': 'academic_conceptual_readiness_index',
      'module_2': 'academic_practical_application_index',
      'module_3': 'academic_problem_solving_readiness_index',
      'module_4': 'academic_learning_stability_index',
      'module_5': 'academic_feedback_and_adaptability_index',
    },
  };
  
  return mapping[stream]?.[moduleId] || 'academic_conceptual_readiness_index';
}




