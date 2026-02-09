/**
 * B.PHARM YEAR 3 ANALYTICS ENGINE
 * 
 * Computes Year 3 direction & differentiation analytics for B.Pharm students.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Output: 8 Insight Cards + Career Clusters + Stimulations
 * 
 * Year 3 Psychology: "Direction & Differentiation"
 * Focus: Decision confidence + dignity + economic realism
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY3Signals {
  // Insight Card 1: Thinking Style (Domain A)
  bpharm_conceptual_priority?: number;
  bpharm_theoretical_learning?: number;
  bpharm_conceptual_strength?: number;
  bpharm_analytical_depth?: number;
  bpharm_interdisciplinary_thinking?: number;
  bpharm_chemical_reasoning?: number;
  bpharm_clinical_application?: number;
  bpharm_chemical_analysis?: number;
  bpharm_risk_assessment?: number;
  bpharm_visual_learning?: number;
  bpharm_applied_learning?: number;
  bpharm_explanatory_strength?: number;
  bpharm_theory_tolerance?: number;
  bpharm_applied_strength?: number;
  bpharm_recall_strength?: number;
  bpharm_balanced_exam_fit?: number;
  
  // Insight Card 2: Work & Skill Orientation (Domain B)
  bpharm_writing_exposure?: number;
  bpharm_data_exposure?: number;
  bpharm_communication_exposure?: number;
  bpharm_documentation_exposure?: number;
  bpharm_skill_exposure_low?: number;
  bpharm_regulatory_skill?: number;
  bpharm_data_skill?: number;
  bpharm_communication_skill?: number;
  bpharm_research_writing?: number;
  bpharm_leadership_signal?: number;
  bpharm_transferable_writing?: number;
  bpharm_transferable_data?: number;
  bpharm_transferable_communication?: number;
  bpharm_transferable_compliance?: number;
  bpharm_skill_overlay_ready?: number;
  bpharm_skill_overlay_conditional?: number;
  bpharm_skill_overlay_resistance?: number;
  bpharm_structured_learning?: number;
  bpharm_self_learning?: number;
  bpharm_mentor_dependence?: number;
  
  // Insight Card 3: Financial Readiness (Domain C)
  bpharm_early_income_priority?: number;
  bpharm_balanced_growth?: number;
  bpharm_delayed_reward_tolerance?: number;
  bpharm_pg_support_high?: number;
  bpharm_pg_support_medium?: number;
  bpharm_pg_constraint?: number;
  bpharm_high_mobility?: number;
  bpharm_selective_mobility?: number;
  bpharm_regional_constraint?: number;
  bpharm_low_mobility?: number;
  bpharm_risk_tolerance_high?: number;
  bpharm_risk_tolerance_medium?: number;
  bpharm_risk_averse?: number;
  bpharm_stability_preference?: number;
  bpharm_flexibility_preference?: number;
  bpharm_pressure_tolerance_high?: number;
  bpharm_speed_expectation_high?: number;
  bpharm_patience_orientation?: number;
  bpharm_expectation_unclear?: number;
  bpharm_finance_anxiety?: number;
  
  // Insight Card 4: Need for Structure (Domain D)
  bpharm_compliance_orientation?: number;
  bpharm_conceptual_execution?: number;
  bpharm_routine_stability_high?: number;
  bpharm_routine_stability_medium?: number;
  bpharm_routine_instability?: number;
  bpharm_qa_process_fit?: number;
  bpharm_production_mindset?: number;
  
  // Insight Card 5: Pressure Load (Domain E)
  bpharm_stress_sensitivity?: number;
  bpharm_pressure_positive?: number;
  bpharm_pressure_neutral?: number;
  bpharm_pressure_negative?: number;
  bpharm_burnout_risk_y3?: number;
  bpharm_time_stress?: number;
  bpharm_time_control?: number;
  bpharm_competitive_anxiety?: number;
  bpharm_competitive_drive_high?: number;
  bpharm_competitive_drive_medium?: number;
  bpharm_decision_anxiety?: number;
  bpharm_family_pressure?: number;
  bpharm_time_pressure?: number;
  bpharm_comparison_stress?: number;
  bpharm_immediacy_anxiety?: number;
  bpharm_long_horizon_acceptance?: number;
  bpharm_temporal_uncertainty?: number;
  
  // Insight Card 6: Core Interests (Domain F)
  bpharm_clinical_orientation?: number;
  bpharm_industry_process_fit?: number;
  bpharm_natural_products_interest?: number;
  bpharm_biological_systems_interest?: number;
  bpharm_degree_fatigue?: number;
  bpharm_neuro_clinical_interest?: number;
  bpharm_systemic_thinking?: number;
  bpharm_therapeutic_logic?: number;
  bpharm_patient_safety_focus?: number;
  bpharm_pharmacology_low_fit?: number;
  bpharm_manufacturing_interest?: number;
  bpharm_advanced_formulation_interest?: number;
  bpharm_production_orientation?: number;
  bpharm_quality_focus?: number;
  bpharm_regulatory_science_interest?: number;
  bpharm_chemical_creation_interest?: number;
  bpharm_drug_design_interest?: number;
  bpharm_qa_qc_fit?: number;
  bpharm_chemistry_aversion?: number;
  bpharm_natural_medicine_interest?: number;
  bpharm_compound_isolation_interest?: number;
  bpharm_alt_medicine_path?: number;
  bpharm_pharmacognosy_low_fit?: number;
  bpharm_industry_alignment?: number;
  bpharm_clinical_alignment?: number;
  bpharm_research_alignment?: number;
  bpharm_regulatory_alignment?: number;
  bpharm_academic_alignment?: number;
  bpharm_commercial_alignment?: number;
  bpharm_production_path?: number;
  bpharm_quality_path?: number;
  bpharm_research_path?: number;
  bpharm_regulatory_path?: number;
  bpharm_sales_path?: number;
  bpharm_industry_disinterest?: number;
  bpharm_medical_communication_fit?: number;
  bpharm_conditional_fit?: number;
  bpharm_sales_aversion?: number;
  bpharm_teaching_orientation?: number;
  bpharm_latent_teaching_potential?: number;
  bpharm_teaching_discomfort?: number;
  bpharm_research_drive_high?: number;
  bpharm_research_drive_medium?: number;
  bpharm_research_aversion?: number;
  
  // Insight Card 7: Execution Reliability (Domain G)
  bpharm_problem_solving_resilience?: number;
  bpharm_guided_execution?: number;
  bpharm_low_lab_commitment?: number;
  bpharm_lab_energy_high?: number;
  bpharm_lab_energy_medium?: number;
  bpharm_lab_energy_low?: number;
  bpharm_lab_aversion?: number;
  bpharm_speed_bias?: number;
  bpharm_low_engagement_signal?: number;
  bpharm_industry_formulation_fit?: number;
  bpharm_clinical_research_fit?: number;
  bpharm_natural_product_research?: number;
  bpharm_practical_disengagement?: number;
  bpharm_lab_avoidance?: number;
  bpharm_adaptability_high?: number;
  bpharm_adaptability_medium?: number;
  bpharm_adaptability_low?: number;
  bpharm_exam_readiness_high?: number;
  bpharm_exam_readiness_medium?: number;
  bpharm_exam_readiness_low?: number;
  
  // Insight Card 8: Decision Confidence (Domain H)
  bpharm_clarity_high?: number;
  bpharm_clarity_medium?: number;
  bpharm_clarity_low?: number;
  bpharm_analytical_decision_style?: number;
  bpharm_guided_decision_style?: number;
  bpharm_intuitive_decision_style?: number;
  bpharm_stability_bias?: number;
  bpharm_growth_bias?: number;
  bpharm_flexibility_bias?: number;
  bpharm_industry_bias?: number;
  bpharm_clinical_bias?: number;
  bpharm_research_bias?: number;
  bpharm_academic_bias?: number;
  bpharm_commercial_bias?: number;
  bpharm_exploration_mode?: number;
  bpharm_low_clarity?: number;
  bpharm_degree_confidence?: number;
  bpharm_partial_alignment?: number;
  bpharm_degree_misalignment?: number;
  bpharm_identity_uncertainty?: number;
  bpharm_professional_identity_strong?: number;
  bpharm_professional_identity_mixed?: number;
  bpharm_professional_identity_weak?: number;
  bpharm_long_term_pharma_commitment?: number;
  bpharm_conditional_commitment?: number;
  bpharm_exit_intent?: number;
  bpharm_intrinsic_motivation?: number;
  bpharm_security_motivation?: number;
  bpharm_extrinsic_motivation?: number;
  bpharm_optimism_high?: number;
  bpharm_optimism_medium?: number;
  bpharm_optimism_low?: number;
  bpharm_degree_regret_signal?: number;
  bpharm_intrinsic_commitment?: number;
  bpharm_adjacent_transition?: number;
  bpharm_commercial_pivot?: number;
  bpharm_mpharm_interest?: number;
  bpharm_management_transition?: number;
  bpharm_cro_path?: number;
  bpharm_govt_exam_path?: number;
}

export interface InsightCard {
  card_id: string;
  score: number; // 0-1 normalized
  band: 'low' | 'moderate' | 'high';
  description: string; // Pattern-based description
}

export interface CareerClusterFit {
  cluster_id: string;
  cluster_name: string;
  score: number;
  rank: number;
}

export interface Stimulation {
  stimulation_id: 'structured_industry' | 'scientific_depth' | 'clinical_interface' | 'regulatory_documentation' | 'commercial_transition' | 'flexible_reset';
  stimulation_name: string;
  score: number;
  selected: boolean;
  early_phase_text: string;
  mid_phase_text: string;
  longer_view_text: string;
}

export interface BPharmY3Analytics {
  insight_cards: InsightCard[];
  career_clusters: CareerClusterFit[];
  top_clusters: string[]; // Top 3 cluster IDs
  stimulations: Stimulation[];
  selected_stimulations: Stimulation[]; // Max 2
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

function getSignalValue(signals: BPharmY3Signals, key: keyof BPharmY3Signals): number {
  return signals[key] || 0;
}

// =====================================================
// INSIGHT CARD COMPUTATIONS
// =====================================================

/**
 * Insight Card 1: Your Thinking Style (Domain A - Cognitive & Thinking Skills)
 */
