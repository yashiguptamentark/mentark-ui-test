/**
 * Compute UI-Readable Indices from Stream-Specific Signals
 * 
 * This function takes stream-specific signals (e.g., bpharm_*, bsc_*, etc.)
 * and computes generic cognitive and academic indices that can be displayed
 * in the standard dashboard format.
 * 
 * The indices are computed from actual signals extracted from user option selections.
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { logger } from '@/lib/utils/logger';

export interface ComputedIndices {
  cognitive: Record<string, number>;
  academic: Record<string, number>;
}

/**
 * Compute cognitive indices from stream-specific signals
 * Maps stream signals to generic cognitive indices
 */
function computeCognitiveIndicesFromSignals(signals: Record<string, number>): Record<string, number> {
  const cognitiveIndices: Record<string, number> = {};

  // Extract signal values with fallback to 0
  const getSignal = (key: string): number => signals[key] || 0;

  // 1. Cognitive Structuring Index
  // Maps to: cognitive_structure_preference, problem_decomposition_skill, cognitive_decision_speed
  const cognitiveStructuring = (
    getSignal('cognitive_structure_preference') * 0.3 +
    getSignal('problem_decomposition_skill') * 0.3 +
    getSignal('cognitive_decision_speed') * 0.2 +
    (1 - getSignal('cognitive_instruction_dependence')) * 0.2
  );
  cognitiveIndices['cognitive_structuring_index'] = Math.max(0, Math.min(1, cognitiveStructuring));

  // 2. Exploratory Thinking Index
  // Maps to: cognitive_exploratory_bias, cognitive_ambiguity_tolerance, uncertainty_comfort
  const exploratoryThinking = (
    getSignal('cognitive_exploratory_bias') * 0.3 +
    getSignal('cognitive_ambiguity_tolerance') * 0.3 +
    getSignal('uncertainty_comfort') * 0.2 +
    getSignal('problem_action_bias') * 0.2
  );
  cognitiveIndices['exploratory_thinking_index'] = Math.max(0, Math.min(1, exploratoryThinking));

  // 3. Learning Adaptability Index
  // Maps to: learning_adaptability, feedback_utilization, strategy_adjustment
  const learningAdaptability = (
    getSignal('learning_adaptability') * 0.3 +
    getSignal('feedback_utilization') * 0.3 +
    getSignal('strategy_adjustment') * 0.2 +
    getSignal('error_learning') * 0.2
  );
  cognitiveIndices['learning_adaptability_index'] = Math.max(0, Math.min(1, learningAdaptability));

  // 4. Focus Sustainability Index
  // Maps to: focus_sustainability, attention_control, task_persistence
  const focusSustainability = (
    getSignal('focus_sustainability') * 0.4 +
    getSignal('attention_control') * 0.3 +
    getSignal('task_persistence') * 0.3
  );
  cognitiveIndices['focus_sustainability_index'] = Math.max(0, Math.min(1, focusSustainability));

  // 5. Decision Confidence Index
  // Maps to: decision_confidence, decision_ownership, decision_validation_need (inverted)
  const decisionConfidence = (
    getSignal('decision_confidence') * 0.4 +
    getSignal('decision_ownership') * 0.3 +
    (1 - getSignal('decision_validation_need')) * 0.3
  );
  cognitiveIndices['decision_confidence_index'] = Math.max(0, Math.min(1, decisionConfidence));

  // 6. Stress Resilience Index
  // Maps to: stress_resilience, pressure_tolerance, burnout_risk (inverted)
  const stressResilience = (
    getSignal('stress_resilience') * 0.4 +
    getSignal('pressure_tolerance') * 0.3 +
    (1 - getSignal('burnout_risk')) * 0.3
  );
  cognitiveIndices['stress_resilience_index'] = Math.max(0, Math.min(1, stressResilience));

  // 7. Pattern Recognition Index
  // Maps to: pattern_recognition, connection_making, analogy_use
  const patternRecognition = (
    getSignal('pattern_recognition') * 0.4 +
    getSignal('connection_making') * 0.3 +
    getSignal('analogy_use') * 0.3
  );
  cognitiveIndices['pattern_recognition_index'] = Math.max(0, Math.min(1, patternRecognition));

  // 8. Abstract Reasoning Index
  // Maps to: abstract_reasoning, conceptual_thinking, theoretical_comfort
  const abstractReasoning = (
    getSignal('abstract_reasoning') * 0.4 +
    getSignal('conceptual_thinking') * 0.3 +
    getSignal('theoretical_comfort') * 0.3
  );
  cognitiveIndices['abstract_reasoning_index'] = Math.max(0, Math.min(1, abstractReasoning));

  // 9. Creative Problem Solving Index
  // Maps to: creative_thinking, innovative_solutions, divergent_thinking
  const creativeProblemSolving = (
    getSignal('creative_thinking') * 0.4 +
    getSignal('innovative_solutions') * 0.3 +
    getSignal('divergent_thinking') * 0.3
  );
  cognitiveIndices['creative_problem_solving_index'] = Math.max(0, Math.min(1, creativeProblemSolving));

  // 10. Analytical Thinking Index
  // Maps to: analytical_thinking, logical_reasoning, systematic_analysis
  const analyticalThinking = (
    getSignal('analytical_thinking') * 0.4 +
    getSignal('logical_reasoning') * 0.3 +
    getSignal('systematic_analysis') * 0.3
  );
  cognitiveIndices['analytical_thinking_index'] = Math.max(0, Math.min(1, analyticalThinking));

  // 11. Metacognitive Awareness Index
  // Maps to: metacognitive_awareness, self_monitoring, learning_strategy_awareness
  const metacognitiveAwareness = (
    getSignal('metacognitive_awareness') * 0.4 +
    getSignal('self_monitoring') * 0.3 +
    getSignal('learning_strategy_awareness') * 0.3
  );
  cognitiveIndices['metacognitive_awareness_index'] = Math.max(0, Math.min(1, metacognitiveAwareness));

  return cognitiveIndices;
}

