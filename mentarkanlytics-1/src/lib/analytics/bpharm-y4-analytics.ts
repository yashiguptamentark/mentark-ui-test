/**
 * B.PHARM YEAR 4 ANALYTICS ENGINE
 * 
 * Computes Year 4 transition & credibility analytics for B.Pharm students.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Output: 8 Insight Cards + Career Clusters + Stimulations
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY4Signals {
  // Insight Card 1: Current Capacity
  bpharm_capacity_bandwidth: number;
  bpharm_burnout_risk: number;
  bpharm_pressure_tolerance: number;
  bpharm_momentum: number;
  
  // Insight Card 2: Financial Readiness
  bpharm_income_urgency: number;
  bpharm_financial_pressure: number;
  bpharm_financial_risk_tolerance: number;
  bpharm_family_support: number;
  
  // Insight Card 3: Execution Reliability
  bpharm_execution_reliability: number;
  bpharm_execution_consistency: number;
  bpharm_exam_discipline: number;
  bpharm_adherence: number;
  
  // Insight Card 4: Work Structure Preference
  bpharm_structure_tolerance: number;
  bpharm_structure_need: number;
  bpharm_plant_fit: number;
  bpharm_clinical_fit: number;
  bpharm_documentation_comfort: number;
  bpharm_process_orientation: number;
  bpharm_team_structure_preference: number;
  
  // Insight Card 5: Skill Convertibility
  bpharm_communication_strength: number;
  bpharm_communication_convertibility: number;
  bpharm_learning_agility: number;
  bpharm_skill_overlay_awareness: number;
  
  // Insight Card 6: Uncertainty Tolerance
  bpharm_ambiguity_tolerance: number;
  bpharm_regret_time_fear: number;
  bpharm_regret_opportunity_fear: number;
  bpharm_risk_tolerance: number;
  bpharm_loss_aversion: number;
  bpharm_optionality_need: number;
  
  // Insight Card 7: Degree Identity
  bpharm_degree_alignment: number;
  bpharm_professional_identity: number;
  bpharm_long_term_pharma_alignment: number;
  bpharm_closure_readiness: number;
  bpharm_exit_intent: number;
  
  // Insight Card 8: Decision Confidence
  bpharm_decision_confidence: number;
  bpharm_decision_ownership: number;
  bpharm_decision_validation_need: number;
  bpharm_commitment_confidence: number;
  bpharm_commitment_readiness: number;
  
  // Career Path Interests
  bpharm_industry_path_interest: number;
  bpharm_quality_path_interest: number;
  bpharm_clinical_path_interest: number;
  bpharm_regulatory_path_interest: number;
  bpharm_academic_path_interest: number;
  bpharm_commercial_path_interest: number;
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
  stimulation_id: 'structured_industry' | 'scientific_depth' | 'clinical_interface' | 'transition_reinvention';
  stimulation_name: string;
  score: number;
  selected: boolean;
  early_phase_text: string;
  mid_phase_text: string;
  longer_view_text: string;
}

export interface BPharmY4Analytics {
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

// =====================================================
// INSIGHT CARD COMPUTATIONS
// =====================================================

/**
 * Insight Card 1: Current Capacity
 */
function computeCurrentCapacity(signals: BPharmY4Signals): InsightCard {
  // Higher capacity = higher bandwidth, lower burnout risk, higher pressure tolerance
  // Momentum is inverted (negative momentum = lower capacity)
  const capacityScore = (
    normalizeSignal(signals.bpharm_capacity_bandwidth) * 0.4 +
    (1 - normalizeSignal(signals.bpharm_burnout_risk)) * 0.3 +
    normalizeSignal(signals.bpharm_pressure_tolerance) * 0.2 +
    (signals.bpharm_momentum > 0 ? 0.1 : 0) * 0.1
  );
  
  const band = scoreToBand(capacityScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Your ability to handle additional pressure is stable and manageable.';
  } else if (band === 'moderate') {
    description = 'Your ability to handle additional pressure is limited but manageable if expectations are clear.';
  } else {
    description = 'Your ability to handle additional pressure is currently stretched. Recovery time may be needed before taking on new commitments.';
  }
  
  return {
    card_id: 'current_capacity',
    score: capacityScore,
    band,
    description,
  };
}

/**
 * Insight Card 2: Financial Readiness Pattern
 */
function computeFinancialReadiness(signals: BPharmY4Signals): InsightCard {
  // Higher readiness = lower urgency, lower pressure, higher risk tolerance, higher family support
  const financialScore = (
    (1 - normalizeSignal(signals.bpharm_income_urgency)) * 0.3 +
    (1 - normalizeSignal(signals.bpharm_financial_pressure)) * 0.3 +
    normalizeSignal(signals.bpharm_financial_risk_tolerance) * 0.2 +
    normalizeSignal(signals.bpharm_family_support) * 0.2
  );
  
  const band = scoreToBand(financialScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Financial stability in the near term appears less urgent, allowing for longer-term planning.';
  } else if (band === 'moderate') {
    description = 'Financial stability in the near term appears important for your sense of security.';
  } else {
    description = 'Financial stability is a priority that shapes your immediate decisions and constraints.';
  }
  
  return {
    card_id: 'financial_readiness',
    score: financialScore,
    band,
    description,
  };
}