function computeThinkingStyle(signals: BPharmY3Signals): InsightCard {
  // Higher thinking style = conceptual strength, analytical depth, interdisciplinary thinking
  const thinkingScore = (
    (getSignalValue(signals, 'bpharm_conceptual_priority') || 
     getSignalValue(signals, 'bpharm_conceptual_strength')) * 0.25 +
    getSignalValue(signals, 'bpharm_analytical_depth') * 0.2 +
    getSignalValue(signals, 'bpharm_interdisciplinary_thinking') * 0.2 +
    getSignalValue(signals, 'bpharm_theoretical_learning') * 0.15 +
    getSignalValue(signals, 'bpharm_explanatory_strength') * 0.1 +
    getSignalValue(signals, 'bpharm_chemical_reasoning') * 0.1
  );
  
  const band = scoreToBand(thinkingScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Your thinking style leans toward conceptual understanding and analytical depth.';
  } else if (band === 'moderate') {
    description = 'Your thinking style balances conceptual understanding with practical application.';
  } else {
    description = 'Your thinking style is more practical and application-focused.';
  }
  
  return {
    card_id: 'thinking_style',
    score: thinkingScore,
    band,
    description,
  };
}

/**
 * Insight Card 2: Your Work & Skill Orientation (Domain B - Skill Translation & Employability)
 */