/**
 * Compute academic indices from stream-specific signals
 * Maps stream signals to generic academic indices
 */
function computeAcademicIndicesFromSignals(
  signals: Record<string, number>,
  originalSignals?: Record<string, number>
): Record<string, number> {
  const academicIndices: Record<string, number> = {};
  
  // Use originalSignals for existence checks if provided, otherwise use signals
  const checkSignals = originalSignals || signals;

  // Extract signal values with fallback to 0
  const getSignal = (key: string): number => {
    const value = signals[key];
    // If signal is explicitly undefined or null, return 0
    // Only use 0 as fallback if signal doesn't exist
    return value !== undefined && value !== null ? value : 0;
  };
  
  // Check if a signal actually exists in the original signals
  const signalExists = (key: string): boolean => {
    return checkSignals[key] !== undefined && checkSignals[key] !== null;
  };

  // 1. Academic Conceptual Readiness Index
  // Maps to: academic_conceptual_understanding, academic_abstraction_handling, academic_mathematical_comfort
  const conceptualReadiness = (
    getSignal('academic_conceptual_understanding') * 0.3 +
    getSignal('academic_abstraction_handling') * 0.3 +
    getSignal('academic_mathematical_comfort') * 0.2 +
    getSignal('academic_logical_reasoning') * 0.2
  );
  // Only set index if at least one signal exists
  // Only set index if at least one signal exists in original signals, otherwise return 0
  // Check if any of the required B.Pharm signals exist that would map to these generic signals
  const hasConceptualSignals = (
    signalExists('academic_conceptual_understanding') ||
    signalExists('academic_abstraction_handling') ||
    signalExists('academic_mathematical_comfort') ||
    signalExists('academic_logical_reasoning') ||
    // Also check for B.Pharm signals that would map to these
    checkSignals['bpharm_chemical_reasoning'] !== undefined ||
    checkSignals['bpharm_clinical_orientation'] !== undefined ||
    checkSignals['bpharm_conceptual_priority'] !== undefined ||
    checkSignals['bpharm_y1_subject_interest_chemistry_early'] !== undefined ||
    checkSignals['bpharm_y2_subject_affinity_chemistry'] !== undefined
  );
  academicIndices['academic_conceptual_readiness_index'] = hasConceptualSignals
    ? Math.max(0, Math.min(1, conceptualReadiness))
    : 0;

  // 2. Academic Problem Solving Readiness Index
  // Maps to: academic_problem_decomposition, academic_multi_step_handling, academic_error_detection
  const problemSolvingReadiness = (
    getSignal('academic_problem_decomposition') * 0.3 +
    getSignal('academic_multi_step_handling') * 0.3 +
    getSignal('academic_error_detection') * 0.2 +
    getSignal('academic_solution_consistency') * 0.2
  );
  const hasProblemSolvingSignals = (
    signalExists('academic_problem_decomposition') ||
    signalExists('academic_multi_step_handling') ||
    signalExists('academic_error_detection') ||
    signalExists('academic_solution_consistency') ||
    checkSignals['bpharm_execution_reliability'] !== undefined ||
    checkSignals['bpharm_execution_consistency'] !== undefined ||
    checkSignals['bpharm_exam_discipline'] !== undefined
  );
  academicIndices['academic_problem_solving_readiness_index'] = hasProblemSolvingSignals
    ? Math.max(0, Math.min(1, problemSolvingReadiness))
    : 0;

  // 3. Academic Learning Stability Index
  // Maps to: academic_learning_speed, academic_subject_persistence, academic_revision_effectiveness
  const learningStability = (
    getSignal('academic_learning_speed') * 0.3 +
    getSignal('academic_subject_persistence') * 0.3 +
    getSignal('academic_revision_effectiveness') * 0.2 +
    getSignal('academic_syllabus_progress_stability') * 0.2
  );
  const hasLearningStabilitySignals = (
    signalExists('academic_learning_speed') ||
    signalExists('academic_subject_persistence') ||
    signalExists('academic_revision_effectiveness') ||
    signalExists('academic_syllabus_progress_stability') ||
    checkSignals['bpharm_execution_consistency'] !== undefined ||
    checkSignals['bpharm_adherence'] !== undefined ||
    checkSignals['bpharm_exam_discipline'] !== undefined ||
    checkSignals['bpharm_momentum'] !== undefined
  );
  academicIndices['academic_learning_stability_index'] = hasLearningStabilitySignals
    ? Math.max(0, Math.min(1, learningStability))
    : 0;

  // 4. Academic Practical Application Index
  // Maps to: academic_practical_application, academic_tool_familiarity, academic_experimental_comfort
  const practicalApplication = (
    getSignal('academic_practical_application') * 0.3 +
    getSignal('academic_tool_familiarity') * 0.3 +
    getSignal('academic_experimental_comfort') * 0.2 +
    (1 - getSignal('academic_theory_application_gap')) * 0.2
  );
  const hasPracticalSignals = (
    signalExists('academic_practical_application') ||
    signalExists('academic_tool_familiarity') ||
    signalExists('academic_experimental_comfort') ||
    signalExists('academic_theory_application_gap') ||
    checkSignals['bpharm_plant_fit'] !== undefined ||
    checkSignals['bpharm_clinical_fit'] !== undefined ||
    checkSignals['bpharm_industry_process_fit'] !== undefined ||
    checkSignals['bpharm_documentation_comfort'] !== undefined ||
    checkSignals['bpharm_process_orientation'] !== undefined
  );
  academicIndices['academic_practical_application_index'] = hasPracticalSignals
    ? Math.max(0, Math.min(1, practicalApplication))
    : 0;

  // 5. Academic Feedback and Adaptability Index
  // Maps to: academic_feedback_utilization, academic_exam_pressure_handling
  const feedbackAdaptability = (
    getSignal('academic_feedback_utilization') * 0.5 +
    getSignal('academic_exam_pressure_handling') * 0.5
  );
  const hasFeedbackSignals = (
    signalExists('academic_feedback_utilization') ||
    signalExists('academic_exam_pressure_handling') ||
    checkSignals['bpharm_learning_agility'] !== undefined ||
    checkSignals['bpharm_pressure_tolerance'] !== undefined ||
    checkSignals['bpharm_y1_pressure_response_lab_ask_faculty'] !== undefined ||
    checkSignals['bpharm_y1_pressure_response_lab_calm'] !== undefined
  );
  academicIndices['academic_feedback_and_adaptability_index'] = hasFeedbackSignals
    ? Math.max(0, Math.min(1, feedbackAdaptability))
    : 0;

  return academicIndices;
}