/**
 * Insight Card 3: Execution Reliability
 */
function computeExecutionReliability(signals: BPharmY4Signals): InsightCard {
  const executionScore = (
    normalizeSignal(signals.bpharm_execution_reliability) * 0.35 +
    normalizeSignal(signals.bpharm_execution_consistency) * 0.3 +
    normalizeSignal(signals.bpharm_exam_discipline) * 0.2 +
    normalizeSignal(signals.bpharm_adherence) * 0.15
  );
  
  const band = scoreToBand(executionScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You tend to follow through on plans and maintain consistency even when motivation fluctuates.';
  } else if (band === 'moderate') {
    description = 'You tend to perform better when plans are practical and time-bound rather than open-ended.';
  } else {
    description = 'You tend to complete commitments when structure and external accountability are present.';
  }
  
  return {
    card_id: 'execution_reliability',
    score: executionScore,
    band,
    description,
  };
}

/**
 * Insight Card 4: Ideal Work Structure
 */
function computeWorkStructure(signals: BPharmY4Signals): InsightCard {
  // Higher structure preference = higher tolerance, higher need, higher plant/clinical fit, higher documentation comfort
  const structureScore = (
    normalizeSignal(signals.bpharm_structure_tolerance) * 0.25 +
    normalizeSignal(signals.bpharm_structure_need) * 0.2 +
    normalizeSignal(signals.bpharm_plant_fit) * 0.15 +
    normalizeSignal(signals.bpharm_clinical_fit) * 0.15 +
    normalizeSignal(signals.bpharm_documentation_comfort) * 0.15 +
    normalizeSignal(signals.bpharm_process_orientation) * 0.1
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
    card_id: 'work_structure',
    score: structureScore,
    band,
    description,
  };
}

/**
 * Insight Card 5: Skill-to-Role Readiness
 */
function computeSkillReadiness(signals: BPharmY4Signals): InsightCard {
  const skillScore = (
    normalizeSignal(signals.bpharm_communication_strength) * 0.3 +
    normalizeSignal(signals.bpharm_communication_convertibility) * 0.3 +
    normalizeSignal(signals.bpharm_learning_agility) * 0.25 +
    normalizeSignal(signals.bpharm_skill_overlay_awareness) * 0.15
  );
  
  const band = scoreToBand(skillScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Your knowledge becomes effective when paired with communication, documentation, and application skills.';
  } else if (band === 'moderate') {
    description = 'Your knowledge becomes more effective when paired with communication and documentation skills.';
  } else {
    description = 'Your knowledge benefits from structured skill development in communication and practical application.';
  }
  
  return {
    card_id: 'skill_readiness',
    score: skillScore,
    band,
    description,
  };
}

/**
 * Insight Card 6: Relationship With Uncertainty
 */
function computeUncertaintyTolerance(signals: BPharmY4Signals): InsightCard {
  // Higher tolerance = higher ambiguity tolerance, lower regret fears, higher risk tolerance, lower loss aversion
  const uncertaintyScore = (
    normalizeSignal(signals.bpharm_ambiguity_tolerance) * 0.3 +
    (1 - normalizeSignal(signals.bpharm_regret_time_fear)) * 0.15 +
    (1 - normalizeSignal(signals.bpharm_regret_opportunity_fear)) * 0.15 +
    normalizeSignal(signals.bpharm_risk_tolerance) * 0.25 +
    (1 - normalizeSignal(signals.bpharm_loss_aversion)) * 0.15
  );
  
  const band = scoreToBand(uncertaintyScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You prefer clarity and predictability when making important decisions, but can adapt when needed.';
  } else if (band === 'moderate') {
    description = 'You prefer clarity and predictability when making important decisions.';
  } else {
    description = 'You strongly prefer clarity and predictability when making important decisions. Ambiguity creates anxiety.';
  }
  
  return {
    card_id: 'uncertainty_tolerance',
    score: uncertaintyScore,
    band,
    description,
  };
}

/**
 * Insight Card 7: Degree Identity
 */