function computeSkillOrientation(signals: BPharmY3Signals): InsightCard {
  // Higher orientation = skill exposure, transferable awareness, overlay readiness
  const skillScore = (
    (getSignalValue(signals, 'bpharm_writing_exposure') +
     getSignalValue(signals, 'bpharm_data_exposure') +
     getSignalValue(signals, 'bpharm_communication_exposure')) / 3 * 0.3 +
    (getSignalValue(signals, 'bpharm_transferable_writing') +
     getSignalValue(signals, 'bpharm_transferable_data') +
     getSignalValue(signals, 'bpharm_transferable_communication')) / 3 * 0.3 +
    getSignalValue(signals, 'bpharm_skill_overlay_ready') * 0.2 +
    (getSignalValue(signals, 'bpharm_communication_skill') +
     getSignalValue(signals, 'bpharm_data_skill') +
     getSignalValue(signals, 'bpharm_regulatory_skill')) / 3 * 0.2
  );
  
  const band = scoreToBand(skillScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You have good awareness of transferable skills and readiness to build them alongside your degree.';
  } else if (band === 'moderate') {
    description = 'You have some awareness of skills outside your degree and moderate readiness to develop them.';
  } else {
    description = 'Your focus is primarily on degree knowledge, with limited exposure to additional skills.';
  }
  
  return {
    card_id: 'skill_orientation',
    score: skillScore,
    band,
    description,
  };
}