/**
 * Map B.Pharm-specific signals to generic cognitive/academic signals
 * This allows B.Pharm signals to contribute to generic indices
 * Year-specific mappings based on actual academic concepts covered in questions
 */
function mapBPharmSignalsToGeneric(signals: Record<string, number>, year?: number): Record<string, number> {
  const genericSignals: Record<string, number> = {};

  // ============================================
  // COGNITIVE SIGNAL MAPPINGS (Year-agnostic)
  // ============================================
  
  // Learning Adaptability
  genericSignals['learning_adaptability'] = signals['bpharm_learning_agility'] || 0;
  genericSignals['feedback_utilization'] = signals['bpharm_feedback_utilization'] || 0;
  genericSignals['strategy_adjustment'] = signals['bpharm_adaptability'] || 0;

  // Decision Confidence
  genericSignals['decision_confidence'] = signals['bpharm_decision_confidence'] || 0;
  genericSignals['decision_ownership'] = signals['bpharm_decision_ownership'] || 0;
  genericSignals['decision_validation_need'] = signals['bpharm_decision_validation_need'] || 0;

  // Stress Resilience
  genericSignals['stress_resilience'] = (1 - (signals['bpharm_burnout_risk'] || 0)) * 0.7 + (signals['bpharm_pressure_tolerance'] || 0) * 0.3;
  genericSignals['pressure_tolerance'] = signals['bpharm_pressure_tolerance'] || 0;
  genericSignals['burnout_risk'] = signals['bpharm_burnout_risk'] || 0;

  // Problem Solving (from execution signals)
  genericSignals['problem_decomposition_skill'] = signals['bpharm_execution_reliability'] || 0;
  genericSignals['cognitive_decision_speed'] = signals['bpharm_execution_reliability'] || 0;

  // Ambiguity Tolerance
  genericSignals['cognitive_ambiguity_tolerance'] = signals['bpharm_ambiguity_tolerance'] || 0;
  genericSignals['uncertainty_comfort'] = (1 - (signals['bpharm_regret_time_fear'] || 0)) * 0.5 + (1 - (signals['bpharm_regret_opportunity_fear'] || 0)) * 0.5;

  // Communication/Teamwork
  genericSignals['communication_strength'] = signals['bpharm_communication_strength'] || 0;
  genericSignals['teamwork_orientation'] = signals['bpharm_team_structure_preference'] || 0;

  // ============================================
  // ACADEMIC SIGNAL MAPPINGS (Year-specific)
  // ============================================

  if (year === 1) {
    // Year 1: Foundation & Adjustment - Based on Q4-Q12 academic concepts
    // Concepts: Subject interests (Anatomy, Analysis, Pharmaceutics, Chemistry, Pharmacognosy)
    //           Learning styles (Visual, Practical, Theoretical, Explanatory)
    //           Lab work (Formulation, Analysis, Procedures, Understanding)
    
    // 1. Academic Conceptual Readiness Index
    const y1SubjectInterest = (
      (signals['bpharm_y1_subject_interest_anatomy_early'] || 0) * 0.2 +
      (signals['bpharm_y1_subject_interest_analysis_early'] || 0) * 0.2 +
      (signals['bpharm_y1_subject_interest_pharmaceutics_early'] || 0) * 0.2 +
      (signals['bpharm_y1_subject_interest_chemistry_early'] || 0) * 0.2 +
      (signals['bpharm_y1_subject_interest_pharmacognosy_early'] || 0) * 0.2
    );
    genericSignals['academic_conceptual_understanding'] = (
      y1SubjectInterest * 0.4 +
      (signals['bpharm_y1_cognitive_preference_conceptual'] || 0) * 0.3 +
      (signals['bpharm_y1_comprehension_style_explain'] || 0) * 0.3
    );
    genericSignals['academic_abstraction_handling'] = (
      (signals['bpharm_y1_theory_tolerance_high'] || 0) * 0.5 +
      (signals['bpharm_y1_cognitive_preference_conceptual'] || 0) * 0.5
    );
    genericSignals['academic_mathematical_comfort'] = signals['bpharm_y1_subject_interest_analysis_early'] || 0;
    genericSignals['academic_logical_reasoning'] = (
      (signals['bpharm_y1_subject_interest_analysis_early'] || 0) * 0.5 +
      (signals['bpharm_y1_comprehension_style_explain'] || 0) * 0.5
    );

    // 2. Academic Problem Solving Readiness Index
    genericSignals['academic_problem_decomposition'] = (
      (signals['bpharm_y1_execution_style_understanding'] || 0) * 0.5 +
      (signals['bpharm_y1_execution_style_analysis'] || 0) * 0.5
    );
    genericSignals['academic_multi_step_handling'] = signals['bpharm_y1_execution_style_procedures'] || 0;
    genericSignals['academic_error_detection'] = signals['bpharm_y1_pressure_response_lab_calm'] || 0;
    genericSignals['academic_solution_consistency'] = signals['bpharm_y1_execution_style_formulation'] || 0;

    // 3. Academic Learning Stability Index
    genericSignals['academic_learning_speed'] = signals['bpharm_y1_academic_energy_high'] || 0;
    genericSignals['academic_subject_persistence'] = (
      (signals['bpharm_y1_routine_stability_high'] || 0) * 0.5 +
      (signals['bpharm_y1_transition_adaptability_high'] || 0) * 0.5
    );
    genericSignals['academic_revision_effectiveness'] = signals['bpharm_y1_learning_style_theoretical'] || 0;
    genericSignals['academic_syllabus_progress_stability'] = signals['bpharm_y1_routine_stability_high'] || 0;

    // 4. Academic Practical Application Index
    genericSignals['academic_practical_application'] = (
      (signals['bpharm_y1_learning_style_practical'] || 0) * 0.3 +
      (signals['bpharm_y1_lab_comfort_level_high'] || 0) * 0.3 +
      (signals['bpharm_y1_execution_style_formulation'] || 0) * 0.2 +
      (signals['bpharm_y1_cognitive_preference_applied'] || 0) * 0.2
    );
    genericSignals['academic_tool_familiarity'] = signals['bpharm_y1_execution_style_procedures'] || 0;
    genericSignals['academic_experimental_comfort'] = signals['bpharm_y1_lab_comfort_level_high'] || 0;
    genericSignals['academic_theory_application_gap'] = 1 - (
      (signals['bpharm_y1_learning_style_practical'] || 0) * 0.5 +
      (signals['bpharm_y1_cognitive_preference_applied'] || 0) * 0.5
    );

    // 5. Academic Feedback and Adaptability Index
    genericSignals['academic_feedback_utilization'] = (
      (signals['bpharm_y1_pressure_response_lab_ask_faculty'] || 0) * 0.5 +
      (signals['bpharm_y1_pressure_response_lab_ask_classmates'] || 0) * 0.5
    );
    genericSignals['academic_exam_pressure_handling'] = signals['bpharm_y1_pressure_response_lab_calm'] || 0;

  } else if (year === 2) {
    // Year 2: Subject Specialization - Based on Q1-Q8 academic concepts
    // Concepts: Subject affinities (Pharmacology, Pharmaceutics, Chemistry, Pharmacognosy, Biochemistry)
    //           Pharmacology topics (MOA, Therapeutic, Safety, Interactions)
    //           Pharmaceutics (Dosage, Delivery, Industrial, Stability)
    //           Chemistry (Synthesis, SAR, Quality)
    
    // 1. Academic Conceptual Readiness Index
    const y2SubjectAffinity = (
      (signals['bpharm_y2_subject_affinity_pharmacology'] || 0) * 0.2 +
      (signals['bpharm_y2_subject_affinity_pharmaceutics'] || 0) * 0.2 +
      (signals['bpharm_y2_subject_affinity_chemistry'] || 0) * 0.2 +
      (signals['bpharm_y2_subject_affinity_pharmacognosy'] || 0) * 0.2 +
      (signals['bpharm_y2_subject_affinity_biochemistry'] || 0) * 0.2
    );
    genericSignals['academic_conceptual_understanding'] = (
      y2SubjectAffinity * 0.4 +
      (signals['bpharm_y2_conceptual_priority_high'] || 0) * 0.3 +
      (signals['bpharm_y2_therapeutic_logic_interest'] || 0) * 0.3
    );
    genericSignals['academic_abstraction_handling'] = (
      (signals['bpharm_y2_conceptual_priority_high'] || 0) * 0.5 +
      (signals['bpharm_y2_analytical_depth_interest'] || 0) * 0.5
    );
    genericSignals['academic_mathematical_comfort'] = signals['bpharm_y2_subject_affinity_chemistry'] || 0;
    genericSignals['academic_logical_reasoning'] = (
      (signals['bpharm_y2_therapeutic_logic_interest'] || 0) * 0.5 +
      (signals['bpharm_y2_analytical_depth_interest'] || 0) * 0.5
    );

    // 2. Academic Problem Solving Readiness Index
    genericSignals['academic_problem_decomposition'] = (
      (signals['bpharm_y2_chemical_creation_interest'] || 0) * 0.4 +
      (signals['bpharm_y2_analytical_depth_interest'] || 0) * 0.3 +
      (signals['bpharm_y2_qa_qc_fit'] || 0) * 0.3
    );
    genericSignals['academic_multi_step_handling'] = (
      (signals['bpharm_y2_manufacturing_interest'] || 0) * 0.5 +
      (signals['bpharm_y2_advanced_formulation_interest'] || 0) * 0.5
    );
    genericSignals['academic_error_detection'] = signals['bpharm_y2_quality_focus'] || 0;
    genericSignals['academic_solution_consistency'] = signals['bpharm_y2_qa_qc_fit'] || 0;

    // 3. Academic Learning Stability Index
    genericSignals['academic_learning_speed'] = y2SubjectAffinity;
    genericSignals['academic_subject_persistence'] = (
      (signals['bpharm_y2_subject_affinity_pharmacology'] || 0) * 0.3 +
      (signals['bpharm_y2_subject_affinity_pharmaceutics'] || 0) * 0.3 +
      (signals['bpharm_y2_subject_affinity_chemistry'] || 0) * 0.2 +
      (signals['bpharm_y2_subject_affinity_pharmacognosy'] || 0) * 0.2
    );
    genericSignals['academic_revision_effectiveness'] = signals['bpharm_y2_research_orientation'] || 0;
    genericSignals['academic_syllabus_progress_stability'] = y2SubjectAffinity;

    // 4. Academic Practical Application Index
    genericSignals['academic_practical_application'] = (
      (signals['bpharm_y2_manufacturing_interest'] || 0) * 0.25 +
      (signals['bpharm_y2_industry_formulation_signal'] || 0) * 0.25 +
      (signals['bpharm_y2_clinical_application_interest'] || 0) * 0.2 +
      (signals['bpharm_y2_quality_focus'] || 0) * 0.15 +
      (signals['bpharm_y2_qa_qc_fit'] || 0) * 0.15
    );
    genericSignals['academic_tool_familiarity'] = signals['bpharm_y2_qa_qc_fit'] || 0;
    genericSignals['academic_experimental_comfort'] = (
      (signals['bpharm_y2_manufacturing_interest'] || 0) * 0.5 +
      (signals['bpharm_y2_clinical_application_interest'] || 0) * 0.5
    );
    genericSignals['academic_theory_application_gap'] = 1 - (
      (signals['bpharm_y2_manufacturing_interest'] || 0) * 0.3 +
      (signals['bpharm_y2_industry_formulation_signal'] || 0) * 0.3 +
      (signals['bpharm_y2_clinical_application_interest'] || 0) * 0.4
    );

    // 5. Academic Feedback and Adaptability Index
    genericSignals['academic_feedback_utilization'] = signals['bpharm_y2_patient_safety_focus'] || 0;
    genericSignals['academic_exam_pressure_handling'] = (
      (signals['bpharm_y2_quality_focus'] || 0) * 0.5 +
      (signals['bpharm_y2_patient_safety_focus'] || 0) * 0.5
    );

  } else if (year === 3) {
    // Year 3: Advanced Concepts - Based on Q1-Q5 academic concepts
    // Concepts: Subject energy (Pharmacology, Pharmaceutics, Chemistry, Pharmacognosy, Biochemistry)
    //           Pharmacology: ANS/CNS, Cardio, Antibiotics, MOA, ADRs
    //           Pharmaceutics: Tablets, Delivery, Industrial, Stability, Bioavailability
    //           Chemistry: Synthesis, SAR, Medicinal, Analysis
    
    // 1. Academic Conceptual Readiness Index
    const y3SubjectEnergy = (
      (signals['bpharm_clinical_orientation'] || 0) * 0.2 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.2 +
      (signals['bpharm_chemical_reasoning'] || 0) * 0.2 +
      (signals['bpharm_natural_products_interest'] || 0) * 0.2 +
      (signals['bpharm_biological_systems_interest'] || 0) * 0.2
    );
    genericSignals['academic_conceptual_understanding'] = (
      y3SubjectEnergy * 0.4 +
      (signals['bpharm_conceptual_priority'] || 0) * 0.3 +
      (signals['bpharm_analytical_depth'] || 0) * 0.3
    );
    genericSignals['academic_abstraction_handling'] = (
      (signals['bpharm_conceptual_priority'] || 0) * 0.4 +
      (signals['bpharm_analytical_depth'] || 0) * 0.3 +
      (signals['bpharm_conceptual_strength'] || 0) * 0.3
    );
    genericSignals['academic_mathematical_comfort'] = signals['bpharm_chemical_reasoning'] || 0;
    genericSignals['academic_logical_reasoning'] = (
      (signals['bpharm_analytical_depth'] || 0) * 0.4 +
      (signals['bpharm_therapeutic_logic'] || 0) * 0.3 +
      (signals['bpharm_systemic_thinking'] || 0) * 0.3
    );

    // 2. Academic Problem Solving Readiness Index
    genericSignals['academic_problem_decomposition'] = (
      (signals['bpharm_chemical_creation_interest'] || 0) * 0.3 +
      (signals['bpharm_analytical_depth'] || 0) * 0.3 +
      (signals['bpharm_drug_design_interest'] || 0) * 0.2 +
      (signals['bpharm_qa_qc_fit'] || 0) * 0.2
    );
    genericSignals['academic_multi_step_handling'] = (
      (signals['bpharm_manufacturing_interest'] || 0) * 0.3 +
      (signals['bpharm_advanced_formulation_interest'] || 0) * 0.3 +
      (signals['bpharm_production_orientation'] || 0) * 0.2 +
      (signals['bpharm_regulatory_science_interest'] || 0) * 0.2
    );
    genericSignals['academic_error_detection'] = (
      (signals['bpharm_quality_focus'] || 0) * 0.5 +
      (signals['bpharm_patient_safety_focus'] || 0) * 0.5
    );
    genericSignals['academic_solution_consistency'] = signals['bpharm_qa_qc_fit'] || 0;

    // 3. Academic Learning Stability Index
    genericSignals['academic_learning_speed'] = y3SubjectEnergy;
    genericSignals['academic_subject_persistence'] = (
      (signals['bpharm_clinical_orientation'] || 0) * 0.25 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.25 +
      (signals['bpharm_chemical_reasoning'] || 0) * 0.2 +
      (signals['bpharm_natural_products_interest'] || 0) * 0.15 +
      (signals['bpharm_biological_systems_interest'] || 0) * 0.15
    );
    genericSignals['academic_revision_effectiveness'] = (
      (signals['bpharm_conceptual_execution'] || 0) * 0.5 +
      (signals['bpharm_theory_tolerance'] || 0) * 0.5
    );
    genericSignals['academic_syllabus_progress_stability'] = y3SubjectEnergy;

    // 4. Academic Practical Application Index
    genericSignals['academic_practical_application'] = (
      (signals['bpharm_manufacturing_interest'] || 0) * 0.2 +
      (signals['bpharm_advanced_formulation_interest'] || 0) * 0.2 +
      (signals['bpharm_production_orientation'] || 0) * 0.2 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.2 +
      (signals['bpharm_regulatory_science_interest'] || 0) * 0.1 +
      (signals['bpharm_quality_focus'] || 0) * 0.1
    );
    genericSignals['academic_tool_familiarity'] = (
      (signals['bpharm_qa_qc_fit'] || 0) * 0.5 +
      (signals['bpharm_regulatory_science_interest'] || 0) * 0.5
    );
    genericSignals['academic_experimental_comfort'] = (
      (signals['bpharm_manufacturing_interest'] || 0) * 0.4 +
      (signals['bpharm_production_orientation'] || 0) * 0.3 +
      (signals['bpharm_clinical_orientation'] || 0) * 0.3
    );
    genericSignals['academic_theory_application_gap'] = 1 - (
      (signals['bpharm_manufacturing_interest'] || 0) * 0.25 +
      (signals['bpharm_production_orientation'] || 0) * 0.25 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.25 +
      (signals['bpharm_clinical_orientation'] || 0) * 0.25
    );

    // 5. Academic Feedback and Adaptability Index
    genericSignals['academic_feedback_utilization'] = (
      (signals['bpharm_patient_safety_focus'] || 0) * 0.5 +
      (signals['bpharm_quality_focus'] || 0) * 0.5
    );
    genericSignals['academic_exam_pressure_handling'] = signals['bpharm_pressure_tolerance'] || 0;

  } else if (year === 4) {
    // Year 4: Career Readiness - Based on execution, work fit, and path interests
    // Concepts: Execution reliability, consistency, exam discipline, adherence
    //           Work structure (Plant fit, Clinical fit, Documentation comfort)
    //           Path interests (Clinical, Industry, Quality, Academic, Regulatory)
    
    // 1. Academic Conceptual Readiness Index
    const y4PathInterest = (
      (signals['bpharm_clinical_path_interest'] || 0) * 0.25 +
      (signals['bpharm_industry_path_interest'] || 0) * 0.25 +
      (signals['bpharm_quality_path_interest'] || 0) * 0.2 +
      (signals['bpharm_academic_path_interest'] || 0) * 0.15 +
      (signals['bpharm_regulatory_path_interest'] || 0) * 0.15
    );
    genericSignals['academic_conceptual_understanding'] = (
      y4PathInterest * 0.4 +
      (signals['bpharm_conceptual_priority'] || 0) * 0.3 +
      (signals['bpharm_chemical_reasoning'] || 0) * 0.3
    );
    genericSignals['academic_abstraction_handling'] = (
      (signals['bpharm_conceptual_priority'] || 0) * 0.5 +
      (signals['bpharm_academic_path_interest'] || 0) * 0.5
    );
    genericSignals['academic_mathematical_comfort'] = signals['bpharm_chemical_reasoning'] || 0;
    genericSignals['academic_logical_reasoning'] = (
      (signals['bpharm_quality_path_interest'] || 0) * 0.4 +
      (signals['bpharm_regulatory_path_interest'] || 0) * 0.3 +
      (signals['bpharm_clinical_path_interest'] || 0) * 0.3
    );

    // 2. Academic Problem Solving Readiness Index
    genericSignals['academic_problem_decomposition'] = signals['bpharm_execution_reliability'] || 0;
    genericSignals['academic_multi_step_handling'] = signals['bpharm_execution_consistency'] || 0;
    genericSignals['academic_error_detection'] = (
      (signals['bpharm_exam_discipline'] || 0) * 0.5 +
      (signals['bpharm_quality_path_interest'] || 0) * 0.5
    );
    genericSignals['academic_solution_consistency'] = signals['bpharm_execution_consistency'] || 0;

    // 3. Academic Learning Stability Index
    genericSignals['academic_learning_speed'] = signals['bpharm_execution_consistency'] || 0;
    genericSignals['academic_subject_persistence'] = signals['bpharm_adherence'] || 0;
    genericSignals['academic_revision_effectiveness'] = signals['bpharm_exam_discipline'] || 0;
    genericSignals['academic_syllabus_progress_stability'] = (
      (signals['bpharm_momentum'] || 0) * 0.5 +
      (signals['bpharm_execution_consistency'] || 0) * 0.5
    );

    // 4. Academic Practical Application Index
    genericSignals['academic_practical_application'] = (
      (signals['bpharm_plant_fit'] || 0) * 0.25 +
      (signals['bpharm_clinical_fit'] || 0) * 0.25 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.2 +
      (signals['bpharm_documentation_comfort'] || 0) * 0.15 +
      (signals['bpharm_process_orientation'] || 0) * 0.15
    );
    genericSignals['academic_tool_familiarity'] = (
      (signals['bpharm_documentation_comfort'] || 0) * 0.5 +
      (signals['bpharm_process_orientation'] || 0) * 0.5
    );
    genericSignals['academic_experimental_comfort'] = (
      (signals['bpharm_plant_fit'] || 0) * 0.5 +
      (signals['bpharm_clinical_fit'] || 0) * 0.5
    );
    genericSignals['academic_theory_application_gap'] = 1 - (
      (signals['bpharm_plant_fit'] || 0) * 0.3 +
      (signals['bpharm_clinical_fit'] || 0) * 0.3 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.4
    );

    // 5. Academic Feedback and Adaptability Index
    genericSignals['academic_feedback_utilization'] = signals['bpharm_learning_agility'] || 0;
    genericSignals['academic_exam_pressure_handling'] = signals['bpharm_pressure_tolerance'] || 0;

  } else {
    // Fallback: Use generic mappings if year is not specified
    // 1. Academic Conceptual Readiness Index
    genericSignals['academic_conceptual_understanding'] = (
      (signals['bpharm_chemical_reasoning'] || 0) * 0.4 +
      (signals['bpharm_clinical_orientation'] || 0) * 0.3 +
      (signals['bpharm_conceptual_priority'] || 0) * 0.3
    );
    genericSignals['academic_abstraction_handling'] = signals['bpharm_conceptual_priority'] || 0;
    genericSignals['academic_mathematical_comfort'] = signals['bpharm_chemical_reasoning'] || 0;
    genericSignals['academic_logical_reasoning'] = (
      (signals['bpharm_chemical_reasoning'] || 0) * 0.5 +
      (signals['bpharm_execution_reliability'] || 0) * 0.5
    );

    // 2. Academic Problem Solving Readiness Index
    genericSignals['academic_problem_decomposition'] = signals['bpharm_execution_reliability'] || 0;
    genericSignals['academic_multi_step_handling'] = signals['bpharm_execution_consistency'] || 0;
    genericSignals['academic_error_detection'] = signals['bpharm_exam_discipline'] || 0;
    genericSignals['academic_solution_consistency'] = signals['bpharm_execution_consistency'] || 0;

    // 3. Academic Learning Stability Index
    genericSignals['academic_learning_speed'] = signals['bpharm_execution_consistency'] || 0;
    genericSignals['academic_subject_persistence'] = signals['bpharm_adherence'] || 0;
    genericSignals['academic_revision_effectiveness'] = signals['bpharm_exam_discipline'] || 0;
    genericSignals['academic_syllabus_progress_stability'] = (
      (signals['bpharm_momentum'] || 0) * 0.5 +
      (signals['bpharm_execution_consistency'] || 0) * 0.5
    );

    // 4. Academic Practical Application Index
    genericSignals['academic_practical_application'] = (
      (signals['bpharm_plant_fit'] || 0) * 0.25 +
      (signals['bpharm_clinical_fit'] || 0) * 0.25 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.2 +
      (signals['bpharm_documentation_comfort'] || 0) * 0.15 +
      (signals['bpharm_process_orientation'] || 0) * 0.15
    );
    genericSignals['academic_tool_familiarity'] = (
      (signals['bpharm_documentation_comfort'] || 0) * 0.5 +
      (signals['bpharm_process_orientation'] || 0) * 0.5
    );
    genericSignals['academic_experimental_comfort'] = (
      (signals['bpharm_plant_fit'] || 0) * 0.5 +
      (signals['bpharm_clinical_fit'] || 0) * 0.5
    );
    genericSignals['academic_theory_application_gap'] = 1 - (
      (signals['bpharm_plant_fit'] || 0) * 0.3 +
      (signals['bpharm_clinical_fit'] || 0) * 0.3 +
      (signals['bpharm_industry_process_fit'] || 0) * 0.4
    );

    // 5. Academic Feedback and Adaptability Index
    genericSignals['academic_feedback_utilization'] = signals['bpharm_learning_agility'] || 0;
    genericSignals['academic_exam_pressure_handling'] = signals['bpharm_pressure_tolerance'] || 0;
  }

  return genericSignals;
}