function computeDegreeIdentity(signals: BPharmY4Signals): InsightCard {
  // Higher identity = higher alignment, higher professional identity, higher long-term alignment, higher closure readiness, lower exit intent
  const identityScore = (
    normalizeSignal(signals.bpharm_degree_alignment) * 0.3 +
    normalizeSignal(signals.bpharm_professional_identity) * 0.25 +
    normalizeSignal(signals.bpharm_long_term_pharma_alignment) * 0.2 +
    normalizeSignal(signals.bpharm_closure_readiness) * 0.15 +
    (1 - normalizeSignal(signals.bpharm_exit_intent)) * 0.1
  );
  
  const band = scoreToBand(identityScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You view your pharmacy degree as a solid foundation that aligns with your identity and future.';
  } else if (band === 'moderate') {
    description = 'You view your pharmacy degree as a usable foundation rather than a finished identity.';
  } else {
    description = 'You view your pharmacy degree as a step in your journey, with flexibility to pivot.';
  }
  
  return {
    card_id: 'degree_identity',
    score: identityScore,
    band,
    description,
  };
}

/**
 * Insight Card 8: Decision Confidence
 */
function computeDecisionConfidence(signals: BPharmY4Signals): InsightCard {
  // Higher confidence = higher decision confidence, higher ownership, lower validation need, higher commitment confidence
  const confidenceScore = (
    normalizeSignal(signals.bpharm_decision_confidence) * 0.3 +
    normalizeSignal(signals.bpharm_decision_ownership) * 0.25 +
    (1 - normalizeSignal(signals.bpharm_decision_validation_need)) * 0.2 +
    normalizeSignal(signals.bpharm_commitment_confidence) * 0.15 +
    normalizeSignal(signals.bpharm_commitment_readiness) * 0.1
  );
  
  const band = scoreToBand(confidenceScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re capable of committing to a next step when the logic feels solid and defensible.';
  } else if (band === 'moderate') {
    description = 'You can commit to paths when the logic is clear and validated by others you trust.';
  } else {
    description = 'You prefer to validate decisions with others and wait for certainty before committing.';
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
function computeCareerClusters(signals: BPharmY4Signals, insightCards: InsightCard[]): CareerClusterFit[] {
  const clusters: CareerClusterFit[] = [];
  
  // Get insight card scores by ID
  const cardMap = new Map(insightCards.map(card => [card.card_id, card.score]));
  const workStructure = cardMap.get('work_structure') || 0;
  const financialReadiness = cardMap.get('financial_readiness') || 0;
  const uncertaintyTolerance = cardMap.get('uncertainty_tolerance') || 0;
  const degreeIdentity = cardMap.get('degree_identity') || 0;
  const executionReliability = cardMap.get('execution_reliability') || 0;
  const skillReadiness = cardMap.get('skill_readiness') || 0;
  
  // Cluster 1: Pharma Industry & Manufacturing
  clusters.push({
    cluster_id: 'pharma_industry',
    cluster_name: 'Pharma Industry & Manufacturing',
    score: (
      normalizeSignal(signals.bpharm_industry_path_interest) * 0.3 +
      normalizeSignal(signals.bpharm_quality_path_interest) * 0.2 +
      workStructure * 0.25 +
      financialReadiness * 0.15 +
      executionReliability * 0.1
    ),
    rank: 0,
  });
  
  // Cluster 2: Pharmaceutical Research & Higher Studies
  clusters.push({
    cluster_id: 'research_higher_studies',
    cluster_name: 'Pharmaceutical Research & Higher Studies',
    score: (
      normalizeSignal(signals.bpharm_academic_path_interest) * 0.3 +
      degreeIdentity * 0.25 +
      (1 - financialReadiness) * 0.2 + // Lower financial pressure
      executionReliability * 0.15 +
      skillReadiness * 0.1
    ),
    rank: 0,
  });
  
  // Cluster 3: Clinical & Healthcare Systems
  clusters.push({
    cluster_id: 'clinical_healthcare',
    cluster_name: 'Clinical & Healthcare Systems',
    score: (
      normalizeSignal(signals.bpharm_clinical_path_interest) * 0.3 +
      normalizeSignal(signals.bpharm_clinical_fit) * 0.25 +
      skillReadiness * 0.2 +
      uncertaintyTolerance * 0.15 +
      executionReliability * 0.1
    ),
    rank: 0,
  });
  
  // Cluster 4: Regulatory, Compliance & Policy
  clusters.push({
    cluster_id: 'regulatory_compliance',
    cluster_name: 'Regulatory, Compliance & Policy',
    score: (
      normalizeSignal(signals.bpharm_regulatory_path_interest) * 0.3 +
      workStructure * 0.3 +
      normalizeSignal(signals.bpharm_documentation_comfort) * 0.2 +
      executionReliability * 0.15 +
      financialReadiness * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 5: Commercial & Medical Communication
  clusters.push({
    cluster_id: 'commercial_communication',
    cluster_name: 'Commercial & Medical Communication',
    score: (
      normalizeSignal(signals.bpharm_commercial_path_interest) * 0.3 +
      skillReadiness * 0.3 +
      normalizeSignal(signals.bpharm_communication_convertibility) * 0.2 +
      uncertaintyTolerance * 0.1 +
      executionReliability * 0.1
    ),
    rank: 0,
  });
  
  // Cluster 6: Transition & Pivot Paths
  clusters.push({
    cluster_id: 'transition_pivot',
    cluster_name: 'Transition & Pivot Paths',
    score: (
      normalizeSignal(signals.bpharm_exit_intent) * 0.3 +
      (1 - degreeIdentity) * 0.25 +
      skillReadiness * 0.2 +
      uncertaintyTolerance * 0.15 +
      executionReliability * 0.1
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
 * Compute stimulations based on insight cards
 */
function computeStimulations(insightCards: InsightCard[]): Stimulation[] {
  const cardMap = new Map(insightCards.map(card => [card.card_id, card.score]));
  
  const workStructure = cardMap.get('work_structure') || 0;
  const financialReadiness = cardMap.get('financial_readiness') || 0;
  const uncertaintyTolerance = cardMap.get('uncertainty_tolerance') || 0;
  const degreeIdentity = cardMap.get('degree_identity') || 0;
  const currentCapacity = cardMap.get('current_capacity') || 0;
  const executionReliability = cardMap.get('execution_reliability') || 0;
  const decisionConfidence = cardMap.get('decision_confidence') || 0;
  
  const stimulations: Stimulation[] = [
    {
      stimulation_id: 'structured_industry',
      stimulation_name: 'Structured Industry Path',
      score: workStructure >= 0.7 && financialReadiness >= 0.6 && uncertaintyTolerance <= 0.4 
        ? (workStructure * 0.4 + financialReadiness * 0.3 + (1 - uncertaintyTolerance) * 0.3)
        : 0,
      selected: false,
      early_phase_text: 'Your focus shifts to understanding systems and processes.',
      mid_phase_text: 'Consistency and compliance build credibility.',
      longer_view_text: 'Stability comes through specialization.',
    },
    {
      stimulation_id: 'scientific_depth',
      stimulation_name: 'Scientific Depth Path',
      score: degreeIdentity >= 0.7 && financialReadiness <= 0.3 && currentCapacity >= 0.6
        ? (degreeIdentity * 0.4 + (1 - financialReadiness) * 0.3 + currentCapacity * 0.3)
        : 0,
      selected: false,
      early_phase_text: 'Learning feels slow but meaningful.',
      mid_phase_text: 'Expertise becomes your identity.',
      longer_view_text: 'Credibility outweighs visibility.',
    },
    {
      stimulation_id: 'clinical_interface',
      stimulation_name: 'Clinical Interface Path',
      score: uncertaintyTolerance <= 0.5 && (cardMap.get('skill_readiness') || 0) >= 0.6 && workStructure >= 0.5
        ? ((1 - uncertaintyTolerance) * 0.4 + (cardMap.get('skill_readiness') || 0) * 0.35 + workStructure * 0.25)
        : 0,
      selected: false,
      early_phase_text: 'You learn to communicate science to practitioners.',
      mid_phase_text: 'Responsibility grows through trust.',
      longer_view_text: 'You operate between medicine and systems.',
    },
    {
      stimulation_id: 'transition_reinvention',
      stimulation_name: 'Transition & Reinvention Path',
      score: degreeIdentity >= 0.5 && decisionConfidence >= 0.5 && executionReliability >= 0.6
        ? (degreeIdentity * 0.35 + decisionConfidence * 0.35 + executionReliability * 0.3)
        : 0,
      selected: false,
      early_phase_text: 'You reframe your pharmaceutical foundation.',
      mid_phase_text: 'Hybrid roles emerge.',
      longer_view_text: 'Your value lies at intersections.',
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
 * Compute B.Pharm Year 4 analytics
 */
export function computeBPharmY4Analytics(signals: BPharmY4Signals): BPharmY4Analytics {
  // Compute all insight cards
  const insightCards: InsightCard[] = [
    computeCurrentCapacity(signals),
    computeFinancialReadiness(signals),
    computeExecutionReliability(signals),
    computeWorkStructure(signals),
    computeSkillReadiness(signals),
    computeUncertaintyTolerance(signals),
    computeDegreeIdentity(signals),
    computeDecisionConfidence(signals),
  ];
  
  // Compute career clusters
  const careerClusters = computeCareerClusters(signals, insightCards);
  const topClusters = careerClusters.slice(0, 3).map(c => c.cluster_id);
  
  // Compute stimulations
  const stimulations = computeStimulations(insightCards);
  const selectedStimulations = stimulations.filter(s => s.selected);
  
  return {
    insight_cards: insightCards,
    career_clusters: careerClusters,
    top_clusters: topClusters,
    stimulations,
    selected_stimulations: selectedStimulations,
  };
}