/**
 * Insight Card 3: Your Financial Readiness Pattern (Domain C - Financial Psychology & Realism)
 */
function computeFinancialReadiness(signals: BPharmY3Signals): InsightCard {
  // Higher readiness = lower urgency, higher support, higher tolerance for delayed rewards
  const financialScore = (
    (1 - getSignalValue(signals, 'bpharm_early_income_priority')) * 0.25 +
    (getSignalValue(signals, 'bpharm_pg_support_high') * 2 + getSignalValue(signals, 'bpharm_pg_support_medium')) / 3 * 0.25 +
    getSignalValue(signals, 'bpharm_delayed_reward_tolerance') * 0.2 +
    getSignalValue(signals, 'bpharm_patience_orientation') * 0.15 +
    (1 - getSignalValue(signals, 'bpharm_finance_anxiety')) * 0.15
  );
  
  const band = scoreToBand(financialScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Financial stability in the near term appears less urgent, allowing for longer-term planning.';
  } else if (band === 'moderate') {
    description = 'You balance immediate financial needs with longer-term growth considerations.';
  } else {
    description = 'Financial stability in the near term appears important for your sense of security.';
  }
  
  return {
    card_id: 'financial_readiness',
    score: financialScore,
    band,
    description,
  };
}

/**
 * Insight Card 4: Your Need for Structure (Domain D - Structure vs Flexibility Need)
 */
function computeStructureNeed(signals: BPharmY3Signals): InsightCard {
  // Higher need = compliance orientation, routine stability, QA process fit
  const structureScore = (
    getSignalValue(signals, 'bpharm_compliance_orientation') * 0.3 +
    (getSignalValue(signals, 'bpharm_routine_stability_high') * 2 + getSignalValue(signals, 'bpharm_routine_stability_medium')) / 3 * 0.25 +
    getSignalValue(signals, 'bpharm_qa_process_fit') * 0.2 +
    getSignalValue(signals, 'bpharm_production_mindset') * 0.15 +
    getSignalValue(signals, 'bpharm_structured_learning') * 0.1
  );
  
  const band = scoreToBand(structureScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re more comfortable in environments with defined processes, expectations, and structured workflows.';
  } else if (band === 'moderate') {
    description = 'You work well with some structure but also value flexibility in how tasks are completed.';
  } else {
    description = 'You prefer flexible environments where you can set your own systems and processes.';
  }
  
  return {
    card_id: 'structure_need',
    score: structureScore,
    band,
    description,
  };
}

/**
 * Insight Card 5: Your Pressure Load (Domain E - Psychological Load & Pressure Handling)
 */