/**
 * Main function: Compute indices from user's signals
 * Fetches signals from database and computes both cognitive and academic indices
 */
export async function computeIndicesFromUserSignals(userId: string, academicYear?: number): Promise<ComputedIndices> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  // Fetch all user signals
  const { data: signalScores, error: signalError } = await supabaseAdmin
    .from('user_signal_scores')
    .select(`
      signal_id,
      normalized_score,
      signal_definitions!inner(signal_name, domain)
    `)
    .eq('user_id', userId)
    .eq('version', 1);

  if (signalError) {
    throw new Error(`Failed to fetch user signals: ${signalError.message}`);
  }

  if (!signalScores || signalScores.length === 0) {
    return { cognitive: {}, academic: {} };
  }

  // Build signals map
  const signals: Record<string, number> = {};
  for (const row of signalScores) {
    const signalName = (row.signal_definitions as any)?.signal_name;
    const score = Number(row.normalized_score);
    if (signalName && !isNaN(score) && score >= 0 && score <= 1) {
      signals[signalName] = score;
    }
  }

  // Check if user has B.Pharm signals
  const hasBPharmSignals = Object.keys(signals).some(key => key.startsWith('bpharm_'));
  
  logger.info(`[computeIndicesFromUserSignals] Found ${Object.keys(signals).length} signals for user ${userId}`);
  logger.info(`[computeIndicesFromUserSignals] Has B.Pharm signals: ${hasBPharmSignals}, Academic Year: ${academicYear}`);
  if (hasBPharmSignals) {
    const bpharmSignals = Object.keys(signals).filter(key => key.startsWith('bpharm_'));
    logger.info(`[computeIndicesFromUserSignals] B.Pharm signals found: ${bpharmSignals.slice(0, 10).join(', ')}... (${bpharmSignals.length} total)`);
  }

  // Map stream-specific signals to generic signals if needed
  // Pass academicYear for year-specific mappings
  let genericSignals = signals;
  let originalSignals = signals; // Keep reference to original signals for existence checks
  if (hasBPharmSignals) {
    const mappedSignals = mapBPharmSignalsToGeneric(signals, academicYear);
    genericSignals = { ...signals, ...mappedSignals };
    originalSignals = signals; // Keep original for checking if signals actually exist
    
    // Log some mapped signals for debugging
    const academicMapped = Object.keys(mappedSignals).filter(key => key.startsWith('academic_'));
    logger.info(`[computeIndicesFromUserSignals] Mapped ${academicMapped.length} academic signals: ${academicMapped.slice(0, 5).join(', ')}...`);
    if (academicMapped.length > 0) {
      const sampleValues = academicMapped.slice(0, 5).reduce((acc, key) => {
        acc[key] = mappedSignals[key];
        return acc;
      }, {} as Record<string, number>);
      logger.info(`[computeIndicesFromUserSignals] Sample mapped values`, { sampleValues });
      
      // Check if any mapped values are suspiciously high (all 1.0 or very high)
      const highValues = Object.values(sampleValues).filter(v => v >= 0.9);
      if (highValues.length === Object.keys(sampleValues).length) {
        logger.warn(`[computeIndicesFromUserSignals] WARNING: All sample mapped values are >= 0.9. This may indicate missing or incorrect signal mappings.`);
      }
    }
  }

  // Compute indices - pass both genericSignals and originalSignals
  // The computation functions will check originalSignals to see if signals actually exist
  const cognitiveIndices = computeCognitiveIndicesFromSignals(genericSignals);
  const academicIndices = computeAcademicIndicesFromSignals(genericSignals, originalSignals);
  
  // Log computed academic indices for debugging
  logger.info(`[computeIndicesFromUserSignals] Computed academic indices`, { academicIndices });
  
  // Check if all indices are suspiciously high
  const allIndices = Object.values(academicIndices);
  if (allIndices.length > 0 && allIndices.every(v => v >= 0.9)) {
    logger.warn(`[computeIndicesFromUserSignals] WARNING: All academic indices are >= 0.9. This may indicate missing signal mappings or incorrect computation.`);
    logger.warn(`[computeIndicesFromUserSignals] Original signal count: ${Object.keys(originalSignals).length}, Generic signal count: ${Object.keys(genericSignals).length}`);
  }

  return {
    cognitive: cognitiveIndices,
    academic: academicIndices,
  };
}

