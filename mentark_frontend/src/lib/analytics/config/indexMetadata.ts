/**
 * Index Metadata Configuration
 * 
 * UI labels, descriptions, and tooltips for cognitive and academic indices.
 * This is static configuration - no business logic.
 */

export interface IndexMetadata {
  label: string;
  description: string;
  tooltip: string;
}

export const INDEX_METADATA: Record<string, IndexMetadata> = {
  // Cognitive Indices (10)
  cognitive_structuring_index: {
    label: "Cognitive Structuring",
    description: "Ability to organize thoughts and approach problems systematically",
    tooltip: "Measures how structured your thinking is when facing complex tasks"
  },
  exploratory_thinking_index: {
    label: "Exploratory Thinking",
    description: "Openness to exploring multiple solutions and perspectives",
    tooltip: "Indicates your willingness to consider diverse approaches before committing"
  },
  decision_confidence_index: {
    label: "Decision Confidence",
    description: "Self-assurance in making choices under uncertainty",
    tooltip: "Reflects your comfort level when making decisions with incomplete information"
  },
  stress_resilience_index: {
    label: "Stress Resilience",
    description: "Ability to maintain performance under pressure",
    tooltip: "Measures how well you handle academic and cognitive stress"
  },
  learning_adaptability_index: {
    label: "Learning Adaptability",
    description: "Capacity to adjust learning strategies based on feedback",
    tooltip: "Shows how quickly you can modify your approach when initial methods don't work"
  },
  pattern_recognition_index: {
    label: "Pattern Recognition",
    description: "Ability to identify recurring themes and connections",
    tooltip: "Indicates how well you spot similarities across different contexts"
  },
  abstract_reasoning_index: {
    label: "Abstract Reasoning",
    description: "Skill in working with concepts detached from concrete examples",
    tooltip: "Measures your ability to think about theoretical and generalized ideas"
  },
  creative_problem_solving_index: {
    label: "Creative Problem Solving",
    description: "Capacity to generate innovative solutions beyond standard approaches",
    tooltip: "Reflects your ability to find unique solutions to challenging problems"
  },
  analytical_thinking_index: {
    label: "Analytical Thinking",
    description: "Systematic breakdown and evaluation of complex information",
    tooltip: "Shows how methodically you analyze and deconstruct problems"
  },
  metacognitive_awareness_index: {
    label: "Metacognitive Awareness",
    description: "Understanding of your own thinking and learning processes",
    tooltip: "Measures your awareness of how you learn and think best"
  },

  // Academic Indices (5)
  academic_conceptual_readiness_index: {
    label: "Conceptual Readiness",
    description: "Strength in understanding core academic concepts",
    tooltip: "Reflects how comfortably you grasp theoretical foundations"
  },
  academic_problem_solving_readiness_index: {
    label: "Problem Solving Readiness",
    description: "Ability to systematically approach and solve academic problems",
    tooltip: "Measures your readiness to tackle complex problem-solving tasks"
  },
  academic_learning_stability_index: {
    label: "Learning Stability",
    description: "Consistency in learning performance and retention",
    tooltip: "Indicates how reliably you retain and apply learned material"
  },
  academic_practical_application_index: {
    label: "Practical Application",
    description: "Ability to apply theoretical knowledge to real-world scenarios",
    tooltip: "Shows how well you bridge theory and practice"
  },
  academic_feedback_and_adaptability_index: {
    label: "Feedback Adaptability",
    description: "Capacity to learn from feedback and adjust academic strategies",
    tooltip: "Reflects how effectively you use feedback to improve your learning"
  },

  // BA Political Science Modules
  ba_pol_conceptual_ideological_clarity: {
    label: "Conceptual & Ideological Clarity",
    description: "Understanding of political concepts, ideologies, and theories. Ability to hold abstract ideas without confusion.",
    tooltip: "Measures your comfort with theory-heavy papers (political thought, IR). Low score indicates struggles with abstract political concepts."
  },
  ba_pol_institutional_systemic_reasoning: {
    label: "Institutional & Systemic Reasoning",
    description: "Understanding how institutions (Parliament, Judiciary, State, Global bodies) function as systems.",
    tooltip: "Unique to Political Science. Measures ability to understand governance structures and institutional dynamics."
  },
  ba_pol_analytical_comparative_thinking: {
    label: "Analytical & Comparative Thinking",
    description: "Ability to analyze, not memorize. Critical for essays, case-based answers, IR analysis.",
    tooltip: "Equivalent to Problem-Solving Readiness. Measures analytical depth and comparative reasoning."
  },
  ba_pol_academic_endurance_cognitive_load: {
    label: "Academic Endurance & Cognitive Load Handling",
    description: "Ability to sustain engagement across dense, abstract political material. Stability across long readings & revisions.",
    tooltip: "Equivalent to Learning Stability. Predicts burnout risk in dense semesters."
  },
  ba_pol_decision_direction_readiness: {
    label: "Decision & Direction Readiness",
    description: "Psychological readiness for next stage (UPSC / MA / policy / law paths). Not about ambition—about psychological containment.",
    tooltip: "Shared across all Arts. Shows readiness for transitions and decision-making."
  },

  // BA Sociology Modules
  ba_soc_sociological_conceptual_readiness: {
    label: "Sociological Conceptual Readiness",
    description: "Ability to understand and integrate sociological theories.",
    tooltip: "Measures comfort with sociological concepts and theoretical frameworks."
  },
  ba_soc_theory_lived_reality_bridging: {
    label: "Theory–Lived Reality Bridging",
    description: "Core sociology-specific module. Ability to connect theoretical concepts with real-world social phenomena.",
    tooltip: "Measures ability to see how theory applies to lived experiences and social structures."
  },
  ba_soc_interpretive_analytical_thinking: {
    label: "Interpretive & Analytical Thinking",
    description: "Equivalent to problem-solving but qualitative. Ability to interpret social phenomena from multiple perspectives.",
    tooltip: "Measures qualitative analytical skills and tolerance for multiple interpretations."
  },
  ba_soc_learning_consistency_stability: {
    label: "Learning Consistency & Academic Stability",
    description: "Consistency in learning performance and retention. Stability across semesters.",
    tooltip: "Measures ability to maintain consistent engagement and learning over time."
  },
  ba_soc_identity_meaning_alignment: {
    label: "Identity & Meaning Alignment",
    description: "Very important for Sociology. Predicts long-term engagement vs silent disengagement.",
    tooltip: "Measures alignment between academic identity and personal meaning."
  },

  // BA Psychology Modules
  ba_psy_conceptual_theoretical_reliability: {
    label: "Conceptual & Theoretical Reliability",
    description: "Psychology equivalent of conceptual readiness. Stability of psychological concepts across time & pressure.",
    tooltip: "Measures reliability in understanding and applying psychological concepts consistently."
  },
  ba_psy_case_application_fidelity: {
    label: "Case & Application Fidelity",
    description: "Very psychology-specific. Accuracy when applying theory to cases without distortion.",
    tooltip: "Measures ability to apply psychological theory accurately to real cases and situations."
  },
  ba_psy_methodological_research_confidence: {
    label: "Methodological & Research Confidence",
    description: "Comfort handling research design, ambiguity, and results.",
    tooltip: "Measures confidence in research methods and ability to handle methodological complexity."
  },
  ba_psy_emotional_load_stress_regulation: {
    label: "Emotional Load & Stress Regulation",
    description: "Not a mental health diagnosis. Predicts survivability in clinical, applied, and research-heavy paths.",
    tooltip: "Measures ability to handle emotional content and stress in psychology-related work."
  },
  ba_psy_professional_identity_transition: {
    label: "Professional Identity & Transition Readiness",
    description: "Readiness for professional roles (therapy, research, HR). Decision readiness and identity coherence.",
    tooltip: "Measures readiness for professional transitions and clarity about professional identity."
  },
};