function computePressureLoad(signals: BPharmY3Signals): InsightCard {
  // Lower pressure load = lower stress sensitivity, positive pressure response, lower burnout risk
  const pressureScore = (
    (1 - getSignalValue(signals, 'bpharm_stress_sensitivity')) * 0.25 +
    getSignalValue(signals, 'bpharm_pressure_positive') * 0.2 +
    (1 - getSignalValue(signals, 'bpharm_burnout_risk_y3')) * 0.2 +
    (1 - getSignalValue(signals, 'bpharm_time_stress')) * 0.15 +
    (1 - getSignalValue(signals, 'bpharm_competitive_anxiety')) * 0.1 +
    (1 - getSignalValue(signals, 'bpharm_decision_anxiety')) * 0.1
  );
  
  const band = scoreToBand(pressureScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You handle pressure well and maintain stability even under stress.';
  } else if (band === 'moderate') {
    description = 'You manage pressure reasonably well, though some situations can feel challenging.';
  } else {
    description = 'Pressure and stress can feel overwhelming at times, and recovery time may be needed.';
  }
  
  return {
    card_id: 'pressure_load',
    score: pressureScore,
    band,
    description,
  };
}

/**
 * Insight Card 6: Your Core Interests (Domain F - Interest, Passion & Identity Signals)
 */
function computeCoreInterests(signals: BPharmY3Signals): InsightCard {
  // Higher interests = alignment signals, research drive, teaching orientation
  const interestScore = (
    (getSignalValue(signals, 'bpharm_industry_alignment') +
     getSignalValue(signals, 'bpharm_clinical_alignment') +
     getSignalValue(signals, 'bpharm_research_alignment')) / 3 * 0.25 +
    (getSignalValue(signals, 'bpharm_clinical_orientation') +
     getSignalValue(signals, 'bpharm_research_drive_high') * 2 + getSignalValue(signals, 'bpharm_research_drive_medium')) / 3 * 0.25 +
    (getSignalValue(signals, 'bpharm_teaching_orientation') * 2 + getSignalValue(signals, 'bpharm_latent_teaching_potential')) / 3 * 0.2 +
    (getSignalValue(signals, 'bpharm_production_path') +
     getSignalValue(signals, 'bpharm_quality_path') +
     getSignalValue(signals, 'bpharm_regulatory_path')) / 3 * 0.2 +
    (1 - getSignalValue(signals, 'bpharm_degree_fatigue')) * 0.1
  );
  
  const band = scoreToBand(interestScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You have clear interests aligned with pharmacy domains and career paths.';
  } else if (band === 'moderate') {
    description = 'You have moderate interest in pharmacy domains with some areas of focus.';
  } else {
    description = 'Your interests in pharmacy domains are still forming or exploring alternatives.';
  }
  
  return {
    card_id: 'core_interests',
    score: interestScore,
    band,
    description,
  };
}

/**
 * Insight Card 7: Your Execution Reliability (Domain G - Adherence & Execution Capacity)
 */
function computeExecutionReliability(signals: BPharmY3Signals): InsightCard {
  // Higher reliability = problem-solving resilience, adaptability, lab engagement, exam readiness
  const executionScore = (
    getSignalValue(signals, 'bpharm_problem_solving_resilience') * 0.25 +
    (getSignalValue(signals, 'bpharm_adaptability_high') * 2 + getSignalValue(signals, 'bpharm_adaptability_medium')) / 3 * 0.2 +
    (getSignalValue(signals, 'bpharm_lab_energy_high') * 2 + getSignalValue(signals, 'bpharm_lab_energy_medium')) / 3 * 0.2 +
    (getSignalValue(signals, 'bpharm_exam_readiness_high') * 2 + getSignalValue(signals, 'bpharm_exam_readiness_medium')) / 3 * 0.2 +
    (1 - getSignalValue(signals, 'bpharm_practical_disengagement')) * 0.15
  );
  
  const band = scoreToBand(executionScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You tend to follow through on commitments and adapt well when plans change.';
  } else if (band === 'moderate') {
    description = 'You follow through reasonably well, though consistency can vary.';
  } else {
    description = 'You may need more support and structure to maintain consistent execution.';
  }
  
  return {
    card_id: 'execution_reliability',
    score: executionScore,
    band,
    description,
  };
}

/**
 * Insight Card 8: Your Decision Confidence (Domain H - Decision Confidence & Agency)
 */
function computeDecisionConfidence(signals: BPharmY3Signals): InsightCard {
  // Higher confidence = clarity, professional identity, optimism, analytical decision style
  const confidenceScore = (
    (getSignalValue(signals, 'bpharm_clarity_high') * 2 + getSignalValue(signals, 'bpharm_clarity_medium')) / 3 * 0.25 +
    (getSignalValue(signals, 'bpharm_professional_identity_strong') * 2 + getSignalValue(signals, 'bpharm_professional_identity_mixed')) / 3 * 0.25 +
    (getSignalValue(signals, 'bpharm_optimism_high') * 2 + getSignalValue(signals, 'bpharm_optimism_medium')) / 3 * 0.2 +
    getSignalValue(signals, 'bpharm_degree_confidence') * 0.15 +
    getSignalValue(signals, 'bpharm_analytical_decision_style') * 0.1 +
    (1 - getSignalValue(signals, 'bpharm_low_clarity')) * 0.05
  );
  
  const band = scoreToBand(confidenceScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re confident about your direction and feel good about your pharmacy foundation.';
  } else if (band === 'moderate') {
    description = 'You have some confidence but also some uncertainty about next steps.';
  } else {
    description = 'You feel uncertain about your direction and may benefit from more clarity.';
  }
  
  return {
    card_id: 'decision_confidence',
    score: confidenceScore,
    band,
    description,
  };
}

// =====================================================
// CAREER CLUSTER COMPUTATIONS
// =====================================================

/**
 * Compute career cluster fit scores
 */
function computeCareerClusters(signals: BPharmY3Signals, insightCards: InsightCard[]): CareerClusterFit[] {
  const clusters: CareerClusterFit[] = [];
  
  // Get insight card scores by ID
  const cardMap = new Map(insightCards.map(card => [card.card_id, card.score]));
  const structureNeed = (cardMap.get('structure_need') || 0);
  const financialReadiness = (cardMap.get('financial_readiness') || 0);
  const coreInterests = (cardMap.get('core_interests') || 0);
  const executionReliability = (cardMap.get('execution_reliability') || 0);
  const skillOrientation = (cardMap.get('skill_orientation') || 0);
  
  // Cluster 1: Pharma Industry & Manufacturing
  clusters.push({
    cluster_id: 'pharma_industry',
    cluster_name: 'Pharma Industry & Manufacturing',
    score: (
      getSignalValue(signals, 'bpharm_industry_alignment') * 0.25 +
      getSignalValue(signals, 'bpharm_production_path') * 0.2 +
      getSignalValue(signals, 'bpharm_quality_path') * 0.15 +
      structureNeed * 0.2 +
      financialReadiness * 0.15 +
      executionReliability * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 2: Pharmaceutical Research & Higher Studies
  clusters.push({
    cluster_id: 'research_higher_studies',
    cluster_name: 'Pharmaceutical Research & Higher Studies',
    score: (
      getSignalValue(signals, 'bpharm_research_alignment') * 0.25 +
      (getSignalValue(signals, 'bpharm_research_drive_high') * 2 + getSignalValue(signals, 'bpharm_research_drive_medium')) / 3 * 0.2 +
      getSignalValue(signals, 'bpharm_mpharm_interest') * 0.15 +
      (1 - financialReadiness) * 0.2 + // Lower financial pressure
      coreInterests * 0.15 +
      executionReliability * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 3: Clinical & Healthcare Systems
  clusters.push({
    cluster_id: 'clinical_healthcare',
    cluster_name: 'Clinical & Healthcare Systems',
    score: (
      getSignalValue(signals, 'bpharm_clinical_alignment') * 0.25 +
      getSignalValue(signals, 'bpharm_clinical_orientation') * 0.2 +
      getSignalValue(signals, 'bpharm_cro_path') * 0.15 +
      getSignalValue(signals, 'bpharm_medical_communication_fit') * 0.15 +
      skillOrientation * 0.15 +
      executionReliability * 0.1
    ),
    rank: 0,
  });
  
  // Cluster 4: Regulatory, Compliance & Policy
  clusters.push({
    cluster_id: 'regulatory_compliance',
    cluster_name: 'Regulatory, Compliance & Policy',
    score: (
      getSignalValue(signals, 'bpharm_regulatory_alignment') * 0.25 +
      getSignalValue(signals, 'bpharm_regulatory_path') * 0.2 +
      structureNeed * 0.25 +
      getSignalValue(signals, 'bpharm_documentation_exposure') * 0.15 +
      executionReliability * 0.1 +
      financialReadiness * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 5: Commercial & Medical Communication
  clusters.push({
    cluster_id: 'commercial_communication',
    cluster_name: 'Commercial & Medical Communication',
    score: (
      getSignalValue(signals, 'bpharm_commercial_alignment') * 0.25 +
      getSignalValue(signals, 'bpharm_sales_path') * 0.2 +
      skillOrientation * 0.25 +
      getSignalValue(signals, 'bpharm_communication_skill') * 0.15 +
      getSignalValue(signals, 'bpharm_medical_communication_fit') * 0.1 +
      executionReliability * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 6: Transition & Pivot Paths
  clusters.push({
    cluster_id: 'transition_pivot',
    cluster_name: 'Transition & Pivot Paths',
    score: (
      getSignalValue(signals, 'bpharm_management_transition') * 0.25 +
      getSignalValue(signals, 'bpharm_commercial_pivot') * 0.2 +
      getSignalValue(signals, 'bpharm_exit_intent') * 0.15 +
      getSignalValue(signals, 'bpharm_adjacent_transition') * 0.15 +
      (1 - coreInterests) * 0.15 + // Lower pharma alignment
      skillOrientation * 0.1
    ),
    rank: 0,
  });
  
  // Sort by score and assign ranks
  clusters.sort((a, b) => b.score - a.score);
  clusters.forEach((cluster, index) => {
    cluster.rank = index + 1;
  });
  
  return clusters;
}

// =====================================================
// STIMULATION COMPUTATIONS
// =====================================================

/**
 * Compute stimulations based on insight cards and signals
 */
function computeStimulations(signals: BPharmY3Signals, insightCards: InsightCard[]): Stimulation[] {
  const cardMap = new Map(insightCards.map(card => [card.card_id, card.score]));
  
  const structureNeed = (cardMap.get('structure_need') || 0);
  const financialReadiness = (cardMap.get('financial_readiness') || 0);
  const coreInterests = (cardMap.get('core_interests') || 0);
  const executionReliability = (cardMap.get('execution_reliability') || 0);
  const decisionConfidence = (cardMap.get('decision_confidence') || 0);
  
  const stimulations: Stimulation[] = [
    {
      stimulation_id: 'structured_industry',
      stimulation_name: 'Structured Industry Path',
      score: structureNeed >= 0.6 && financialReadiness >= 0.5 && getSignalValue(signals, 'bpharm_industry_alignment') >= 0.5
        ? (structureNeed * 0.4 + financialReadiness * 0.3 + getSignalValue(signals, 'bpharm_industry_alignment') * 0.3)
        : 0,
      selected: false,
      early_phase_text: 'Your focus shifts to understanding systems and processes.',
      mid_phase_text: 'Consistency and compliance build credibility.',
      longer_view_text: 'Stability comes through specialization.',
    },
    {
      stimulation_id: 'scientific_depth',
      stimulation_name: 'Scientific Depth Path',
      score: coreInterests >= 0.6 && getSignalValue(signals, 'bpharm_research_drive_high') >= 0.5 && (1 - financialReadiness) >= 0.4
        ? (coreInterests * 0.4 + getSignalValue(signals, 'bpharm_research_drive_high') * 0.3 + (1 - financialReadiness) * 0.3)
        : 0,
      selected: false,
      early_phase_text: 'Learning feels slow but meaningful.',
      mid_phase_text: 'Expertise becomes your identity.',
      longer_view_text: 'Credibility outweighs visibility.',
    },
    {
      stimulation_id: 'clinical_interface',
      stimulation_name: 'Clinical Interface Path',
      score: getSignalValue(signals, 'bpharm_clinical_alignment') >= 0.6 && getSignalValue(signals, 'bpharm_medical_communication_fit') >= 0.5
        ? (getSignalValue(signals, 'bpharm_clinical_alignment') * 0.5 + getSignalValue(signals, 'bpharm_medical_communication_fit') * 0.3 + executionReliability * 0.2)
        : 0,
      selected: false,
      early_phase_text: 'You learn to communicate science to practitioners.',
      mid_phase_text: 'Responsibility grows through trust.',
      longer_view_text: 'You operate between medicine and systems.',
    },
    {
      stimulation_id: 'regulatory_documentation',
      stimulation_name: 'Regulatory & Documentation Path',
      score: structureNeed >= 0.6 && getSignalValue(signals, 'bpharm_regulatory_alignment') >= 0.5
        ? (structureNeed * 0.5 + getSignalValue(signals, 'bpharm_regulatory_alignment') * 0.3 + financialReadiness * 0.2)
        : 0,
      selected: false,
      early_phase_text: 'Work revolves around guidelines, submissions, and accuracy.',
      mid_phase_text: 'Trust and responsibility increase as errors reduce.',
      longer_view_text: 'This path often leads to stable roles with clear boundaries.',
    },
    {
      stimulation_id: 'commercial_transition',
      stimulation_name: 'Commercial Transition Path',
      score: getSignalValue(signals, 'bpharm_commercial_alignment') >= 0.6 && (cardMap.get('skill_orientation') || 0) >= 0.5
        ? (getSignalValue(signals, 'bpharm_commercial_alignment') * 0.4 + (cardMap.get('skill_orientation') || 0) * 0.35 + executionReliability * 0.25)
        : 0,
      selected: false,
      early_phase_text: 'You transition from technical grounding to people, markets, and persuasion.',
      mid_phase_text: 'Results start depending on initiative and clarity rather than credentials alone.',
      longer_view_text: 'Growth can accelerate, but pressure and volatility increase.',
    },
    {
      stimulation_id: 'flexible_reset',
      stimulation_name: 'Flexible Reset Path',
      score: decisionConfidence <= 0.4 && (cardMap.get('pressure_load') || 0) <= 0.5 && getSignalValue(signals, 'bpharm_exploration_mode') >= 0.5
        ? ((1 - decisionConfidence) * 0.4 + getSignalValue(signals, 'bpharm_exploration_mode') * 0.3 + (1 - (cardMap.get('pressure_load') || 0)) * 0.3)
        : 0,
      selected: false,
      early_phase_text: 'You pause rigid expectations and explore combinations of skills and exposure.',
      mid_phase_text: 'Some directions fall away naturally. Confidence returns through alignment.',
      longer_view_text: 'Your value emerges from adaptability and perspective rather than linear growth.',
    },
  ];
  
  // Select top 2 stimulations
  stimulations.sort((a, b) => b.score - a.score);
  const selected = stimulations.filter(s => s.score > 0).slice(0, 2);
  selected.forEach(s => s.selected = true);
  
  return stimulations;
}

// =====================================================
// MAIN ANALYTICS COMPUTATION
// =====================================================

/**
 * Compute B.Pharm Year 3 analytics
 */
export function computeBPharmY3Analytics(signals: BPharmY3Signals): BPharmY3Analytics {
  // Compute all insight cards
  const insightCards: InsightCard[] = [
    computeThinkingStyle(signals),
    computeSkillOrientation(signals),
    computeFinancialReadiness(signals),
    computeStructureNeed(signals),
    computePressureLoad(signals),
    computeCoreInterests(signals),
    computeExecutionReliability(signals),
    computeDecisionConfidence(signals),
  ];
  
  // Compute career clusters
  const careerClusters = computeCareerClusters(signals, insightCards);
  const topClusters = careerClusters.slice(0, 3).map(c => c.cluster_id);
  
  // Compute stimulations
  const stimulations = computeStimulations(signals, insightCards);
  const selectedStimulations = stimulations.filter(s => s.selected);
  
  return {
    insight_cards: insightCards,
    career_clusters: careerClusters,
    top_clusters: topClusters,
    stimulations,
    selected_stimulations: selectedStimulations,
  };
}

